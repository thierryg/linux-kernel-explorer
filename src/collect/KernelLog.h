/// @file KernelLog.h
/// Kernel messages: parsers of the different sources, and the search language.
#pragma once

#include "core/FileSystem.h"
#include "core/ProcessRunner.h"
#include "core/Text.h"

#include <QRegularExpression>

#include <optional>

namespace lke {

/// Known families of kernel problems, recognized by their message.
enum class LogSignature {
    None, Panic, Oops, Warning, SoftLockup, HardLockup, HungTask, RcuStall, OutOfMemory, IoError, FilesystemError,
    MachineCheck, Segfault, Throttling, Firmware, LinkDown, UsbError, Denied
};

struct LogEntry
{
    double seconds{0};  ///< Since the boot.
    int level{6};       ///< 0 (emergency) to 7 (debug).
    QString source;     ///< Prefix of the message, such as "usb 1-2" or "EXT4-fs".
    QString message;    ///< Complete text.
    LogSignature signature{LogSignature::None};
};

[[nodiscard]] QString levelName(int level);
[[nodiscard]] QString signatureName(LogSignature signature);
[[nodiscard]] LogSignature recognize(const QString& message);

namespace parse {
/// Record of /dev/kmsg: "6,339,5140900,-;message".
[[nodiscard]] std::optional<LogEntry> kmsgRecord(const QByteArray& record);
/// Line of "journalctl -o json".
[[nodiscard]] std::optional<LogEntry> journalLine(const QByteArray& line);
/// Text of dmesg: "[    1.234567] message".
[[nodiscard]] QList<LogEntry> dmesgText(const QByteArray& bytes);
/// Boot messages of the service manager, with the terminal codes removed.
[[nodiscard]] QList<LogEntry> plainText(const QByteArray& bytes);
} // namespace parse

/// Search in the log. Terms are combined with AND:
///   word  "two words"  -excluded  /regular expression/  level<=warn  source:usb  is:oom  after:12.5  before:60
class LogQuery
{
public:
    [[nodiscard]] static Result<LogQuery> compile(const QString& query);
    [[nodiscard]] bool matches(const LogEntry& entry) const;
    [[nodiscard]] bool isEmpty() const { return m_terms.isEmpty(); }

private:
    struct Term
    {
        enum class Kind { Text, Expression, MaximumLevel, MinimumLevel, ExactLevel, Source, Signature, After, Before };
        Kind kind{Kind::Text};
        bool negated{false};
        QString text;
        QRegularExpression expression;
        double value{0};
    };
    QList<Term> m_terms;
};

/// One way to read the messages of a boot. Which ones exist depends on the distribution.
struct BootLogSource
{
    QString id, title;
    bool available{false};
    QString reason; ///< Why it is not available.
};

/// Strategy selection between journald, the files of syslog and those of OpenRC.
class BootLogReader
{
public:
    BootLogReader(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner);

    [[nodiscard]] QList<BootLogSource> sources() const;
    [[nodiscard]] Result<QList<LogEntry>> read(const QString& sourceId) const;

private:
    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
};

} // namespace lke
