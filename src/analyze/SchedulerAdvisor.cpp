#include "analyze/SchedulerAdvisor.h"

#include <algorithm>

namespace lke {
namespace {

TaskSettings settingsOf(const ProcessInfo& process)
{
    TaskSettings settings;
    settings.pid = process.pid;
    settings.startTicks = process.startTicks;
    settings.policy = process.policy;
    settings.nice = process.nice;
    settings.priority = process.realTimePriority;
    return settings;
}

QList<int> intersection(const QList<int>& a, const QList<int>& b)
{
    QList<int> result;
    std::ranges::copy_if(a, std::back_inserter(result), [&b](int cpu) { return b.contains(cpu); });
    return result;
}

QString named(const ProcessInfo& process)
{
    return "%1 (%2)"_s.arg(process.name).arg(process.pid);
}

} // namespace

QString workloadName(Workload workload)
{
    switch (workload) {
    case Workload::Gaming: return Tr::tr("Gaming");
    case Workload::LowLatency: return Tr::tr("Low latency");
    case Workload::RealTime: return Tr::tr("Real time");
    case Workload::Server: return Tr::tr("Server");
    }
    return {};
}

CpuLayout CpuLayout::read(const IFileSystem& files)
{
    CpuLayout layout;
    layout.online = text::cpuList(files.text("/sys/devices/system/cpu/online"_s));
    layout.isolated = text::cpuList(files.text("/sys/devices/system/cpu/isolated"_s));
    layout.performance = text::cpuList(files.text("/sys/devices/cpu_core/cpus"_s));
    layout.efficient = text::cpuList(files.text("/sys/devices/cpu_atom/cpus"_s));
    return layout;
}

QList<int> CpuLayout::housekeeping() const
{
    QList<int> result;
    std::ranges::copy_if(online, std::back_inserter(result), [this](int cpu) { return !isolated.contains(cpu); });
    return result;
}

ExtensibleScheduler readExtensibleScheduler(const IFileSystem& files)
{
    ExtensibleScheduler result;
    const auto state = files.text("/sys/kernel/sched_ext/state"_s);
    result.supported = !state.isEmpty();
    result.enabled = state == "enabled"_s;
    result.name = files.text("/sys/kernel/sched_ext/root/ops"_s);
    return result;
}

void SchedulerAdvisor::realTimeTasks(const AdvisorInput& input, const CpuLayout& layout, List& list) const
{
    QHash<int, QStringList> pinned; // CPU to the FIFO tasks that can only run there.
    for (const auto& task : input.processes) {
        if (task.kernelThread || !isRealTime(task.policy)) {
            continue;
        }
        if (task.realTimePriority >= 99) {
            auto fix = settingsOf(task);
            fix.priority = 90;
            list.append({"rt.priority"_s, Tr::tr("%1 uses the highest real-time priority").arg(named(task)), "SCHED_FIFO/RR 99"_s,
                         Tr::tr("The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below."), Severity::Warning, {fix}, {}});
        }
        // Even one millisecond per second is a missed deadline for a control loop.
        if (task.waitMsPerSecond > 1) {
            list.append({"rt.waiting"_s, Tr::tr("The real-time task %1 waits for a processor").arg(named(task)), Tr::tr("%1 ms of delay per second").arg(task.waitMsPerSecond, 0, 'f', 2),
                         Tr::tr("A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own."), task.waitMsPerSecond > 10 ? Severity::Critical : Severity::Warning, {}, {}});
        }
        if (task.affinity.size() == 1 && task.policy == SchedPolicy::Fifo) {
            pinned[task.affinity.first()].append(named(task));
        }
        if (!layout.isolated.isEmpty() && task.policy != SchedPolicy::Deadline && intersection(task.affinity, layout.isolated).isEmpty()) {
            auto fix = settingsOf(task);
            fix.affinity = layout.isolated;
            list.append({"rt.not-isolated"_s, Tr::tr("The real-time task %1 does not use the isolated processors").arg(named(task)), Tr::tr("processors allowed: %1, isolated: %2").arg(text::formatCpuList(task.affinity), text::formatCpuList(layout.isolated)),
                         Tr::tr("The scheduler never moves a task to an isolated processor: the affinity must be set explicitly."), Severity::Information, {fix}, {}});
        }
    }
    for (auto it = pinned.cbegin(); it != pinned.cend(); ++it) {
        if (it->size() > 1) {
            list.append({"rt.shared-cpu"_s, Tr::tr("Several SCHED_FIFO tasks share the processor %1").arg(it.key()), it->join(", "_s), Tr::tr("With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic)."), Severity::Warning, {}, {}});
        }
    }
}

void SchedulerAdvisor::isolatedProcessors(const CpuLayout& layout, const AdvisorInput& input, List& list) const
{
    if (layout.isolated.isEmpty()) {
        if (input.workload == Workload::RealTime) {
            list.append({"cpu.no-isolation"_s, Tr::tr("No processor is reserved for the real-time tasks"), "isolcpus="_s, Tr::tr("Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3."), Severity::Warning, {}, {}});
        }
        return;
    }
    const auto housekeeping = text::formatCpuList(layout.housekeeping());
    QList<TuningChange> moves;
    for (const auto& irq : m_files->list("/proc/irq"_s)) {
        const auto path = "/proc/irq/%1/smp_affinity_list"_s.arg(irq);
        if (irq != "0"_s && !intersection(text::cpuList(m_files->text("/proc/irq/%1/effective_affinity_list"_s.arg(irq))), layout.isolated).isEmpty() && m_files->exists(path)) {
            moves.append({path, housekeeping});
        }
    }
    if (!moves.isEmpty()) {
        const auto count = moves.size();
        list.append({"irq.isolated"_s, Tr::tr("Interrupts reach the isolated processors"), Tr::tr("%1 interrupt lines").arg(count), Tr::tr("Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change."), Severity::Warning, {}, moves});
    }
    QStringList intruders;
    for (const auto& task : input.processes) {
        // A normal task only runs there when its affinity allows it explicitly.
        if (!task.kernelThread && !isRealTime(task.policy) && task.pid != input.focus && layout.isolated.contains(task.processor) && task.cpuPercent > 1) {
            intruders.append(named(task));
        }
    }
    if (!intruders.isEmpty()) {
        list.append({"cpu.intruders"_s, Tr::tr("Ordinary tasks run on the isolated processors"), intruders.join(", "_s), Tr::tr("Their affinity contains an isolated processor. Restrict it to: %1.").arg(housekeeping), Severity::Warning, {}, {}});
    }
}

void SchedulerAdvisor::focusedProcess(const AdvisorInput& input, const CpuLayout& layout, List& list) const
{
    const auto process = std::ranges::find(input.processes, input.focus, &ProcessInfo::pid);
    if (input.focus == 0 || process == input.processes.end()) {
        return;
    }
    if (process->waitMsPerSecond > (input.workload == Workload::RealTime ? 1 : 20)) {
        auto fix = settingsOf(*process);
        const bool realTime = input.workload == Workload::RealTime;
        if (realTime && !isRealTime(process->policy)) {
            fix.policy = SchedPolicy::Fifo, fix.priority = 50, fix.nice = 0;
        } else if (!realTime) {
            fix.nice = std::min(process->nice, -5);
        }
        list.append({"focus.waiting"_s, Tr::tr("%1 waits for a processor").arg(named(*process)), Tr::tr("%1 ms of delay per second").arg(process->waitMsPerSecond, 0, 'f', 1),
                     Tr::tr("The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait."), process->waitMsPerSecond > 100 ? Severity::Critical : Severity::Warning, {fix}, {}});
    }
    const auto busiest = std::ranges::max_element(input.focusThreads, {}, &ProcessInfo::cpuPercent);
    if (busiest != input.focusThreads.end() && busiest->cpuPercent > 90) {
        list.append({"focus.thread"_s, Tr::tr("The thread %1 of %2 saturates a processor").arg(busiest->name, process->name), Tr::tr("%1 of CPU %2").arg(text::formatPercent(busiest->cpuPercent)).arg(busiest->processor),
                     Tr::tr("The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters."), Severity::Warning, {}, {}});
    }
    if (!layout.performance.isEmpty() && !layout.efficient.isEmpty() && process->policy != SchedPolicy::Deadline) {
        const auto slow = std::ranges::count_if(input.focusThreads, [&layout](const auto& thread) { return thread.cpuPercent > 30 && layout.efficient.contains(thread.processor); });
        if (slow > 0) {
            auto fix = settingsOf(*process);
            fix.affinity = layout.performance;
            list.append({"focus.efficient-core"_s, Tr::tr("%1 runs partly on the efficient cores").arg(named(*process)), Tr::tr("%1 busy threads").arg(slow),
                         Tr::tr("This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.").arg(text::formatCpuList(layout.performance)), Severity::Warning, {fix}, {}});
        }
    }
    const double switches = process->voluntarySwitches + process->involuntarySwitches > 0 ? static_cast<double>(process->involuntarySwitches) / static_cast<double>(process->voluntarySwitches + process->involuntarySwitches) : 0;
    if (switches > 0.5 && process->involuntarySwitches > 10000) {
        list.append({"focus.preempted"_s, Tr::tr("%1 is often interrupted by other tasks").arg(named(*process)), Tr::tr("%1 of its context switches are involuntary").arg(text::formatPercent(100 * switches)), Tr::tr("The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency."), Severity::Information, {}, {}});
    }
}

void SchedulerAdvisor::competitors(const AdvisorInput& input, List& list) const
{
    const bool contended = input.snapshot.cpuPressure.available ? input.snapshot.cpuPressure.some.avg10 > 10 : input.rates.cpu.busy > 85;
    if (!contended || input.workload == Workload::Server) {
        return;
    }
    SchedulerAdvice advice{"cpu.background"_s, Tr::tr("Background tasks compete with the interactive ones"), {}, Tr::tr("SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others."), Severity::Warning, {}, {}};
    QStringList names;
    for (const auto& task : input.processes) {
        if (task.kernelThread || task.pid == input.focus || task.policy != SchedPolicy::Other || task.nice != 0 || task.cpuPercent < 50) {
            continue;
        }
        auto fix = settingsOf(task);
        fix.policy = SchedPolicy::Batch;
        fix.nice = 10;
        advice.tasks.append(fix);
        names.append("%1 %2"_s.arg(named(task), text::formatPercent(task.cpuPercent)));
    }
    if (!names.isEmpty()) {
        advice.evidence = names.join(", "_s);
        list.append(advice);
    }
}

void SchedulerAdvisor::schedulerClass(const AdvisorInput& input, List& list) const
{
    const auto extension = readExtensibleScheduler(*m_files);
    if (extension.enabled) {
        list.append({"class.ext"_s, Tr::tr("The eBPF scheduler %1 is active").arg(extension.name), "sched_ext"_s, Tr::tr("It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes."), Severity::Information, {}, {}});
    } else if (extension.supported && (input.workload == Workload::Gaming || input.workload == Workload::LowLatency)) {
        list.append({"class.ext-available"_s, Tr::tr("This kernel accepts an eBPF scheduler"), "sched_ext"_s, Tr::tr("The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program."), Severity::Information, {}, {}});
    }
    if (input.workload == Workload::RealTime && m_files->text("/proc/sys/kernel/sched_rt_runtime_us"_s) == "-1"_s) {
        list.append({"rt.no-safeguard"_s, Tr::tr("The real-time bandwidth safeguard is disabled"), "kernel.sched_rt_runtime_us = -1"_s, Tr::tr("A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors."), Severity::Information, {}, {{"kernel.sched_rt_runtime_us"_s, "950000"_s}}});
    }
    if (input.workload != Workload::Server && input.rates.throttleEvents < 1) { // A hot processor must not be accelerated.
        const auto governor = ReadinessChecker::governorOf(*m_files);
        if (governor.tone == Tone::Warning) {
            list.append({"cpu.governor"_s, Tr::tr("The frequency of the processors follows the load with a delay"), governor.value, governor.advice, Severity::Information, {}, governor.fix});
        }
    }
}

QList<SchedulerAdvice> SchedulerAdvisor::advise(const AdvisorInput& input) const
{
    const auto layout = CpuLayout::read(*m_files);
    List list;
    realTimeTasks(input, layout, list);
    isolatedProcessors(layout, input, list);
    focusedProcess(input, layout, list);
    competitors(input, list);
    schedulerClass(input, list);
    std::ranges::stable_sort(list, [](const auto& a, const auto& b) { return a.severity > b.severity; });
    return list;
}

} // namespace lke
