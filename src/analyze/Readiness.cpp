#include "analyze/Readiness.h"

#include "tuning/TuningService.h"

#include <QRegularExpression>

#include <algorithm>

namespace lke {

ReadinessChecker::ReadinessChecker(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner)
    : m_files(std::move(files)), m_runner(std::move(runner))
{
}

int ReadinessChecker::score(const QList<ReadinessCheck>& checks)
{
    int rated = 0, good = 0;
    for (const auto& check : checks) {
        rated += check.tone == Tone::Neutral ? 0 : 1;
        good += check.tone == Tone::Good ? 1 : 0;
    }
    return rated == 0 ? 100 : 100 * good / rated;
}

ReadinessCheck ReadinessChecker::governorOf(const IFileSystem& files)
{
    ReadinessCheck result{Tr::tr("Frequency governor"), {}, Tr::tr("The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does."), Tone::Neutral, {}};
    const auto root = "/sys/devices/system/cpu/"_s;
    QStringList values;
    for (const auto& cpu : files.list(root).filter(QRegularExpression("^cpu\\d+$"_s))) {
        const auto path = root + cpu + "/cpufreq/scaling_governor"_s;
        const auto value = files.text(path);
        if (value.isEmpty()) {
            continue;
        }
        if (!values.contains(value)) {
            values.append(value);
        }
        if (value != "performance"_s) {
            result.fix.append({path, "performance"_s});
        }
    }
    result.value = values.isEmpty() ? Tr::tr("not managed by the kernel") : values.join(", "_s);
    if (!values.isEmpty()) {
        result.tone = result.fix.isEmpty() ? Tone::Good : Tone::Warning;
    }
    return result;
}

ReadinessCheck ReadinessChecker::parameter(const QString& key, qint64 value, bool atLeast, const QString& title, const QString& advice) const
{
    const auto path = sysctlPath(key);
    const auto current = path ? m_files->text(*path) : QString();
    if (current.isEmpty()) {
        return {title, Tr::tr("not supported by this kernel"), advice, Tone::Neutral, {}};
    }
    const bool good = atLeast ? current.toLongLong() >= value : current.toLongLong() == value;
    return {title, "%1 = %2"_s.arg(key, current), advice, good ? Tone::Good : Tone::Warning, good ? QList<TuningChange>{} : QList<TuningChange>{{key, QString::number(value)}}};
}

ReadinessCheck ReadinessChecker::program(const QString& name, const QString& advice) const
{
    const bool found = !m_runner->locate(name).isEmpty();
    return {name, found ? Tr::tr("installed") : Tr::tr("not installed"), advice, found ? Tone::Good : Tone::Neutral, {}};
}

QList<ReadinessCheck> ReadinessChecker::graphicsLinks() const
{
    QList<ReadinessCheck> result;
    for (const auto& card : m_files->list("/sys/class/drm"_s).filter(QRegularExpression("^card\\d+$"_s))) {
        const auto device = "/sys/class/drm/%1/device/"_s.arg(card);
        const auto width = m_files->number(device + "current_link_width"_s);
        auto maximum = m_files->number(device + "max_link_width"_s);
        // A laptop often wires fewer lanes than the chip supports: the port sets the limit.
        const auto port = m_files->canonical("/sys/class/drm/%1/device"_s.arg(card)).section(QLatin1Char('/'), 0, -2);
        if (const auto wired = m_files->number(port + "/max_link_width"_s); wired > 0 && wired <= 32) {
            maximum = std::min(maximum, wired);
        }
        if (width == 0 || maximum == 0 || maximum > 32) {
            continue; // Integrated graphics have no link.
        }
        // The speed drops when the card is idle, so only the width reveals a bad slot.
        result.append({Tr::tr("PCI Express link of %1").arg(card), "x%1 / x%2"_s.arg(width).arg(maximum), Tr::tr("A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted."), width >= maximum ? Tone::Good : Tone::Warning, {}});
    }
    return result;
}

QList<ReadinessCheck> ReadinessChecker::check(Workload workload) const
{
    const auto text = [this](const QString& path) { return m_files->text(path); };
    QList<ReadinessCheck> result{governorOf(*m_files)};
    const auto clock = text("/sys/devices/system/clocksource/clocksource0/current_clocksource"_s);
    result.append({Tr::tr("Clock source"), clock, Tr::tr("The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time."),
                   clock == "hpet"_s || clock == "acpi_pm"_s ? Tone::Bad : Tone::Good, {}});
    const auto pages = "/sys/kernel/mm/transparent_hugepage/enabled"_s;
    const auto hugePages = selectedValue(text(pages));

    if (workload == Workload::Gaming) {
        result.append(parameter("vm.max_map_count"_s, 1048576, true, Tr::tr("Memory maps"), Tr::tr("Several Windows games crash under Proton with the old limit of 65530.")));
        result.append(parameter("kernel.split_lock_mitigate"_s, 0, false, Tr::tr("Split lock penalty"), Tr::tr("The penalty slows down games that lock two cache lines at once.")));
        result.append({Tr::tr("Transparent huge pages"), hugePages, Tr::tr("The madvise mode lets each program choose, and avoids pauses."), hugePages == "never"_s ? Tone::Warning : Tone::Good, {}});
        result += graphicsLinks();
        result.append(program("gamemoded"_s, Tr::tr("GameMode (Feral Interactive) applies the performance settings only while a game runs.")));
        result.append(program("mangohud"_s, Tr::tr("MangoHud displays the frame times and what limits them inside the game.")));
        result.append(program("gamescope"_s, Tr::tr("Gamescope (Valve) isolates the game in its own compositor and scales the image.")));
    } else if (workload == Workload::RealTime || workload == Workload::LowLatency) {
        const bool realTimeKernel = text("/sys/kernel/realtime"_s) == "1"_s || text("/proc/version"_s).contains("PREEMPT_RT"_s);
        result.append({Tr::tr("Preemptible kernel"), realTimeKernel ? "PREEMPT_RT"_s : Tr::tr("standard kernel"), Tr::tr("PREEMPT_RT bounds the latency. A standard kernel only improves the average."), realTimeKernel ? Tone::Good : workload == Workload::RealTime ? Tone::Warning : Tone::Neutral, {}});
        const auto isolated = text("/sys/devices/system/cpu/isolated"_s);
        result.append({Tr::tr("Isolated CPUs"), isolated.isEmpty() ? Tr::tr("none") : isolated, Tr::tr("Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line."), isolated.isEmpty() ? (workload == Workload::RealTime ? Tone::Warning : Tone::Neutral) : Tone::Good, {}});
        result.append(parameter("kernel.timer_migration"_s, 0, false, Tr::tr("Timer migration"), Tr::tr("Timers stay on the CPU that armed them.")));
        result.append(parameter("kernel.numa_balancing"_s, 0, false, Tr::tr("NUMA balancing"), Tr::tr("The sampling page faults add latency.")));
        result.append(parameter("kernel.nmi_watchdog"_s, 0, false, Tr::tr("Hard lockup detector"), Tr::tr("It interrupts every CPU periodically.")));
        result.append({Tr::tr("Transparent huge pages"), hugePages, Tr::tr("Their background defragmentation causes unexpected page faults."), hugePages == "always"_s ? Tone::Warning : Tone::Good,
                       hugePages == "always"_s ? QList<TuningChange>{{pages, "madvise"_s}} : QList<TuningChange>{}});
        result.append(parameter("vm.compaction_proactiveness"_s, 0, false, Tr::tr("Background compaction"), Tr::tr("It moves pages, and their next access causes a fault.")));
        const auto smt = text("/sys/devices/system/cpu/smt/active"_s);
        result.append({Tr::tr("Simultaneous multithreading"), smt == "1"_s ? Tr::tr("active") : Tr::tr("inactive"), Tr::tr("Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty."), smt == "1"_s ? (workload == Workload::RealTime ? Tone::Warning : Tone::Neutral) : Tone::Good, {}});
        quint64 latency = 0;
        const auto idle = "/sys/devices/system/cpu/cpu0/cpuidle/"_s;
        for (const auto& state : m_files->list(idle)) {
            if (text(idle + state + "/disable"_s) != "1"_s) {
                latency = std::max(latency, m_files->number(idle + state + "/latency"_s));
            }
        }
        result.append({Tr::tr("Deepest idle state"), Tr::tr("exit latency %1 µs").arg(latency), Tr::tr("Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them."), latency > 50 ? Tone::Warning : Tone::Good, {}});
        result.append(program("cyclictest"_s, Tr::tr("cyclictest (rt-tests) is the reference to measure the latency for hours under load.")));
        result.append(program("rtla"_s, Tr::tr("rtla finds which kernel function caused a latency.")));
    } else {
        result.append(parameter("net.core.somaxconn"_s, 4096, true, Tr::tr("Connection queue"), Tr::tr("A short queue refuses connections during peaks.")));
        result.append(parameter("net.core.rmem_max"_s, 8388608, true, Tr::tr("Receive buffer"), Tr::tr("Needed for one fast connection over a long distance.")));
        result.append(parameter("net.core.wmem_max"_s, 8388608, true, Tr::tr("Send buffer"), Tr::tr("Needed for one fast connection over a long distance.")));
        result.append(parameter("kernel.sched_autogroup_enabled"_s, 0, false, Tr::tr("Automatic groups"), Tr::tr("They are designed for desktops, and distort the priorities of services.")));
        result.append(parameter("net.ipv4.tcp_syncookies"_s, 1, true, Tr::tr("SYN flood protection"), Tr::tr("Keeps a public server reachable during an attack.")));
        result.append({Tr::tr("Pressure stall information"), m_files->exists("/proc/pressure/cpu"_s) ? Tr::tr("available") : Tr::tr("missing"), Tr::tr("Add psi=1 to the kernel command line to measure the saturation."), m_files->exists("/proc/pressure/cpu"_s) ? Tone::Good : Tone::Warning, {}});
        result.append(program("tuned-adm"_s, Tr::tr("TuneD applies complete profiles, and changes them according to the load.")));
        result.append(program("irqbalance"_s, Tr::tr("irqbalance spreads the interrupts over the processors.")));
    }
    return result;
}

} // namespace lke
