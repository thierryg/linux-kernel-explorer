#include "Fixtures.h"
#include "analyze/Benchmarks.h"
#include "analyze/Bottlenecks.h"
#include "analyze/SchedulerBenchmark.h"
#include "analyze/SystemAudit.h"

using namespace lke;
using namespace testing;
using namespace lke::test;

namespace {

Rates quiet()
{
    Rates rates;
    rates.valid = true, rates.seconds = 1;
    rates.cpu.busy = 5;
    rates.cpus = QList<CpuShare>(4, rates.cpu);
    rates.memoryUsedPercent = 30;
    return rates;
}

QStringList identifiers(const QList<Finding>& findings)
{
    QStringList result;
    for (const auto& finding : findings) {
        result.append(finding.id);
    }
    return result;
}

QList<Finding> steady(BottleneckEngine& engine, const Snapshot& snapshot, const Rates& rates, int samples = 10)
{
    QList<Finding> findings;
    for (int i = 0; i < samples; ++i) {
        findings = engine.analyze(snapshot, rates);
    }
    return findings;
}

ProcessInfo task(int pid, const QString& name, SchedPolicy policy = SchedPolicy::Other)
{
    ProcessInfo process;
    process.pid = pid, process.name = name, process.policy = policy, process.affinity = {0, 1, 2, 3}, process.startTicks = 5;
    return process;
}

} // namespace

TEST(Bottlenecks, AQuietMachineHasNone)
{
    BottleneckEngine engine;
    Snapshot snapshot;
    snapshot.stat.cpus.resize(4);
    EXPECT_THAT(identifiers(steady(engine, snapshot, quiet())), IsEmpty());
}

TEST(Bottlenecks, FindsASaturatedThreadAndIgnoresAShortPeak)
{
    BottleneckEngine engine;
    Snapshot snapshot;
    snapshot.stat.cpus.resize(4);
    auto rates = quiet();
    rates.cpu.busy = 27;
    rates.cpus[2].busy = 99;
    (void)steady(engine, snapshot, quiet());
    EXPECT_FALSE(identifiers(engine.analyze(snapshot, rates)).contains("cpu.single-thread"_s));
    EXPECT_TRUE(identifiers(steady(engine, snapshot, rates)).contains("cpu.single-thread"_s));
}

TEST(Bottlenecks, FindsOutOfMemoryDisksAndDrops)
{
    BottleneckEngine engine;
    Snapshot snapshot;
    snapshot.stat.cpus.resize(4);
    snapshot.ioPressure.available = true, snapshot.ioPressure.some.avg10 = 40;
    auto rates = quiet();
    rates.oomKills = 1;
    rates.softnetDrops = 50;
    rates.disks = {{"sda"_s, 1e6, 1e6, 50, 50, 120, 12, 99}};
    const auto found = identifiers(steady(engine, snapshot, rates));
    EXPECT_TRUE(found.contains("memory.oom"_s)) << found.join(QLatin1Char(' ')).toStdString();
    EXPECT_TRUE(found.contains("disk.saturated"_s));
    EXPECT_TRUE(found.contains("network.drops"_s));
}

TEST(Bottlenecks, NamesTheLimitingFactor)
{
    auto rates = quiet();
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::None);
    rates.throttleEvents = 3;
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::Heat);
    DiskRate disk;
    disk.name = "nvme0n1"_s, disk.utilization = 95, disk.queue = 1, disk.awaitMs = 0.2;
    rates.disks = {disk};
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::Heat); // Busy, but nothing waits.
    rates.disks[0].queue = 30, rates.disks[0].awaitMs = 16;
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::Disk);
    rates.gpuUtilization = {98};
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::Gpu);
    rates.gpuUtilization = {40};
    rates.cpus[1].busy = 99;
    EXPECT_EQ(limitingFactor(rates), LimitingFactor::SingleThread);
}

class AdvisorTest : public Test
{
protected:
    [[nodiscard]] QHash<QString, SchedulerAdvice> advise(Workload workload, const QList<ProcessInfo>& processes, int focus = 0, const QList<ProcessInfo>& threads = {})
    {
        QHash<QString, SchedulerAdvice> result;
        for (const auto& advice : SchedulerAdvisor(system.files).advise({workload, processes, snapshot, rates, focus, threads})) {
            result.insert(advice.id, advice);
        }
        return result;
    }
    FakeSystem system;
    Snapshot snapshot;
    Rates rates{quiet()};
};

TEST_F(AdvisorTest, RealTimeTasksMustNotWaitNorUsePriority99)
{
    auto loop = task(10, "loop"_s, SchedPolicy::Fifo);
    loop.realTimePriority = 99, loop.waitMsPerSecond = 20;
    const auto advice = advise(Workload::RealTime, {loop});
    ASSERT_TRUE(advice.contains("rt.priority"_s));
    EXPECT_EQ(advice["rt.priority"_s].tasks.first().priority, 90);
    EXPECT_EQ(advice["rt.priority"_s].tasks.first().startTicks, 5U); // Protects against a reused PID.
    EXPECT_EQ(advice["rt.waiting"_s].severity, Severity::Critical);
    EXPECT_TRUE(advice.contains("cpu.no-isolation"_s));
    EXPECT_FALSE(advise(Workload::Gaming, {}).contains("cpu.no-isolation"_s));
}

TEST_F(AdvisorTest, KeepsInterruptsAndTasksAwayFromIsolatedCpus)
{
    system.add("/sys/devices/system/cpu/online"_s, "0-3").add("/sys/devices/system/cpu/isolated"_s, "3").add("/proc/irq/30/effective_affinity_list"_s, "3").add("/proc/irq/30/smp_affinity_list"_s, "0-3").add("/proc/irq/31/effective_affinity_list"_s, "1").add("/proc/irq/31/smp_affinity_list"_s, "0-3");
    auto intruder = task(11, "browser"_s);
    intruder.processor = 3, intruder.cpuPercent = 30;
    const auto advice = advise(Workload::RealTime, {intruder});
    ASSERT_TRUE(advice.contains("irq.isolated"_s));
    EXPECT_EQ(advice["irq.isolated"_s].changes, (QList<TuningChange>{{"/proc/irq/30/smp_affinity_list"_s, "0-2"_s}}));
    EXPECT_TRUE(advice["cpu.intruders"_s].evidence.contains("browser"_s));
}

TEST_F(AdvisorTest, HelpsTheGameAgainstTheBackground)
{
    system.add("/sys/devices/cpu_core/cpus"_s, "0-1").add("/sys/devices/cpu_atom/cpus"_s, "2-3");
    snapshot.cpuPressure.available = true, snapshot.cpuPressure.some.avg10 = 30;
    auto game = task(20, "game"_s), build = task(21, "cc1plus"_s);
    game.waitMsPerSecond = 150, game.cpuPercent = 120, build.cpuPercent = 100;
    auto render = task(22, "render"_s);
    render.cpuPercent = 97, render.processor = 3;
    const auto advice = advise(Workload::Gaming, {game, build}, 20, {render});
    EXPECT_LT(advice["focus.waiting"_s].tasks.first().nice, 0);
    EXPECT_TRUE(advice.contains("focus.thread"_s));
    EXPECT_EQ(advice["focus.efficient-core"_s].tasks.first().affinity, (QList<int>{0, 1}));
    ASSERT_EQ(advice["cpu.background"_s].tasks.size(), 1); // Not the game.
    EXPECT_EQ(advice["cpu.background"_s].tasks.first().pid, 21);
    EXPECT_EQ(advice["cpu.background"_s].tasks.first().policy, SchedPolicy::Batch);
}

TEST_F(AdvisorTest, KnowsTheExtensibleScheduler)
{
    EXPECT_FALSE(advise(Workload::Gaming, {}).contains("class.ext-available"_s));
    system.add("/sys/kernel/sched_ext/state"_s, "disabled");
    EXPECT_TRUE(advise(Workload::Gaming, {}).contains("class.ext-available"_s));
    system.add("/sys/kernel/sched_ext/state"_s, "enabled").add("/sys/kernel/sched_ext/root/ops"_s, "lavd");
    EXPECT_TRUE(advise(Workload::Gaming, {})["class.ext"_s].title.contains("lavd"_s));
}

class AuditTest : public AdvisorTest
{
protected:
    AuditTest() { ON_CALL(*runner, locate).WillByDefault(Return(QString())); }
    [[nodiscard]] QList<Recommendation> audit(Workload workload = Workload::Gaming, const QList<Finding>& findings = {})
    {
        const QList<ProcessInfo> processes;
        const AdvisorInput scheduling{workload, processes, snapshot, rates, 0, {}};
        return SystemAudit(system.files, runner).audit({scheduling, findings});
    }
    [[nodiscard]] static const Recommendation* find(const QList<Recommendation>& list, const QString& id)
    {
        const auto found = std::ranges::find(list, id, &Recommendation::id);
        return found == list.end() ? nullptr : &*found;
    }
    std::shared_ptr<NiceMock<MockRunner>> runner{std::make_shared<NiceMock<MockRunner>>()};
};

TEST_F(AuditTest, AdaptsTheTcpBuffersToTheLink)
{
    system.add("/proc/sys/net/ipv4/tcp_rmem"_s, "4096\t131072\t6291456").add("/proc/sys/net/ipv4/tcp_wmem"_s, "4096 16384 4194304");
    InterfaceStat link;
    link.name = "eth0"_s, link.up = true, link.speedMbps = 10000;
    snapshot.interfaces = {link};
    const auto list = audit(Workload::Server);
    const auto* item = find(list, "network.buffers"_s);
    ASSERT_NE(item, nullptr);
    ASSERT_EQ(item->changes.size(), 2);
    EXPECT_EQ(item->changes[0].value, "4096 131072 67108864"_s); // The first two values are kept.
    snapshot.interfaces[0].speedMbps = 100;
    EXPECT_EQ(find(audit(Workload::Server), "network.buffers"_s), nullptr);
}

TEST_F(AuditTest, ChoosesTheIoSchedulerByTypeOfDisk)
{
    DiskStat nvme, disk;
    nvme.name = "nvme0n1"_s, disk.name = "sda"_s;
    snapshot.disks = {nvme, disk};
    system.add("/sys/block/nvme0n1/queue/scheduler"_s, "none [mq-deadline] bfq").add("/sys/block/nvme0n1/queue/rotational"_s, "0").directory("/sys/block/nvme0n1/device"_s);
    system.add("/sys/block/sda/queue/scheduler"_s, "[none] mq-deadline bfq").add("/sys/block/sda/queue/rotational"_s, "1").add("/sys/block/sda/queue/read_ahead_kb"_s, "128").directory("/sys/block/sda/device"_s);
    const auto list = audit();
    ASSERT_NE(find(list, "disk.scheduler.nvme0n1"_s), nullptr);
    EXPECT_EQ(find(list, "disk.scheduler.nvme0n1"_s)->changes.first().value, "none"_s);
    EXPECT_EQ(find(list, "disk.scheduler.sda"_s)->changes.first().value, "bfq"_s);
    EXPECT_NE(find(list, "disk.read-ahead.sda"_s), nullptr);
    system.add("/sys/block/sda/size"_s, "0"); // A card reader without a card.
    EXPECT_EQ(find(audit(), "disk.read-ahead.sda"_s), nullptr);
}

TEST_F(AuditTest, UsesTheCountersSinceTheBoot)
{
    system.add("/proc/sys/vm/watermark_scale_factor"_s, "10").add("/proc/sys/net/core/somaxconn"_s, "128");
    EXPECT_EQ(find(audit(), "memory.reclaim"_s), nullptr);
    snapshot.uptime = 3600, snapshot.vm = {{"allocstall_normal"_s, 900}, {"allocstall_movable"_s, 300}}, snapshot.protocols = {{"TcpExt.ListenOverflows"_s, 4}};
    const auto list = audit();
    ASSERT_NE(find(list, "memory.reclaim"_s), nullptr);
    EXPECT_EQ(find(list, "network.listen-queue"_s)->changes.first().value, "8192"_s);
}

TEST_F(AuditTest, NeverProposesTheSameSettingTwice)
{
    system.add("/proc/sys/net/core/somaxconn"_s, "128").add("/proc/sys/net/core/rmem_max"_s, "212992").add("/proc/sys/vm/swappiness"_s, "60").add("/proc/swaps"_s, "Filename\n/dev/zram0 partition 1 0 100\n").add("/proc/sys/vm/page-cluster"_s, "3");
    snapshot.protocols = {{"TcpExt.ListenOverflows"_s, 4}};
    for (const auto workload : {Workload::Gaming, Workload::LowLatency, Workload::RealTime, Workload::Server}) {
        QStringList targets;
        for (const auto& item : audit(workload)) {
            for (const auto& change : item.changes) {
                EXPECT_FALSE(targets.contains(change.target)) << change.target.toStdString();
                EXPECT_TRUE(SysctlCatalog::builtIn().validate(change.target, change.value)) << change.target.toStdString();
                targets.append(change.target);
            }
        }
        EXPECT_FALSE(targets.isEmpty());
    }
}

TEST_F(AuditTest, DoesNotAccelerateAnOverheatedProcessor)
{
    system.add("/sys/devices/system/cpu/cpu0/cpufreq/scaling_governor"_s, "powersave");
    EXPECT_NE(find(audit(), "cpu.governor"_s), nullptr);
    Finding hot;
    hot.id = "cpu.throttled"_s;
    for (const auto& item : audit(Workload::Gaming, {hot})) {
        for (const auto& change : item.changes) {
            EXPECT_FALSE(change.target.contains("governor"_s));
        }
    }
}

TEST(AuditPlan, SeparatesWhatCanBeKept)
{
    Recommendation a, b;
    a.changes = {{"vm.swappiness"_s, "10"_s}, {"/sys/block/sda/queue/scheduler"_s, "bfq"_s}, {"/sys/block/nvme0n1/queue/scheduler"_s, "none"_s}};
    b.changes = {{"/proc/irq/9/smp_affinity_list"_s, "0"_s}};
    const auto plan = buildPlan({a, b});
    EXPECT_EQ(plan.persistent.size(), 2);
    EXPECT_EQ(plan.temporary.size(), 2);
}

TEST(AuditPlan, WritesSystemdDirectives)
{
    TaskSettings settings;
    settings.policy = SchedPolicy::Fifo, settings.priority = 50, settings.affinity = {2, 3};
    EXPECT_EQ(systemdDirectives(settings), "CPUSchedulingPolicy=fifo CPUSchedulingPriority=50 CPUAffinity=2-3"_s);
}

TEST(Readiness, ScoresOnlyRatedChecks)
{
    EXPECT_EQ(ReadinessChecker::score({}), 100);
    EXPECT_EQ(ReadinessChecker::score({{{}, {}, {}, Tone::Good, {}}, {{}, {}, {}, Tone::Warning, {}}, {{}, {}, {}, Tone::Neutral, {}}}), 50);
}

TEST(Trials, RestoreTheSettingsEvenWhenAMeasurementFails)
{
    QStringList log;
    const TrialEnvironment environment{[&](const QList<TuningChange>& c) -> Result<QString> { log.append("apply "_s + c.first().value); return c.first().value; }, [&](const QString& id) -> Status { log.append("undo "_s + id); return {}; }};
    const QList<Trial> trials{{"now"_s, true, {}, SchedPolicy::Other, 0}, {"a"_s, false, {{"x"_s, "a"_s}}, SchedPolicy::Other, 0}, {"b"_s, false, {{"x"_s, "b"_s}}, SchedPolicy::Other, 0}};
    const auto results = runTrials(trials, environment, [](const Trial& trial) -> Result<QList<TrialMetric>> {
        return trial.name == "a"_s ? Result<QList<TrialMetric>>(fail(ErrorCode::Io, "broken"_s)) : QList<TrialMetric>{{TrialMetric::Kind::Latency, 5}};
    }, [](int) {}, false);
    ASSERT_TRUE(results);
    EXPECT_EQ(log, (QStringList{"apply a"_s, "undo a"_s, "apply b"_s, "undo b"_s}));
    EXPECT_EQ((*results)[1].error, "broken"_s);
}

TEST(Trials, StopWhenTheSettingsCannotBeRestored)
{
    int measures = 0;
    const TrialEnvironment environment{[](const QList<TuningChange>&) -> Result<QString> { return "id"_s; }, [](const QString&) -> Status { return fail(ErrorCode::Io, "no"_s); }};
    const Trial trial{"a"_s, false, {{"x"_s, "a"_s}}, SchedPolicy::Other, 0};
    const auto results = runTrials({trial, trial}, environment, [&](const Trial&) -> Result<QList<TrialMetric>> { ++measures; return QList<TrialMetric>{}; }, [](int) {}, false);
    EXPECT_EQ(results.error().code, ErrorCode::Integrity);
    EXPECT_EQ(measures, 1);
}

TEST(Trials, RankingDependsOnTheUse)
{
    using Kind = TrialMetric::Kind;
    const QList<TrialResult> results{{{"fast"_s, false, {}, SchedPolicy::Other, 0}, {{Kind::LoadedLatency, 100}, {Kind::Throughput, 500}}, {}}, {{"wide"_s, true, {}, SchedPolicy::Other, 0}, {{Kind::LoadedLatency, 1000}, {Kind::Throughput, 5000}}, {}}};
    EXPECT_EQ(rankTrials(results, Workload::Gaming).best, "fast"_s);
    EXPECT_TRUE(rankTrials(results, Workload::Gaming).significant);
    EXPECT_EQ(rankTrials(results, Workload::Server).best, "wide"_s);
    EXPECT_FALSE(rankTrials({}, Workload::Server).significant);
    EXPECT_TRUE(conclusion({results[0]}, rankTrials({results[0]}, Workload::Gaming)).contains("only 1"_s));
}

TEST(Trials, ProposeTheOtherSchedulersOfTheDisk)
{
    FakeSystem system;
    system.add("/sys/block/sda/queue/scheduler"_s, "none [mq-deadline] kyber");
    const auto trials = ioTrials(*system.files, "sda"_s);
    ASSERT_EQ(trials.size(), 3);
    EXPECT_TRUE(trials[0].current && trials[0].changes.isEmpty());
    EXPECT_EQ(trials[0].name, "mq-deadline"_s);
    EXPECT_EQ(trials[1].changes.first().value, "none"_s);
}

TEST(Trials, MeasureARealDirectory)
{
    std::atomic_bool cancelled{false};
    const auto result = measureScheduling({"now"_s, true, {}, SchedPolicy::Other, 0}, 100, cancelled);
    ASSERT_TRUE(result);
    EXPECT_GT(result->first().value, 0);
    cancelled = true;
    EXPECT_FALSE(measureScheduling({"now"_s, true, {}, SchedPolicy::Other, 0}, 100, cancelled));
}

TEST(Benchmarks, GivePlausibleValues)
{
    const std::atomic_bool cancelled{false};
    const auto latency = measureWakeUpLatency(50, 500, cancelled);
    EXPECT_EQ(latency.samplesUs.size(), 50);
    EXPECT_LE(latency.percentile(50), latency.percentile(99));
    const auto context = measureContextSwitch(500);
    ASSERT_TRUE(context);
    EXPECT_GT(*context, 0.05);
    EXPECT_GT(measureComputation(1, 20), 0);
}
