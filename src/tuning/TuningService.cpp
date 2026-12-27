#include "tuning/TuningService.h"

#include <QDir>
#include <QJsonArray>
#include <QJsonDocument>
#include <QRegularExpression>
#include <QSaveFile>
#include <QUuid>

#include <algorithm>
#include <ranges>

namespace lke {
namespace {

constexpr qsizetype kMaximumChanges = 512;

/// Attributes outside of /proc/sys that may be changed.
const QRegularExpression& allowedAttributes()
{
    static const QRegularExpression pattern(
        "^(/sys/devices/system/cpu/cpu\\d+/cpufreq/(scaling_governor|energy_performance_preference|scaling_min_freq|scaling_max_freq)"
        "|/sys/devices/system/cpu/cpu\\d+/cpuidle/state\\d+/disable"
        "|/sys/devices/system/cpu/(intel_pstate/no_turbo|cpufreq/boost|smt/control)"
        "|/sys/block/[\\w!-]+/queue/(scheduler|read_ahead_kb|nr_requests|rq_affinity|nomerges|wbt_lat_usec)"
        "|/sys/kernel/mm/transparent_hugepage/(enabled|defrag|khugepaged/defrag)"
        "|/sys/kernel/mm/ksm/(run|pages_to_scan|sleep_millisecs)"
        "|/sys/kernel/mm/lru_gen/(enabled|min_ttl_ms)"
        "|/sys/kernel/debug/sched/(base_slice_ns|latency_ns|min_granularity_ns|wakeup_granularity_ns|migration_cost_ns|nr_migrate|preempt)"
        "|/proc/irq/\\d+/smp_affinity_list"
        "|/sys/module/\\w+/parameters/\\w+)\\z"_s);
    return pattern;
}

Status writeFile(const QString& path, const QByteArray& content)
{
    if (!QDir().mkpath(QFileInfo(path).absolutePath())) {
        return fail(ErrorCode::Io, "Cannot create the directory of %1."_s.arg(path));
    }
    QSaveFile file(path); // Atomic: a power failure never leaves half of a configuration.
    if (!file.open(QIODevice::WriteOnly) || file.write(content) != content.size() || !file.commit()) {
        return fail(ErrorCode::Io, "Cannot write %1."_s.arg(path), file.errorString());
    }
    return {};
}

} // namespace

bool isForbidden(const QString& target)
{
    static const QStringList keys{"kernel.core_pattern"_s, "kernel.modprobe"_s, "kernel.hotplug"_s, "kernel.poweroff_cmd"_s, "vm.drop_caches"_s};
    static const QRegularExpression families("^(kernel\\.usermodehelper\\.|fs\\.binfmt_misc\\.|kernel\\.ns_last_pid|kernel\\.cad_pid)"_s);
    // Compared through the path, so every accepted spelling of a name is recognized.
    const auto path = sysctlPath(target);
    const auto key = path ? sysctlKey(*path) : target;
    return keys.contains(key) || key.contains(families);
}

bool isPersistable(const QString& target)
{
    static const QRegularExpression unstable("^(/proc/irq/|/sys/block/(sd|vd|hd|mmcblk|dm-|md|loop))"_s);
    return !target.contains(unstable);
}

Result<QString> tunablePath(const QString& target)
{
    if (!target.startsWith(QLatin1Char('/'))) {
        return sysctlPath(target);
    }
    if (!allowedAttributes().match(target).hasMatch()) {
        return fail(ErrorCode::Denied, Tr::tr("%1 is not in the list of the settings that can be changed.").arg(target));
    }
    return target;
}

QString selectedValue(const QString& text)
{
    // The second form is used by the preemption mode of the scheduler: "none voluntary (full)".
    static const QRegularExpression selected("(?:^|\\s)[\\[(]([\\w-]+)[\\])](?:\\s|$)"_s);
    const auto match = selected.match(text);
    return match.hasMatch() ? match.captured(1) : text;
}

bool sameValue(const QString& a, const QString& b)
{
    return a.simplified() == b.simplified();
}

QJsonArray toJson(const QList<TuningChange>& changes)
{
    QJsonArray result;
    for (const auto& change : changes) {
        QJsonObject item{{"target"_s, change.target}, {"value"_s, change.value}, {"previous"_s, change.previous}};
        if (!change.persistedBefore.isNull()) {
            item.insert("persistedBefore"_s, change.persistedBefore);
        }
        result.append(item);
    }
    return result;
}

QList<TuningChange> changesFromJson(const QJsonArray& json)
{
    QList<TuningChange> result;
    for (const auto& value : json) {
        const auto o = value.toObject();
        result.append({o["target"_s].toString(), o["value"_s].toString(), o["previous"_s].toString(),
                       o.contains("persistedBefore"_s) ? o["persistedBefore"_s].toString() : QString()});
    }
    return result;
}

QJsonObject toJson(const TuningTransaction& t)
{
    return {{"id"_s, t.id}, {"time"_s, t.time.toString(Qt::ISODateWithMs)}, {"uid"_s, static_cast<qint64>(t.uid)}, {"reason"_s, t.reason},
            {"changes"_s, toJson(t.changes)}, {"persistent"_s, t.persistent}, {"rolledBack"_s, t.rolledBack}};
}

TuningTransaction transactionFromJson(const QJsonObject& o)
{
    return {o["id"_s].toString(), QDateTime::fromString(o["time"_s].toString(), Qt::ISODateWithMs), static_cast<quint32>(o["uid"_s].toDouble()), o["reason"_s].toString(),
            changesFromJson(o["changes"_s].toArray()), o["persistent"_s].toBool(), o["rolledBack"_s].toBool()};
}

// ---- Journal ------------------------------------------------------------------------

Status TuningJournal::save(const TuningTransaction& transaction) const
{
    return writeFile("%1/%2.json"_s.arg(m_directory, transaction.id), QJsonDocument(toJson(transaction)).toJson());
}

Result<TuningTransaction> TuningJournal::load(const QString& id) const
{
    static const QRegularExpression valid("^[0-9a-zA-Z-]{8,64}\\z"_s); // The identifier becomes a file name.
    QFile file("%1/%2.json"_s.arg(m_directory, id));
    if (!valid.match(id).hasMatch() || !file.open(QIODevice::ReadOnly)) {
        return fail(ErrorCode::NotFound, Tr::tr("Unknown transaction: %1").arg(id));
    }
    const auto document = QJsonDocument::fromJson(file.readAll());
    if (!document.isObject()) {
        return fail(ErrorCode::Format, Tr::tr("The transaction %1 is damaged.").arg(id));
    }
    return transactionFromJson(document.object());
}

QList<TuningTransaction> TuningJournal::all() const
{
    QList<TuningTransaction> result;
    for (const auto& name : QDir(m_directory).entryList({"*.json"_s}, QDir::Files)) {
        if (auto transaction = load(name.chopped(5))) {
            result.append(std::move(*transaction));
        }
    }
    std::ranges::stable_sort(result, [](const auto& a, const auto& b) { return a.time > b.time; });
    return result;
}

// ---- Persistence --------------------------------------------------------------------

QMap<QString, QString> PersistentSettings::load() const
{
    QMap<QString, QString> result;
    QFile sysctl(m_paths.sysctlFile), attributes(m_paths.attributeFile);
    if (sysctl.open(QIODevice::ReadOnly)) {
        for (const auto& line : text::lines(sysctl.readAll())) {
            if (!line.startsWith(QLatin1Char('#')) && line.contains(QLatin1Char('='))) {
                result.insert(line.section(QLatin1Char('='), 0, 0).trimmed(), line.section(QLatin1Char('='), 1).trimmed());
            }
        }
    }
    if (attributes.open(QIODevice::ReadOnly)) {
        for (const auto& line : text::lines(attributes.readAll())) {
            static const QRegularExpression entry("^w- (\\S+) - - - - (.*)$"_s);
            if (const auto match = entry.match(line); match.hasMatch()) {
                result.insert(match.captured(1), match.captured(2).replace("%%"_s, "%"_s));
            }
        }
    }
    return result;
}

Status PersistentSettings::save(const QMap<QString, QString>& settings) const
{
    const auto header = QByteArray("# Written by Linux Kernel Explorer. Manual changes are kept only for the known format.\n");
    QByteArray sysctl, attributes;
    for (auto it = settings.begin(); it != settings.end(); ++it) {
        if (it.key().startsWith(QLatin1Char('/'))) {
            attributes += "w- %1 - - - - %2\n"_s.arg(it.key(), QString(it.value()).replace("%"_s, "%%"_s)).toUtf8();
        } else {
            sysctl += "%1 = %2\n"_s.arg(it.key(), it.value()).toUtf8();
        }
    }
    for (const auto& [path, content] : {std::pair{m_paths.sysctlFile, sysctl}, {m_paths.attributeFile, attributes}}) {
        if (content.isEmpty()) {
            if (QFile::exists(path) && !QFile::remove(path)) {
                return fail(ErrorCode::Io, "Cannot delete %1."_s.arg(path));
            }
        } else if (const auto status = writeFile(path, header + content); !status) {
            return status;
        }
    }
    return {};
}

// ---- Service ------------------------------------------------------------------------

TuningService::TuningService(std::shared_ptr<IFileSystem> files, const SysctlCatalog& catalog, TuningPaths paths)
    : m_files(std::move(files)), m_catalog(catalog), m_journal(paths.journal), m_persistent(paths)
{
}

Status TuningService::validate(const QList<TuningChange>& changes, bool persistent) const
{
    if (changes.isEmpty() || changes.size() > kMaximumChanges) {
        return fail(ErrorCode::InvalidArgument, Tr::tr("The number of changes is not valid."));
    }
    QStringList targets;
    for (const auto& change : changes) {
        const auto path = tunablePath(change.target);
        if (!path) {
            return std::unexpected(path.error());
        }
        if (isForbidden(change.target)) {
            return fail(ErrorCode::Denied, Tr::tr("%1 is protected, because it can run programs as root or has no lasting value.").arg(change.target));
        }
        if (persistent && !isPersistable(change.target)) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 cannot be kept after a reboot, because its name can change.").arg(change.target));
        }
        if (targets.contains(*path)) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 appears twice.").arg(change.target));
        }
        targets.append(*path);
        if (const auto status = m_catalog.validate(change.target, change.value); !status) {
            return status;
        }
    }
    return {};
}

Status TuningService::writeVerified(const QString& target, const QString& value) const
{
    const auto path = tunablePath(target);
    if (!path) {
        return std::unexpected(path.error());
    }
    const auto before = selectedValue(m_files->text(*path));
    if (const auto status = m_files->write(*path, value.toUtf8() + '\n'); !status) {
        return status;
    }
    const auto after = selectedValue(m_files->text(*path));
    // The kernel may round a value. It is a failure only when nothing changed.
    if (!sameValue(after, value) && sameValue(after, before)) {
        return fail(ErrorCode::Integrity, Tr::tr("The kernel ignored the new value of %1.").arg(target));
    }
    return {};
}

Status TuningService::restore(const QList<TuningChange>& changes) const
{
    Status result;
    for (const auto& change : changes | std::views::reverse) {
        // Every value is tried, even after a failure: a partial restoration is better.
        const auto path = tunablePath(change.target);
        if (path && sameValue(selectedValue(m_files->text(*path)), change.previous)) {
            continue;
        }
        if (auto status = writeVerified(change.target, change.previous); !status && result) {
            result = std::move(status);
        }
    }
    return result;
}

Result<TuningTransaction> TuningService::apply(QList<TuningChange> changes, bool persistent, const QString& reason, quint32 uid)
{
    if (const auto status = validate(changes, persistent); !status) {
        return std::unexpected(status.error());
    }
    auto saved = m_persistent.load();
    for (auto& change : changes) {
        const auto content = m_files->read(*tunablePath(change.target), 65536);
        if (!content) {
            return std::unexpected(content.error());
        }
        change.previous = selectedValue(text::decode(*content));
        change.persistedBefore = saved.contains(change.target) ? saved.value(change.target) : QString();
    }
    TuningTransaction transaction{QUuid::createUuid().toString(QUuid::WithoutBraces), QDateTime::currentDateTimeUtc(), uid, reason.left(500), changes, persistent, false};
    // Recorded first: after a crash, the previous values are still known.
    if (const auto status = m_journal.save(transaction); !status) {
        return std::unexpected(status.error());
    }
    const auto undo = [&](Error error, const QList<TuningChange>& applied) -> std::unexpected<Error> {
        if (const auto status = restore(applied); !status) {
            error.details += Tr::tr("The previous values could not all be restored: %1").arg(status.error().message);
        }
        transaction.rolledBack = true;
        (void)m_journal.save(transaction);
        return std::unexpected(std::move(error));
    };
    for (qsizetype i = 0; i < changes.size(); ++i) {
        if (const auto status = writeVerified(changes[i].target, changes[i].value); !status) {
            return undo(status.error(), changes.first(i));
        }
    }
    if (persistent) {
        for (const auto& change : std::as_const(changes)) {
            saved.insert(change.target, change.value.simplified());
        }
        if (const auto status = m_persistent.save(saved); !status) {
            return undo(status.error(), changes);
        }
    }
    return transaction;
}

Result<TuningTransaction> TuningService::rollback(const QString& id)
{
    auto transaction = m_journal.load(id);
    if (!transaction) {
        return transaction;
    }
    if (transaction->rolledBack) {
        return fail(ErrorCode::Conflict, Tr::tr("This transaction was already undone."));
    }
    if (const auto status = restore(transaction->changes); !status) {
        return std::unexpected(status.error());
    }
    if (transaction->persistent) {
        auto saved = m_persistent.load();
        for (const auto& change : std::as_const(transaction->changes)) {
            if (change.persistedBefore.isNull()) {
                saved.remove(change.target);
            } else {
                saved.insert(change.target, change.persistedBefore);
            }
        }
        if (const auto status = m_persistent.save(saved); !status) {
            return std::unexpected(status.error());
        }
    }
    transaction->rolledBack = true;
    if (const auto status = m_journal.save(*transaction); !status) {
        return std::unexpected(status.error());
    }
    return transaction;
}

Status TuningService::rollbackAll()
{
    Status result;
    for (const auto& transaction : history()) {
        if (transaction.rolledBack) {
            continue;
        }
        if (auto status = toStatus(rollback(transaction.id)); !status && result) {
            result = std::move(status);
        }
    }
    return result;
}

} // namespace lke
