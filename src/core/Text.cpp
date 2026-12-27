#include "core/Text.h"

#include <algorithm>
#include <cmath>
#include <fnmatch.h>

namespace lke::text {
namespace {

QString scaled(double value, double step, const QStringList& units)
{
    qsizetype unit = 0;
    double magnitude = std::abs(value);
    while (magnitude >= step && unit + 1 < units.size()) {
        magnitude /= step;
        value /= step;
        ++unit;
    }
    const int decimals = unit == 0 && value == std::floor(value) ? 0 : (magnitude < 100 ? 1 : 0);
    return QString::number(value, 'f', decimals) + units.at(unit);
}

} // namespace

QString decode(const QByteArray& bytes)
{
    QString value = QString::fromUtf8(bytes);
    while (!value.isEmpty() && (value.back().isSpace() || value.back().isNull())) {
        value.chop(1);
    }
    return value;
}

QStringList words(const QString& line)
{
    return line.simplified().split(QLatin1Char(' '), Qt::SkipEmptyParts);
}

QStringList lines(const QByteArray& bytes)
{
    QString value = QString::fromUtf8(bytes);
    if (value.endsWith(QLatin1Char('\n'))) {
        value.chop(1);
    }
    return value.isEmpty() ? QStringList() : value.split(QLatin1Char('\n'));
}

quint64 number(const QString& value)
{
    bool valid = false;
    const quint64 result = value.trimmed().toULongLong(&valid);
    return valid ? result : 0;
}

Counters counters(const QByteArray& bytes)
{
    Counters result;
    for (const auto& line : lines(bytes)) {
        const auto parts = words(line);
        if (parts.size() < 2) {
            continue;
        }
        QString name = parts[0];
        if (name.endsWith(QLatin1Char(':'))) {
            name.chop(1);
        }
        const bool kilobytes = parts.size() > 2 && parts[2] == "kB"_s;
        result.insert(name, number(parts[1]) * (kilobytes ? 1024 : 1));
    }
    return result;
}

QList<int> cpuList(const QString& value)
{
    constexpr int kMaximumCpus = 8192; // NR_CPUS upper bound: rejects absurd ranges.
    QList<int> cpus;
    for (const auto& item : value.trimmed().split(QLatin1Char(','), Qt::SkipEmptyParts)) {
        const auto bounds = item.trimmed().split(QLatin1Char('-'));
        bool validFirst = false, validLast = false;
        const int first = bounds.first().toInt(&validFirst);
        const int last = bounds.last().toInt(&validLast);
        if (bounds.size() > 2 || !validFirst || !validLast || first < 0 || last < first ||
            last >= kMaximumCpus) {
            continue;
        }
        for (int cpu = first; cpu <= last; ++cpu) {
            cpus.append(cpu);
        }
    }
    std::ranges::sort(cpus);
    cpus.erase(std::unique(cpus.begin(), cpus.end()), cpus.end());
    return cpus;
}

QString formatCpuList(QList<int> cpus)
{
    std::ranges::sort(cpus);
    QStringList items;
    for (qsizetype i = 0; i < cpus.size();) {
        qsizetype end = i;
        while (end + 1 < cpus.size() && cpus[end + 1] <= cpus[end] + 1) {
            ++end;
        }
        items.append(cpus[i] == cpus[end] ? QString::number(cpus[i])
                                          : "%1-%2"_s.arg(cpus[i]).arg(cpus[end]));
        i = end + 1;
    }
    return items.join(QLatin1Char(','));
}

bool globMatch(const QString& pattern, const QString& value)
{
    const auto subject = value.toUtf8();
    return std::ranges::any_of(pattern.split(QLatin1Char('|')), [&subject](const QString& item) {
        return ::fnmatch(item.toUtf8().constData(), subject.constData(), 0) == 0;
    });
}

QString formatBytes(double bytes)
{
    static const QStringList units{" B"_s, " KiB"_s, " MiB"_s, " GiB"_s, " TiB"_s, " PiB"_s};
    return scaled(bytes, 1024.0, units);
}

QString formatCount(double value)
{
    static const QStringList units{{}, " k"_s, " M"_s, " G"_s, " T"_s};
    return scaled(value, 1000.0, units);
}

QString formatPercent(double value)
{
    return QString::number(value, 'f', 1) + " %"_s;
}

QString formatNanoseconds(double value)
{
    static const QStringList units{" ns"_s, " µs"_s, " ms"_s, " s"_s};
    return scaled(value, 1000.0, units);
}

QString formatDuration(quint64 seconds)
{
    const quint64 days = seconds / 86400;
    const auto clock = "%1:%2:%3"_s.arg(seconds / 3600 % 24, 2, 10, QLatin1Char('0'))
                           .arg(seconds / 60 % 60, 2, 10, QLatin1Char('0'))
                           .arg(seconds % 60, 2, 10, QLatin1Char('0'));
    return days == 0 ? clock : "%1 d %2"_s.arg(days).arg(clock);
}

} // namespace lke::text
