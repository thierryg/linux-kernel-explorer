#include "collect/PseudoFiles.h"

#include "core/Text.h"

#include <QFile>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QRegularExpression>

static void registerCatalog()
{
    Q_INIT_RESOURCE(catalog);
}

namespace lke {

PseudoFileExplorer::PseudoFileExplorer(std::shared_ptr<const IFileSystem> files) : m_files(std::move(files))
{
    registerCatalog();
    QFile file(":/linux-kernel-explorer/catalog/pseudofiles.json"_s);
    if (file.open(QIODevice::ReadOnly)) {
        for (const auto& value : QJsonDocument::fromJson(file.readAll()).array()) {
            m_entries.append({value.toObject()["pattern"_s].toString(), value.toObject()["help"_s].toString()});
        }
    }
    // From the most to the least specific pattern: "/proc/meminfo" before "/proc/*".
    std::ranges::stable_sort(m_entries, std::ranges::greater{}, [](const auto& entry) {
        static const QRegularExpression set("\\[[^\\]]*\\]"_s), wildcard("[*?]"_s);
        return QString(entry.pattern).replace(set, "0"_s).remove(wildcard).size();
    });
}

QString PseudoFileExplorer::help(const QString& path) const
{
    auto subject = path;
    static const QRegularExpression self("^/proc/(self|thread-self)(?=/|$)"_s);
    subject.replace(self, "/proc/1"_s);
    for (const auto& entry : m_entries) {
        if (text::globMatch(entry.pattern, subject)) {
            return entry.help;
        }
    }
    return {};
}

QString PseudoFileExplorer::refusal(const QString& path)
{
    static const QRegularExpression blocking("^(/proc/(kmsg|kcore|kpage\\w+|acpi/event)|/sys/kernel/(debug/)?tracing/.*(trace_pipe|snapshot).*)$"_s);
    static const QRegularExpression memory("^/proc/(\\d+|self|thread-self)/(task/\\d+/)?(mem|pagemap|clear_refs)$|^/sys/.*/(resource\\d+(_wc)?|rom)$"_s);
    if (path.contains(blocking)) {
        return Tr::tr("This file blocks, or reading it consumes its content.");
    }
    if (path.contains(memory)) {
        return Tr::tr("This file gives access to raw memory.");
    }
    return {};
}

Result<PseudoFileContent> PseudoFileExplorer::read(const QString& path) const
{
    constexpr qint64 kLimit = 1024 * 1024;
    if (!path.startsWith("/proc/"_s) && !path.startsWith("/sys/"_s)) {
        return fail(ErrorCode::InvalidArgument, "Only /proc and /sys can be explored."_s);
    }
    // The target too: a link must not hide a file that blocks.
    for (const auto& subject : {path, m_files->canonical(path)}) {
        if (const auto reason = refusal(subject); !reason.isEmpty()) {
            return fail(ErrorCode::Denied, reason);
        }
    }
    auto content = m_files->read(path, kLimit);
    if (!content) {
        return std::unexpected(content.error());
    }
    PseudoFileContent result{std::move(*content), false, false};
    result.truncated = result.bytes.size() >= kLimit;
    if (path.endsWith("/cmdline"_s) || path.endsWith("/environ"_s)) {
        result.bytes.replace('\0', '\n');
    }
    result.binary = result.bytes.contains('\0');
    return result;
}

QStringList PseudoFileExplorer::search(const QString& directory, const QString& text, int limit) const
{
    QStringList result, queue{directory};
    int visited = 0;
    constexpr int kMaximumDirectories = 20000;
    while (!queue.isEmpty() && result.size() < limit && visited++ < kMaximumDirectories) {
        const auto current = queue.takeFirst();
        for (const auto& name : m_files->list(current)) {
            const auto path = current + QLatin1Char('/') + name;
            if (name.contains(text, Qt::CaseInsensitive)) {
                result.append(path);
            }
            const auto status = m_files->status(path);
            if (status && status->type == FileStatus::Type::Directory) {
                queue.append(path);
            }
        }
    }
    return result.mid(0, limit);
}

} // namespace lke
