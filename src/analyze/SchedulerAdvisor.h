/// @file SchedulerAdvisor.h
/// Detection of scheduling bottlenecks for one kind of use, with corrections.
///
/// The bottleneck engine looks at resources. This advisor looks at tasks: who waits, who
/// disturbs whom, and which policy, priority or processor would solve it.
#pragma once

#include "analyze/Bottlenecks.h"
#include "analyze/Readiness.h"
#include "collect/ProcessCollector.h"
#include "tuning/TaskControl.h"

namespace lke {

struct SchedulerAdvice
{
    QString id, title, evidence, explanation;
    Severity severity{Severity::Information};
    QList<TaskSettings> tasks;     ///< Changes of processes, or empty.
    QList<TuningChange> changes;   ///< Changes of settings, or empty.
    [[nodiscard]] bool hasFix() const { return !tasks.isEmpty() || !changes.isEmpty(); }
};

/// CPUs of the machine by role.
struct CpuLayout
{
    QList<int> online, isolated, performance, efficient;
    [[nodiscard]] static CpuLayout read(const IFileSystem& files);
    [[nodiscard]] QList<int> housekeeping() const; ///< Online and not isolated.
};

/// State of the extensible scheduler class (Linux 6.12 and later).
struct ExtensibleScheduler { bool supported{false}, enabled{false}; QString name; };
[[nodiscard]] ExtensibleScheduler readExtensibleScheduler(const IFileSystem& files);

struct AdvisorInput
{
    Workload workload{Workload::Gaming};
    const QList<ProcessInfo>& processes;
    const Snapshot& snapshot;
    const Rates& rates;
    int focus{0};                    ///< Process that must be fast: a game, a control loop. 0 for none.
    QList<ProcessInfo> focusThreads; ///< Threads of this process, with their rates when known.
};

class SchedulerAdvisor
{
public:
    explicit SchedulerAdvisor(std::shared_ptr<const IFileSystem> files) : m_files(std::move(files)) {}
    /// The most severe advice first.
    [[nodiscard]] QList<SchedulerAdvice> advise(const AdvisorInput& input) const;

private:
    using List = QList<SchedulerAdvice>;
    void realTimeTasks(const AdvisorInput& input, const CpuLayout& layout, List& list) const;
    void isolatedProcessors(const CpuLayout& layout, const AdvisorInput& input, List& list) const;
    void focusedProcess(const AdvisorInput& input, const CpuLayout& layout, List& list) const;
    void competitors(const AdvisorInput& input, List& list) const;
    void schedulerClass(const AdvisorInput& input, List& list) const;

    std::shared_ptr<const IFileSystem> m_files;
};

[[nodiscard]] QString workloadName(Workload workload);

} // namespace lke
