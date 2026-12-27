#include "tuning/TaskControl.h"

#include <algorithm>
#include <cerrno>
#include <cstring>
#include <sched.h>
#include <sys/syscall.h>
#include <unistd.h>

namespace lke {
namespace {

/// Kernel ABI of sched_setattr(2), which the C library only wraps since version 2.41.
struct SchedAttributes
{
    quint32 size, policy;
    quint64 flags;
    qint32 nice;
    quint32 priority;
    quint64 runtime, deadline, period;
};
static_assert(sizeof(SchedAttributes) == 48);

} // namespace

QJsonObject toJson(const TaskSettings& s)
{
    return {{"pid"_s, s.pid}, {"start"_s, QString::number(s.startTicks)}, {"policy"_s, static_cast<int>(s.policy)}, {"nice"_s, s.nice}, {"priority"_s, s.priority},
            {"runtime"_s, static_cast<qint64>(s.runtimeNs)}, {"deadline"_s, static_cast<qint64>(s.deadlineNs)}, {"period"_s, static_cast<qint64>(s.periodNs)},
            {"affinity"_s, text::formatCpuList(s.affinity)}, {"allThreads"_s, s.allThreads}};
}

TaskSettings taskSettingsFromJson(const QJsonObject& o)
{
    TaskSettings s;
    s.pid = o["pid"_s].toInt();
    s.startTicks = text::number(o["start"_s].toString());
    s.policy = static_cast<SchedPolicy>(o["policy"_s].toInt(-1));
    s.nice = o["nice"_s].toInt();
    s.priority = o["priority"_s].toInt();
    s.runtimeNs = static_cast<quint64>(std::max(0.0, o["runtime"_s].toDouble()));
    s.deadlineNs = static_cast<quint64>(std::max(0.0, o["deadline"_s].toDouble()));
    s.periodNs = static_cast<quint64>(std::max(0.0, o["period"_s].toDouble()));
    s.affinity = text::cpuList(o["affinity"_s].toString());
    s.allThreads = o["allThreads"_s].toBool(true);
    return s;
}

Status validate(const TaskSettings& s)
{
    if (s.pid < 1 || s.startTicks == 0) {
        return fail(ErrorCode::InvalidArgument, Tr::tr("The process is not identified."));
    }
    switch (s.policy) {
    case SchedPolicy::Other:
    case SchedPolicy::Batch:
    case SchedPolicy::Idle:
        if (s.nice < -20 || s.nice > 19) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("The nice value must be between -20 and 19."));
        }
        return {};
    case SchedPolicy::Fifo:
    case SchedPolicy::RoundRobin:
        if (s.priority < 1 || s.priority > 99) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("The real-time priority must be between 1 and 99."));
        }
        return {};
    case SchedPolicy::Deadline:
        if (s.runtimeNs < 1024 || s.runtimeNs > s.deadlineNs || s.deadlineNs > s.periodNs) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period."));
        }
        if (s.allThreads) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("SCHED_DEADLINE applies to a single thread."));
        }
        if (!s.affinity.isEmpty()) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("The kernel does not accept an affinity with SCHED_DEADLINE."));
        }
        return {};
    case SchedPolicy::Ext: break;
    }
    return fail(ErrorCode::InvalidArgument, Tr::tr("This scheduling policy cannot be selected."));
}

Status LinuxTaskControl::apply(const TaskSettings& settings)
{
    if (const auto status = validate(settings); !status) {
        return status;
    }
    const ProcessCollector collector(m_files);
    const auto process = collector.process(settings.pid);
    if (!process || process->startTicks != settings.startTicks) {
        return fail(ErrorCode::NotFound, Tr::tr("The process %1 does not exist anymore.").arg(settings.pid));
    }
    QList<int> tasks{settings.pid};
    if (settings.allThreads) {
        tasks.clear();
        for (const auto& thread : collector.threads(settings.pid)) {
            tasks.append(thread.pid);
        }
    }
    const bool realTime = isRealTime(settings.policy);
    SchedAttributes attributes{sizeof(SchedAttributes), static_cast<quint32>(settings.policy), 0, realTime ? 0 : settings.nice,
                               settings.policy == SchedPolicy::Fifo || settings.policy == SchedPolicy::RoundRobin ? static_cast<quint32>(settings.priority) : 0U,
                               settings.runtimeNs, settings.deadlineNs, settings.periodNs};
    for (const int task : std::as_const(tasks)) {
        if (!settings.affinity.isEmpty()) {
            const auto cpus = settings.affinity.last() + 1;
            auto* set = CPU_ALLOC(static_cast<size_t>(cpus));
            const auto size = CPU_ALLOC_SIZE(static_cast<size_t>(cpus));
            CPU_ZERO_S(size, set);
            for (const int cpu : settings.affinity) {
                CPU_SET_S(static_cast<size_t>(cpu), size, set);
            }
            const int result = ::sched_setaffinity(task, size, set);
            const int code = errno;
            CPU_FREE(set);
            if (result != 0 && code != ESRCH) {
                return fail(code == EPERM ? ErrorCode::Denied : ErrorCode::InvalidArgument, Tr::tr("The processors of the task %1 could not be changed: %2").arg(task).arg(QString::fromLocal8Bit(std::strerror(code))));
            }
        }
        if (::syscall(SYS_sched_setattr, task, &attributes, 0U) != 0 && errno != ESRCH) {
            const int code = errno;
            return fail(code == EPERM ? ErrorCode::Denied : ErrorCode::InvalidArgument, Tr::tr("The policy of the task %1 could not be changed: %2").arg(task).arg(QString::fromLocal8Bit(std::strerror(code))));
        }
    }
    return {};
}

} // namespace lke
