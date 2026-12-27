/// @file TaskControl.h
/// Scheduling attributes of a process: policy, priority and processors.
#pragma once

#include "collect/ProcessCollector.h"
#include "core/Result.h"

#include <QJsonObject>

namespace lke {

struct TaskSettings
{
    int pid{0};
    quint64 startTicks{0}; ///< Identifies the process: a PID can be given to another one.
    SchedPolicy policy{SchedPolicy::Other};
    int nice{0};
    int priority{0};       ///< 1 to 99, for SCHED_FIFO and SCHED_RR.
    quint64 runtimeNs{0}, deadlineNs{0}, periodNs{0}; ///< SCHED_DEADLINE.
    QList<int> affinity;   ///< Empty: unchanged.
    bool allThreads{true};
};
[[nodiscard]] QJsonObject toJson(const TaskSettings& settings);
[[nodiscard]] TaskSettings taskSettingsFromJson(const QJsonObject& json);
/// Checks the bounds of sched(7) before anything is changed.
[[nodiscard]] Status validate(const TaskSettings& settings);

class ITaskControl
{
public:
    virtual ~ITaskControl() = default;
    [[nodiscard]] virtual Status apply(const TaskSettings& settings) = 0;
};

/// Uses sched_setattr(2) and sched_setaffinity(2). Works without privilege for the changes
/// that the kernel allows, such as a higher nice value.
class LinuxTaskControl final : public ITaskControl
{
public:
    explicit LinuxTaskControl(std::shared_ptr<const IFileSystem> files) : m_files(std::move(files)) {}
    [[nodiscard]] Status apply(const TaskSettings& settings) override;

private:
    std::shared_ptr<const IFileSystem> m_files;
};

} // namespace lke
