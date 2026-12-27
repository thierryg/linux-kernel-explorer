#include "collect/SnapshotCollector.h"

#include <algorithm>
#include <cmath>
#include <ctime>
#include <unistd.h>

namespace lke {
namespace {

constexpr quint64 kSlowPeriod = 5; ///< GPU and sensors: one sample out of five.
constexpr double kSectorBytes = 512; ///< Unit of /proc/diskstats, whatever the device.

QByteArray content(const IFileSystem& files, const QString& path)
{
    return files.read(path).value_or(QByteArray());
}

qint64 monotonicMilliseconds()
{
    timespec now{};
    ::clock_gettime(CLOCK_MONOTONIC, &now);
    return qint64{now.tv_sec} * 1000 + now.tv_nsec / 1'000'000;
}

double delta(quint64 previous, quint64 current)
{
    return current >= previous ? static_cast<double>(current - previous) : 0.0;
}

CpuShare share(const CpuTimes& a, const CpuTimes& b)
{
    // The idle and iowait counters of the kernel can decrease slightly, so the total is
    // the sum of the corrected differences.
    const double user = delta(a.user + a.nice, b.user + b.nice), system = delta(a.system, b.system);
    const double wait = delta(a.ioWait, b.ioWait), idle = delta(a.idle, b.idle);
    const double irq = delta(a.irq, b.irq), soft = delta(a.softIrq, b.softIrq), steal = delta(a.steal, b.steal);
    const double total = user + system + wait + idle + irq + soft + steal;
    if (total <= 0) {
        return {};
    }
    const double scale = 100.0 / total;
    return {(total - idle - wait) * scale, user * scale, system * scale, wait * scale, irq * scale, soft * scale, steal * scale};
}

} // namespace

bool isPhysicalDisk(const IFileSystem& files, const QString& name)
{
    static const QStringList virtualPrefixes{"loop"_s, "ram"_s, "zram"_s, "dm-"_s, "md"_s, "sr"_s, "fd"_s};
    return std::ranges::none_of(virtualPrefixes, [&name](const auto& prefix) { return name.startsWith(prefix); }) &&
           files.exists("/sys/block/"_s + name);
}

SnapshotCollector::SnapshotCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner)
    : m_files(std::move(files)), m_runner(std::move(runner))
{
}

Snapshot SnapshotCollector::collect()
{
    const auto& files = *m_files;
    Snapshot result;
    result.time = QDateTime::currentDateTime();
    result.monotonicMs = monotonicMilliseconds();
    result.uptime = files.text("/proc/uptime"_s).section(QLatin1Char(' '), 0, 0).toDouble();
    result.stat = parse::kernelStat(content(files, "/proc/stat"_s));
    result.load = parse::loadAverage(content(files, "/proc/loadavg"_s));
    result.memory = text::counters(content(files, "/proc/meminfo"_s));
    result.vm = text::counters(content(files, "/proc/vmstat"_s));
    result.cpuPressure = parse::pressure(content(files, "/proc/pressure/cpu"_s));
    result.memoryPressure = parse::pressure(content(files, "/proc/pressure/memory"_s));
    result.ioPressure = parse::pressure(content(files, "/proc/pressure/io"_s));
    result.runQueues = parse::schedstat(content(files, "/proc/schedstat"_s));
    for (const auto& disk : parse::diskstats(content(files, "/proc/diskstats"_s))) {
        if (isPhysicalDisk(files, disk.name)) {
            result.disks.append(disk);
        }
    }
    collectNetwork(result);
    collectFrequencies(result);
    const auto handles = text::words(files.text("/proc/sys/fs/file-nr"_s));
    result.openFiles = text::number(handles.value(0));
    result.maximumFiles = text::number(handles.value(2));

    if (m_calls++ % kSlowPeriod == 0) {
        m_gpus = gpus();
        m_sensors = sensors();
    }
    result.gpus = m_gpus;
    // The Intel load is a difference between two samples, so its counter is always read.
    for (const auto& card : files.list("/sys/class/drm"_s)) {
        const auto path = "/sys/class/drm/%1/gt/gt0/rc6_residency_ms"_s.arg(card);
        for (auto& gpu : result.gpus) {
            if (gpu.usesResidency && !card.contains(QLatin1Char('-')) && files.exists(path)) {
                gpu.idleResidencyMs = files.number(path);
            }
        }
    }
    result.sensors = m_sensors;
    return result;
}

void SnapshotCollector::collectNetwork(Snapshot& snapshot) const
{
    const auto& files = *m_files;
    snapshot.interfaces = parse::netDev(content(files, "/proc/net/dev"_s));
    for (auto& interface : snapshot.interfaces) {
        const auto directory = "/sys/class/net/%1/"_s.arg(interface.name);
        interface.up = files.text(directory + "operstate"_s) == "up"_s;
        // Virtual links announce an arbitrary speed: 10 Gbit/s for the containers.
        const int speed = files.exists(directory + "device"_s) ? files.text(directory + "speed"_s).toInt() : 0; // -1 when unknown.
        interface.speedMbps = speed > 0 ? static_cast<quint64>(speed) : 0;
    }
    snapshot.protocols = parse::protocolCounters(content(files, "/proc/net/snmp"_s));
    snapshot.protocols.insert(parse::protocolCounters(content(files, "/proc/net/netstat"_s)));
    snapshot.softnet = parse::softnet(content(files, "/proc/net/softnet_stat"_s));
    snapshot.conntrackCount = files.number("/proc/sys/net/netfilter/nf_conntrack_count"_s);
    snapshot.conntrackMaximum = files.number("/proc/sys/net/netfilter/nf_conntrack_max"_s);
}

void SnapshotCollector::collectFrequencies(Snapshot& snapshot) const
{
    const auto& files = *m_files;
    for (const int cpu : snapshot.stat.cpuIds) {
        const auto directory = "/sys/devices/system/cpu/cpu%1/"_s.arg(cpu);
        const auto frequency = directory + "cpufreq/"_s;
        if (files.exists(frequency)) {
            snapshot.frequencies.append({cpu, files.number(frequency + "scaling_cur_freq"_s),
                                         files.number(frequency + "cpuinfo_min_freq"_s),
                                         files.number(frequency + "cpuinfo_max_freq"_s),
                                         files.text(frequency + "scaling_governor"_s),
                                         files.text(frequency + "energy_performance_preference"_s)});
        }
        snapshot.throttleEvents += files.number(directory + "thermal_throttle/core_throttle_count"_s);
    }
}

QList<SensorReading> SnapshotCollector::sensors() const
{
    const auto& files = *m_files;
    QList<SensorReading> result;
    for (const auto& device : files.list("/sys/class/hwmon"_s)) {
        const auto directory = "/sys/class/hwmon/%1/"_s.arg(device);
        const auto chip = files.text(directory + "name"_s);
        for (const auto& name : files.list(directory)) {
            if (!name.startsWith("temp"_s) || !name.endsWith("_input"_s)) {
                continue;
            }
            const auto prefix = directory + name.section(QLatin1Char('_'), 0, 0);
            const double value = files.text(directory + name).toDouble() / 1000.0;
            if (value <= 0) {
                continue; // A sleeping device, or a sensor that is not connected.
            }
            const auto label = files.text(prefix + "_label"_s);
            result.append({chip, label.isEmpty() ? name.section(QLatin1Char('_'), 0, 0) : label, value,
                           files.text(prefix + "_crit"_s).toDouble() / 1000.0});
        }
    }
    return result;
}

QList<GpuStat> SnapshotCollector::gpus() const
{
    const auto& files = *m_files;
    QList<GpuStat> result;
    bool nvidiaAwake = false;
    for (const auto& card : files.list("/sys/class/drm"_s)) {
        if (!card.startsWith("card"_s) || card.contains(QLatin1Char('-'))) {
            continue; // Connectors are named card0-HDMI-A-1.
        }
        const auto directory = "/sys/class/drm/%1/"_s.arg(card);
        const auto device = directory + "device/"_s;
        GpuStat gpu;
        gpu.driver = files.link(device + "driver"_s).section(QLatin1Char('/'), -1);
        gpu.name = "%1 (%2)"_s.arg(card, gpu.driver);
        gpu.suspended = files.text(device + "power/runtime_status"_s) == "suspended"_s;
        if (gpu.driver == "nvidia"_s) {
            // Asking nvidia-smi would wake up a sleeping device and drain the battery.
            if (gpu.suspended) {
                result.append(gpu);
            } else {
                nvidiaAwake = true;
            }
            continue;
        }
        if (files.exists(device + "gpu_busy_percent"_s)) { // amdgpu
            gpu.utilization = static_cast<double>(files.number(device + "gpu_busy_percent"_s));
            gpu.memoryUsed = files.number(device + "mem_info_vram_used"_s);
            gpu.memoryTotal = files.number(device + "mem_info_vram_total"_s);
        } else if (files.exists(directory + "gt/gt0/rc6_residency_ms"_s)) { // i915
            gpu.usesResidency = true;
            gpu.clockMhz = files.number(directory + "gt_act_freq_mhz"_s);
            gpu.maximumClockMhz = files.number(directory + "gt_RP0_freq_mhz"_s);
        }
        result.append(gpu);
    }
    if (nvidiaAwake && m_runner) {
        const auto output = m_runner->run("nvidia-smi"_s,
            {"--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw,clocks.gr,clocks.max.gr"_s,
             "--format=csv,noheader,nounits"_s}, 3000);
        if (output && output->exitCode == 0) {
            result += parse::nvidiaSmi(output->output);
        }
    }
    return result;
}

Rates deriveRates(const Snapshot& previous, const Snapshot& current)
{
    Rates result;
    const auto memoryTotal = static_cast<double>(current.memory.value("MemTotal"_s));
    if (memoryTotal > 0) {
        result.memoryUsedPercent = 100.0 * (1.0 - static_cast<double>(current.memory.value("MemAvailable"_s)) / memoryTotal);
    }
    if (const auto swapTotal = static_cast<double>(current.memory.value("SwapTotal"_s)); swapTotal > 0) {
        result.swapUsedPercent = 100.0 * (1.0 - static_cast<double>(current.memory.value("SwapFree"_s)) / swapTotal);
    }
    result.seconds = static_cast<double>(current.monotonicMs - previous.monotonicMs) / 1000.0;
    if (previous.monotonicMs == 0 || result.seconds <= 0) {
        return result;
    }
    result.valid = true;
    const double perSecond = 1.0 / result.seconds;
    const auto rate = [perSecond](quint64 a, quint64 b) { return delta(a, b) * perSecond; };
    const auto vm = [&](const QString& name) { return rate(previous.vm.value(name), current.vm.value(name)); };
    const auto protocol = [&](const QString& name) { return rate(previous.protocols.value(name), current.protocols.value(name)); };

    result.cpu = share(previous.stat.total, current.stat.total);
    for (qsizetype i = 0; i < current.stat.cpus.size(); ++i) {
        const auto index = previous.stat.cpuIds.indexOf(current.stat.cpuIds[i]);
        result.cpus.append(index < 0 ? CpuShare{} : share(previous.stat.cpus[index], current.stat.cpus[i]));
    }
    result.contextSwitches = rate(previous.stat.contextSwitches, current.stat.contextSwitches);
    result.forks = rate(previous.stat.forks, current.stat.forks);
    result.interrupts = rate(previous.stat.interrupts, current.stat.interrupts);
    result.softIrqs = rate(previous.stat.softIrqs, current.stat.softIrqs);

    static const auto page = static_cast<double>(::sysconf(_SC_PAGESIZE));
    result.pageFaults = vm("pgfault"_s);
    result.majorFaults = vm("pgmajfault"_s);
    result.swapInBytes = vm("pswpin"_s) * page;
    result.swapOutBytes = vm("pswpout"_s) * page;
    result.compactStalls = vm("compact_stall"_s);
    result.directScans = vm("pgscan_direct"_s);
    result.oomKills = delta(previous.vm.value("oom_kill"_s), current.vm.value("oom_kill"_s));

    result.tcpSegments = protocol("Tcp.OutSegs"_s);
    result.tcpRetransmitPercent = result.tcpSegments > 0 ? 100.0 * protocol("Tcp.RetransSegs"_s) / result.tcpSegments : 0;
    result.listenOverflows = protocol("TcpExt.ListenOverflows"_s);
    result.softnetDrops = rate(previous.softnet.dropped, current.softnet.dropped);
    result.softnetSqueezes = rate(previous.softnet.squeezed, current.softnet.squeezed);
    result.throttleEvents = delta(previous.throttleEvents, current.throttleEvents);

    for (const auto& disk : current.disks) {
        const auto old = std::ranges::find(previous.disks, disk.name, &DiskStat::name);
        if (old == previous.disks.end()) {
            continue;
        }
        const double operations = delta(old->reads, disk.reads) + delta(old->writes, disk.writes);
        const double waited = delta(old->readMs, disk.readMs) + delta(old->writeMs, disk.writeMs);
        result.disks.append({disk.name, rate(old->readSectors, disk.readSectors) * kSectorBytes,
                             rate(old->writeSectors, disk.writeSectors) * kSectorBytes, rate(old->reads, disk.reads),
                             rate(old->writes, disk.writes), operations > 0 ? waited / operations : 0,
                             rate(old->weightedMs, disk.weightedMs) / 1000.0,
                             std::min(100.0, rate(old->busyMs, disk.busyMs) / 10.0)});
    }
    for (const auto& interface : current.interfaces) {
        const auto old = std::ranges::find(previous.interfaces, interface.name, &InterfaceStat::name);
        if (old == previous.interfaces.end()) {
            continue;
        }
        InterfaceRate entry{interface.name, rate(old->rxBytes, interface.rxBytes), rate(old->txBytes, interface.txBytes),
                            rate(old->rxDropped + old->txDropped, interface.rxDropped + interface.txDropped),
                            rate(old->rxErrors + old->txErrors, interface.rxErrors + interface.txErrors), -1};
        if (interface.speedMbps > 0) {
            const double capacity = static_cast<double>(interface.speedMbps) * 1e6 / 8.0;
            entry.utilization = std::min(100.0, 100.0 * std::max(entry.rxBytes, entry.txBytes) / capacity);
        }
        result.interfaces.append(entry);
    }
    for (const auto& queue : current.runQueues) {
        const auto old = std::ranges::find(previous.runQueues, queue.cpu, &RunQueueStat::cpu);
        if (old != previous.runQueues.end()) {
            result.runQueues.append({queue.cpu, std::min(100.0, rate(old->runNs, queue.runNs) / 1e7),
                                     rate(old->waitNs, queue.waitNs) / 1e6, rate(old->slices, queue.slices)});
        }
    }
    for (qsizetype i = 0; i < current.gpus.size(); ++i) {
        const auto& gpu = current.gpus[i];
        double load = gpu.utilization;
        if (gpu.usesResidency && i < previous.gpus.size() && previous.gpus[i].usesResidency) {
            load = std::clamp(100.0 - rate(previous.gpus[i].idleResidencyMs, gpu.idleResidencyMs) / 10.0, 0.0, 100.0);
        }
        result.gpuUtilization.append(load);
    }
    return result;
}

} // namespace lke
