#include "analyze/SystemAudit.h"

#include "tuning/TuningService.h"

#include <QRegularExpression>

#include <algorithm>
#include <bit>

namespace lke {
namespace {

constexpr quint64 kGiB = 1024ULL * 1024 * 1024;

AuditArea areaOf(const QString& id)
{
    static const QList<std::pair<QString, AuditArea>> prefixes{{"memory"_s, AuditArea::Memory}, {"vm."_s, AuditArea::Memory}, {"disk"_s, AuditArea::Storage}, {"net"_s, AuditArea::Network}, {"files"_s, AuditArea::Limits},
        {"rt."_s, AuditArea::Process}, {"focus"_s, AuditArea::Process}, {"cpu.background"_s, AuditArea::Process}, {"/sys/kernel/mm"_s, AuditArea::Memory}};
    for (const auto& [prefix, area] : prefixes) {
        if (id.startsWith(prefix)) {
            return area;
        }
    }
    return AuditArea::Processor;
}

} // namespace

QString areaName(AuditArea area)
{
    switch (area) {
    case AuditArea::Processor: return Tr::tr("Processor");
    case AuditArea::Process: return Tr::tr("Processes");
    case AuditArea::Memory: return Tr::tr("Memory");
    case AuditArea::Storage: return Tr::tr("Storage");
    case AuditArea::Network: return Tr::tr("Network");
    case AuditArea::Limits: return Tr::tr("Limits");
    case AuditArea::Security: return Tr::tr("Security");
    }
    return {};
}

QList<TuningChange> SystemAudit::needed(const QList<TuningChange>& changes) const
{
    QList<TuningChange> result;
    for (auto change : changes) {
        const auto path = tunablePath(change.target);
        if (!path || !m_files->exists(*path)) {
            continue;
        }
        change.previous = selectedValue(m_files->text(*path));
        if (!sameValue(change.previous, change.value)) {
            result.append(change);
        }
    }
    return result;
}

void SystemAudit::processor(const AuditInput& input, List& list) const
{
    if (const auto fix = needed({{"/sys/devices/system/cpu/intel_pstate/no_turbo"_s, "0"_s}, {"/sys/devices/system/cpu/cpufreq/boost"_s, "1"_s}}); !fix.isEmpty()) {
        list.append({"cpu.turbo"_s, AuditArea::Processor, Tr::tr("The turbo frequencies are disabled"), fix.first().target, Tr::tr("One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat."),
                     Severity::Warning, Risk::Low, fix, {}, {}});
    }
    const auto nodes = text::cpuList(m_files->text("/sys/devices/system/node/online"_s));
    if (const auto fix = needed({{"kernel.numa_balancing"_s, "0"_s}}); nodes.size() == 1 && !fix.isEmpty()) {
        list.append({"cpu.numa"_s, AuditArea::Processor, Tr::tr("NUMA balancing runs on a machine with one memory node"), "kernel.numa_balancing = %1"_s.arg(fix.first().previous), Tr::tr("It causes page faults to find a better node, and there is none."),
                     Severity::Information, Risk::Low, fix, {}, {}});
    }
    if (const auto fix = needed({{"kernel.sched_autogroup_enabled"_s, "1"_s}}); input.scheduling.workload == Workload::Gaming && !fix.isEmpty()) {
        list.append({"cpu.autogroup"_s, AuditArea::Processor, Tr::tr("Automatic task groups are disabled"), "kernel.sched_autogroup_enabled = 0"_s, Tr::tr("With them, a build with many jobs in a terminal counts as one task against the game."),
                     Severity::Information, Risk::Low, fix, {}, {}});
    }
}

void SystemAudit::memory(const AuditInput& input, List& list) const
{
    const auto& snapshot = input.scheduling.snapshot;
    const auto& rates = input.scheduling.rates;
    const auto total = snapshot.memory.value("MemTotal"_s);
    const bool compressed = std::ranges::any_of(text::lines(m_files->read("/proc/swaps"_s).value_or(QByteArray())), [](const auto& line) { return line.startsWith("/dev/zram"_s); });
    if (compressed) {
        if (const auto fix = needed({{"vm.swappiness"_s, "150"_s}, {"vm.page-cluster"_s, "0"_s}}); !fix.isEmpty()) {
            list.append({"memory.zram"_s, AuditArea::Memory, Tr::tr("The settings do not suit a compressed swap"), "zram"_s, Tr::tr("Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit."),
                         Severity::Warning, Risk::Low, fix, {}, {}});
        }
    } else if (snapshot.memory.value("SwapTotal"_s) == 0) {
        list.append({"memory.no-swap"_s, AuditArea::Memory, Tr::tr("The system has no swap"), text::formatBytes(static_cast<double>(total)), Tr::tr("Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts."), Severity::Information,
                     Risk::Low, {}, {}, Tr::tr("Install zram-generator or zram-tools, or create a swap file.")});
    } else if (input.scheduling.workload != Workload::Server) {
        if (const auto value = m_files->number("/proc/sys/vm/swappiness"_s); value > 20 && rates.swapInBytes > 0) {
            list.append({"memory.swappiness"_s, AuditArea::Memory, Tr::tr("Programs are read back from the swap"), Tr::tr("%1/s read from the swap, vm.swappiness = %2").arg(text::formatBytes(rates.swapInBytes)).arg(value),
                         Tr::tr("Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first."), Severity::Warning, Risk::Low, needed({{"vm.swappiness"_s, "10"_s}}), {}, {}});
        }
    }

    quint64 stalls = 0;
    for (auto it = snapshot.vm.cbegin(); it != snapshot.vm.cend(); ++it) {
        stalls += it.key().startsWith("allocstall"_s) ? it.value() : 0;
    }
    const double stallsPerHour = snapshot.uptime > 0 ? static_cast<double>(stalls) * 3600 / snapshot.uptime : 0;
    if (const auto fix = needed({{"vm.watermark_scale_factor"_s, "100"_s}}); stallsPerHour > 100 && !fix.isEmpty() && fix.first().previous.toInt() < 100) {
        list.append({"memory.reclaim"_s, AuditArea::Memory, Tr::tr("Programs have to free memory themselves"), Tr::tr("%1 direct reclaims per hour since the boot").arg(stallsPerHour, 0, 'f', 0),
                     Tr::tr("kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free."), Severity::Warning, Risk::Low, fix, {}, {}});
    }
    // With a lot of memory, the default 20 % is a write burst of many seconds.
    const auto dirtyRatio = m_files->number("/proc/sys/vm/dirty_ratio"_s);
    if (const auto burst = total / 100 * dirtyRatio; burst > 2 * kGiB) {
        const auto target = std::clamp<quint64>(2 * kGiB * 100 / total, 2, 10);
        const auto fix = needed({{"vm.dirty_background_ratio"_s, QString::number(std::max<quint64>(1, target / 2))}, {"vm.dirty_ratio"_s, QString::number(target)}});
        if (!fix.isEmpty() && target < dirtyRatio) {
            list.append({"memory.dirty"_s, AuditArea::Memory, Tr::tr("Up to %1 can wait to be written to the disk").arg(text::formatBytes(static_cast<double>(burst))), "vm.dirty_ratio = %1"_s.arg(dirtyRatio),
                         Tr::tr("When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure."), Severity::Information, Risk::Low, fix, {}, {}});
        }
    }
    const auto reserved = snapshot.memory.value("HugePages_Total"_s);
    if (reserved > 0 && snapshot.memory.value("HugePages_Free"_s) == reserved && snapshot.memory.value("HugePages_Rsvd"_s) == 0) {
        list.append({"memory.hugepages"_s, AuditArea::Memory, Tr::tr("Reserved huge pages are not used"), text::formatBytes(static_cast<double>(reserved * snapshot.memory.value("Hugepagesize"_s))),
                     Tr::tr("No other program can use this memory. Keep it if a database or a virtual machine will start later."), Severity::Warning, Risk::Medium, needed({{"vm.nr_hugepages"_s, "0"_s}}), {}, {}});
    }
}

void SystemAudit::storage(const AuditInput& input, List& list) const
{
    for (const auto& disk : input.scheduling.snapshot.disks) {
        if (!isPhysicalDisk(*m_files, disk.name) || m_files->text("/sys/block/%1/size"_s.arg(disk.name)) == "0"_s) {
            continue; // A size of zero is a card reader without a card.
        }
        const auto queue = "/sys/block/%1/queue/"_s.arg(disk.name);
        const auto content = m_files->text(queue + "scheduler"_s);
        const bool rotational = m_files->text(queue + "rotational"_s) == "1"_s;
        const bool nvme = disk.name.startsWith("nvme"_s);
        const auto offers = [&content](const QString& name) { return text::words(QString(content).remove(QLatin1Char('[')).remove(QLatin1Char(']'))).contains(name); };
        const bool server = input.scheduling.workload == Workload::Server;
        const auto wanted = nvme ? "none"_s : rotational && !server && offers("bfq"_s) ? "bfq"_s : "mq-deadline"_s;
        if (const auto fix = needed({{queue + "scheduler"_s, wanted}}); offers(wanted) && !fix.isEmpty()) {
            list.append({"disk.scheduler."_s + disk.name, AuditArea::Storage, Tr::tr("The I/O scheduler of %1 can be improved").arg(disk.name), Tr::tr("%1 instead of %2").arg(fix.first().previous, wanted),
                         nvme ? Tr::tr("An NVMe disk has its own parallel queues: sorting the requests only costs processor time.")
                              : Tr::tr("This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers."),
                         Severity::Information, Risk::Low, fix, {}, {}});
        }
        if (rotational && m_files->number(queue + "read_ahead_kb"_s) < 512) {
            list.append({"disk.read-ahead."_s + disk.name, AuditArea::Storage, Tr::tr("The read-ahead of the hard disk %1 is short").arg(disk.name), "%1 KiB"_s.arg(m_files->number(queue + "read_ahead_kb"_s)),
                         Tr::tr("A longer read-ahead reduces the head movements when large files are read."), Severity::Information, Risk::Low, needed({{queue + "read_ahead_kb"_s, "1024"_s}}), {}, {}});
        }
    }
    for (const auto& line : text::lines(m_files->read("/proc/mounts"_s).value_or(QByteArray()))) {
        const auto fields = text::words(line);
        const auto options = fields.value(3).split(QLatin1Char(','));
        if (fields.value(0).startsWith("/dev/"_s) && !options.contains("ro"_s) && !options.contains("relatime"_s) && !options.contains("noatime"_s) && !options.contains("lazytime"_s)) {
            static const QStringList native{"ext4"_s, "xfs"_s, "btrfs"_s, "f2fs"_s};
            if (native.contains(fields.value(2))) {
                list.append({"disk.atime."_s + fields[1], AuditArea::Storage, Tr::tr("Every read of a file in %1 causes a write").arg(fields[1]), fields[3], Tr::tr("The access time is updated at each read."), Severity::Warning, Risk::Low, {}, {},
                             Tr::tr("Add the option noatime to this file system in /etc/fstab.")});
            }
        }
    }
}

void SystemAudit::network(const AuditInput& input, List& list) const
{
    const auto& snapshot = input.scheduling.snapshot;
    const auto& rates = input.scheduling.rates;
    const bool server = input.scheduling.workload == Workload::Server;
    quint64 speed = 0;
    for (const auto& interface : snapshot.interfaces) {
        speed = std::max(speed, interface.up ? interface.speedMbps : 0);
    }
    // Bandwidth-delay product for a distant peer: 100 ms.
    const auto product = std::clamp<quint64>(std::bit_ceil(speed * 1'000'000 / 8 / 10), 0, 64ULL * 1024 * 1024);
    QList<TuningChange> buffers;
    for (const auto& key : {"net.ipv4.tcp_rmem"_s, "net.ipv4.tcp_wmem"_s}) {
        auto values = text::words(m_files->text(*sysctlPath(key)));
        if (values.size() == 3 && values[2].toULongLong() < product) {
            values[2] = QString::number(product);
            buffers.append({key, values.join(QLatin1Char(' '))});
        }
    }
    if (const auto fix = needed(buffers); !fix.isEmpty()) {
        list.append({"network.buffers"_s, AuditArea::Network, Tr::tr("The TCP buffers are too small for this link"), Tr::tr("%1 Mbit/s needs %2 for a peer at 100 ms").arg(speed).arg(text::formatBytes(static_cast<double>(product))),
                     Tr::tr("One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs."), Severity::Information, Risk::Low, fix, {}, {}});
    }
    const auto available = text::words(m_files->text("/proc/sys/net/ipv4/tcp_available_congestion_control"_s));
    if (rates.tcpRetransmitPercent > 1 || server) {
        if (const auto fix = needed({{"net.core.default_qdisc"_s, "fq"_s}, {"net.ipv4.tcp_congestion_control"_s, "bbr"_s}}); !fix.isEmpty()) {
            const bool ready = available.contains("bbr"_s);
            list.append({"network.congestion"_s, AuditArea::Network, Tr::tr("BBR can replace the congestion control"), Tr::tr("%1 of the segments are sent again").arg(text::formatPercent(rates.tcpRetransmitPercent)),
                         Tr::tr("BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms."), Severity::Information, Risk::Medium, ready ? fix : QList<TuningChange>{}, {},
                         ready ? QString() : Tr::tr("Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.")});
        }
    }
    const auto doubled = [this](const QString& key, quint64 minimum) { return needed({{key, QString::number(std::max(minimum, 2 * m_files->number(*sysctlPath(key))))}}); };
    if (snapshot.softnet.dropped > 0) {
        list.append({"network.backlog"_s, AuditArea::Network, Tr::tr("The kernel dropped received packets"), Tr::tr("%1 packets since the boot").arg(snapshot.softnet.dropped), Tr::tr("The queue between the network card and the protocols was full."), Severity::Warning, Risk::Low,
                     doubled("net.core.netdev_max_backlog"_s, 4096), {}, {}});
    }
    if (snapshot.softnet.processed > 0 && static_cast<double>(snapshot.softnet.squeezed) / static_cast<double>(snapshot.softnet.processed) > 1e-4) {
        list.append({"network.budget"_s, AuditArea::Network, Tr::tr("The reception of packets runs out of time"), Tr::tr("%1 interruptions since the boot").arg(snapshot.softnet.squeezed), Tr::tr("The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks."),
                     Severity::Information, Risk::Low, doubled("net.core.netdev_budget"_s, 600), {}, {}});
    }
    if (const auto overflows = snapshot.protocols.value("TcpExt.ListenOverflows"_s); overflows > 0) {
        list.append({"network.listen-queue"_s, AuditArea::Network, Tr::tr("A server refused connections"), Tr::tr("%1 since the boot").arg(overflows), Tr::tr("The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart."), Severity::Warning, Risk::Low,
                     doubled("net.core.somaxconn"_s, 8192), {}, {}});
    }
    if (snapshot.conntrackMaximum > 0 && snapshot.conntrackCount * 10 > snapshot.conntrackMaximum * 7) {
        list.append({"network.conntrack-table"_s, AuditArea::Network, Tr::tr("The connection tracking table is almost full"), "%1 / %2"_s.arg(snapshot.conntrackCount).arg(snapshot.conntrackMaximum), Tr::tr("New connections are dropped when it is full. Each entry uses about 320 bytes."), Severity::Critical, Risk::Low,
                     doubled("net.netfilter.nf_conntrack_max"_s, 65536), {}, {}});
    }
}

void SystemAudit::limits(const AuditInput& input, List& list) const
{
    const auto& snapshot = input.scheduling.snapshot;
    if (snapshot.maximumFiles > 0 && snapshot.openFiles > snapshot.maximumFiles / 10 * 7) {
        list.append({"files.limit"_s, AuditArea::Limits, Tr::tr("The system is close to its limit of open files"), "%1 / %2"_s.arg(snapshot.openFiles).arg(snapshot.maximumFiles), Tr::tr("Every program fails to open files when the limit is reached."), Severity::Critical, Risk::Low,
                     needed({{"fs.file-max"_s, QString::number(2 * snapshot.maximumFiles)}}), {}, {}});
    }
    const auto maximumPid = std::min(m_files->number("/proc/sys/kernel/pid_max"_s), m_files->number("/proc/sys/kernel/threads-max"_s));
    if (maximumPid > 0 && snapshot.load.tasks > maximumPid / 10 * 7) {
        list.append({"files.tasks"_s, AuditArea::Limits, Tr::tr("The system is close to its limit of tasks"), "%1 / %2"_s.arg(snapshot.load.tasks).arg(maximumPid), Tr::tr("No program can start when the limit is reached. Look for a program that creates threads without end."), Severity::Critical, Risk::Low,
                     needed({{"kernel.pid_max"_s, "4194304"_s}}), {}, {}});
    }
    if (const auto watches = m_files->number("/proc/sys/fs/inotify/max_user_watches"_s); watches > 0 && watches < 262144 && input.scheduling.workload != Workload::RealTime) {
        list.append({"files.inotify"_s, AuditArea::Limits, Tr::tr("Few files can be watched"), "fs.inotify.max_user_watches = %1"_s.arg(watches), Tr::tr("Development environments and synchronization tools stop detecting changes. An unused watch costs nothing."), Severity::Information, Risk::Low,
                     needed({{"fs.inotify.max_user_watches"_s, "524288"_s}}), {}, {}});
    }
}

QList<Recommendation> SystemAudit::audit(const AuditInput& input) const
{
    List list;
    processor(input, list);
    memory(input, list);
    storage(input, list);
    network(input, list);
    limits(input, list);

    for (const auto& advice : SchedulerAdvisor(m_files).advise(input.scheduling)) {
        QStringList directives;
        for (const auto& task : advice.tasks) {
            directives.append(systemdDirectives(task));
        }
        list.append({advice.id, areaOf(advice.id), advice.title, advice.evidence, advice.explanation, advice.severity, advice.tasks.isEmpty() ? Risk::Low : Risk::Medium, needed(advice.changes), advice.tasks,
                     directives.isEmpty() ? QString() : Tr::tr("The setting ends with the process. If it is a systemd service, keep it with: %1").arg(directives.join("; "_s))});
    }
    for (const auto& check : ReadinessChecker(m_files, m_runner).check(input.scheduling.workload)) {
        if (check.tone == Tone::Warning || check.tone == Tone::Bad) {
            const auto id = check.fix.isEmpty() ? "ready."_s + check.title : check.fix.first().target;
            list.append({id, areaOf(id), check.title, check.value, check.advice, check.tone == Tone::Bad ? Severity::Warning : Severity::Information, Risk::Low, needed(check.fix), {}, {}});
        }
    }
    for (const auto& finding : input.findings) {
        list.append({finding.id, areaOf(finding.id), finding.title, finding.evidence, finding.explanation, finding.severity, Risk::Low, {}, {}, finding.tunables.isEmpty() ? QString() : Tr::tr("Related parameters: %1").arg(finding.tunables.join(", "_s))});
    }

    // More speed would only make an overheated processor slow down more.
    if (std::ranges::find(input.findings, "cpu.throttled"_s, &Finding::id) != input.findings.end()) {
        list.removeIf([](const Recommendation& item) { return item.id == "cpu.governor"_s || (!item.changes.isEmpty() && item.changes.first().target.endsWith("/scaling_governor"_s)); });
    }

    // The first recommendation for a setting wins: the checks above know the hardware better.
    QSet<QString> targets;
    List result;
    for (auto& item : list) {
        const bool had = !item.changes.isEmpty();
        item.changes.removeIf([&targets](const TuningChange& change) { return targets.contains(change.target); });
        for (const auto& change : std::as_const(item.changes)) {
            targets.insert(change.target);
        }
        if (!had || !item.changes.isEmpty()) {
            result.append(item);
        }
    }
    std::ranges::stable_sort(result, [](const auto& a, const auto& b) { return a.severity != b.severity ? a.severity > b.severity : a.area < b.area; });
    return result;
}

AuditPlan buildPlan(const QList<Recommendation>& selected)
{
    AuditPlan plan;
    for (const auto& item : selected) {
        for (const auto& change : item.changes) {
            (isPersistable(change.target) ? plan.persistent : plan.temporary).append(change);
        }
        plan.tasks += item.tasks;
    }
    return plan;
}

QString systemdDirectives(const TaskSettings& settings)
{
    QStringList result;
    switch (settings.policy) {
    case SchedPolicy::Fifo: result.append("CPUSchedulingPolicy=fifo"_s); break;
    case SchedPolicy::RoundRobin: result.append("CPUSchedulingPolicy=rr"_s); break;
    case SchedPolicy::Batch: result.append("CPUSchedulingPolicy=batch"_s); break;
    case SchedPolicy::Idle: result.append("CPUSchedulingPolicy=idle"_s); break;
    default: break;
    }
    if (isRealTime(settings.policy) && settings.policy != SchedPolicy::Deadline) {
        result.append("CPUSchedulingPriority=%1"_s.arg(settings.priority));
    } else if (settings.nice != 0) {
        result.append("Nice=%1"_s.arg(settings.nice));
    }
    if (!settings.affinity.isEmpty()) {
        result.append("CPUAffinity="_s + text::formatCpuList(settings.affinity));
    }
    return result.join(QLatin1Char(' '));
}

} // namespace lke
