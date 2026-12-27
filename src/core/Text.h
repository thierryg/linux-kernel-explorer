/// @file Text.h
/// String literals, parsing helpers and technical formatting shared by every module.
#pragma once

#include <QByteArray>
#include <QCoreApplication>
#include <QHash>
#include <QList>
#include <QString>
#include <QStringList>

namespace lke {

inline namespace literals {
/// UTF-8 QString literal. Qt 6.2 only provides the longer QStringLiteral macro.
inline QString operator""_s(const char* text, std::size_t size)
{
    return QString::fromUtf8(text, static_cast<qsizetype>(size));
}
} // namespace literals

/// Translation context of the domain layer.
struct Tr
{
    Q_DECLARE_TR_FUNCTIONS(Core)
};

/// Named kernel counters, such as the content of /proc/vmstat.
using Counters = QHash<QString, quint64>;

namespace text {

/// Decodes kernel text and removes the trailing white space.
[[nodiscard]] QString decode(const QByteArray& bytes);
/// Splits on any run of white space.
[[nodiscard]] QStringList words(const QString& line);
/// Splits in lines without the final empty one.
[[nodiscard]] QStringList lines(const QByteArray& bytes);
/// Returns 0 for malformed input: kernel files are trusted to be numeric, and an
/// absent field is equivalent to an unsupported counter.
[[nodiscard]] quint64 number(const QString& value);

/// Parses "name value" or "name: value kB" lines. Values in kB are converted to bytes.
[[nodiscard]] Counters counters(const QByteArray& bytes);

/// Parses the CPU list format of the kernel ("0-3,8"). Malformed items are ignored.
[[nodiscard]] QList<int> cpuList(const QString& value);
[[nodiscard]] QString formatCpuList(QList<int> cpus);

/// Matches a udev-style pattern: alternatives separated by "|", with *, ? and [].
[[nodiscard]] bool globMatch(const QString& pattern, const QString& value);

[[nodiscard]] QString formatBytes(double bytes);          ///< "1.5 GiB"
[[nodiscard]] QString formatCount(double value);          ///< "12.3 k"
[[nodiscard]] QString formatPercent(double value);        ///< "42.0 %"
[[nodiscard]] QString formatNanoseconds(double value);    ///< "3.2 µs"
[[nodiscard]] QString formatDuration(quint64 seconds);    ///< "4 d 02:10:33"

} // namespace text
} // namespace lke
