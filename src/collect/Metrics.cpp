#include "collect/Metrics.h"

#include <algorithm>
#include <numeric>

namespace lke::parse {

KernelStat kernelStat(const QByteArray& bytes)
{
    KernelStat result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        if (parts.size() < 2) {
            continue;
        }
        const auto field = [&parts](qsizetype index) { return text::number(parts.value(index)); };
        const auto& name = parts[0];
        if (name.startsWith("cpu"_s)) {
            const CpuTimes times{field(1), field(2), field(3), field(4), field(5), field(6), field(7), field(8)};
            if (name.size() == 3) {
                result.total = times;
            } else {
                result.cpus.append(times);
                result.cpuIds.append(name.mid(3).toInt());
            }
        } else if (name == "ctxt"_s) {
            result.contextSwitches = field(1);
        } else if (name == "processes"_s) {
            result.forks = field(1);
        } else if (name == "intr"_s) {
            result.interrupts = field(1);
        } else if (name == "softirq"_s) {
            result.softIrqs = field(1);
        } else if (name == "btime"_s) {
            result.bootTime = field(1);
        } else if (name == "procs_running"_s) {
            result.running = field(1);
        } else if (name == "procs_blocked"_s) {
            result.blocked = field(1);
        }
    }
    return result;
}

Pressure pressure(const QByteArray& bytes)
{
    Pressure result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        if (parts.size() < 5 || (parts[0] != "some"_s && parts[0] != "full"_s)) {
            continue;
        }
        const auto value = [&parts](qsizetype index) { return parts[index].section(QLatin1Char('='), 1); };
        const Pressure::Line entry{value(1).toDouble(), value(2).toDouble(), value(3).toDouble(), text::number(value(4))};
        (parts[0] == "some"_s ? result.some : result.full) = entry;
        result.available = true;
    }
    return result;
}

LoadAverage loadAverage(const QByteArray& bytes)
{
    const auto parts = text::words(text::decode(bytes));
    return {parts.value(0).toDouble(), parts.value(1).toDouble(), parts.value(2).toDouble(),
            text::number(parts.value(3).section(QLatin1Char('/'), 1))};
}

QList<RunQueueStat> schedstat(const QByteArray& bytes)
{
    QList<RunQueueStat> result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        // cpuN yld_count 0 sched_count sched_goidle ttwu_count ttwu_local cpu_time run_delay pcount
        if (parts.size() >= 10 && parts[0].startsWith("cpu"_s)) {
            result.append({parts[0].mid(3).toInt(), text::number(parts[7]), text::number(parts[8]), text::number(parts[9])});
        }
    }
    return result;
}

QList<DiskStat> diskstats(const QByteArray& bytes)
{
    QList<DiskStat> result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        if (parts.size() < 14) {
            continue;
        }
        const auto field = [&parts](qsizetype index) { return text::number(parts.value(index)); };
        result.append({parts[2], field(3), field(5), field(6), field(7), field(9), field(10), field(11), field(12),
                       field(13), field(14), field(18)});
    }
    return result;
}

QList<InterfaceStat> netDev(const QByteArray& bytes)
{
    QList<InterfaceStat> result;
    for (const auto& line : text::lines(bytes)) {
        const auto separator = line.lastIndexOf(QLatin1Char(':'));
        if (separator < 0) {
            continue; // The two header lines use "|".
        }
        const auto parts = text::words(line.mid(separator + 1));
        if (parts.size() < 16) {
            continue;
        }
        const auto field = [&parts](qsizetype index) { return text::number(parts[index]); };
        InterfaceStat entry;
        entry.name = line.left(separator).trimmed();
        entry.rxBytes = field(0), entry.rxPackets = field(1), entry.rxErrors = field(2), entry.rxDropped = field(3);
        entry.txBytes = field(8), entry.txPackets = field(9), entry.txErrors = field(10), entry.txDropped = field(11);
        result.append(entry);
    }
    return result;
}

SoftnetStat softnet(const QByteArray& bytes)
{
    SoftnetStat result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        result.processed += parts.value(0).toULongLong(nullptr, 16);
        result.dropped += parts.value(1).toULongLong(nullptr, 16);
        result.squeezed += parts.value(2).toULongLong(nullptr, 16);
    }
    return result;
}

Counters protocolCounters(const QByteArray& bytes)
{
    Counters result;
    const auto content = text::lines(bytes);
    for (qsizetype i = 0; i + 1 < content.size(); i += 2) {
        const auto names = text::words(content[i]);
        const auto values = text::words(content[i + 1]);
        if (names.isEmpty() || values.isEmpty() || names[0] != values[0]) {
            continue;
        }
        const auto prefix = names[0].chopped(1) + QLatin1Char('.');
        for (qsizetype column = 1; column < std::min(names.size(), values.size()); ++column) {
            result.insert(prefix + names[column], text::number(values[column]));
        }
    }
    return result;
}

QList<GpuStat> nvidiaSmi(const QByteArray& bytes)
{
    QList<GpuStat> result;
    for (const auto& line : text::lines(bytes)) {
        const auto fields = line.split(QLatin1Char(','));
        if (fields.size() < 8) {
            continue;
        }
        const auto value = [&fields](qsizetype index, double missing) {
            bool valid = false;
            const double parsed = fields[index].trimmed().toDouble(&valid); // "[N/A]" is not numeric.
            return valid ? parsed : missing;
        };
        GpuStat gpu;
        gpu.name = fields[0].trimmed();
        gpu.driver = "nvidia"_s;
        gpu.utilization = value(1, -1);
        gpu.memoryUsed = static_cast<quint64>(value(2, 0)) << 20U;
        gpu.memoryTotal = static_cast<quint64>(value(3, 0)) << 20U;
        gpu.celsius = value(4, -1);
        gpu.watts = value(5, -1);
        gpu.clockMhz = static_cast<quint64>(value(6, 0));
        gpu.maximumClockMhz = static_cast<quint64>(value(7, 0));
        result.append(gpu);
    }
    return result;
}

double BuddyZone::unusable(int order) const
{
    double total = 0, usable = 0;
    for (qsizetype i = 0; i < free.size(); ++i) {
        const double pages = static_cast<double>(free[i]) * static_cast<double>(1ULL << i);
        total += pages;
        usable += i >= order ? pages : 0;
    }
    return total > 0 ? (total - usable) / total : 0;
}

QList<BuddyZone> buddyInfo(const QByteArray& bytes)
{
    QList<BuddyZone> result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line); // Node 0, zone Normal 1 2 3 ...
        if (parts.size() < 5 || parts[0] != "Node"_s) {
            continue;
        }
        BuddyZone zone{parts[1].chopped(1).toInt(), parts[3], {}};
        for (const auto& count : parts.mid(4)) {
            zone.free.append(text::number(count));
        }
        result.append(zone);
    }
    return result;
}

quint64 InterruptLine::total() const
{
    return std::accumulate(perCpu.begin(), perCpu.end(), quint64{0});
}

QList<InterruptLine> interrupts(const QByteArray& bytes)
{
    QList<InterruptLine> result;
    const auto content = text::lines(bytes);
    if (content.isEmpty()) {
        return result;
    }
    const auto cpus = text::words(content.first()).size();
    for (const auto& line : content.mid(1)) {
        const auto separator = line.indexOf(QLatin1Char(':'));
        if (separator < 0) {
            continue;
        }
        InterruptLine entry;
        entry.id = line.left(separator).trimmed();
        const auto parts = text::words(line.mid(separator + 1));
        qsizetype column = 0;
        for (; column < std::min(cpus, parts.size()); ++column) {
            bool valid = false;
            const auto count = parts[column].toULongLong(&valid);
            if (!valid) {
                break; // ERR and MIS have a single column.
            }
            entry.perCpu.append(count);
        }
        entry.description = parts.mid(column).join(QLatin1Char(' '));
        result.append(entry);
    }
    return result;
}

QList<SlabCache> slabInfo(const QByteArray& bytes)
{
    QList<SlabCache> result;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line);
        if (parts.size() > 5 && !line.startsWith(QLatin1Char('#')) && parts[0] != "slabinfo"_s) {
            result.append({parts[0], text::number(parts[1]), text::number(parts[2]), text::number(parts[3])});
        }
    }
    return result;
}

} // namespace lke::parse
