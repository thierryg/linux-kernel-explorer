/// @file SchedulerBenchmark.h
/// Compares process schedulers and I/O schedulers on the real hardware.
///
/// A trial applies some settings, measures, then undoes them, even after a failure. The
/// privileged part is injected, so the comparison itself needs no privilege.
#pragma once

#include "analyze/Readiness.h"
#include "collect/ProcessCollector.h"

#include <atomic>
#include <functional>

namespace lke {

struct TrialMetric
{
    enum class Kind { Latency, TailLatency, LoadedLatency, Throughput, Bandwidth };
    Kind kind{Kind::Latency};
    double value{0}; ///< Microseconds, operations per second or bytes per second.
    [[nodiscard]] bool lowerIsBetter() const { return kind == Kind::Latency || kind == Kind::TailLatency || kind == Kind::LoadedLatency; }
    [[nodiscard]] QString text() const;
};
[[nodiscard]] QString metricName(TrialMetric::Kind kind);

struct Trial
{
    QString name;
    bool current{false};          ///< The configuration in use before the comparison.
    QList<TuningChange> changes;  ///< Empty for the current configuration.
    SchedPolicy policy{SchedPolicy::Other}; ///< Policy of the measured thread.
    int priority{0};
};

struct TrialResult
{
    Trial trial;
    QList<TrialMetric> metrics;
    QString error; ///< Why the trial could not be measured.
};

/// Changes and restores the settings. Implemented with the privileged helper.
struct TrialEnvironment
{
    std::function<Result<QString>(const QList<TuningChange>&)> apply; ///< Returns the identifier of the transaction.
    std::function<Status(const QString&)> undo;
};

using Measurement = std::function<Result<QList<TrialMetric>>(const Trial&)>;

/// Runs every trial. Stops with an error when the original settings cannot be restored.
[[nodiscard]] Result<QList<TrialResult>> runTrials(const QList<Trial>& trials, const TrialEnvironment& environment, const Measurement& measure,
                                                   const std::function<void(int)>& progress, const std::atomic_bool& cancelled);

struct TrialRanking { QString best; double gainPercent{0}; bool significant{false}; QList<double> scores; };
/// One sentence for the user: which configuration to keep, and why.
[[nodiscard]] QString conclusion(const QList<TrialResult>& results, const TrialRanking& ranking);
/// Weighs the metrics for a workload. A gain below 10 % is within the noise of a short test.
[[nodiscard]] TrialRanking rankTrials(const QList<TrialResult>& results, Workload workload);

/// Physical disks below a directory, through partitions, LVM, RAID and encryption.
[[nodiscard]] QStringList disksOf(const IFileSystem& files, const QString& directory);
[[nodiscard]] QList<Trial> ioTrials(const IFileSystem& files, const QString& disk);
/// Policies, preemption models, time slices and governors that exist on this machine.
[[nodiscard]] QList<Trial> processTrials(const IFileSystem& files);

/// Direct I/O on a temporary file: random reads, the same reads during writes, sequential writes.
[[nodiscard]] Result<QList<TrialMetric>> measureIo(const QString& directory, int millisecondsPerTest, const std::atomic_bool& cancelled);
/// Wake-up delays of a thread while every processor is busy, and the work done meanwhile.
[[nodiscard]] Result<QList<TrialMetric>> measureScheduling(const Trial& trial, int milliseconds, const std::atomic_bool& cancelled);

} // namespace lke
