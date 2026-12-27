/// @file Metrics.h
/// Raw kernel counters of one sampling instant, and the pure functions that parse them.
///
/// Parsers never fail: a missing line gives an empty value, because the available
/// counters depend on the version and on the configuration of the kernel.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

#include <QDateTime>
#include <QMetaType>

#include <array>
#include <memory>

namespace lke {

/// One "cpu" line of /proc/stat, in clock ticks.
struct CpuTimes
{
    quint64 user{0}, nice{0}, system{0}, idle{0}, ioWait{0}, irq{0}, softIrq{0}, steal{0};

    /// guest and guest_nice are already included in user and nice by the kernel.
    [[nodiscard]] quint64 total() const { return user + nice + system + idle + ioWait + irq + softIrq + steal; }
    [[nodiscard]] quint64 busy() const { return total() - idle - ioWait; }
};

struct KernelStat
{
    CpuTimes total;
    QList<CpuTimes> cpus; ///< Online processors, in the order of the file.
    QList<int> cpuIds;    ///< Kernel number of each entry of `cpus`.
    quint64 contextSwitches{0}, forks{0}, interrupts{0}, softIrqs{0}, bootTime{0};
    quint64 running{0}, blocked{0};
};

/// Pressure Stall Information. "full" is not reported for the CPU by old kernels.
struct Pressure
{
    struct Line { double avg10{0}, avg60{0}, avg300{0}; quint64 totalUs{0}; };
    bool available{false};
    Line some, full;
};

struct LoadAverage { double one{0}, five{0}, fifteen{0}; quint64 tasks{0}; };

/// Run queue counters of /proc/schedstat.
struct RunQueueStat { int cpu{0}; quint64 runNs{0}, waitNs{0}, slices{0}; };

struct DiskStat
{
    QString name;
    quint64 reads{0}, readSectors{0}, readMs{0}, writes{0}, writeSectors{0}, writeMs{0};
    quint64 inFlight{0}, busyMs{0}, weightedMs{0}, discards{0}, flushes{0};
};

struct InterfaceStat
{
    QString name;
    quint64 rxBytes{0}, rxPackets{0}, rxErrors{0}, rxDropped{0};
    quint64 txBytes{0}, txPackets{0}, txErrors{0}, txDropped{0};
    quint64 speedMbps{0}; ///< 0 when unknown, which is normal for wireless and virtual links.
    bool up{false};
};

/// Totals of /proc/net/softnet_stat over the processors.
struct SoftnetStat { quint64 processed{0}, dropped{0}, squeezed{0}; };

struct SensorReading { QString chip, label; double celsius{0}, critical{0}; };

struct CpuFrequency { int cpu{0}; quint64 currentKhz{0}, minimumKhz{0}, maximumKhz{0}; QString governor, preference; };

struct GpuStat
{
    QString name, driver;
    double utilization{-1};      ///< Percent, or -1 when the driver does not report it.
    double celsius{-1}, watts{-1};
    quint64 memoryUsed{0}, memoryTotal{0};
    quint64 clockMhz{0}, maximumClockMhz{0};
    quint64 idleResidencyMs{0};  ///< Intel RC6 counter, from which the load is derived.
    bool usesResidency{false};
    bool suspended{false};       ///< Runtime power management switched the device off.
};

struct Snapshot
{
    QDateTime time;
    qint64 monotonicMs{0};
    double uptime{0};
    KernelStat stat;
    LoadAverage load;
    Counters memory;  ///< /proc/meminfo, in bytes.
    Counters vm;      ///< /proc/vmstat.
    Counters protocols; ///< /proc/net/snmp and netstat, "Tcp.RetransSegs".
    Pressure cpuPressure, memoryPressure, ioPressure;
    QList<RunQueueStat> runQueues;
    QList<DiskStat> disks;
    QList<InterfaceStat> interfaces;
    SoftnetStat softnet;
    QList<SensorReading> sensors;
    QList<CpuFrequency> frequencies;
    QList<GpuStat> gpus;
    quint64 throttleEvents{0};
    quint64 openFiles{0}, maximumFiles{0};
    quint64 conntrackCount{0}, conntrackMaximum{0};
};

namespace parse {
[[nodiscard]] KernelStat kernelStat(const QByteArray& bytes);
[[nodiscard]] Pressure pressure(const QByteArray& bytes);
[[nodiscard]] LoadAverage loadAverage(const QByteArray& bytes);
[[nodiscard]] QList<RunQueueStat> schedstat(const QByteArray& bytes);
[[nodiscard]] QList<DiskStat> diskstats(const QByteArray& bytes);
[[nodiscard]] QList<InterfaceStat> netDev(const QByteArray& bytes);
[[nodiscard]] SoftnetStat softnet(const QByteArray& bytes);
/// Pairs the header and value lines of /proc/net/snmp and /proc/net/netstat.
[[nodiscard]] Counters protocolCounters(const QByteArray& bytes);
/// Output of nvidia-smi --query-gpu=... --format=csv,noheader,nounits.
[[nodiscard]] QList<GpuStat> nvidiaSmi(const QByteArray& bytes);

/// Free blocks per order of one memory zone (/proc/buddyinfo).
struct BuddyZone
{
    int node{0};
    QString zone;
    QList<quint64> free;

    /// Share of the free memory that cannot serve an allocation of `order`, 0 to 1.
    [[nodiscard]] double unusable(int order) const;
};
[[nodiscard]] QList<BuddyZone> buddyInfo(const QByteArray& bytes);

/// One line of /proc/interrupts or /proc/softirqs.
struct InterruptLine
{
    QString id, description;
    QList<quint64> perCpu;
    [[nodiscard]] quint64 total() const;
};
[[nodiscard]] QList<InterruptLine> interrupts(const QByteArray& bytes);

struct SlabCache { QString name; quint64 active{0}, total{0}, objectSize{0}; };
[[nodiscard]] QList<SlabCache> slabInfo(const QByteArray& bytes);
} // namespace parse

} // namespace lke
