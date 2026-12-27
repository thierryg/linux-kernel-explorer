#include "analyze/Bottlenecks.h"

#include <algorithm>
#include <functional>

namespace lke {
namespace {

using Context = AnalysisContext;

QString percent(double value) { return text::formatPercent(value); }

double highestCpu(const Rates& rates)
{
    double result = 0;
    for (const auto& cpu : rates.cpus) {
        result = std::max(result, cpu.busy);
    }
    return result;
}

double highestGpu(const Rates& rates)
{
    return rates.gpuUtilization.isEmpty() ? -1 : *std::ranges::max_element(rates.gpuUtilization);
}

/// Adapter from a function to the strategy interface: most rules hold no state.
class FunctionRule final : public IBottleneckRule
{
public:
    using Function = std::optional<Finding> (*)(const Context&);
    explicit FunctionRule(Function function) : m_function(function) {}
    [[nodiscard]] std::optional<Finding> evaluate(const Context& context) const override { return m_function(context); }

private:
    Function m_function;
};

Severity severityOf(double value, double critical)
{
    return value >= critical ? Severity::Critical : Severity::Warning;
}

std::optional<Finding> cpuSaturation(const Context& c)
{
    const double busy = c.mean.cpu.busy, stall = c.snapshot.cpuPressure.some.avg10;
    // A busy processor is not a problem as long as no task waits for it.
    const bool waiting = c.snapshot.cpuPressure.available ? stall > 15 : c.snapshot.load.one > 1.5 * c.cpus;
    if (busy < 80 || !waiting) {
        return std::nullopt;
    }
    return Finding{"cpu.saturated"_s, "CPU"_s, Tr::tr("The processors are saturated"),
                   Tr::tr("%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs").arg(percent(busy), percent(stall)).arg(c.snapshot.load.one).arg(c.cpus),
                   Tr::tr("More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup."),
                   severityOf(stall, 50), std::min(100.0, 50 + stall), {"kernel.sched_autogroup_enabled"_s, "kernel.sched_cfs_bandwidth_slice_us"_s}};
}

std::optional<Finding> singleThread(const Context& c)
{
    const double top = highestCpu(c.mean);
    if (c.cpus < 2 || top < 92 || c.mean.cpu.busy > 60) {
        return std::nullopt;
    }
    return Finding{"cpu.single-thread"_s, "CPU"_s, Tr::tr("One processor is saturated while the others are idle"),
                   Tr::tr("busiest CPU: %1, average: %2").arg(percent(top), percent(c.mean.cpu.busy)),
                   Tr::tr("A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would."),
                   Severity::Warning, 45, {}};
}

std::optional<Finding> steal(const Context& c)
{
    if (c.mean.cpu.steal < 5) {
        return std::nullopt;
    }
    return Finding{"cpu.steal"_s, "CPU"_s, Tr::tr("The hypervisor takes processor time from this machine"), Tr::tr("%1 stolen").arg(percent(c.mean.cpu.steal)),
                   Tr::tr("The physical host is overloaded. Only its administrator can solve this."), severityOf(c.mean.cpu.steal, 20), 40 + c.mean.cpu.steal, {}};
}

std::optional<Finding> throttling(const Context& c)
{
    if (c.mean.throttleEvents < 1) {
        return std::nullopt;
    }
    return Finding{"cpu.throttled"_s, "CPU"_s, Tr::tr("The processor slows down because it is too hot"), Tr::tr("%1 throttling events in the window").arg(c.mean.throttleEvents),
                   Tr::tr("Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system."), Severity::Critical, 80, {}};
}

std::optional<Finding> softInterrupts(const Context& c)
{
    double worst = 0;
    qsizetype cpu = 0;
    for (qsizetype i = 0; i < c.mean.cpus.size(); ++i) {
        if (const double load = c.mean.cpus[i].softIrq + c.mean.cpus[i].irq; load > worst) {
            worst = load, cpu = i;
        }
    }
    if (worst < 40) {
        return std::nullopt;
    }
    return Finding{"irq.imbalance"_s, "CPU"_s, Tr::tr("Interrupts saturate one processor"), Tr::tr("CPU %1 spends %2 of its time in interrupts").arg(cpu).arg(percent(worst)),
                   Tr::tr("Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue."), severityOf(worst, 80), 35 + worst / 2, {"net.core.netdev_budget"_s, "net.core.rps_sock_flow_entries"_s}};
}

std::optional<Finding> contextSwitches(const Context& c)
{
    const double each = c.mean.contextSwitches / c.cpus;
    if (each < 50000) {
        return std::nullopt;
    }
    return Finding{"cpu.context-switches"_s, "CPU"_s, Tr::tr("The rate of context switches is very high"), Tr::tr("%1 per second and per CPU").arg(text::formatCount(each)),
                   Tr::tr("Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them."), Severity::Warning, 40, {}};
}

std::optional<Finding> memoryLow(const Context& c)
{
    const double used = c.mean.memoryUsedPercent, stall = c.snapshot.memoryPressure.some.avg10;
    if (used < 90 && stall < 10) {
        return std::nullopt;
    }
    return Finding{"memory.pressure"_s, Tr::tr("Memory"), Tr::tr("The memory is nearly exhausted"),
                   Tr::tr("%1 used, tasks waited for memory %2 of the time").arg(percent(used), percent(stall)),
                   Tr::tr("The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS."), severityOf(std::max(stall * 4, used - 15), 80),
                   std::min(100.0, 50 + stall * 2 + std::max(0.0, used - 90) * 3), {"vm.swappiness"_s, "vm.min_free_kbytes"_s, "vm.watermark_scale_factor"_s}};
}

std::optional<Finding> swapping(const Context& c)
{
    const double rate = c.mean.swapInBytes + c.mean.swapOutBytes;
    if (rate < 4.0 * 1024 * 1024) {
        return std::nullopt;
    }
    return Finding{"memory.swapping"_s, Tr::tr("Memory"), Tr::tr("The system swaps continuously"), Tr::tr("%1/s read, %2/s written").arg(text::formatBytes(c.mean.swapInBytes), text::formatBytes(c.mean.swapOutBytes)),
                   Tr::tr("The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page."), severityOf(c.mean.swapInBytes, 50.0 * 1024 * 1024), 75, {"vm.swappiness"_s, "vm.page-cluster"_s}};
}

std::optional<Finding> outOfMemory(const Context& c)
{
    if (c.mean.oomKills < 1) {
        return std::nullopt;
    }
    return Finding{"memory.oom"_s, Tr::tr("Memory"), Tr::tr("The kernel killed a process to recover memory"), Tr::tr("%1 processes killed in the window").arg(c.mean.oomKills),
                   Tr::tr("Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full."), Severity::Critical, 98, {"vm.overcommit_memory"_s, "vm.panic_on_oom"_s}};
}

std::optional<Finding> compaction(const Context& c)
{
    if (c.mean.compactStalls < 5) {
        return std::nullopt;
    }
    return Finding{"memory.fragmentation"_s, Tr::tr("Memory"), Tr::tr("Programs wait for the defragmentation of the memory"), Tr::tr("%1 direct compactions per second").arg(c.mean.compactStalls, 0, 'f', 1),
                   Tr::tr("Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot."), Severity::Warning, 50, {"vm.compaction_proactiveness"_s, "vm.extfrag_threshold"_s, "vm.min_free_kbytes"_s}};
}

std::optional<Finding> disk(const Context& c)
{
    const DiskRate* worst = nullptr;
    for (const auto& rate : c.mean.disks) {
        if (!worst || rate.utilization * rate.awaitMs > worst->utilization * worst->awaitMs) {
            worst = &rate;
        }
    }
    const double stall = c.snapshot.ioPressure.some.avg10;
    // An NVMe disk serves requests in parallel: 100 % busy alone does not mean saturated.
    if (!worst || worst->utilization < 70 || (worst->queue < 2 && worst->awaitMs < 20 && stall < 10)) {
        return std::nullopt;
    }
    return Finding{"disk.saturated"_s, Tr::tr("Disk"), Tr::tr("The disk %1 limits the system").arg(worst->name),
                   Tr::tr("%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time").arg(percent(worst->utilization)).arg(worst->awaitMs, 0, 'f', 1).arg(worst->queue, 0, 'f', 1).arg(percent(stall)),
                   Tr::tr("Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier."), severityOf(stall, 40), std::min(100.0, 50 + stall), {"vm.dirty_background_ratio"_s, "vm.dirty_ratio"_s, "vm.vfs_cache_pressure"_s}};
}

std::optional<Finding> networkSaturation(const Context& c)
{
    for (const auto& rate : c.mean.interfaces) {
        if (rate.utilization > 80) {
            return Finding{"network.saturated"_s, Tr::tr("Network"), Tr::tr("The link %1 is saturated").arg(rate.name), Tr::tr("%1 of the capacity").arg(percent(rate.utilization)),
                           Tr::tr("The link speed is the limit. The fq and bbr pair keeps the latency low while it is full."), Severity::Warning, 55, {"net.core.default_qdisc"_s, "net.ipv4.tcp_congestion_control"_s}};
        }
    }
    return std::nullopt;
}

std::optional<Finding> networkDrops(const Context& c)
{
    double errors = 0;
    for (const auto& rate : c.mean.interfaces) {
        errors += rate.errors;
    }
    if (c.mean.softnetDrops < 1 && errors < 1) {
        return std::nullopt;
    }
    return Finding{"network.drops"_s, Tr::tr("Network"), Tr::tr("Network packets are lost by this machine"), Tr::tr("%1 dropped and %2 in error per second").arg(c.mean.softnetDrops, 0, 'f', 1).arg(errors, 0, 'f', 1),
                   Tr::tr("The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts."), Severity::Critical, 70, {"net.core.netdev_max_backlog"_s, "net.core.netdev_budget"_s}};
}

std::optional<Finding> retransmissions(const Context& c)
{
    if (c.mean.tcpSegments < 50 || c.mean.tcpRetransmitPercent < 2) {
        return std::nullopt;
    }
    return Finding{"network.retransmissions"_s, Tr::tr("Network"), Tr::tr("TCP sends many segments again"), Tr::tr("%1 of the segments").arg(percent(c.mean.tcpRetransmitPercent)),
                   Tr::tr("The path is congested or loses packets. Check the Wi-Fi signal and the cable first."), severityOf(c.mean.tcpRetransmitPercent, 10), 50, {"net.ipv4.tcp_congestion_control"_s, "net.ipv4.tcp_mtu_probing"_s}};
}

std::optional<Finding> listenOverflow(const Context& c)
{
    if (c.mean.listenOverflows < 1) {
        return std::nullopt;
    }
    return Finding{"network.listen"_s, Tr::tr("Network"), Tr::tr("A server refuses connections because its queue is full"), Tr::tr("%1 connections per second").arg(c.mean.listenOverflows, 0, 'f', 1),
                   Tr::tr("The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program."), Severity::Critical, 65, {"net.core.somaxconn"_s, "net.ipv4.tcp_max_syn_backlog"_s}};
}

std::optional<Finding> conntrack(const Context& c)
{
    if (c.snapshot.conntrackMaximum == 0 || c.snapshot.conntrackCount * 10 < c.snapshot.conntrackMaximum * 8) {
        return std::nullopt;
    }
    return Finding{"network.conntrack"_s, Tr::tr("Network"), Tr::tr("The connection tracking table is nearly full"), "%1 / %2"_s.arg(c.snapshot.conntrackCount).arg(c.snapshot.conntrackMaximum),
                   Tr::tr("New connections will be dropped. Raise the limit, or shorten the timeouts."), Severity::Critical, 85, {"net.netfilter.nf_conntrack_max"_s}};
}

std::optional<Finding> fileHandles(const Context& c)
{
    if (c.snapshot.maximumFiles == 0 || static_cast<double>(c.snapshot.openFiles) < 0.8 * static_cast<double>(c.snapshot.maximumFiles)) {
        return std::nullopt;
    }
    return Finding{"files.exhausted"_s, Tr::tr("Files"), Tr::tr("The limit of open files is nearly reached"), "%1 / %2"_s.arg(c.snapshot.openFiles).arg(c.snapshot.maximumFiles),
                   Tr::tr("Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit."), Severity::Critical, 85, {"fs.file-max"_s}};
}

std::optional<Finding> gpu(const Context& c)
{
    const double load = highestGpu(c.mean);
    if (load < 95) {
        return std::nullopt;
    }
    return Finding{"gpu.saturated"_s, "GPU"_s, Tr::tr("The graphics processor is the limit"), Tr::tr("%1 busy").arg(percent(load)),
                   Tr::tr("This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality."), Severity::Information, 30, {}};
}

std::optional<Finding> gpuMemory(const Context& c)
{
    for (const auto& card : c.snapshot.gpus) {
        if (card.memoryTotal > 0 && static_cast<double>(card.memoryUsed) > 0.95 * static_cast<double>(card.memoryTotal)) {
            return Finding{"gpu.memory"_s, "GPU"_s, Tr::tr("The memory of the graphics processor is full"), "%1 / %2"_s.arg(text::formatBytes(static_cast<double>(card.memoryUsed)), text::formatBytes(static_cast<double>(card.memoryTotal))),
                           Tr::tr("Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model."), Severity::Warning, 60, {}};
        }
    }
    return std::nullopt;
}

} // namespace

std::vector<std::unique_ptr<IBottleneckRule>> BottleneckEngine::standardRules()
{
    std::vector<std::unique_ptr<IBottleneckRule>> rules;
    for (const auto function : {cpuSaturation, singleThread, steal, throttling, softInterrupts, contextSwitches, memoryLow, swapping, outOfMemory, compaction, disk,
                                networkSaturation, networkDrops, retransmissions, listenOverflow, conntrack, fileHandles, gpu, gpuMemory}) {
        rules.push_back(std::make_unique<FunctionRule>(function));
    }
    return rules;
}

BottleneckEngine::BottleneckEngine() : BottleneckEngine(standardRules()) {}

BottleneckEngine::BottleneckEngine(std::vector<std::unique_ptr<IBottleneckRule>> rules, qsizetype window)
    : m_rules(std::move(rules)), m_size(std::max<qsizetype>(1, window))
{
}

Rates BottleneckEngine::average() const
{
    if (m_window.empty()) {
        return {};
    }
    Rates result = m_window.back(); // Keeps the names and the layout of the latest sample.
    const auto count = static_cast<double>(m_window.size());
    const auto mean = [this, count](double Rates::*field) {
        double sum = 0;
        for (const auto& rates : m_window) {
            sum += rates.*field;
        }
        return sum / count;
    };
    for (const auto field : {&Rates::contextSwitches, &Rates::forks, &Rates::interrupts, &Rates::softIrqs, &Rates::pageFaults, &Rates::majorFaults, &Rates::swapInBytes,
                             &Rates::swapOutBytes, &Rates::compactStalls, &Rates::directScans, &Rates::tcpSegments, &Rates::tcpRetransmitPercent, &Rates::listenOverflows,
                             &Rates::softnetDrops, &Rates::softnetSqueezes, &Rates::memoryUsedPercent, &Rates::swapUsedPercent}) {
        result.*field = mean(field);
    }
    result.oomKills = mean(&Rates::oomKills) * count;
    result.throttleEvents = mean(&Rates::throttleEvents) * count;

    const auto meanCpu = [count](const std::function<const CpuShare*(const Rates&)>& select, const std::deque<Rates>& window) {
        CpuShare share;
        for (const auto& rates : window) {
            if (const auto* s = select(rates)) {
                share.busy += s->busy / count, share.user += s->user / count, share.system += s->system / count, share.ioWait += s->ioWait / count;
                share.irq += s->irq / count, share.softIrq += s->softIrq / count, share.steal += s->steal / count;
            }
        }
        return share;
    };
    result.cpu = meanCpu([](const Rates& r) { return &r.cpu; }, m_window);
    for (qsizetype i = 0; i < result.cpus.size(); ++i) {
        result.cpus[i] = meanCpu([i](const Rates& r) { return i < r.cpus.size() ? &r.cpus[i] : nullptr; }, m_window);
    }
    // Devices can appear or disappear, so they are matched by name.
    for (auto& disk : result.disks) {
        DiskRate sum{disk.name};
        for (const auto& rates : m_window) {
            if (const auto found = std::ranges::find(rates.disks, disk.name, &DiskRate::name); found != rates.disks.end()) {
                for (const auto field : {&DiskRate::readBytes, &DiskRate::writeBytes, &DiskRate::readOps, &DiskRate::writeOps, &DiskRate::awaitMs, &DiskRate::queue, &DiskRate::utilization}) {
                    sum.*field += (*found).*field / count;
                }
            }
        }
        disk = sum;
    }
    for (auto& interface : result.interfaces) {
        InterfaceRate sum{interface.name, 0, 0, 0, 0, interface.utilization < 0 ? -1.0 : 0.0};
        for (const auto& rates : m_window) {
            if (const auto found = std::ranges::find(rates.interfaces, interface.name, &InterfaceRate::name); found != rates.interfaces.end()) {
                sum.rxBytes += found->rxBytes / count, sum.txBytes += found->txBytes / count, sum.drops += found->drops / count, sum.errors += found->errors / count;
                if (sum.utilization >= 0 && found->utilization >= 0) {
                    sum.utilization += found->utilization / count;
                }
            }
        }
        interface = sum;
    }
    for (qsizetype i = 0; i < result.gpuUtilization.size(); ++i) {
        double sum = 0;
        for (const auto& rates : m_window) {
            sum += std::max(0.0, rates.gpuUtilization.value(i, 0));
        }
        result.gpuUtilization[i] = result.gpuUtilization[i] < 0 ? -1 : sum / count;
    }
    return result;
}

QList<Finding> BottleneckEngine::analyze(const Snapshot& snapshot, const Rates& rates)
{
    if (rates.valid) {
        m_window.push_back(rates);
        while (static_cast<qsizetype>(m_window.size()) > m_size) {
            m_window.pop_front();
        }
    }
    QList<Finding> result;
    if (m_window.empty()) {
        return result;
    }
    const AnalysisContext context{snapshot, average(), static_cast<qsizetype>(m_window.size()), std::max(1, static_cast<int>(snapshot.stat.cpus.size()))};
    for (const auto& rule : m_rules) {
        if (auto finding = rule->evaluate(context)) {
            result.append(std::move(*finding));
        }
    }
    std::ranges::stable_sort(result, [](const Finding& a, const Finding& b) { return a.score > b.score; });
    return result;
}

QList<ResourceUsage> BottleneckEngine::usage(const Snapshot& s) const
{
    const auto r = average();
    const auto tone = [](double value, double warning, double bad) { return value >= bad ? Tone::Bad : value >= warning ? Tone::Warning : Tone::Good; };
    const auto stall = [](const Pressure& p) { return p.available ? "PSI %1 %"_s.arg(p.some.avg10, 0, 'f', 1) : "-"_s; };
    QList<ResourceUsage> result;
    result.append({"CPU"_s, r.cpu.busy, Tr::tr("%1, %2 running").arg(stall(s.cpuPressure)).arg(s.stat.running), Tr::tr("%1 throttling events").arg(r.throttleEvents), tone(r.cpu.busy, 80, 95),
                   tone(s.cpuPressure.some.avg10, 15, 50), tone(r.throttleEvents, 1, 1)});
    result.append({Tr::tr("Memory"), r.memoryUsedPercent, Tr::tr("%1, swap %2/s").arg(stall(s.memoryPressure), text::formatBytes(r.swapInBytes + r.swapOutBytes)), Tr::tr("%1 OOM kills").arg(r.oomKills), tone(r.memoryUsedPercent, 80, 93),
                   tone(s.memoryPressure.some.avg10, 5, 20), tone(r.oomKills, 1, 1)});
    for (const auto& disk : r.disks) {
        result.append({Tr::tr("Disk %1").arg(disk.name), disk.utilization, Tr::tr("%1 queued, %2 ms").arg(disk.queue, 0, 'f', 1).arg(disk.awaitMs, 0, 'f', 1), "-"_s, tone(disk.utilization, 70, 95), tone(disk.queue, 4, 32), Tone::Neutral});
    }
    for (const auto& interface : r.interfaces) {
        const auto raw = std::ranges::find(s.interfaces, interface.name, &InterfaceStat::name);
        if (interface.name == "lo"_s || raw == s.interfaces.end() || !raw->up) {
            continue;
        }
        result.append({Tr::tr("Network %1").arg(interface.name), interface.utilization, Tr::tr("%1 drops/s").arg(interface.drops, 0, 'f', 1), Tr::tr("%1 errors/s").arg(interface.errors, 0, 'f', 1), interface.utilization < 0 ? Tone::Neutral : tone(interface.utilization, 70, 90),
                       tone(interface.drops, 1, 100), tone(interface.errors, 0.1, 1)});
    }
    for (qsizetype i = 0; i < s.gpus.size(); ++i) {
        const auto& card = s.gpus[i];
        const double load = r.gpuUtilization.value(i, -1);
        const double memory = card.memoryTotal > 0 ? 100.0 * static_cast<double>(card.memoryUsed) / static_cast<double>(card.memoryTotal) : -1;
        result.append({"GPU %1"_s.arg(card.name), load, memory < 0 ? "-"_s : Tr::tr("memory %1").arg(percent(memory)), "-"_s, load < 0 ? Tone::Neutral : tone(load, 90, 101), memory < 0 ? Tone::Neutral : tone(memory, 85, 95), Tone::Neutral});
    }
    const double files = s.maximumFiles > 0 ? 100.0 * static_cast<double>(s.openFiles) / static_cast<double>(s.maximumFiles) : 0;
    result.append({Tr::tr("Files"), files, "-"_s, "-"_s, tone(files, 70, 90), Tone::Neutral, Tone::Neutral});
    return result;
}

LimitingFactor limitingFactor(const Rates& rates)
{
    if (!rates.valid) {
        return LimitingFactor::None;
    }
    if (rates.swapInBytes > 4.0 * 1024 * 1024 || rates.memoryUsedPercent > 97) {
        return LimitingFactor::Memory;
    }
    if (highestGpu(rates) >= 95) {
        return LimitingFactor::Gpu;
    }
    if (rates.cpu.busy >= 90) {
        return LimitingFactor::AllCores;
    }
    if (rates.cpus.size() > 1 && highestCpu(rates) >= 95) {
        return LimitingFactor::SingleThread;
    }
    // A disk can stop a few tasks while the other CPUs have work. An NVMe disk is often busy
    // without being saturated, so the queue and the delay count too.
    const bool saturated = std::ranges::any_of(rates.disks, [](const DiskRate& disk) { return disk.utilization >= 90 && disk.queue >= 4 && disk.awaitMs >= 5; });
    if (rates.cpu.ioWait > 25 || saturated) {
        return LimitingFactor::Disk;
    }
    return rates.throttleEvents > 0 ? LimitingFactor::Heat : LimitingFactor::None;
}

QString limitingFactorName(LimitingFactor factor)
{
    switch (factor) {
    case LimitingFactor::None: return Tr::tr("Nothing limits the machine");
    case LimitingFactor::Gpu: return Tr::tr("Limited by the GPU");
    case LimitingFactor::SingleThread: return Tr::tr("Limited by one thread");
    case LimitingFactor::AllCores: return Tr::tr("Limited by the CPU");
    case LimitingFactor::Memory: return Tr::tr("Limited by the memory");
    case LimitingFactor::Disk: return Tr::tr("Limited by the disk");
    case LimitingFactor::Heat: return Tr::tr("Limited by the temperature");
    }
    return {};
}

} // namespace lke
