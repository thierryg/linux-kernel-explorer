#include "collect/Subsystems.h"

#include <QRegularExpression>

#include <algorithm>

namespace lke {
namespace {

using Context = InspectionContext;

Tone level(double value, double warning, double bad)
{
    return value >= bad ? Tone::Bad : value >= warning ? Tone::Warning : Tone::Good;
}

QString perSecond(double value)
{
    return text::formatCount(value) + "/s"_s;
}

QString bytesPerSecond(double value)
{
    return text::formatBytes(value) + "/s"_s;
}

QString kernelText(const Context& c, const QString& path)
{
    return c.files.text(path);
}

Fact file(const Context& c, const QString& name, const QString& path, const QString& help = {})
{
    const auto value = c.files.text(path);
    return {name, value.isEmpty() ? "-"_s : value, Tone::Neutral, help.isEmpty() ? path : help};
}

quint64 memory(const Context& c, const char* name)
{
    return c.snapshot.memory.value(QLatin1String(name));
}

Fact size(const Context& c, const char* name)
{
    return {QLatin1String(name), text::formatBytes(static_cast<double>(memory(c, name))), {}, "/proc/meminfo"_s};
}

Fact counter(const Context& c, const char* name)
{
    return {QLatin1String(name), text::formatCount(static_cast<double>(c.snapshot.vm.value(QLatin1String(name)))), {}, "/proc/vmstat"_s};
}

Fact pressure(const QString& name, const Pressure& p)
{
    if (!p.available) {
        return {name, Tr::tr("not supported"), {}, {}};
    }
    return {name, "some %1 %, full %2 % (10 s)"_s.arg(p.some.avg10, 0, 'f', 2).arg(p.full.avg10, 0, 'f', 2), level(p.some.avg10, 10, 40), "/proc/pressure"_s};
}

QStringList drivers(const Context& c, const QString& directory, const QRegularExpression& pattern, const QString& link)
{
    QStringList result;
    for (const auto& name : c.files.list(directory).filter(pattern)) {
        const auto driver = c.files.link("%1/%2/%3"_s.arg(directory, name, link)).section(QLatin1Char('/'), -1);
        if (!driver.isEmpty()) {
            result.append("%1: %2"_s.arg(name, driver));
        }
    }
    return result;
}

/// Bricks whose synthesis is "number of devices, and their drivers".
BrickReport driverReport(const QStringList& list)
{
    BrickReport r;
    r.metric = Tr::tr("%n device(s)", nullptr, static_cast<int>(list.size()));
    for (const auto& item : list) {
        r.facts.append({item.section(": "_s, 0, 0), item.section(": "_s, 1), {}, {}});
    }
    return r;
}

BrickReport syscalls(const Context& c)
{
    BrickReport r;
    r.metric = Tr::tr("%1 threads").arg(c.snapshot.load.tasks);
    r.facts = {file(c, "seccomp"_s, "/proc/sys/kernel/seccomp/actions_avail"_s), file(c, "io_uring_disabled"_s, "/proc/sys/kernel/io_uring_disabled"_s),
               file(c, "ftrace_enabled"_s, "/proc/sys/kernel/ftrace_enabled"_s), file(c, "ptrace_scope"_s, "/proc/sys/kernel/yama/ptrace_scope"_s)};
    return r;
}

BrickReport pseudoFiles(const Context& c)
{
    BrickReport r;
    const auto mounts = text::lines(c.files.read("/proc/self/mounts"_s).value_or(QByteArray()));
    r.metric = Tr::tr("%1 mounts").arg(mounts.size());
    static const QStringList wanted{"proc"_s, "sysfs"_s, "debugfs"_s, "tracefs"_s, "configfs"_s, "securityfs"_s, "bpf"_s, "cgroup2"_s, "devtmpfs"_s};
    for (const auto& mount : mounts) {
        const auto parts = mount.split(QLatin1Char(' '));
        if (wanted.contains(parts.value(2))) {
            r.facts.append({parts.value(2), parts.value(1), {}, parts.value(3)});
        }
    }
    return r;
}

BrickReport processes(const Context& c)
{
    BrickReport r;
    r.metric = perSecond(c.rates.forks) + " fork"_s;
    const auto maximum = c.files.number("/proc/sys/kernel/pid_max"_s);
    const double used = maximum > 0 ? 100.0 * static_cast<double>(c.snapshot.load.tasks) / static_cast<double>(maximum) : 0;
    r.tone = level(used, 70, 90);
    r.facts = {{Tr::tr("Threads"), QString::number(c.snapshot.load.tasks), {}, "/proc/loadavg"_s}, {"pid_max"_s, "%1 (%2)"_s.arg(maximum).arg(text::formatPercent(used)), r.tone, {}},
               {Tr::tr("Running"), QString::number(c.snapshot.stat.running), {}, {}}, {Tr::tr("Blocked on I/O"), QString::number(c.snapshot.stat.blocked), {}, {}},
               file(c, "threads-max"_s, "/proc/sys/kernel/threads-max"_s), {Tr::tr("Created since the boot"), text::formatCount(static_cast<double>(c.snapshot.stat.forks)), {}, {}}};
    return r;
}

BrickReport scheduler(const Context& c)
{
    BrickReport r;
    r.metric = perSecond(c.rates.contextSwitches) + " ctx"_s;
    r.tone = c.snapshot.cpuPressure.available ? level(c.snapshot.cpuPressure.some.avg10, 15, 50) : Tone::Neutral;
    double wait = 0;
    for (const auto& queue : c.rates.runQueues) {
        wait = std::max(wait, queue.waitMsPerSecond);
    }
    r.facts = {pressure(Tr::tr("CPU pressure"), c.snapshot.cpuPressure), {Tr::tr("Context switches"), perSecond(c.rates.contextSwitches), {}, {}},
               {Tr::tr("Longest run queue delay"), "%1 ms/s"_s.arg(wait, 0, 'f', 1), {}, "/proc/schedstat"_s},
               {Tr::tr("Load average"), "%1 %2 %3"_s.arg(c.snapshot.load.one).arg(c.snapshot.load.five).arg(c.snapshot.load.fifteen), {}, {}},
               file(c, "sched_rt_runtime_us"_s, "/proc/sys/kernel/sched_rt_runtime_us"_s), file(c, "sched_autogroup_enabled"_s, "/proc/sys/kernel/sched_autogroup_enabled"_s),
               file(c, Tr::tr("Isolated CPUs"), "/sys/devices/system/cpu/isolated"_s), file(c, Tr::tr("Tickless CPUs"), "/sys/devices/system/cpu/nohz_full"_s)};
    return r;
}

BrickReport virtualMemory(const Context& c)
{
    BrickReport r;
    r.metric = perSecond(c.rates.pageFaults) + " faults"_s;
    const auto limit = memory(c, "CommitLimit"), committed = memory(c, "Committed_AS");
    r.facts = {{Tr::tr("Page faults"), perSecond(c.rates.pageFaults), {}, {}}, {Tr::tr("Major faults"), perSecond(c.rates.majorFaults), level(c.rates.majorFaults, 100, 1000), {}},
               size(c, "PageTables"), size(c, "SecPageTables"), size(c, "AnonPages"), size(c, "Mapped"), size(c, "VmallocUsed"),
               {"Committed_AS"_s, "%1 / %2"_s.arg(text::formatBytes(static_cast<double>(committed)), text::formatBytes(static_cast<double>(limit))), {}, {}},
               file(c, "overcommit_memory"_s, "/proc/sys/vm/overcommit_memory"_s), file(c, "max_map_count"_s, "/proc/sys/vm/max_map_count"_s)};
    return r;
}

BrickReport vfs(const Context& c)
{
    BrickReport r;
    const double used = c.snapshot.maximumFiles > 0 ? 100.0 * static_cast<double>(c.snapshot.openFiles) / static_cast<double>(c.snapshot.maximumFiles) : 0;
    r.metric = Tr::tr("%1 open files").arg(text::formatCount(static_cast<double>(c.snapshot.openFiles)));
    r.tone = level(used, 70, 90);
    const auto dentries = text::words(kernelText(c, "/proc/sys/fs/dentry-state"_s));
    r.facts = {{Tr::tr("Open files"), "%1 / %2"_s.arg(c.snapshot.openFiles).arg(text::formatCount(static_cast<double>(c.snapshot.maximumFiles))), r.tone, "/proc/sys/fs/file-nr"_s},
               {Tr::tr("Cached directory entries"), dentries.value(0), {}, "/proc/sys/fs/dentry-state"_s}, file(c, "inode-nr"_s, "/proc/sys/fs/inode-nr"_s),
               file(c, "inotify.max_user_watches"_s, "/proc/sys/fs/inotify/max_user_watches"_s), file(c, "vfs_cache_pressure"_s, "/proc/sys/vm/vfs_cache_pressure"_s)};
    return r;
}

BrickReport sockets(const Context& c)
{
    BrickReport r;
    const auto content = text::lines(c.files.read("/proc/net/sockstat"_s).value_or(QByteArray()));
    r.metric = content.value(0).section(QLatin1Char(' '), -1) + " sockets"_s;
    for (const auto& line : content) {
        r.facts.append({line.section(QLatin1Char(':'), 0, 0), line.section(QLatin1Char(':'), 1).trimmed(), {}, "/proc/net/sockstat"_s});
    }
    r.facts.append(file(c, "somaxconn"_s, "/proc/sys/net/core/somaxconn"_s));
    return r;
}

BrickReport ipc(const Context& c)
{
    BrickReport r;
    const auto count = [&c](const QString& name) { return std::max<qsizetype>(0, text::lines(c.files.read("/proc/sysvipc/"_s + name).value_or(QByteArray())).size() - 1); };
    r.metric = Tr::tr("%1 segments").arg(count("shm"_s));
    r.facts = {{Tr::tr("Shared memory segments"), QString::number(count("shm"_s)), {}, "/proc/sysvipc/shm"_s}, {Tr::tr("Semaphore arrays"), QString::number(count("sem"_s)), {}, "/proc/sysvipc/sem"_s},
               {Tr::tr("Message queues"), QString::number(count("msg"_s)), {}, "/proc/sysvipc/msg"_s}, size(c, "Shmem"), file(c, "shmmax"_s, "/proc/sys/kernel/shmmax"_s), file(c, "sem"_s, "/proc/sys/kernel/sem"_s)};
    return r;
}

BrickReport security(const Context& c)
{
    BrickReport r;
    const auto modules = kernelText(c, "/sys/kernel/security/lsm"_s);
    r.metric = Tr::tr("%n module(s)", nullptr, static_cast<int>(modules.split(QLatin1Char(','), Qt::SkipEmptyParts).size()));
    const auto taint = c.files.number("/proc/sys/kernel/tainted"_s);
    r.tone = taint == 0 ? Tone::Good : Tone::Warning;
    r.facts = {{"LSM"_s, modules, {}, "/sys/kernel/security/lsm"_s}, file(c, "Lockdown"_s, "/sys/kernel/security/lockdown"_s), {Tr::tr("Tainted"), QString::number(taint), r.tone, decodeTaint(taint).join("\n"_s)}};
    return r;
}

BrickReport crypto(const Context& c)
{
    BrickReport r;
    const auto content = c.files.read("/proc/crypto"_s).value_or(QByteArray());
    int algorithms = 0, accelerated = 0;
    QStringList names;
    for (const auto& line : text::lines(content)) {
        if (line.startsWith("name "_s)) {
            ++algorithms;
        } else if (line.startsWith("driver "_s) && line.contains(QRegularExpression("aesni|avx|sse|ce|ccp|qat|vaes|pclmul"_s))) {
            ++accelerated;
            names.append(line.section(QLatin1Char(':'), 1).trimmed());
        }
    }
    r.metric = Tr::tr("%1 algorithms").arg(algorithms);
    r.facts = {{Tr::tr("Registered algorithms"), QString::number(algorithms), {}, "/proc/crypto"_s}, {Tr::tr("Accelerated"), QString::number(accelerated), {}, names.mid(0, 40).join("\n"_s)},
               file(c, "FIPS"_s, "/proc/sys/crypto/fips_enabled"_s), file(c, "entropy_avail"_s, "/proc/sys/kernel/random/entropy_avail"_s)};
    return r;
}

BrickReport tracing(const Context& c)
{
    BrickReport r;
    r.metric = kernelText(c, "/proc/sys/kernel/ftrace_enabled"_s) == "1"_s ? "ftrace on"_s : "ftrace off"_s;
    r.facts = {file(c, "perf_event_paranoid"_s, "/proc/sys/kernel/perf_event_paranoid"_s), file(c, "unprivileged_bpf_disabled"_s, "/proc/sys/kernel/unprivileged_bpf_disabled"_s),
               file(c, "bpf_stats_enabled"_s, "/proc/sys/kernel/bpf_stats_enabled"_s), file(c, "bpf_jit_enable"_s, "/proc/sys/net/core/bpf_jit_enable"_s),
               {"PMU"_s, c.files.list("/sys/bus/event_source/devices"_s).join(QLatin1Char(' ')), {}, "/sys/bus/event_source/devices"_s},
               {"BTF"_s, c.files.exists("/sys/kernel/btf/vmlinux"_s) ? Tr::tr("yes") : Tr::tr("no"), {}, "/sys/kernel/btf/vmlinux"_s}};
    return r;
}

BrickReport reclaim(const Context& c)
{
    BrickReport r;
    r.metric = Tr::tr("%1 used").arg(text::formatPercent(c.rates.memoryUsedPercent));
    r.tone = std::max(level(c.rates.memoryUsedPercent, 80, 93), c.snapshot.memoryPressure.available ? level(c.snapshot.memoryPressure.some.avg10, 5, 20) : Tone::Neutral);
    r.facts = {pressure(Tr::tr("Memory pressure"), c.snapshot.memoryPressure), {Tr::tr("Swap in"), bytesPerSecond(c.rates.swapInBytes), {}, {}}, {Tr::tr("Swap out"), bytesPerSecond(c.rates.swapOutBytes), {}, {}},
               counter(c, "pgscan_kswapd"), counter(c, "pgscan_direct"), counter(c, "pgsteal_kswapd"), counter(c, "allocstall_normal"), counter(c, "compact_stall"), counter(c, "oom_kill"),
               file(c, "swappiness"_s, "/proc/sys/vm/swappiness"_s), file(c, "min_free_kbytes"_s, "/proc/sys/vm/min_free_kbytes"_s)};
    return r;
}

BrickReport pageCache(const Context& c)
{
    BrickReport r;
    r.metric = text::formatBytes(static_cast<double>(memory(c, "Cached")));
    r.facts = {size(c, "Cached"), size(c, "Buffers"), size(c, "Dirty"), size(c, "Writeback"), size(c, "Active(file)"), size(c, "Inactive(file)"),
               file(c, "dirty_ratio"_s, "/proc/sys/vm/dirty_ratio"_s), file(c, "dirty_background_ratio"_s, "/proc/sys/vm/dirty_background_ratio"_s), counter(c, "nr_dirtied"), counter(c, "nr_written")};
    return r;
}

BrickReport allocators(const Context& c)
{
    BrickReport r;
    r.metric = "slab "_s + text::formatBytes(static_cast<double>(memory(c, "Slab")));
    r.facts = {size(c, "Slab"), size(c, "SReclaimable"), size(c, "SUnreclaim"), size(c, "KernelStack"), size(c, "Percpu"), size(c, "MemFree"), {"HugePages_Total"_s, QString::number(memory(c, "HugePages_Total")), {}, "/proc/meminfo"_s}, size(c, "AnonHugePages"),
               file(c, "Transparent huge pages"_s, "/sys/kernel/mm/transparent_hugepage/enabled"_s)};
    for (const auto& zone : parse::buddyInfo(c.files.read("/proc/buddyinfo"_s).value_or(QByteArray()))) {
        const double unusable = 100.0 * zone.unusable(9);
        r.facts.append({Tr::tr("Fragmentation of zone %1").arg(zone.zone), text::formatPercent(unusable), zone.zone == "Normal"_s ? level(unusable, 90, 99) : Tone::Neutral, Tr::tr("Share of the free memory that cannot provide a 2 MiB page.")});
    }
    return r;
}

BrickReport fileSystems(const Context& c)
{
    BrickReport r;
    QMap<QString, int> types;
    for (const auto& mount : text::lines(c.files.read("/proc/self/mounts"_s).value_or(QByteArray()))) {
        if (mount.startsWith("/dev/"_s) && !mount.contains(" squashfs "_s)) {
            ++types[mount.section(QLatin1Char(' '), 2, 2)];
            r.facts.append({mount.section(QLatin1Char(' '), 1, 1), mount.section(QLatin1Char(' '), 2, 2), {}, mount.section(QLatin1Char(' '), 3, 3)});
        }
    }
    r.metric = QStringList(types.keys()).join(QLatin1Char(' '));
    int registered = 0;
    for (const auto& line : text::lines(c.files.read("/proc/filesystems"_s).value_or(QByteArray()))) {
        registered += line.startsWith(QLatin1Char('\t')) ? 1 : 0;
    }
    r.facts.append({Tr::tr("Registered disk file systems"), QString::number(registered), {}, "/proc/filesystems"_s});
    return r;
}

BrickReport protocols(const Context& c)
{
    BrickReport r;
    r.metric = Tr::tr("%1 TCP connections").arg(c.snapshot.protocols.value("Tcp.CurrEstab"_s));
    r.tone = c.rates.tcpSegments > 50 ? level(c.rates.tcpRetransmitPercent, 2, 8) : Tone::Good;
    r.facts = {{Tr::tr("Retransmissions"), text::formatPercent(c.rates.tcpRetransmitPercent), r.tone, "/proc/net/snmp"_s}, {Tr::tr("Listen queue overflows"), perSecond(c.rates.listenOverflows), {}, "/proc/net/netstat"_s},
               file(c, Tr::tr("Congestion control"), "/proc/sys/net/ipv4/tcp_congestion_control"_s), file(c, "tcp_rmem"_s, "/proc/sys/net/ipv4/tcp_rmem"_s), file(c, "tcp_wmem"_s, "/proc/sys/net/ipv4/tcp_wmem"_s),
               {"UDP InErrors"_s, QString::number(c.snapshot.protocols.value("Udp.InErrors"_s)), {}, {}}, file(c, "ip_forward"_s, "/proc/sys/net/ipv4/ip_forward"_s)};
    return r;
}

BrickReport netfilter(const Context& c)
{
    BrickReport r;
    if (c.snapshot.conntrackMaximum == 0) {
        r.metric = Tr::tr("inactive");
        return r;
    }
    const double used = 100.0 * static_cast<double>(c.snapshot.conntrackCount) / static_cast<double>(c.snapshot.conntrackMaximum);
    r.metric = Tr::tr("%1 flows").arg(c.snapshot.conntrackCount);
    r.tone = level(used, 70, 90);
    r.facts = {{Tr::tr("Tracked connections"), "%1 / %2"_s.arg(c.snapshot.conntrackCount).arg(c.snapshot.conntrackMaximum), r.tone, {}}, file(c, "nf_conntrack_buckets"_s, "/proc/sys/net/netfilter/nf_conntrack_buckets"_s)};
    return r;
}

BrickReport time(const Context& c)
{
    BrickReport r;
    const auto source = "/sys/devices/system/clocksource/clocksource0/"_s;
    r.metric = kernelText(c, source + "current_clocksource"_s);
    r.tone = r.metric == "hpet"_s || r.metric == "acpi_pm"_s ? Tone::Warning : Tone::Good; // Slow to read.
    r.facts = {{Tr::tr("Clock source"), r.metric, r.tone, source}, file(c, Tr::tr("Available sources"), source + "available_clocksource"_s),
               file(c, Tr::tr("Clock event device"), "/sys/devices/system/clockevents/clockevent0/current_device"_s), file(c, "timer_migration"_s, "/proc/sys/kernel/timer_migration"_s),
               {Tr::tr("Uptime"), text::formatDuration(static_cast<quint64>(c.snapshot.uptime)), {}, {}}};
    return r;
}

BrickReport interrupts(const Context& c)
{
    BrickReport r;
    r.metric = perSecond(c.rates.interrupts);
    r.facts = {{Tr::tr("Interrupts"), perSecond(c.rates.interrupts), {}, "/proc/interrupts"_s}, {Tr::tr("Software interrupts"), perSecond(c.rates.softIrqs), {}, "/proc/softirqs"_s},
               {Tr::tr("CPU time in interrupts"), text::formatPercent(c.rates.cpu.irq + c.rates.cpu.softIrq), level(c.rates.cpu.irq + c.rates.cpu.softIrq, 10, 30), {}},
               file(c, Tr::tr("Default affinity"), "/proc/irq/default_smp_affinity"_s)};
    return r;
}

BrickReport blockLayer(const Context& c)
{
    BrickReport r;
    double read = 0, write = 0, busiest = 0;
    for (const auto& disk : c.rates.disks) {
        read += disk.readBytes, write += disk.writeBytes, busiest = std::max(busiest, disk.utilization);
        r.facts.append({disk.name, Tr::tr("%1 read, %2 written, %3 busy, %4 ms wait").arg(bytesPerSecond(disk.readBytes), bytesPerSecond(disk.writeBytes), text::formatPercent(disk.utilization)).arg(disk.awaitMs, 0, 'f', 2), level(disk.utilization, 70, 90), {}});
    }
    r.metric = bytesPerSecond(read + write);
    r.tone = level(busiest, 70, 95);
    r.facts.append(pressure(Tr::tr("I/O pressure"), c.snapshot.ioPressure));
    return r;
}

BrickReport ioScheduler(const Context& c)
{
    BrickReport r;
    static const QRegularExpression selected("\\[([\\w-]+)\\]"_s);
    QStringList used;
    for (const auto& disk : c.snapshot.disks) {
        const auto value = kernelText(c, "/sys/block/%1/queue/scheduler"_s.arg(disk.name));
        r.facts.append({disk.name, value, {}, "/sys/block/%1/queue/scheduler"_s.arg(disk.name)});
        if (const auto name = selected.match(value).captured(1); !used.contains(name)) {
            used.append(name);
        }
    }
    r.metric = used.join(QLatin1Char(' ')).trimmed();
    return r;
}

BrickReport packetScheduler(const Context& c)
{
    BrickReport r;
    r.metric = kernelText(c, "/proc/sys/net/core/default_qdisc"_s);
    r.tone = c.rates.softnetDrops > 0 ? Tone::Bad : c.rates.softnetSqueezes > 10 ? Tone::Warning : Tone::Good;
    r.facts = {{"default_qdisc"_s, r.metric, {}, {}}, {Tr::tr("Packets dropped by the backlog"), perSecond(c.rates.softnetDrops), r.tone, "/proc/net/softnet_stat"_s}, {Tr::tr("Exhausted budgets"), perSecond(c.rates.softnetSqueezes), {}, "/proc/net/softnet_stat"_s},
               file(c, "netdev_max_backlog"_s, "/proc/sys/net/core/netdev_max_backlog"_s), file(c, "netdev_budget"_s, "/proc/sys/net/core/netdev_budget"_s)};
    return r;
}

BrickReport deviceModel(const Context& c)
{
    BrickReport r;
    const auto modules = text::lines(c.files.read("/proc/modules"_s).value_or(QByteArray())).size();
    r.metric = Tr::tr("%1 modules").arg(modules);
    r.facts = {{Tr::tr("Loaded modules"), QString::number(modules), {}, "/proc/modules"_s}, {Tr::tr("Buses"), c.files.list("/sys/bus"_s).join(QLatin1Char(' ')), {}, "/sys/bus"_s},
               {Tr::tr("Classes"), QString::number(c.files.list("/sys/class"_s).size()), {}, "/sys/class"_s}, file(c, "modules_disabled"_s, "/proc/sys/kernel/modules_disabled"_s)};
    return r;
}

BrickReport power(const Context& c)
{
    BrickReport r;
    quint64 sum = 0;
    for (const auto& frequency : c.snapshot.frequencies) {
        sum += frequency.currentKhz;
    }
    const auto count = static_cast<quint64>(c.snapshot.frequencies.size());
    r.metric = count > 0 ? "%1 GHz"_s.arg(static_cast<double>(sum / count) / 1e6, 0, 'f', 2) : Tr::tr("fixed");
    r.tone = c.rates.throttleEvents > 0 ? Tone::Bad : Tone::Good;
    const auto directory = "/sys/devices/system/cpu/cpu0/"_s;
    r.facts = {file(c, Tr::tr("Frequency driver"), directory + "cpufreq/scaling_driver"_s), file(c, Tr::tr("Governor"), directory + "cpufreq/scaling_governor"_s), file(c, Tr::tr("Energy preference"), directory + "cpufreq/energy_performance_preference"_s),
               file(c, Tr::tr("Idle driver"), "/sys/devices/system/cpu/cpuidle/current_driver"_s), {Tr::tr("Thermal throttling events"), QString::number(c.snapshot.throttleEvents), r.tone, {}}, file(c, Tr::tr("Sleep modes"), "/sys/power/mem_sleep"_s)};
    for (const auto& state : c.files.list(directory + "cpuidle"_s)) {
        const auto path = directory + "cpuidle/%1/"_s.arg(state);
        r.facts.append({Tr::tr("Idle state %1").arg(kernelText(c, path + "name"_s)), Tr::tr("exit latency %1 µs").arg(kernelText(c, path + "latency"_s)), {}, path});
    }
    return r;
}

BrickReport tty(const Context& c)
{
    BrickReport r;
    const auto pty = kernelText(c, "/proc/sys/kernel/pty/nr"_s);
    r.metric = "%1 pty"_s.arg(pty);
    r.facts = {{Tr::tr("Pseudo terminals"), pty, {}, {}}, file(c, "pty max"_s, "/proc/sys/kernel/pty/max"_s), file(c, Tr::tr("Consoles"), "/proc/consoles"_s), file(c, Tr::tr("Line disciplines"), "/proc/tty/ldiscs"_s)};
    return r;
}

BrickReport blockDrivers(const Context& c)
{
    return driverReport(drivers(c, "/sys/block"_s, QRegularExpression("^(sd|vd|xvd|mmcblk)"_s), "device/driver"_s) + drivers(c, "/sys/class/nvme"_s, QRegularExpression("^nvme"_s), "device/driver"_s));
}
BrickReport networkDrivers(const Context& c) { return driverReport(drivers(c, "/sys/class/net"_s, QRegularExpression("."_s), "device/driver"_s)); }
BrickReport graphics(const Context& c) { return driverReport(drivers(c, "/sys/class/drm"_s, QRegularExpression("^card\\d+$"_s), "device/driver"_s)); }
BrickReport sound(const Context& c) { return driverReport(drivers(c, "/sys/class/sound"_s, QRegularExpression("^card\\d+$"_s), "device/driver"_s)); }
BrickReport usb(const Context& c) { return driverReport(drivers(c, "/sys/bus/usb/devices"_s, QRegularExpression("^\\d+-[\\d.]+$"_s), "driver"_s)); }

BrickReport processor(const Context& c)
{
    BrickReport r;
    r.metric = text::formatPercent(c.rates.cpu.busy);
    r.tone = level(c.rates.cpu.busy, 80, 95);
    const auto& cpu = c.rates.cpu;
    r.facts = {{Tr::tr("User"), text::formatPercent(cpu.user), {}, {}}, {Tr::tr("System"), text::formatPercent(cpu.system), {}, {}}, {Tr::tr("I/O wait"), text::formatPercent(cpu.ioWait), {}, {}}, {Tr::tr("Stolen"), text::formatPercent(cpu.steal), {}, {}},
               file(c, Tr::tr("Online"), "/sys/devices/system/cpu/online"_s), file(c, "SMT"_s, "/sys/devices/system/cpu/smt/control"_s)};
    return r;
}

BrickReport memoryHardware(const Context& c)
{
    BrickReport r;
    r.metric = text::formatBytes(static_cast<double>(memory(c, "MemTotal")));
    r.facts = {size(c, "MemTotal"), size(c, "MemAvailable"), size(c, "SwapTotal"), size(c, "SwapFree"), size(c, "DirectMap4k"), size(c, "DirectMap2M"), size(c, "DirectMap1G"), size(c, "HardwareCorrupted"),
               file(c, Tr::tr("NUMA nodes"), "/sys/devices/system/node/online"_s), counter(c, "nr_tlb_remote_flush")};
    return r;
}

BrickReport disks(const Context& c)
{
    BrickReport r;
    for (const auto& disk : c.snapshot.disks) {
        const auto directory = "/sys/block/%1/"_s.arg(disk.name);
        const auto bytes = static_cast<double>(c.files.number(directory + "size"_s)) * 512;
        if (bytes > 0) {
            r.facts.append({disk.name, "%1 %2"_s.arg(kernelText(c, directory + "device/model"_s), text::formatBytes(bytes)), {}, directory});
        }
    }
    r.metric = Tr::tr("%n disk(s)", nullptr, static_cast<int>(r.facts.size()));
    return r;
}

BrickReport adapters(const Context& c)
{
    BrickReport r;
    double traffic = 0;
    for (const auto& interface : c.rates.interfaces) {
        if (c.files.exists("/sys/class/net/%1/device"_s.arg(interface.name))) {
            traffic += interface.rxBytes + interface.txBytes;
            r.tone = std::max(r.tone, interface.drops + interface.errors > 1 ? Tone::Warning : Tone::Good);
            r.facts.append({interface.name, Tr::tr("%1 received, %2 sent").arg(bytesPerSecond(interface.rxBytes), bytesPerSecond(interface.txBytes)), {}, {}});
        }
    }
    r.metric = bytesPerSecond(traffic);
    return r;
}

BrickReport graphicsHardware(const Context& c)
{
    BrickReport r;
    double highest = -1;
    for (qsizetype i = 0; i < c.snapshot.gpus.size(); ++i) {
        const auto& gpu = c.snapshot.gpus[i];
        const double load = c.rates.gpuUtilization.value(i, gpu.utilization);
        highest = std::max(highest, load);
        QStringList parts{gpu.suspended ? Tr::tr("suspended") : load < 0 ? Tr::tr("load unknown") : text::formatPercent(load)};
        if (gpu.memoryTotal > 0) {
            parts.append("%1 / %2"_s.arg(text::formatBytes(static_cast<double>(gpu.memoryUsed)), text::formatBytes(static_cast<double>(gpu.memoryTotal))));
        }
        if (gpu.celsius > 0) {
            parts.append("%1 °C"_s.arg(gpu.celsius));
        }
        r.facts.append({gpu.name, parts.join(", "_s), {}, {}});
    }
    r.metric = highest < 0 ? "-"_s : text::formatPercent(highest);
    r.tone = highest < 0 ? Tone::Neutral : level(highest, 90, 101);
    return r;
}

BrickReport peripherals(const Context& c)
{
    BrickReport r;
    const auto count = c.files.list("/sys/bus/pci/devices"_s).size();
    r.metric = "%1 PCI"_s.arg(count);
    r.facts = {{Tr::tr("PCI devices"), QString::number(count), {}, "/sys/bus/pci/devices"_s}, {Tr::tr("USB devices"), QString::number(c.files.list("/sys/bus/usb/devices"_s).filter(QRegularExpression("^[^:]+$"_s)).size()), {}, {}},
               {Tr::tr("IOMMU groups"), QString::number(c.files.list("/sys/kernel/iommu_groups"_s).size()), {}, {}}};
    for (const auto& sensor : c.snapshot.sensors) {
        r.facts.append({"%1 %2"_s.arg(sensor.chip, sensor.label), "%1 °C"_s.arg(sensor.celsius), sensor.critical > 0 && sensor.celsius > sensor.critical - 5 ? Tone::Bad : Tone::Neutral, {}});
    }
    return r;
}

} // namespace

QString layerName(KernelLayer layer)
{
    switch (layer) {
    case KernelLayer::Interface: return Tr::tr("User space interfaces");
    case KernelLayer::Core: return Tr::tr("Core subsystems");
    case KernelLayer::Internal: return Tr::tr("Internal services");
    case KernelLayer::Abstraction: return Tr::tr("Hardware abstraction");
    case KernelLayer::Drivers: return Tr::tr("Device drivers");
    case KernelLayer::Hardware: return Tr::tr("Hardware");
    }
    return {};
}

QString functionName(KernelFunction function)
{
    switch (function) {
    case KernelFunction::System: return Tr::tr("System");
    case KernelFunction::Processing: return Tr::tr("Processing");
    case KernelFunction::Memory: return Tr::tr("Memory");
    case KernelFunction::Storage: return Tr::tr("Storage");
    case KernelFunction::Network: return Tr::tr("Network");
    case KernelFunction::Human: return Tr::tr("Devices");
    }
    return {};
}

QList<KernelBrick> kernelMap()
{
    using enum KernelLayer;
    using F = KernelFunction;
    return {
        {"procsys"_s, Interface, F::System, "/proc, /sys"_s, Tr::tr("Pseudo file systems that expose the kernel to user space."), "fs/proc, fs/sysfs"_s, {"/proc"_s, "/sys"_s}, {}, "explorer"_s, pseudoFiles},
        {"syscalls"_s, Interface, F::Processing, Tr::tr("System calls"), Tr::tr("Entry point of every request made by a program."), "arch/*/entry, kernel/sys.c"_s, {"/proc/self/syscall"_s}, "kernel."_s, "tracing"_s, syscalls},
        {"vm"_s, Interface, F::Memory, Tr::tr("Virtual memory"), Tr::tr("Address space of each process: mmap, page tables and page faults."), "mm/mmap.c, mm/memory.c"_s, {"/proc/self/maps"_s, "/proc/vmstat"_s}, "vm."_s, "memory"_s, virtualMemory},
        {"vfs"_s, Interface, F::Storage, "VFS"_s, Tr::tr("Common interface of every file system: open, read, write and their caches."), "fs/"_s, {"/proc/sys/fs"_s, "/proc/filesystems"_s}, "fs."_s, {}, vfs},
        {"sockets"_s, Interface, F::Network, "Sockets"_s, Tr::tr("Programming interface of the network."), "net/socket.c"_s, {"/proc/net/sockstat"_s}, "net.core."_s, {}, sockets},
        {"tty"_s, Interface, F::Human, Tr::tr("Terminals"), Tr::tr("Consoles, serial lines, pseudo terminals and their line disciplines."), "drivers/tty"_s, {"/proc/tty"_s, "/sys/class/tty"_s}, "kernel.pty."_s, "devices"_s, tty},

        {"security"_s, Core, F::System, Tr::tr("Security"), Tr::tr("Linux Security Modules: every sensitive operation asks for their approval."), "security/"_s, {"/sys/kernel/security"_s}, "kernel."_s, "security"_s, security},
        {"process"_s, Core, F::Processing, Tr::tr("Processes"), Tr::tr("Creation, signals and end of processes and threads."), "kernel/fork.c, kernel/signal.c, kernel/exit.c"_s, {"/proc/loadavg"_s}, "kernel."_s, "processes"_s, processes},
        {"reclaim"_s, Core, F::Memory, Tr::tr("Paging and reclaim"), Tr::tr("Finds free memory: page replacement, swap, compaction and the OOM killer."), "mm/vmscan.c, mm/compaction.c, mm/oom_kill.c"_s, {"/proc/pressure/memory"_s, "/proc/swaps"_s}, "vm."_s, "memory"_s, reclaim},
        {"filesystems"_s, Core, F::Storage, Tr::tr("File systems"), Tr::tr("Organization of the files on the disks, or on the network."), "fs/ext4, fs/xfs, fs/btrfs"_s, {"/proc/self/mounts"_s, "/sys/fs"_s}, "fs."_s, {}, fileSystems},
        {"protocols"_s, Core, F::Network, Tr::tr("Protocols"), Tr::tr("TCP, UDP, IP and their congestion control."), "net/ipv4, net/ipv6"_s, {"/proc/net/snmp"_s, "/proc/net/netstat"_s}, "net.ipv4."_s, {}, protocols},
        {"ipc"_s, Core, F::Human, "IPC"_s, Tr::tr("Communication between processes: shared memory, semaphores, queues, futexes."), "ipc/, kernel/futex"_s, {"/proc/sysvipc"_s}, "kernel."_s, {}, ipc},

        {"tracing"_s, Internal, F::System, Tr::tr("Tracing and eBPF"), Tr::tr("ftrace, perf events, kprobes and eBPF programs."), "kernel/trace, kernel/bpf, kernel/events"_s, {"/sys/kernel/tracing"_s, "/sys/kernel/btf"_s}, "kernel."_s, "tracing"_s, tracing},
        {"scheduler"_s, Internal, F::Processing, Tr::tr("Process scheduler"), Tr::tr("Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes."), "kernel/sched"_s, {"/proc/schedstat"_s, "/proc/pressure/cpu"_s}, "kernel.sched"_s, "scheduler"_s, scheduler},
        {"pagecache"_s, Internal, F::Memory, Tr::tr("Page cache"), Tr::tr("Keeps the content of files in memory and writes it back later."), "mm/filemap.c, mm/page-writeback.c"_s, {"/proc/meminfo"_s}, "vm.dirty"_s, "memory"_s, pageCache},
        {"crypto"_s, Internal, F::Storage, Tr::tr("Cryptography"), Tr::tr("Algorithms used by dm-crypt, IPsec, WireGuard and module signatures."), "crypto/"_s, {"/proc/crypto"_s}, "crypto."_s, {}, crypto},
        {"netfilter"_s, Internal, F::Network, "Netfilter"_s, Tr::tr("Packet filtering, address translation and connection tracking."), "net/netfilter"_s, {"/proc/sys/net/netfilter"_s}, "net.netfilter."_s, {}, netfilter},
        {"model"_s, Internal, F::Human, Tr::tr("Device model"), Tr::tr("Buses, classes, drivers and loadable modules."), "drivers/base, kernel/module"_s, {"/sys/devices"_s, "/proc/modules"_s}, {}, "modules"_s, deviceModel},

        {"time"_s, Abstraction, F::System, Tr::tr("Time"), Tr::tr("Clock sources, high resolution timers and the tick."), "kernel/time"_s, {"/sys/devices/system/clocksource"_s}, "kernel.timer"_s, {}, time},
        {"irq"_s, Abstraction, F::Processing, Tr::tr("Interrupts"), Tr::tr("Hardware interrupts, software interrupts and workqueues."), "kernel/irq, kernel/softirq.c"_s, {"/proc/interrupts"_s, "/proc/softirqs"_s}, {}, "scheduler"_s, interrupts},
        {"allocators"_s, Abstraction, F::Memory, Tr::tr("Allocators"), Tr::tr("Buddy allocator of physical pages and SLUB allocator of objects."), "mm/page_alloc.c, mm/slub.c"_s, {"/proc/buddyinfo"_s, "/proc/slabinfo"_s}, "vm."_s, "memory"_s, allocators},
        {"block"_s, Abstraction, F::Storage, Tr::tr("Block layer"), Tr::tr("Merges and dispatches disk requests to the hardware queues."), "block/"_s, {"/proc/diskstats"_s, "/sys/block"_s}, "vm.dirty"_s, "performance"_s, blockLayer},
        {"qdisc"_s, Abstraction, F::Network, Tr::tr("Packet scheduler"), Tr::tr("Queues packets before the adapter, and processes the received ones."), "net/sched, net/core/dev.c"_s, {"/proc/net/softnet_stat"_s}, "net.core."_s, {}, packetScheduler},
        {"power"_s, Abstraction, F::Human, Tr::tr("Power management"), Tr::tr("Frequencies, idle states, sleep and temperature limits."), "drivers/cpufreq, drivers/cpuidle, kernel/power"_s, {"/sys/power"_s, "/sys/devices/system/cpu/cpufreq"_s}, {}, "tuning"_s, power},

        {"usb"_s, Drivers, F::System, "USB"_s, Tr::tr("Universal Serial Bus stack and its class drivers."), "drivers/usb"_s, {"/sys/bus/usb"_s}, {}, "hardware"_s, usb},
        {"sound"_s, Drivers, F::Processing, "ALSA"_s, Tr::tr("Sound cards and codecs."), "sound/"_s, {"/proc/asound"_s}, {}, "hardware"_s, sound},
        {"iosched"_s, Drivers, F::Memory, Tr::tr("I/O scheduler"), Tr::tr("Order of the disk requests: none, mq-deadline, kyber or bfq."), "block/mq-deadline.c, block/bfq-iosched.c"_s, {"/sys/block"_s}, {}, "tuning"_s, ioScheduler},
        {"blockdrv"_s, Drivers, F::Storage, Tr::tr("Disk drivers"), Tr::tr("NVMe, SATA, SCSI, MMC and virtio drivers."), "drivers/nvme, drivers/ata, drivers/scsi"_s, {"/sys/class/nvme"_s}, {}, "hardware"_s, blockDrivers},
        {"netdrv"_s, Drivers, F::Network, Tr::tr("Network drivers"), Tr::tr("Ethernet, Wi-Fi and virtual interfaces."), "drivers/net"_s, {"/sys/class/net"_s}, {}, "hardware"_s, networkDrivers},
        {"drm"_s, Drivers, F::Human, "DRM"_s, Tr::tr("Direct Rendering Manager: displays and graphics processors."), "drivers/gpu/drm"_s, {"/sys/class/drm"_s}, {}, "hardware"_s, graphics},

        {"pci"_s, Hardware, F::System, Tr::tr("Buses and sensors"), Tr::tr("PCI Express, USB controllers, IOMMU and temperature sensors."), "drivers/pci, drivers/iommu"_s, {"/sys/bus/pci"_s}, {}, "hardware"_s, peripherals},
        {"cpu"_s, Hardware, F::Processing, Tr::tr("Processor"), Tr::tr("Cores, threads, registers and caches."), "arch/"_s, {"/proc/cpuinfo"_s, "/proc/stat"_s}, {}, "performance"_s, processor},
        {"ram"_s, Hardware, F::Memory, "MMU, RAM"_s, Tr::tr("Physical memory, address translation and TLB."), "arch/*/mm"_s, {"/proc/meminfo"_s, "/proc/zoneinfo"_s}, "vm."_s, "memory"_s, memoryHardware},
        {"disk"_s, Hardware, F::Storage, Tr::tr("Disks"), Tr::tr("Physical storage devices."), {}, {"/sys/block"_s}, {}, "hardware"_s, disks},
        {"nic"_s, Hardware, F::Network, Tr::tr("Network adapters"), Tr::tr("Physical network devices and their traffic."), {}, {"/proc/net/dev"_s}, {}, "performance"_s, adapters},
        {"gpu"_s, Hardware, F::Human, Tr::tr("GPU and inputs"), Tr::tr("Graphics processors and input devices."), {}, {"/sys/class/drm"_s, "/sys/class/input"_s}, {}, "performance"_s, graphicsHardware},
    };
}

} // namespace lke
