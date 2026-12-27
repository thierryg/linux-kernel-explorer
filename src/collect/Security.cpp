#include "collect/Security.h"

#include <QRegularExpression>

#include <sys/utsname.h>

namespace lke {
namespace {

QString yesNo(bool value)
{
    return value ? Tr::tr("yes") : Tr::tr("no");
}

QString release()
{
    utsname info{};
    ::uname(&info);
    return QString::fromLocal8Bit(info.release);
}

} // namespace

QStringList splitCommandLine(const QString& line)
{
    QStringList result;
    QString current;
    bool quoted = false;
    for (const auto character : line) {
        if (character == QLatin1Char('"')) {
            quoted = !quoted;
        }
        if (character.isSpace() && !quoted) {
            if (!current.isEmpty()) {
                result.append(std::exchange(current, QString()));
            }
        } else {
            current += character;
        }
    }
    if (!current.isEmpty()) {
        result.append(current);
    }
    return result;
}

QString bootParameterHelp(const QString& parameter)
{
    static const QHash<QString, QString> meanings{
        {"BOOT_IMAGE"_s, "Kernel file loaded by the boot loader"_s}, {"root"_s, "Device of the root file system"_s},
        {"ro"_s, "Mounts the root file system read-only at first"_s}, {"rw"_s, "Mounts the root file system read-write"_s},
        {"quiet"_s, "Hides most kernel messages on the console"_s}, {"splash"_s, "Shows a boot screen (Plymouth)"_s},
        {"isolcpus"_s, "Removes CPUs from the load balancing of the scheduler"_s},
        {"nohz_full"_s, "Stops the scheduler tick on CPUs that run a single task"_s},
        {"rcu_nocbs"_s, "Moves RCU callbacks away from these CPUs"_s}, {"irqaffinity"_s, "Default CPUs that receive interrupts"_s},
        {"mitigations"_s, "Global setting of the mitigations of CPU vulnerabilities"_s},
        {"intel_iommu"_s, "Enables the Intel IOMMU"_s}, {"amd_iommu"_s, "Configures the AMD IOMMU"_s}, {"iommu"_s, "IOMMU mode"_s},
        {"hugepages"_s, "Number of huge pages reserved at boot"_s}, {"default_hugepagesz"_s, "Default size of huge pages"_s},
        {"hugepagesz"_s, "Size of the huge pages reserved by the next hugepages="_s},
        {"transparent_hugepage"_s, "Transparent huge pages policy"_s}, {"preempt"_s, "Preemption model of a dynamic kernel"_s},
        {"threadirqs"_s, "Runs interrupt handlers in threads"_s}, {"intel_idle.max_cstate"_s, "Deepest idle state of intel_idle"_s},
        {"processor.max_cstate"_s, "Deepest idle state of the ACPI driver"_s}, {"idle"_s, "Idle loop method"_s},
        {"intel_pstate"_s, "Mode of the Intel frequency driver"_s}, {"amd_pstate"_s, "Mode of the AMD frequency driver"_s},
        {"lockdown"_s, "Kernel lockdown level"_s}, {"lsm"_s, "Ordered list of security modules"_s}, {"security"_s, "Legacy selection of the major LSM"_s},
        {"selinux"_s, "Enables or disables SELinux"_s}, {"enforcing"_s, "Initial SELinux mode"_s}, {"apparmor"_s, "Enables or disables AppArmor"_s},
        {"audit"_s, "Enables the audit subsystem"_s}, {"init_on_alloc"_s, "Clears memory when it is allocated"_s},
        {"init_on_free"_s, "Clears memory when it is freed"_s}, {"slab_nomerge"_s, "Keeps the slab caches separate"_s},
        {"page_alloc.shuffle"_s, "Randomizes the page allocator"_s}, {"module.sig_enforce"_s, "Refuses unsigned modules"_s},
        {"nosmt"_s, "Disables simultaneous multithreading"_s}, {"maxcpus"_s, "Number of CPUs started at boot"_s},
        {"mem"_s, "Limits the usable memory"_s}, {"crashkernel"_s, "Memory reserved for the kdump kernel"_s}, {"console"_s, "Output console of the kernel"_s},
        {"loglevel"_s, "Level of the messages shown on the console"_s}, {"log_buf_len"_s, "Size of the kernel log buffer"_s},
        {"clocksource"_s, "Forces a clock source"_s}, {"tsc"_s, "Trust given to the TSC"_s}, {"nmi_watchdog"_s, "Hard lockup detector"_s},
        {"nowatchdog"_s, "Disables the lockup detectors"_s}, {"skew_tick"_s, "Spreads the timer ticks of the CPUs"_s},
        {"init"_s, "First program started"_s}, {"rootflags"_s, "Mount options of the root file system"_s}, {"rootfstype"_s, "Type of the root file system"_s},
        {"vt.handoff"_s, "Smooth transition to the graphical console"_s}, {"rhgb"_s, "Red Hat graphical boot"_s},
        {"systemd.unified_cgroup_hierarchy"_s, "Uses cgroup v2 only"_s}, {"cgroup_disable"_s, "Disables a cgroup controller"_s},
        {"psi"_s, "Pressure stall information"_s}, {"sysrq_always_enabled"_s, "Allows every SysRq key"_s}, {"panic"_s, "Seconds before a restart after a panic"_s},
        {"nvidia-drm.modeset"_s, "Kernel mode setting of the NVIDIA driver"_s}, {"acpi_osi"_s, "Operating system reported to the firmware"_s},
        {"rd.lvm.lv"_s, "LVM volume activated by dracut"_s}, {"rd.luks.uuid"_s, "Encrypted volume opened by dracut"_s}, {"resume"_s, "Hibernation device"_s}};
    return meanings.value(parameter.section(QLatin1Char('='), 0, 0));
}

QStringList decodeTaint(quint64 value)
{
    static const QStringList reasons{
        "P: proprietary module loaded"_s, "F: module loaded by force"_s, "S: kernel running on an out of specification system"_s,
        "R: module unloaded by force"_s, "M: machine check exception"_s, "B: bad page referenced"_s, "U: taint requested by user space"_s,
        "D: kernel died recently (oops or bug)"_s, "A: ACPI table overridden"_s, "W: kernel issued a warning"_s, "C: staging driver loaded"_s,
        "I: workaround for a firmware bug"_s, "O: out-of-tree module loaded"_s, "E: unsigned module loaded"_s, "L: soft lockup occurred"_s,
        "K: kernel live patched"_s, "X: distribution specific taint"_s, "T: kernel built with the struct randomization plugin"_s, "N: test performed"_s};
    QStringList result;
    for (qsizetype bit = 0; bit < reasons.size(); ++bit) {
        if (((value >> bit) & 1U) != 0) {
            result.append(reasons[bit]);
        }
    }
    return result;
}

KernelConfig KernelConfig::parse(const QByteArray& bytes)
{
    KernelConfig config;
    for (const auto& line : text::lines(bytes)) {
        if (line.startsWith("CONFIG_"_s)) {
            auto value = line.section(QLatin1Char('='), 1);
            if (value.size() > 1 && value.startsWith(QLatin1Char('"'))) {
                value = value.mid(1).chopped(1);
            }
            config.m_options.insert(line.section(QLatin1Char('='), 0, 0), value);
        }
    }
    return config;
}

KernelConfig KernelConfig::load(const IFileSystem& files, IProcessRunner& runner, const QString& release)
{
    for (const auto& path : {"/boot/config-"_s + release, "/lib/modules/%1/config"_s.arg(release), "/usr/src/linux/.config"_s}) {
        if (const auto content = files.read(path)) {
            return parse(*content);
        }
    }
    if (files.exists("/proc/config.gz"_s)) {
        if (const auto output = runner.run("zcat"_s, {"/proc/config.gz"_s})) {
            return parse(output->output);
        }
    }
    return {};
}

SecurityCollector::SecurityCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner)
    : m_files(std::move(files)), m_runner(std::move(runner))
{
}

KernelConfig SecurityCollector::config() const
{
    return KernelConfig::load(*m_files, *m_runner, release());
}

KernelIdentity SecurityCollector::identity() const
{
    KernelIdentity result;
    utsname info{};
    ::uname(&info);
    result.release = QString::fromLocal8Bit(info.release);
    result.version = QString::fromLocal8Bit(info.version);
    result.machine = QString::fromLocal8Bit(info.machine);
    for (const auto& line : text::lines(m_files->read("/etc/os-release"_s).value_or(QByteArray()))) {
        if (line.startsWith("PRETTY_NAME="_s)) {
            result.distribution = line.section(QLatin1Char('='), 1).remove(QLatin1Char('"'));
        }
    }
    static const QRegularExpression compiler("\\(((?:[^()]*(?:gcc|clang)[^()]*|\\([^()]*\\))+)"_s);
    result.compiler = compiler.match(m_files->text("/proc/version"_s)).captured(1).trimmed();
    static const QRegularExpression preemption("PREEMPT\\w*"_s);
    result.preemption = preemption.match(result.version).captured(0);
    // Readable by root only. The version string then only gives the build option.
    const auto mode = m_files->text("/sys/kernel/debug/sched/preempt"_s);
    static const QRegularExpression selected("\\((\\w+)\\)"_s);
    if (const auto match = selected.match(mode); match.hasMatch()) {
        result.preemption += " (%1)"_s.arg(match.captured(1));
    } else if (result.preemption.isEmpty()) {
        result.preemption = Tr::tr("voluntary or none");
    }
    result.commandLine = m_files->text("/proc/cmdline"_s);
    for (const auto& parameter : splitCommandLine(result.commandLine)) {
        result.parameters.append({parameter.section(QLatin1Char('='), 0, 0), parameter.section(QLatin1Char('='), 1), Tone::Neutral, bootParameterHelp(parameter)});
    }
    result.taints = decodeTaint(m_files->number("/proc/sys/kernel/tainted"_s));
    return result;
}

QList<SecurityModule> SecurityCollector::modules() const
{
    const auto active = m_files->text("/sys/kernel/security/lsm"_s).split(QLatin1Char(','), Qt::SkipEmptyParts);
    const auto known = [&](const QString& id, const QString& name, const QString& description) {
        return SecurityModule{id, name, description, active.contains(id), {}};
    };
    QList<SecurityModule> result;

    auto selinux = known("selinux"_s, "SELinux"_s, Tr::tr("Mandatory access control with labels and a type enforcement policy"));
    if (const auto mode = m_files->text("/sys/fs/selinux/enforce"_s); !mode.isEmpty()) {
        selinux.active = true;
        selinux.facts.append({Tr::tr("Mode"), mode == "1"_s ? "enforcing"_s : "permissive"_s, mode == "1"_s ? Tone::Good : Tone::Warning, {}});
        selinux.facts.append({Tr::tr("Policy version"), m_files->text("/sys/fs/selinux/policyvers"_s), {}, {}});
        selinux.facts.append({"MLS"_s, yesNo(m_files->text("/sys/fs/selinux/mls"_s) == "1"_s), {}, {}});
    }
    result.append(selinux);

    auto apparmor = known("apparmor"_s, "AppArmor"_s, Tr::tr("Mandatory access control with one profile per program"));
    apparmor.active = apparmor.active || m_files->text("/sys/module/apparmor/parameters/enabled"_s) == "Y"_s;
    if (apparmor.active) {
        apparmor.facts.append({Tr::tr("Mode"), m_files->text("/sys/module/apparmor/parameters/mode"_s), {}, {}});
        if (const auto profiles = m_files->read("/sys/kernel/security/apparmor/profiles"_s)) {
            const auto count = [&profiles](const char* mode) { return QString::number(profiles->count(mode)); };
            apparmor.facts.append({Tr::tr("Profiles in enforce mode"), count("(enforce)"), Tone::Good, {}});
            apparmor.facts.append({Tr::tr("Profiles in complain mode"), count("(complain)"), {}, {}});
        } else {
            apparmor.facts.append({Tr::tr("Profiles"), Tr::tr("(root only)"), {}, {}});
        }
    }
    result.append(apparmor);

    auto smack = known("smack"_s, "Smack"_s, Tr::tr("Simplified mandatory access control with labels, used by embedded systems"));
    if (smack.active) {
        smack.facts.append({Tr::tr("Rules"), QString::number(text::lines(m_files->read("/sys/fs/smackfs/load2"_s).value_or(QByteArray())).size()), {}, {}});
        smack.facts.append({Tr::tr("Ambient label"), m_files->text("/sys/fs/smackfs/ambient"_s), {}, {}});
    }
    result.append(smack);
    result.append(known("tomoyo"_s, "TOMOYO"_s, Tr::tr("Mandatory access control based on the path of the programs")));

    auto grsecurity = known("grsecurity"_s, "grsecurity / PaX"_s, Tr::tr("Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot"));
    grsecurity.active = m_files->exists("/proc/sys/kernel/grsecurity"_s) || release().contains("grsec"_s);
    if (grsecurity.active) {
        grsecurity.facts.append({Tr::tr("Configuration locked"), yesNo(m_files->text("/proc/sys/kernel/grsecurity/grsec_lock"_s) == "1"_s), {}, {}});
    }
    result.append(grsecurity);

    auto yama = known("yama"_s, "Yama"_s, Tr::tr("Restricts ptrace between the processes of a user"));
    if (const auto scope = m_files->text("/proc/sys/kernel/yama/ptrace_scope"_s); !scope.isEmpty()) {
        static const QStringList meanings{"0: classic"_s, "1: only the descendants"_s, "2: only with CAP_SYS_PTRACE"_s, "3: disabled"_s};
        yama.active = true;
        yama.facts.append({"ptrace_scope"_s, meanings.value(scope.toInt(), scope), scope == "0"_s ? Tone::Warning : Tone::Good, {}});
    }
    result.append(yama);
    result.append(known("landlock"_s, "Landlock"_s, Tr::tr("Sandbox that a program without privilege applies to itself")));
    auto lockdown = known("lockdown"_s, "Lockdown"_s, Tr::tr("Prevents root from modifying the running kernel"));
    static const QRegularExpression selected("\\[(\\w+)\\]"_s);
    if (const auto mode = selected.match(m_files->text("/sys/kernel/security/lockdown"_s)).captured(1); !mode.isEmpty()) {
        lockdown.facts.append({Tr::tr("Level"), mode, mode == "none"_s ? Tone::Warning : Tone::Good, {}});
    }
    result.append(lockdown);
    result.append(known("bpf"_s, "BPF LSM"_s, Tr::tr("Security policies written as eBPF programs")));
    result.append(known("safesetid"_s, "SafeSetID"_s, Tr::tr("Restricts the identity changes allowed by CAP_SETUID")));
    result.append(known("loadpin"_s, "LoadPin"_s, Tr::tr("Kernel files are only loaded from one trusted file system")));
    result.append(known("ipe"_s, "IPE"_s, Tr::tr("Integrity policy: only verified files can be executed")));
    auto integrity = known("integrity"_s, "IMA / EVM"_s, Tr::tr("Measures and verifies the integrity of files"));
    integrity.active = integrity.active || m_files->exists("/sys/kernel/security/ima"_s);
    result.append(integrity);
    result.append(known("capability"_s, Tr::tr("Capabilities"), Tr::tr("Splits the power of root in independent privileges")));
    return result;
}

QList<Fact> SecurityCollector::vulnerabilities() const
{
    QList<Fact> result;
    const auto directory = "/sys/devices/system/cpu/vulnerabilities"_s;
    for (const auto& name : m_files->list(directory)) {
        const auto value = m_files->text(directory + QLatin1Char('/') + name);
        const auto tone = value.startsWith("Vulnerable"_s) ? Tone::Bad : value.startsWith("Not affected"_s) ? Tone::Neutral : Tone::Good;
        result.append({name, value, tone, {}});
    }
    return result;
}

QList<Fact> SecurityCollector::hardening() const
{
    QList<Fact> result;
    // Secure Boot: the variable holds four attribute bytes, then the state.
    const auto secureBoot = m_files->read("/sys/firmware/efi/efivars/SecureBoot-8be4df61-93ca-11d2-aa0d-00e098032b8c"_s);
    const bool secure = secureBoot && secureBoot->size() == 5 && (*secureBoot)[4] == 1;
    result.append({"Secure Boot"_s, yesNo(secure), secure ? Tone::Good : Tone::Warning, Tr::tr("The firmware only starts signed boot loaders and kernels.")});
    const auto signature = m_files->text("/sys/module/module/parameters/sig_enforce"_s);
    result.append({Tr::tr("Signed modules only"), yesNo(signature == "Y"_s), signature == "Y"_s ? Tone::Good : Tone::Warning, Tr::tr("An unsigned module cannot be loaded.")});
    const struct { const char* key; quint64 minimum; QString help; } settings[]{
        {"kernel.randomize_va_space", 2, Tr::tr("Address space layout randomization of the processes.")},
        {"kernel.kptr_restrict", 1, Tr::tr("Hides the addresses of the kernel.")},
        {"kernel.dmesg_restrict", 1, Tr::tr("Reserves the kernel log to administrators.")},
        {"kernel.perf_event_paranoid", 2, Tr::tr("Restricts performance counters for regular users.")},
        {"kernel.unprivileged_bpf_disabled", 1, Tr::tr("Regular users cannot load eBPF programs.")},
        {"net.core.bpf_jit_harden", 1, Tr::tr("Protects the eBPF compiler against JIT spraying.")},
        {"kernel.yama.ptrace_scope", 1, Tr::tr("A process cannot read the memory of its siblings.")},
        {"kernel.kexec_load_disabled", 1, Tr::tr("The running kernel cannot be replaced.")},
        {"fs.protected_symlinks", 1, Tr::tr("Blocks symbolic link attacks in shared directories.")},
        {"fs.protected_hardlinks", 1, Tr::tr("Blocks hard link attacks.")},
        {"fs.protected_fifos", 1, Tr::tr("Blocks attacks on FIFOs in shared directories.")},
        {"fs.protected_regular", 1, Tr::tr("Blocks attacks on files in shared directories.")},
        {"fs.suid_dumpable", 0, Tr::tr("Memory of privileged programs is not dumped.")},
        {"net.ipv4.tcp_syncookies", 1, Tr::tr("Resists SYN flood attacks.")},
        {"net.ipv4.conf.all.rp_filter", 1, Tr::tr("Drops packets with a forged source address.")},
    };
    for (const auto& setting : settings) {
        const auto key = QLatin1String(setting.key);
        const auto value = m_files->text("/proc/sys/"_s + QString(key).replace(QLatin1Char('.'), QLatin1Char('/')));
        if (!value.isEmpty()) {
            const bool good = key == "fs.suid_dumpable"_s ? value == "0"_s : value.toLongLong() >= static_cast<qint64>(setting.minimum);
            result.append({key, value, good ? Tone::Good : Tone::Warning, setting.help});
        }
    }
    return result;
}

} // namespace lke
