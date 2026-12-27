/// @file ProcessCollector.h
/// Processes, threads and their scheduling state.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

#include <QHash>

#include <memory>

namespace lke {

/// Scheduling policies of sched(7), with their kernel values.
enum class SchedPolicy { Other = 0, Fifo = 1, RoundRobin = 2, Batch = 3, Idle = 5, Deadline = 6, Ext = 7 };

[[nodiscard]] QString policyName(SchedPolicy policy); ///< "SCHED_FIFO"
[[nodiscard]] bool isRealTime(SchedPolicy policy);

struct ProcessInfo
{
    int pid{0}, parent{0}, threads{1};
    QString name, commandLine, user;
    QChar state{QLatin1Char('?')};
    bool kernelThread{false};
    SchedPolicy policy{SchedPolicy::Other};
    int priority{0}, nice{0}, realTimePriority{0}, processor{0};
    quint64 ticks{0}, startTicks{0}, minorFaults{0}, majorFaults{0};
    quint64 virtualBytes{0}, residentBytes{0}, swapBytes{0};
    quint64 voluntarySwitches{0}, involuntarySwitches{0}, runDelayNs{0};
    QList<int> affinity;
    // Derived from the previous collection.
    double cpuPercent{0}; ///< 100 is one processor.
    double switchesPerSecond{0}, waitMsPerSecond{0};
};

namespace parse {
/// Parses /proc/PID/stat. The name can contain spaces and parentheses.
[[nodiscard]] Result<ProcessInfo> processStat(const QByteArray& bytes, quint64 pageSize);
/// Adds the fields of /proc/PID/status.
void processStatus(const QByteArray& bytes, ProcessInfo& process);
} // namespace parse

class ProcessCollector
{
public:
    explicit ProcessCollector(std::shared_ptr<const IFileSystem> files);

    /// Every process, with rates computed since the previous call.
    [[nodiscard]] QList<ProcessInfo> collect();
    /// Threads of a process, with rates since the previous call. Use one collector for each
    /// followed process, separate from the one of collect().
    [[nodiscard]] QList<ProcessInfo> collectThreads(int pid);
    /// Threads of a process. The rates are not computed.
    [[nodiscard]] QList<ProcessInfo> threads(int pid) const;
    [[nodiscard]] Result<ProcessInfo> process(int pid) const;

private:
    struct Previous { quint64 startTicks, ticks, switches, runDelayNs; };

    /// Computes the rates of the tasks, and remembers their counters.
    void deriveTaskRates(QList<ProcessInfo>& tasks);
    [[nodiscard]] Result<ProcessInfo> readTask(const QString& directory) const;

    std::shared_ptr<const IFileSystem> m_files;
    QHash<int, Previous> m_previous;
    qint64 m_previousMs{0};
    quint64 m_pageSize;
    double m_ticksPerSecond;
    mutable QHash<quint32, QString> m_users;
};

/// Counts by policy and by state, for the synthesis of the scheduler.
struct TaskSummary
{
    int processes{0}, threads{0}, kernelThreads{0}, running{0}, uninterruptible{0}, stopped{0}, zombies{0};
    QHash<SchedPolicy, int> byPolicy;
};
[[nodiscard]] TaskSummary summarize(const QList<ProcessInfo>& processes);

} // namespace lke
