#include "collect/ProcessCollector.h"

#include <pwd.h>
#include <sched.h>
#include <unistd.h>

#include <ctime>

namespace lke {

QString policyName(SchedPolicy policy)
{
    switch (policy) {
    case SchedPolicy::Other: return "SCHED_OTHER"_s;
    case SchedPolicy::Fifo: return "SCHED_FIFO"_s;
    case SchedPolicy::RoundRobin: return "SCHED_RR"_s;
    case SchedPolicy::Batch: return "SCHED_BATCH"_s;
    case SchedPolicy::Idle: return "SCHED_IDLE"_s;
    case SchedPolicy::Deadline: return "SCHED_DEADLINE"_s;
    case SchedPolicy::Ext: return "SCHED_EXT"_s;
    }
    return "?"_s;
}

bool isRealTime(SchedPolicy policy)
{
    return policy == SchedPolicy::Fifo || policy == SchedPolicy::RoundRobin || policy == SchedPolicy::Deadline;
}

namespace parse {

Result<ProcessInfo> processStat(const QByteArray& bytes, quint64 pageSize)
{
    const auto open = bytes.indexOf('('), close = bytes.lastIndexOf(')');
    if (open < 1 || close < open) {
        return fail(ErrorCode::Format, "Malformed process status."_s);
    }
    // Fields are numbered as in proc(5): the state is the third one.
    const auto fields = text::words(QString::fromUtf8(bytes.mid(close + 1)));
    if (fields.size() < 39) {
        return fail(ErrorCode::Format, "Truncated process status."_s);
    }
    const auto field = [&fields](int number) { return fields.value(number - 3); };
    constexpr quint64 kKernelThreadFlag = 0x00200000; // PF_KTHREAD
    ProcessInfo result;
    result.pid = bytes.left(open).trimmed().toInt();
    result.name = QString::fromUtf8(bytes.mid(open + 1, close - open - 1));
    result.state = field(3).at(0);
    result.parent = field(4).toInt();
    result.kernelThread = (text::number(field(9)) & kKernelThreadFlag) != 0;
    result.minorFaults = text::number(field(10));
    result.majorFaults = text::number(field(12));
    result.ticks = text::number(field(14)) + text::number(field(15));
    result.priority = field(18).toInt();
    result.nice = field(19).toInt();
    result.threads = field(20).toInt();
    result.startTicks = text::number(field(22));
    result.virtualBytes = text::number(field(23));
    result.residentBytes = text::number(field(24)) * pageSize;
    result.processor = field(39).toInt();
    result.realTimePriority = field(40).toInt();
    result.policy = static_cast<SchedPolicy>(field(41).toInt());
    return result;
}

void processStatus(const QByteArray& bytes, ProcessInfo& process)
{
    for (const auto& line : text::lines(bytes)) {
        const auto name = line.section(QLatin1Char(':'), 0, 0);
        const auto value = line.section(QLatin1Char(':'), 1).trimmed();
        if (name == "VmSwap"_s) {
            process.swapBytes = text::number(value.section(QLatin1Char(' '), 0, 0)) * 1024;
        } else if (name == "voluntary_ctxt_switches"_s) {
            process.voluntarySwitches = text::number(value);
        } else if (name == "nonvoluntary_ctxt_switches"_s) {
            process.involuntarySwitches = text::number(value);
        } else if (name == "Cpus_allowed_list"_s) {
            process.affinity = text::cpuList(value);
        }
    }
}

} // namespace parse

ProcessCollector::ProcessCollector(std::shared_ptr<const IFileSystem> files)
    : m_files(std::move(files)), m_pageSize(static_cast<quint64>(::sysconf(_SC_PAGESIZE))),
      m_ticksPerSecond(static_cast<double>(::sysconf(_SC_CLK_TCK)))
{
}

Result<ProcessInfo> ProcessCollector::readTask(const QString& directory) const
{
    const auto stat = m_files->read(directory + "/stat"_s);
    if (!stat) {
        return std::unexpected(stat.error());
    }
    auto result = parse::processStat(*stat, m_pageSize);
    if (!result) {
        return result;
    }
    parse::processStatus(m_files->read(directory + "/status"_s).value_or(QByteArray()), *result);
    const auto schedstat = text::words(m_files->text(directory + "/schedstat"_s));
    result->runDelayNs = text::number(schedstat.value(1));
    return result;
}

Result<ProcessInfo> ProcessCollector::process(int pid) const
{
    const auto directory = "/proc/%1"_s.arg(pid);
    auto result = readTask(directory);
    if (!result) {
        return result;
    }
    auto command = m_files->read(directory + "/cmdline"_s, 8192).value_or(QByteArray());
    command.replace('\0', ' ');
    result->commandLine = text::decode(command);
    if (const auto status = m_files->status(directory)) {
        auto& user = m_users[status->uid];
        if (user.isEmpty()) {
            const auto* account = ::getpwuid(status->uid); // Collectors run in one thread each.
            user = account ? QString::fromLocal8Bit(account->pw_name) : QString::number(status->uid);
        }
        result->user = user;
    }
    return result;
}

void ProcessCollector::deriveTaskRates(QList<ProcessInfo>& tasks)
{
    timespec now{};
    ::clock_gettime(CLOCK_MONOTONIC, &now);
    const qint64 milliseconds = qint64{now.tv_sec} * 1000 + now.tv_nsec / 1'000'000;
    const double seconds = m_previousMs > 0 ? static_cast<double>(milliseconds - m_previousMs) / 1000.0 : 0;
    QHash<int, Previous> current;
    for (auto& task : tasks) {
        const auto switches = task.voluntarySwitches + task.involuntarySwitches;
        const auto old = m_previous.constFind(task.pid);
        // The start time detects a PID that was given to another process.
        if (seconds > 0 && old != m_previous.constEnd() && old->startTicks == task.startTicks) {
            const auto rate = [seconds](quint64 before, quint64 after) { return after > before ? static_cast<double>(after - before) / seconds : 0.0; };
            task.cpuPercent = 100.0 * rate(old->ticks, task.ticks) / m_ticksPerSecond;
            task.switchesPerSecond = rate(old->switches, switches);
            task.waitMsPerSecond = rate(old->runDelayNs, task.runDelayNs) / 1e6;
        }
        current.insert(task.pid, {task.startTicks, task.ticks, switches, task.runDelayNs});
    }
    m_previous = std::move(current);
    m_previousMs = milliseconds;
}

QList<ProcessInfo> ProcessCollector::collect()
{
    QList<ProcessInfo> result;
    for (const auto& name : m_files->list("/proc"_s)) {
        bool numeric = false;
        const int pid = name.toInt(&numeric);
        if (auto info = numeric ? process(pid) : Result<ProcessInfo>(fail(ErrorCode::NotFound, {}))) {
            result.append(std::move(*info)); // A process can exit meanwhile.
        }
    }
    deriveTaskRates(result);
    return result;
}

QList<ProcessInfo> ProcessCollector::collectThreads(int pid)
{
    auto result = threads(pid);
    deriveTaskRates(result);
    return result;
}

QList<ProcessInfo> ProcessCollector::threads(int pid) const
{
    QList<ProcessInfo> result;
    const auto directory = "/proc/%1/task"_s.arg(pid);
    for (const auto& name : m_files->list(directory)) {
        if (auto info = readTask(directory + QLatin1Char('/') + name)) {
            result.append(std::move(*info));
        }
    }
    return result;
}

TaskSummary summarize(const QList<ProcessInfo>& processes)
{
    TaskSummary result;
    for (const auto& process : processes) {
        ++result.processes;
        result.threads += process.threads;
        result.kernelThreads += process.kernelThread ? 1 : 0;
        ++result.byPolicy[process.policy];
        switch (process.state.toLatin1()) {
        case 'R': ++result.running; break;
        case 'D': ++result.uninterruptible; break;
        case 'T':
        case 't': ++result.stopped; break;
        case 'Z': ++result.zombies; break;
        default: break;
        }
    }
    return result;
}

} // namespace lke
