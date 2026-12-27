#include "Fixtures.h"

#include <QProcess>

#include <sys/stat.h>
#include <unistd.h>

using namespace lke;
using namespace testing;
using namespace lke::test;

TEST(Sysctl, ConvertsNamesLikeTheSysctlProgram)
{
    EXPECT_EQ(*sysctlPath("vm.swappiness"_s), "/proc/sys/vm/swappiness"_s);
    EXPECT_EQ(*sysctlPath("net.ipv4.conf.eth0/100.rp_filter"_s), "/proc/sys/net/ipv4/conf/eth0.100/rp_filter"_s);
    EXPECT_EQ(sysctlKey("/proc/sys/net/ipv4/conf/eth0.100/rp_filter"_s), "net.ipv4.conf.eth0/100.rp_filter"_s);
    for (const auto& key : {QString(), "vm..swappiness"_s, "//etc/passwd"_s, "vm.swap piness"_s, "a\nb"_s}) {
        EXPECT_FALSE(sysctlPath(key)) << key.toStdString();
    }
}

TEST(Catalog, IsCompleteAndConsistent)
{
    const auto& catalog = SysctlCatalog::builtIn();
    EXPECT_GE(catalog.parameters().size(), 120);
    for (const auto& parameter : catalog.parameters()) {
        EXPECT_FALSE(parameter.summary.isEmpty() || parameter.details.isEmpty() || parameter.group.isEmpty()) << parameter.key.toStdString();
        if (!parameter.defaultValue.isEmpty() && parameter.type != ValueType::Text && !parameter.key.contains(QLatin1Char('*'))) {
            EXPECT_TRUE(catalog.validate(parameter.key, parameter.defaultValue)) << parameter.key.toStdString() << " = " << parameter.defaultValue.toStdString();
        }
    }
    EXPECT_EQ(catalog.profiles().size(), 8);
    for (const auto& profile : catalog.profiles()) {
        for (const auto& change : profile.changes) {
            EXPECT_TRUE(catalog.validate(change.target, change.value)) << profile.id.toStdString() << " " << change.target.toStdString();
            EXPECT_FALSE(isForbidden(change.target));
            const auto* parameter = catalog.find(change.target);
            // Only the highest level of these parameters is locked until the next boot.
            const QHash<QString, QString> locked{{"kernel.unprivileged_bpf_disabled"_s, "1"_s}, {"kernel.yama.ptrace_scope"_s, "3"_s}};
            EXPECT_TRUE(!parameter || !parameter->irreversible || (locked.contains(change.target) && locked[change.target] != change.value)) << change.target.toStdString();
        }
    }
}

TEST(Catalog, ValidatesValues)
{
    const auto& catalog = SysctlCatalog::builtIn();
    EXPECT_TRUE(catalog.validate("vm.swappiness"_s, "10"_s));
    for (const auto& value : {"-1"_s, "1000"_s, "abc"_s, ""_s, "10\n20"_s}) {
        EXPECT_FALSE(catalog.validate("vm.swappiness"_s, value)) << value.toStdString();
    }
    EXPECT_NE(catalog.find("net.ipv4.conf.eth0.rp_filter"_s), nullptr);
    EXPECT_EQ(catalog.find("no.such"_s), nullptr);
}

TEST(Whitelist, OnlyAcceptsKnownAttributes)
{
    EXPECT_TRUE(tunablePath("/sys/block/sda/queue/scheduler"_s));
    for (const auto& path : {"/etc/passwd"_s, "/sys/block/../../etc/passwd"_s, "/sys/block/sda/queue/scheduler/../../x"_s, "/sys/kernel/debug/other"_s, "/proc/irq/1/../../sys/kernel/core_pattern"_s}) {
        EXPECT_FALSE(tunablePath(path)) << path.toStdString();
    }
    for (const auto& key : {"kernel.core_pattern"_s, "kernel.modprobe"_s, "kernel.usermodehelper.bset"_s, "fs.binfmt_misc.register"_s}) {
        EXPECT_TRUE(isForbidden(key)) << key.toStdString();
    }
    EXPECT_FALSE(sysctlPath("kernel/core_pattern"_s)); // Not accepted at all, so it cannot go around the list.
    EXPECT_FALSE(sysctlPath("kernel.core_pattern\n"_s));
    EXPECT_FALSE(tunablePath("/sys/block/sda/queue/scheduler\n"_s));
    EXPECT_FALSE(isForbidden("vm.swappiness"_s));
    EXPECT_FALSE(isPersistable("/sys/block/sda/queue/scheduler"_s));
    EXPECT_TRUE(isPersistable("/sys/block/nvme0n1/queue/scheduler"_s));
}

TEST(SelectedValue, UnderstandsBothNotations)
{
    EXPECT_EQ(selectedValue("none [bfq] kyber"_s), "bfq"_s);
    EXPECT_EQ(selectedValue("none voluntary (full)"_s), "full"_s);
    EXPECT_EQ(selectedValue("4096 131072 6291456"_s), "4096 131072 6291456"_s);
}

class TuningTest : public Test
{
protected:
    TuningTest()
    {
        system.add("/proc/sys/vm/swappiness"_s, "60\n").add("/proc/sys/vm/dirty_ratio"_s, "20\n").add("/sys/kernel/mm/ksm/run"_s, "0\n");
        paths = {system.at("/var/journal"_s), system.at("/etc/sysctl.d/99.conf"_s), system.at("/etc/tmpfiles.d/a.conf"_s)};
        service = std::make_unique<TuningService>(system.files, SysctlCatalog::builtIn(), paths);
    }
    FakeSystem system;
    TuningPaths paths;
    std::unique_ptr<TuningService> service;
};

TEST_F(TuningTest, AppliesRecordsAndUndoes)
{
    const auto applied = service->apply({{"vm.swappiness"_s, "10"_s}, {"vm.dirty_ratio"_s, "5"_s}}, false, "test"_s, 1000);
    ASSERT_TRUE(applied);
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "10");
    EXPECT_EQ(applied->changes[0].previous, "60"_s);
    EXPECT_FALSE(QFile::exists(paths.sysctlFile));
    ASSERT_EQ(service->history().size(), 1);
    EXPECT_EQ(service->history()[0].uid, 1000U);
    ASSERT_TRUE(service->rollback(applied->id));
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "60");
    EXPECT_EQ(system.content("/proc/sys/vm/dirty_ratio"_s), "20");
    EXPECT_TRUE(service->history()[0].rolledBack);
    EXPECT_FALSE(service->rollback(applied->id)); // Only once.
    EXPECT_FALSE(service->rollback("../../etc/passwd"_s));
}

TEST_F(TuningTest, APartialFailureRestoresEverything)
{
    ::chmod(system.at("/proc/sys/vm/dirty_ratio"_s).toLocal8Bit().constData(), 0444);
    if (::geteuid() == 0) {
        GTEST_SKIP() << "Root ignores the permissions.";
    }
    EXPECT_FALSE(service->apply({{"vm.swappiness"_s, "10"_s}, {"vm.dirty_ratio"_s, "5"_s}}, true, {}, 0));
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "60");
    EXPECT_FALSE(QFile::exists(paths.sysctlFile));
}

TEST_F(TuningTest, KeepsSettingsAndRestoresThePreviousFile)
{
    const auto first = service->apply({{"vm.swappiness"_s, "30"_s}, {"/sys/kernel/mm/ksm/run"_s, "1"_s}}, true, {}, 0);
    ASSERT_TRUE(first);
    EXPECT_THAT(system.content("/etc/sysctl.d/99.conf"_s).toStdString(), HasSubstr("vm.swappiness = 30"));
    EXPECT_THAT(system.content("/etc/tmpfiles.d/a.conf"_s).toStdString(), HasSubstr("w- /sys/kernel/mm/ksm/run - - - - 1"));
    const auto second = service->apply({{"vm.swappiness"_s, "10"_s}}, true, {}, 0);
    ASSERT_TRUE(second);
    ASSERT_TRUE(service->rollback(second->id));
    EXPECT_THAT(system.content("/etc/sysctl.d/99.conf"_s).toStdString(), HasSubstr("vm.swappiness = 30"));
    ASSERT_TRUE(service->rollbackAll());
    EXPECT_FALSE(QFile::exists(paths.sysctlFile));
    EXPECT_FALSE(QFile::exists(paths.attributeFile));
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "60");
}

TEST_F(TuningTest, RefusesBeforeWritingAnything)
{
    EXPECT_FALSE(service->apply({}, false, {}, 0));
    EXPECT_FALSE(service->apply({{"vm.swappiness"_s, "10"_s}, {"kernel.core_pattern"_s, "|/x"_s}}, false, {}, 0));
    EXPECT_FALSE(service->apply({{"vm.swappiness"_s, "10"_s}, {"vm.swappiness"_s, "20"_s}}, false, {}, 0));
    EXPECT_FALSE(service->apply({{"vm.no_such_parameter"_s, "1"_s}}, false, {}, 0));
    system.add("/sys/block/sda/queue/scheduler"_s, "none");
    EXPECT_FALSE(service->apply({{"/sys/block/sda/queue/scheduler"_s, "bfq"_s}}, true, {}, 0));
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "60");
    EXPECT_TRUE(service->history().isEmpty());
}

TEST(TaskSettings, AreValidated)
{
    TaskSettings settings;
    settings.pid = 100;
    EXPECT_FALSE(validate(settings)); // Without its start time, the process could be another one.
    settings.startTicks = 1;
    EXPECT_TRUE(validate(settings));
    settings.nice = 20;
    EXPECT_FALSE(validate(settings));
    settings.nice = 0, settings.policy = SchedPolicy::Fifo;
    EXPECT_FALSE(validate(settings)); // The priority is missing.
    settings.priority = 50;
    EXPECT_TRUE(validate(settings));
    settings.priority = 0, settings.policy = SchedPolicy::Deadline, settings.allThreads = false;
    settings.runtimeNs = 5'000'000, settings.deadlineNs = 4'000'000, settings.periodNs = 10'000'000;
    EXPECT_FALSE(validate(settings)); // Runtime above deadline.
    settings.deadlineNs = 8'000'000;
    EXPECT_TRUE(validate(settings));
    EXPECT_EQ(taskSettingsFromJson(toJson(settings)).deadlineNs, 8'000'000U);
}

TEST(TaskControl, ChangesAChildAndDetectsAReusedPid)
{
    QProcess child;
    child.start("sleep"_s, {"30"_s});
    ASSERT_TRUE(child.waitForStarted());
    const auto files = std::make_shared<HostFileSystem>();
    LinuxTaskControl control(files);
    ProcessCollector collector(files);
    const int pid = static_cast<int>(child.processId());
    TaskSettings settings;
    settings.pid = pid, settings.startTicks = collector.process(pid)->startTicks;
    settings.policy = SchedPolicy::Batch, settings.nice = 7, settings.affinity = {0};
    ASSERT_TRUE(control.apply(settings));
    const auto process = collector.process(pid);
    EXPECT_EQ(process->policy, SchedPolicy::Batch);
    EXPECT_EQ(process->nice, 7);
    EXPECT_EQ(process->affinity, QList<int>{0});
    settings.startTicks += 1;
    EXPECT_FALSE(control.apply(settings));
    child.kill();
    child.waitForFinished();
}
