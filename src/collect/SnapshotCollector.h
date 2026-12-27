/// @file SnapshotCollector.h
/// Reads every counter of a Snapshot, and derives rates from two of them.
#pragma once

#include "collect/Metrics.h"
#include "core/ProcessRunner.h"

namespace lke {

/// Facade over the individual counter files.
class SnapshotCollector
{
public:
    SnapshotCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner);

    /// Reads the counters. Expensive and slow-moving sources (GPU tools, sensors) are
    /// refreshed once every few calls and repeated in between.
    [[nodiscard]] Snapshot collect();

private:
    void collectNetwork(Snapshot& snapshot) const;
    void collectFrequencies(Snapshot& snapshot) const;
    [[nodiscard]] QList<SensorReading> sensors() const;
    [[nodiscard]] QList<GpuStat> gpus() const;

    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
    quint64 m_calls{0};
    QList<GpuStat> m_gpus;
    QList<SensorReading> m_sensors;
};

struct CpuShare { double busy{0}, user{0}, system{0}, ioWait{0}, irq{0}, softIrq{0}, steal{0}; };
struct DiskRate { QString name; double readBytes{0}, writeBytes{0}, readOps{0}, writeOps{0}, awaitMs{0}, queue{0}, utilization{0}; };
struct InterfaceRate { QString name; double rxBytes{0}, txBytes{0}, drops{0}, errors{0}, utilization{-1}; };
struct RunQueueRate { int cpu{0}; double busy{0}, waitMsPerSecond{0}, slicesPerSecond{0}; };

/// Rates per second between two snapshots.
struct Rates
{
    bool valid{false}; ///< False for the first sample.
    double seconds{0};
    CpuShare cpu;
    QList<CpuShare> cpus;
    double contextSwitches{0}, forks{0}, interrupts{0}, softIrqs{0};
    double pageFaults{0}, majorFaults{0}, swapInBytes{0}, swapOutBytes{0}, compactStalls{0}, directScans{0}, oomKills{0};
    double tcpSegments{0}, tcpRetransmitPercent{0}, listenOverflows{0}, softnetDrops{0}, softnetSqueezes{0};
    double throttleEvents{0};
    double memoryUsedPercent{0}, swapUsedPercent{0};
    QList<DiskRate> disks;
    QList<InterfaceRate> interfaces;
    QList<RunQueueRate> runQueues;
    QList<double> gpuUtilization; ///< Parallel to Snapshot::gpus, -1 when unknown.
};

/// Pure function: a counter that goes backwards (reset, hot-plug) counts as zero.
[[nodiscard]] Rates deriveRates(const Snapshot& previous, const Snapshot& current);

/// True for a disk that is not a partition nor a virtual loop or RAM device.
[[nodiscard]] bool isPhysicalDisk(const IFileSystem& files, const QString& name);

} // namespace lke
