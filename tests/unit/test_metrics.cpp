#include "Fixtures.h"
#include "collect/MetricHistory.h"
#include "collect/SnapshotCollector.h"
#include "collect/Subsystems.h"

using namespace lke;
using namespace testing;
using namespace lke::test;

TEST(Parse, KernelStat)
{
    const auto stat = parse::kernelStat("cpu  10 1 5 100 4 0 2 0 0 0\ncpu0 5 0 2 50 2 0 1 0\ncpu3 5 1 3 50 2 0 1 0\nintr 900 1 2\nctxt 1234\nbtime 1700000000\nprocesses 55\nprocs_running 3\nprocs_blocked 1\nsoftirq 77 1\n");
    EXPECT_EQ(stat.total.user, 10U);
    EXPECT_EQ(stat.cpuIds, (QList<int>{0, 3})); // CPU 1 and 2 are offline.
    EXPECT_EQ(stat.contextSwitches, 1234U);
    EXPECT_EQ(stat.interrupts, 900U);
    EXPECT_EQ(stat.running, 3U);
}

TEST(Parse, PressureWithAndWithoutFullLine)
{
    const auto pressure = parse::pressure("some avg10=1.50 avg60=0.70 avg300=0.10 total=99\nfull avg10=0.50 avg60=0.00 avg300=0.00 total=9\n");
    EXPECT_TRUE(pressure.available);
    EXPECT_DOUBLE_EQ(pressure.some.avg10, 1.5);
    EXPECT_EQ(pressure.full.totalUs, 9U);
    EXPECT_FALSE(parse::pressure({}).available);
}

TEST(Parse, DisksInterfacesAndProtocols)
{
    const auto disks = parse::diskstats(" 259 0 nvme0n1 100 0 800 50 200 0 1600 70 3 90 120 0 0 0 0 5 1\n");
    ASSERT_EQ(disks.size(), 1);
    EXPECT_EQ(disks[0].name, "nvme0n1"_s);
    EXPECT_EQ(disks[0].writeSectors, 1600U);
    EXPECT_EQ(disks[0].inFlight, 3U);
    const auto interfaces = parse::netDev("Inter-| Receive | Transmit\n face |bytes\n  eth0:1000 10 1 2 0 0 0 0 2000 20 3 4 0 0 0 0\n");
    ASSERT_EQ(interfaces.size(), 1);
    EXPECT_EQ(interfaces[0].rxBytes, 1000U); // No space after the colon.
    EXPECT_EQ(interfaces[0].txDropped, 4U);
    const auto counters = parse::protocolCounters("Tcp: A RetransSegs\nTcp: 1 42\nUdp: X\nUdp: 7\n");
    EXPECT_EQ(counters.value("Tcp.RetransSegs"_s), 42U);
    EXPECT_EQ(counters.value("Udp.X"_s), 7U);
}

TEST(Parse, SoftnetIsHexadecimalAndSummed)
{
    const auto stat = parse::softnet("0000000a 00000001 00000002 0 0\n00000010 00000000 00000001 0 0\n");
    EXPECT_EQ(stat.processed, 26U);
    EXPECT_EQ(stat.dropped, 1U);
    EXPECT_EQ(stat.squeezed, 3U);
}

TEST(Parse, BuddyFragmentation)
{
    const auto zones = parse::buddyInfo("Node 0, zone   Normal  512 0 0 0 0 0 0 0 0 1 0\nNode 0, zone DMA 0 0 0 0 0 0 0 0 0 0 0\n");
    ASSERT_EQ(zones.size(), 2);
    EXPECT_EQ(zones[0].zone, "Normal"_s);
    EXPECT_NEAR(zones[0].unusable(9), 0.5, 1e-9); // Half of the free memory is in single pages.
    EXPECT_NEAR(zones[0].unusable(0), 0, 1e-9);
}

TEST(Parse, InterruptsKeepTheDescription)
{
    const auto lines = parse::interrupts("            CPU0       CPU1\n  16:        10         20   IO-APIC   16-fasteoi   i801_smbus\n LOC:       100        200   Local timer interrupts\n");
    ASSERT_EQ(lines.size(), 2);
    EXPECT_EQ(lines[0].total(), 30U);
    EXPECT_THAT(lines[0].description.toStdString(), HasSubstr("i801_smbus"));
    EXPECT_EQ(lines[1].id, "LOC"_s);
}

TEST(Rates, AreDerivedPerSecondAndIgnoreResets)
{
    Snapshot a, b;
    a.monotonicMs = 1000, b.monotonicMs = 3000;
    a.stat.total = {100, 0, 0, 100, 0, 0, 0, 0}, b.stat.total = {150, 0, 0, 150, 0, 0, 0, 0};
    a.stat.contextSwitches = 1000, b.stat.contextSwitches = 5000;
    a.stat.interrupts = 9000, b.stat.interrupts = 10; // Reset.
    a.memory = b.memory = {{"MemTotal"_s, 1000}, {"MemAvailable"_s, 250}};
    DiskStat disk;
    disk.name = "sda"_s;
    a.disks = {disk};
    disk.reads = 100, disk.readSectors = 4096, disk.readMs = 500, disk.busyMs = 1000;
    b.disks = {disk};
    const auto rates = deriveRates(a, b);
    EXPECT_TRUE(rates.valid);
    EXPECT_DOUBLE_EQ(rates.cpu.busy, 50);
    EXPECT_DOUBLE_EQ(rates.contextSwitches, 2000);
    EXPECT_DOUBLE_EQ(rates.interrupts, 0);
    EXPECT_DOUBLE_EQ(rates.memoryUsedPercent, 75);
    ASSERT_EQ(rates.disks.size(), 1);
    EXPECT_DOUBLE_EQ(rates.disks[0].readBytes, 4096 * 512 / 2.0);
    EXPECT_DOUBLE_EQ(rates.disks[0].awaitMs, 5);
    EXPECT_DOUBLE_EQ(rates.disks[0].utilization, 50);
    EXPECT_FALSE(deriveRates(b, b).valid);
}

TEST(SnapshotCollector, SurvivesAnEmptySystem)
{
    FakeSystem system;
    const auto runner = std::make_shared<NiceMock<MockRunner>>();
    ON_CALL(*runner, run).WillByDefault(Return(Result<ProcessOutput>(fail(ErrorCode::NotFound, "missing"_s))));
    SnapshotCollector collector(system.files, runner);
    const auto snapshot = collector.collect();
    EXPECT_FALSE(snapshot.cpuPressure.available);
    const InspectionContext context{*system.files, snapshot, {}};
    for (const auto& brick : kernelMap()) {
        EXPECT_NO_FATAL_FAILURE((void)brick.inspect(context)) << brick.id.toStdString();
    }
}

TEST(SnapshotCollector, IgnoresTheSpeedOfVirtualLinks)
{
    FakeSystem system;
    system.add("/proc/net/dev"_s, "Inter-| Receive\n face |bytes\n  eth0: 1 1 0 0 0 0 0 0 1 1 0 0 0 0 0 0\n veth1: 1 1 0 0 0 0 0 0 1 1 0 0 0 0 0 0\n")
        .add("/sys/class/net/eth0/speed"_s, "1000\n").directory("/sys/class/net/eth0/device"_s)
        .add("/sys/class/net/veth1/speed"_s, "10000\n");
    SnapshotCollector collector(system.files, std::make_shared<NiceMock<MockRunner>>());
    const auto snapshot = collector.collect();
    ASSERT_EQ(snapshot.interfaces.size(), 2);
    EXPECT_EQ(snapshot.interfaces[0].speedMbps, 1000U);
    EXPECT_EQ(snapshot.interfaces[1].speedMbps, 0U);
}

TEST(KernelMap, FillsEveryCellOnce)
{
    QSet<QPair<int, int>> cells;
    QSet<QString> ids;
    for (const auto& brick : kernelMap()) {
        cells.insert({static_cast<int>(brick.layer), static_cast<int>(brick.function)});
        ids.insert(brick.id);
        EXPECT_FALSE(brick.description.isEmpty() || brick.files.isEmpty() || (brick.sources.isEmpty() && brick.layer != KernelLayer::Hardware)) << brick.id.toStdString();
    }
    EXPECT_EQ(cells.size(), 36);
    EXPECT_EQ(ids.size(), 36);
}

TEST(MetricHistory, StoresAveragesAndKeepsAWeek)
{
    auto history = MetricHistory::open(":memory:"_s);
    ASSERT_TRUE(history);
    const auto now = QDateTime::currentSecsSinceEpoch();
    HistoryPoint point;
    for (int i = 0; i < 100; ++i) {
        point.time = now - 1000 + i * 10;
        point.cpu = i % 2 == 0 ? 0 : 100;
        ASSERT_TRUE((*history)->insert(point));
    }
    EXPECT_EQ((*history)->since(now - 1001)->size(), 100);
    const auto grouped = (*history)->since(now - 1001, 10);
    ASSERT_TRUE(grouped);
    EXPECT_LE(grouped->size(), 11);
    EXPECT_NEAR(grouped->at(2).cpu, 50, 10);
    EXPECT_EQ((*history)->since(now + 10)->size(), 0);
}

TEST(MetricHistory, WritesOneMeanForEachPeriod)
{
    auto history = MetricHistory::open(":memory:"_s);
    ASSERT_TRUE(history);
    Snapshot snapshot;
    Rates rates;
    rates.valid = true;
    const auto start = QDateTime::currentDateTime().addSecs(-60);
    for (int second = 0; second <= 10; ++second) {
        snapshot.time = start.addSecs(second);
        rates.cpu.busy = second * 10;
        ASSERT_TRUE((*history)->add(snapshot, rates));
    }
    const auto points = (*history)->since(start.toSecsSinceEpoch());
    ASSERT_EQ(points->size(), 1);
    EXPECT_NEAR(points->first().cpu, 50, 0.01);
}

TEST(MetricHistory, ReportsAnUnusableFile)
{
    EXPECT_FALSE(MetricHistory::open("/proc/none/history.sqlite"_s));
}
