#include "collect/KernelLog.h"

#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>

#include <algorithm>
#include <array>

namespace lke {
namespace {

constexpr std::array kLevels{"emerg", "alert", "crit", "err", "warn", "notice", "info", "debug"};

struct SignatureRule { LogSignature signature; const char* id; const char* pattern; };

/// Ordered from the most to the least specific.
const std::array kSignatures{
    SignatureRule{LogSignature::Panic, "panic", "Kernel panic"},
    SignatureRule{LogSignature::HardLockup, "hardlockup", "hard LOCKUP|NMI watchdog: Watchdog detected"},
    SignatureRule{LogSignature::SoftLockup, "softlockup", "soft lockup"},
    SignatureRule{LogSignature::RcuStall, "rcu", "rcu.*(detected stall|self-detected stall)"},
    SignatureRule{LogSignature::HungTask, "hung", "blocked for more than \\d+ seconds"},
    SignatureRule{LogSignature::OutOfMemory, "oom", "Out of memory|oom-kill|invoked oom-killer|page allocation failure"},
    SignatureRule{LogSignature::Oops, "oops", "^BUG:|Oops[: ]|general protection fault|unable to handle"},
    SignatureRule{LogSignature::MachineCheck, "mce", "Machine check|\\[Hardware Error\\]|EDAC.*(CE|UE) "},
    SignatureRule{LogSignature::IoError, "io", "I/O error|critical (medium|target) error|failed command:|Medium Error|nvme.*(timeout|reset controller)"},
    SignatureRule{LogSignature::FilesystemError, "fs", "(EXT4-fs|XFS|BTRFS|F2FS-fs).*(error|corrupt)|Remounting filesystem read-only"},
    SignatureRule{LogSignature::Throttling, "throttle", "temperature above threshold|clock throttled|thermal.*critical"},
    SignatureRule{LogSignature::Segfault, "segfault", "segfault at|trap invalid opcode|traps: "},
    SignatureRule{LogSignature::Firmware, "firmware", "Direct firmware load .* failed|firmware: failed|Possible missing firmware|ACPI (BIOS )?Error"},
    SignatureRule{LogSignature::LinkDown, "link", "Link is Down|NETDEV WATCHDOG|link down"},
    SignatureRule{LogSignature::UsbError, "usb", "usb.*(error -\\d+|unable to enumerate|over-current)"},
    SignatureRule{LogSignature::Denied, "denied", "apparmor=\"DENIED\"|avc:  denied"},
    SignatureRule{LogSignature::Warning, "warning", "^WARNING: |Call Trace:"},
};

QString sourceOf(const QString& message)
{
    // "usb 1-2: new device", "EXT4-fs (dm-1): mounted", "nvme nvme0: 16/0/0 queues"
    static const QRegularExpression prefix("^([A-Za-z][\\w.\\-/]*(?: [\\w.:\\-]+)?(?: \\([^)]*\\))?):\\s"_s);
    const auto match = prefix.match(message);
    return match.hasMatch() ? match.captured(1) : QString();
}

LogEntry makeEntry(double seconds, int level, const QString& message)
{
    return {seconds, level, sourceOf(message), message, recognize(message)};
}

std::optional<int> levelNumber(const QString& name)
{
    static const QHash<QString, int> aliases{{"error"_s, 3}, {"warning"_s, 4}, {"critical"_s, 2}, {"emergency"_s, 0}};
    for (std::size_t i = 0; i < kLevels.size(); ++i) {
        if (name == QLatin1String(kLevels[i]) || name == QString::number(i)) {
            return static_cast<int>(i);
        }
    }
    return aliases.contains(name) ? std::optional(aliases.value(name)) : std::nullopt;
}

} // namespace

QString levelName(int level)
{
    return level >= 0 && level < static_cast<int>(kLevels.size()) ? QLatin1String(kLevels[static_cast<std::size_t>(level)]) : "?"_s;
}

QString signatureName(LogSignature signature)
{
    using enum LogSignature;
    switch (signature) {
    case None: return {};
    case Panic: return Tr::tr("Kernel panic");
    case Oops: return Tr::tr("Kernel oops");
    case Warning: return Tr::tr("Kernel warning");
    case SoftLockup: return Tr::tr("Soft lockup");
    case HardLockup: return Tr::tr("Hard lockup");
    case HungTask: return Tr::tr("Hung task");
    case RcuStall: return Tr::tr("RCU stall");
    case OutOfMemory: return Tr::tr("Out of memory");
    case IoError: return Tr::tr("I/O error");
    case FilesystemError: return Tr::tr("File system error");
    case MachineCheck: return Tr::tr("Hardware error");
    case Segfault: return Tr::tr("Program crash");
    case Throttling: return Tr::tr("Thermal throttling");
    case Firmware: return Tr::tr("Firmware problem");
    case LinkDown: return Tr::tr("Network link down");
    case UsbError: return Tr::tr("USB error");
    case Denied: return Tr::tr("Access denied by the LSM");
    }
    return {};
}

LogSignature recognize(const QString& message)
{
    static const auto expressions = [] {
        QList<QRegularExpression> list;
        for (const auto& rule : kSignatures) {
            list.append(QRegularExpression(QLatin1String(rule.pattern)));
        }
        return list;
    }();
    for (qsizetype i = 0; i < expressions.size(); ++i) {
        if (message.contains(expressions[i])) {
            return kSignatures[static_cast<std::size_t>(i)].signature;
        }
    }
    return LogSignature::None;
}

namespace parse {

std::optional<LogEntry> kmsgRecord(const QByteArray& record)
{
    const auto separator = record.indexOf(';');
    const auto header = record.left(separator).split(',');
    if (separator < 0 || header.size() < 3) {
        return std::nullopt;
    }
    bool validPriority = false, validTime = false;
    const int priority = header[0].toInt(&validPriority);
    const auto microseconds = header[2].toULongLong(&validTime);
    if (!validPriority || !validTime) {
        return std::nullopt;
    }
    // Continuation lines start with a space and hold device properties.
    const auto message = record.mid(separator + 1).split('\n').first();
    return makeEntry(static_cast<double>(microseconds) / 1e6, priority & 7, QString::fromUtf8(message));
}

std::optional<LogEntry> journalLine(const QByteArray& line)
{
    const auto object = QJsonDocument::fromJson(line).object();
    const auto value = object.value("MESSAGE"_s);
    QString message = value.toString();
    if (value.isArray()) { // Text that is not valid UTF-8 is exported as bytes.
        QByteArray bytes;
        for (const auto& byte : value.toArray()) {
            bytes.append(static_cast<char>(byte.toInt()));
        }
        message = QString::fromUtf8(bytes);
    }
    if (message.isEmpty()) {
        return std::nullopt;
    }
    const auto source = object.value("_SOURCE_MONOTONIC_TIMESTAMP"_s).toString(object.value("__MONOTONIC_TIMESTAMP"_s).toString());
    return makeEntry(source.toDouble() / 1e6, object.value("PRIORITY"_s).toString("6"_s).toInt(), message);
}

QList<LogEntry> dmesgText(const QByteArray& bytes)
{
    static const QRegularExpression pattern("^(?:<(\\d+)>)?\\[\\s*(\\d+\\.\\d+)\\](?:\\s*kernel:)?\\s?(.*)$"_s);
    QList<LogEntry> result;
    for (const auto& line : text::lines(bytes)) {
        const auto match = pattern.match(line);
        if (match.hasMatch()) {
            const int priority = match.captured(1).isEmpty() ? 6 : match.captured(1).toInt() & 7;
            result.append(makeEntry(match.captured(2).toDouble(), priority, match.captured(3)));
        }
    }
    return result;
}

QList<LogEntry> plainText(const QByteArray& bytes)
{
    static const QRegularExpression escapes("\\x1b\\[[0-9;?]*[A-Za-z]|\\x1b[()][A-Z0-9]|\\r"_s);
    static const QRegularExpression failure("\\bFAILED\\b|\\[ !! \\]|\\berror\\b"_s, QRegularExpression::CaseInsensitiveOption);
    QList<LogEntry> result;
    for (auto line : text::lines(bytes)) {
        line.remove(escapes);
        if (!line.trimmed().isEmpty()) {
            result.append({0, line.contains(failure) ? 3 : 6, {}, line.trimmed(), LogSignature::None});
        }
    }
    return result;
}

} // namespace parse

Result<LogQuery> LogQuery::compile(const QString& query)
{
    static const QRegularExpression token("(-?)(?:\"([^\"]*)\"|/((?:[^/\\\\]|\\\\.)+)/|(\\S+))"_s);
    LogQuery result;
    for (auto match = token.globalMatch(query); match.hasNext();) {
        const auto item = match.next();
        Term term;
        term.negated = !item.captured(1).isEmpty();
        if (!item.captured(3).isEmpty()) {
            term.kind = Term::Kind::Expression;
            term.expression = QRegularExpression(item.captured(3), QRegularExpression::CaseInsensitiveOption);
            if (!term.expression.isValid()) {
                return fail(ErrorCode::InvalidArgument, Tr::tr("Invalid regular expression: %1").arg(term.expression.errorString()));
            }
        } else if (const auto word = item.captured(4); !word.isEmpty()) {
            static const QRegularExpression level("^level(<=|>=|=|:)(\\w+)$"_s);
            if (const auto condition = level.match(word); condition.hasMatch()) {
                const auto number = levelNumber(condition.captured(2).toLower());
                if (!number) {
                    return fail(ErrorCode::InvalidArgument, Tr::tr("Unknown level: %1").arg(condition.captured(2)));
                }
                term.kind = condition.captured(1) == "<="_s   ? Term::Kind::MaximumLevel
                            : condition.captured(1) == ">="_s ? Term::Kind::MinimumLevel
                                                              : Term::Kind::ExactLevel;
                term.value = *number;
            } else if (word.startsWith("source:"_s)) {
                term.kind = Term::Kind::Source;
                term.text = word.mid(7);
            } else if (word.startsWith("is:"_s)) {
                const auto rule = std::ranges::find_if(kSignatures, [&word](const auto& r) { return word.mid(3) == QLatin1String(r.id); });
                if (rule == kSignatures.end()) {
                    return fail(ErrorCode::InvalidArgument, Tr::tr("Unknown problem: %1").arg(word.mid(3)));
                }
                term.kind = Term::Kind::Signature;
                term.value = static_cast<double>(rule->signature);
            } else if (word.startsWith("after:"_s) || word.startsWith("before:"_s)) {
                bool valid = false;
                term.kind = word.startsWith(QLatin1Char('a')) ? Term::Kind::After : Term::Kind::Before;
                term.value = word.section(QLatin1Char(':'), 1).toDouble(&valid);
                if (!valid) {
                    return fail(ErrorCode::InvalidArgument, Tr::tr("A number of seconds is expected: %1").arg(word));
                }
            } else {
                term.text = word;
            }
        } else {
            term.text = item.captured(2);
        }
        result.m_terms.append(term);
    }
    return result;
}

bool LogQuery::matches(const LogEntry& entry) const
{
    return std::ranges::all_of(m_terms, [&entry](const Term& term) {
        using enum Term::Kind;
        bool matched = false;
        switch (term.kind) {
        case Text: matched = entry.message.contains(term.text, Qt::CaseInsensitive); break;
        case Expression: matched = entry.message.contains(term.expression); break;
        case MaximumLevel: matched = entry.level <= static_cast<int>(term.value); break;
        case MinimumLevel: matched = entry.level >= static_cast<int>(term.value); break;
        case ExactLevel: matched = entry.level == static_cast<int>(term.value); break;
        case Source: matched = entry.source.contains(term.text, Qt::CaseInsensitive); break;
        case Signature: matched = static_cast<int>(entry.signature) == static_cast<int>(term.value); break;
        case After: matched = entry.seconds >= term.value; break;
        case Before: matched = entry.seconds <= term.value; break;
        }
        return matched != term.negated;
    });
}

BootLogReader::BootLogReader(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner)
    : m_files(std::move(files)), m_runner(std::move(runner))
{
}

QList<BootLogSource> BootLogReader::sources() const
{
    QList<BootLogSource> result;
    const bool journal = !m_runner->locate("journalctl"_s).isEmpty();
    const auto missing = Tr::tr("journald is not used by this system");
    result.append({"journal"_s, Tr::tr("Kernel messages of this boot (journald)"), journal, journal ? QString() : missing});
    result.append({"journal-previous"_s, Tr::tr("Kernel messages of the previous boot (journald)"), journal, journal ? QString() : missing});
    result.append({"journal-services"_s, Tr::tr("Services started during this boot (journald)"), journal, journal ? QString() : missing});
    const bool analyze = !m_runner->locate("systemd-analyze"_s).isEmpty();
    result.append({"blame"_s, Tr::tr("Boot duration by service (systemd-analyze)"), analyze, analyze ? QString() : Tr::tr("systemd is not used by this system")});
    const struct { const char* path; QString title; } files[]{
        {"/var/log/dmesg", Tr::tr("Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)")},
        {"/var/log/boot.log", Tr::tr("Console messages of the boot (Fedora, Red Hat, Ubuntu)")},
        {"/var/log/rc.log", Tr::tr("Services started by OpenRC (Gentoo)")},
    };
    for (const auto& file : files) {
        const auto path = QLatin1String(file.path);
        const auto content = m_files->read(path, 1);
        const bool readable = content && !content->isEmpty();
        const auto reason = readable                                          ? QString()
                            : !content && content.error().code == ErrorCode::Denied ? Tr::tr("only root can read this file")
                            : content                                         ? Tr::tr("the file is empty")
                                                                              : Tr::tr("the file does not exist");
        result.append({path, file.title, readable, reason});
    }
    return result;
}

Result<QList<LogEntry>> BootLogReader::read(const QString& sourceId) const
{
    if (sourceId.startsWith("journal"_s)) {
        QStringList arguments{"--no-pager"_s, "-o"_s, "json"_s, "-b"_s, sourceId == "journal-previous"_s ? "-1"_s : "0"_s};
        if (sourceId == "journal-services"_s) {
            arguments += {"-t"_s, "systemd"_s, "-n"_s, "5000"_s};
        } else {
            arguments += {"-k"_s, "-n"_s, "20000"_s};
        }
        const auto output = m_runner->run("journalctl"_s, arguments, 60000);
        if (!output) {
            return std::unexpected(output.error());
        }
        if (output->exitCode != 0) {
            return fail(ErrorCode::Process, Tr::tr("The journal could not be read."), text::decode(output->errors));
        }
        QList<LogEntry> entries;
        for (const auto& line : output->output.split('\n')) {
            if (auto entry = parse::journalLine(line)) {
                entries.append(std::move(*entry));
            }
        }
        return entries;
    }
    if (sourceId == "blame"_s) {
        const auto summary = m_runner->run("systemd-analyze"_s, {"time"_s, "--no-pager"_s});
        const auto blame = m_runner->run("systemd-analyze"_s, {"blame"_s, "--no-pager"_s});
        if (!blame) {
            return std::unexpected(blame.error());
        }
        return parse::plainText((summary ? summary->output : QByteArray()) + blame->output);
    }
    if (sourceId != "/var/log/dmesg"_s && sourceId != "/var/log/boot.log"_s && sourceId != "/var/log/rc.log"_s) {
        return fail(ErrorCode::InvalidArgument, "Unknown source: %1"_s.arg(sourceId));
    }
    const auto content = m_files->read(sourceId);
    if (!content) {
        return std::unexpected(content.error());
    }
    return sourceId == "/var/log/dmesg"_s ? parse::dmesgText(*content) : parse::plainText(*content);
}

} // namespace lke
