#include "tuning/SysctlCatalog.h"

#include "tuning/TuningService.h"

#include <QFile>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QRegularExpression>

#include <algorithm>
#include <functional>

// Resources of a static library must be registered from outside of any namespace.
static void registerCatalog()
{
    Q_INIT_RESOURCE(catalog);
}

namespace lke {
namespace {

QString exchangeSeparators(QString value)
{
    for (auto& character : value) {
        character = character == QLatin1Char('.') ? QLatin1Char('/') : character == QLatin1Char('/') ? QLatin1Char('.') : character;
    }
    return value;
}

QByteArray resource(const QString& name)
{
    QFile file(":/linux-kernel-explorer/catalog/"_s + name);
    return file.open(QIODevice::ReadOnly) ? file.readAll() : QByteArray();
}

std::optional<qint64> integer(const QJsonObject& object, const QString& name)
{
    const auto value = object.value(name);
    return value.isDouble() ? std::optional(static_cast<qint64>(value.toDouble())) : std::nullopt;
}

} // namespace

Result<QString> sysctlPath(const QString& key)
{
    const auto path = exchangeSeparators(key);
    static const QRegularExpression allowed("^[A-Za-z0-9_.:@/-]+\\z"_s);
    const auto parts = path.split(QLatin1Char('/'));
    if (parts.size() < 2 || !allowed.match(key).hasMatch() || std::ranges::any_of(parts, [](const auto& part) { return part.isEmpty() || part == "."_s || part == ".."_s; })) {
        return fail(ErrorCode::InvalidArgument, Tr::tr("Invalid parameter name: %1").arg(key));
    }
    return "/proc/sys/"_s + path;
}

QString sysctlKey(const QString& path)
{
    return exchangeSeparators(path.mid("/proc/sys/"_s.size()));
}

Result<SysctlCatalog> SysctlCatalog::parse(const QByteArray& parameters, const QByteArray& profiles)
{
    QJsonParseError problem{};
    const auto entries = QJsonDocument::fromJson(parameters, &problem);
    if (!entries.isArray()) {
        return fail(ErrorCode::Format, "The catalog of parameters is invalid."_s, problem.errorString());
    }
    const auto profileDocument = QJsonDocument::fromJson(profiles, &problem);
    if (!profileDocument.isArray()) {
        return fail(ErrorCode::Format, "The catalog of profiles is invalid."_s, problem.errorString());
    }
    static const QHash<QString, ValueType> types{{"int"_s, ValueType::Integer}, {"bool"_s, ValueType::Boolean}, {"choice"_s, ValueType::Choice}, {"list"_s, ValueType::List}, {"text"_s, ValueType::Text}};
    static const QHash<QString, Risk> risks{{"low"_s, Risk::Low}, {"medium"_s, Risk::Medium}, {"high"_s, Risk::High}};
    SysctlCatalog result;
    for (const auto& value : entries.array()) {
        const auto o = value.toObject();
        SysctlParameter p;
        p.key = o["key"_s].toString();
        p.group = o["group"_s].toString();
        p.summary = o["summary"_s].toString();
        p.details = o["details"_s].toString();
        p.unit = o["unit"_s].toString();
        p.defaultValue = o["default"_s].toString();
        p.irreversible = o["irreversible"_s].toBool();
        p.minimum = integer(o, "min"_s);
        p.maximum = integer(o, "max"_s);
        const auto type = o["type"_s].toString("int"_s), risk = o["risk"_s].toString("low"_s);
        if (p.key.isEmpty() || p.summary.isEmpty() || !types.contains(type) || !risks.contains(risk)) {
            return fail(ErrorCode::Format, "Invalid entry in the catalog: %1"_s.arg(p.key));
        }
        p.type = types.value(type);
        p.risk = risks.value(risk);
        for (const auto& choice : o["choices"_s].toArray()) { // "0=never overcommit"
            p.choices.append(choice.toString().section(QLatin1Char('='), 0, 0));
            p.choiceLabels.append(choice.toString().section(QLatin1Char('='), 1));
        }
        result.m_parameters.insert(p.key, p);
    }
    for (const auto& value : profileDocument.array()) {
        const auto o = value.toObject();
        TuningProfile profile{o["id"_s].toString(), o["name"_s].toString(), o["description"_s].toString(), {}};
        const auto changes = o["values"_s].toObject();
        for (auto it = changes.begin(); it != changes.end(); ++it) {
            if (const auto status = result.validate(it.key(), it.value().toString()); !status) {
                return std::unexpected(status.error());
            }
            profile.changes.append({it.key(), it.value().toString()});
        }
        result.m_profiles.append(profile);
    }
    return result;
}

const SysctlCatalog& SysctlCatalog::builtIn()
{
    static const auto catalog = [] {
        registerCatalog();
        auto parsed = parse(resource("sysctl.json"_s), resource("profiles.json"_s));
        if (!parsed) {
            qFatal("%s", qPrintable(parsed.error().fullText())); // A broken build, not a runtime failure.
        }
        return *parsed;
    }();
    return catalog;
}

const SysctlParameter* SysctlCatalog::find(const QString& key) const
{
    if (const auto found = m_parameters.constFind(key); found != m_parameters.constEnd()) {
        return &*found;
    }
    static const QRegularExpression interface("^(net\\.ipv[46]\\.(?:conf|neigh)\\.)[^.]+(\\..+)$"_s);
    const auto match = interface.match(key);
    if (!match.hasMatch()) {
        return nullptr;
    }
    const auto generic = m_parameters.constFind(match.captured(1) + QLatin1Char('*') + match.captured(2));
    return generic == m_parameters.constEnd() ? nullptr : &*generic;
}

Status SysctlCatalog::validate(const QString& key, const QString& value) const
{
    if (value.trimmed().isEmpty() || value.size() > 4096 || std::ranges::any_of(value, [](QChar c) { return c.unicode() < 0x20 && c != QLatin1Char('\t'); })) {
        return fail(ErrorCode::InvalidArgument, Tr::tr("The value of %1 must be a single line that is not empty.").arg(key));
    }
    const auto* parameter = find(key);
    if (!parameter) {
        return {};
    }
    const auto checkNumber = [&](const QString& text) -> Status {
        bool valid = false;
        const auto number = text.toLongLong(&valid, 0);
        if (!valid) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 expects a whole number, not \"%2\".").arg(key, text));
        }
        if ((parameter->minimum && number < *parameter->minimum) || (parameter->maximum && number > *parameter->maximum)) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 must be between %2 and %3.").arg(key, parameter->minimum ? QString::number(*parameter->minimum) : "-∞"_s, parameter->maximum ? QString::number(*parameter->maximum) : "∞"_s));
        }
        return {};
    };
    switch (parameter->type) {
    case ValueType::Integer: return checkNumber(value.trimmed());
    case ValueType::Boolean:
        if (value.trimmed() != "0"_s && value.trimmed() != "1"_s) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 only accepts 0 or 1.").arg(key));
        }
        return {};
    case ValueType::Choice:
        if (!parameter->choices.contains(value.trimmed())) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("%1 only accepts: %2.").arg(key, parameter->choices.join(", "_s)));
        }
        return {};
    case ValueType::List:
        for (const auto& item : text::words(value)) {
            if (const auto status = checkNumber(item); !status) {
                return status;
            }
        }
        return {};
    case ValueType::Text: return {};
    }
    return {};
}

QList<SysctlValue> readSysctls(const IFileSystem& files, const QString& prefix)
{
    QList<SysctlValue> result;
    const std::function<void(const QString&)> walk = [&](const QString& directory) {
        for (const auto& name : files.list(directory)) {
            const auto path = directory + QLatin1Char('/') + name;
            const auto status = files.status(path);
            if (!status) {
                continue;
            }
            if (status->type == FileStatus::Type::Directory) {
                walk(path);
                continue;
            }
            const auto key = sysctlKey(path);
            if (!key.startsWith(prefix)) {
                continue;
            }
            // Reading these two old names writes a warning in the kernel log. The names with
            // the suffix "_ms" give the same values.
            if (key.contains(".neigh."_s) && (key.endsWith(".retrans_time"_s) || key.endsWith(".base_reachable_time"_s))) {
                continue;
            }
            const auto content = files.read(path, 4096);
            result.append({key, content ? text::decode(*content) : QString(), (status->mode & 0200U) != 0, content.has_value()});
        }
    };
    walk("/proc/sys"_s);
    return result;
}

QList<TuningChange> profileDifferences(const TuningProfile& profile, const IFileSystem& files)
{
    QList<TuningChange> result;
    for (auto change : profile.changes) {
        const auto path = tunablePath(change.target);
        if (!path || !files.exists(*path)) {
            continue; // Another kernel version or configuration.
        }
        change.previous = selectedValue(files.text(*path));
        if (!sameValue(change.previous, change.value)) {
            result.append(change);
        }
    }
    return result;
}

} // namespace lke
