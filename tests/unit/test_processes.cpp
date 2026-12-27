#include "Fixtures.h"
#include "collect/ProcessCollector.h"
#include "collect/ProcessMemory.h"

#include <unistd.h>

using namespace lke;
using namespace testing;
using namespace lke::test;

namespace {

/// /proc/PID/stat with the fields used by the program. Policy is the field 41.
QByteArray stat(int pid, const char* name, quint64 ticks, int realTime = 0, int policy = 0)
{
    return QByteArray::number(pid) + " (" + name + ") S 1 1 1 0 -1 4194304 10 0 2 0 " + QByteArray::number(ticks) + " 0 0 0 20 5 3 0 1000 8192000 250 18446744073709551615 1 1 0 0 0 0 0 0 0 0 0 0 17 6 " + QByteArray::number(realTime) + ' ' + QByteArray::number(policy) + " 0 0 0\n";
}

constexpr auto kSmaps = R"(55d0c0a00000-55d0c0a02000 r-xp 00001000 fd:01 1234 /usr/bin/program with space
Size:                  8 kB
Rss:                   8 kB
Pss:                   4 kB
Shared_Clean:          8 kB
Private_Dirty:         0 kB
VmFlags: rd ex mr mw me
55d0c1000000-55d0c1100000 rw-p 00000000 00:00 0 [heap]
Size:               1024 kB
Rss:                 512 kB
Pss:                 512 kB
Private_Clean:        12 kB
Private_Dirty:       500 kB
Anonymous:           512 kB
AnonHugePages:         0 kB
Swap:                 64 kB
Locked:                4 kB
VmFlags: rd wr mr mw me ac sd
)";

} // namespace

TEST(Parse, ProcessNameWithParentheses)
{
    const auto process = parse::processStat(stat(42, "a) S (b", 77, 50, 1), 4096);
    ASSERT_TRUE(process);
    EXPECT_EQ(process->name, "a) S (b"_s);
    EXPECT_EQ(process->state, QLatin1Char('S'));
    EXPECT_EQ(process->ticks, 77U);
    EXPECT_EQ(process->nice, 5);
    EXPECT_EQ(process->threads, 3);
    EXPECT_EQ(process->residentBytes, 250U * 4096);
    EXPECT_EQ(process->processor, 6);
    EXPECT_EQ(process->policy, SchedPolicy::Fifo);
    EXPECT_EQ(process->realTimePriority, 50);
    EXPECT_FALSE(parse::processStat("garbage", 4096));
}

TEST(Parse, StatusGivesSwitchesAndAffinity)
{
    ProcessInfo process;
    parse::processStatus("Uid:\t0\t0\t0\t0\nVmSwap:\t  12 kB\nCpus_allowed_list:\t0-1,4\nvoluntary_ctxt_switches:\t10\nnonvoluntary_ctxt_switches:\t3\n", process);
    EXPECT_EQ(process.affinity, (QList<int>{0, 1, 4}));
    EXPECT_EQ(process.voluntarySwitches, 10U);
    EXPECT_EQ(process.involuntarySwitches, 3U);
    EXPECT_EQ(process.swapBytes, 12288U);
}

TEST(ProcessCollector, DoesNotMixReusedPids)
{
    FakeSystem system;
    system.add("/proc/7/stat"_s, stat(7, "a", 100)).add("/proc/7/status"_s, "").add("/proc/uptime"_s, "1 1").add("/proc/meminfo"_s, "");
    ProcessCollector collector(system.files);
    EXPECT_EQ(collector.collect().size(), 1);
    ::usleep(20000);
    system.add("/proc/7/stat"_s, stat(7, "a", 110));
    EXPECT_GT(collector.collect().first().cpuPercent, 0);
    ::usleep(20000);
    system.add("/proc/7/stat"_s, stat(7, "b", 900).replace(" 1000 ", " 2000 ")); // Another start time.
    EXPECT_DOUBLE_EQ(collector.collect().first().cpuPercent, 0);
}

TEST(ProcessCollector, FollowsTheThreadsOfOneProcess)
{
    FakeSystem system;
    system.add("/proc/7/task/7/stat"_s, stat(7, "main", 0)).add("/proc/7/task/7/status"_s, "").add("/proc/7/task/8/stat"_s, stat(8, "worker", 0)).add("/proc/7/task/8/status"_s, "");
    ProcessCollector collector(system.files);
    EXPECT_EQ(collector.collectThreads(7).size(), 2);
    ::usleep(20000);
    system.add("/proc/7/task/8/stat"_s, stat(8, "worker", 50));
    const auto threads = collector.collectThreads(7);
    EXPECT_DOUBLE_EQ(threads[0].cpuPercent, 0);
    EXPECT_GT(threads[1].cpuPercent, 0);
}

TEST(ProcessCollector, ReadsThisProcess)
{
    ProcessCollector collector(std::make_shared<HostFileSystem>());
    const auto process = collector.process(::getpid());
    ASSERT_TRUE(process);
    EXPECT_FALSE(process->kernelThread);
    EXPECT_FALSE(process->affinity.isEmpty());
    EXPECT_FALSE(process->user.isEmpty());
    EXPECT_FALSE(collector.process(-1));
}

TEST(ProcessMemory, ParsesAreasAndTotals)
{
    const auto regions = parse::memoryRegions(kSmaps);
    ASSERT_EQ(regions.size(), 2);
    EXPECT_EQ(regions[0].path, "/usr/bin/program with space"_s);
    EXPECT_EQ(regions[0].size(), 8192U);
    EXPECT_EQ(regions[0].uss(), 0U);
    EXPECT_EQ(regions[1].kind, RegionKind::Heap);
    EXPECT_EQ(regions[1].uss(), 512U * 1024);
    EXPECT_EQ(regions[1].flags, (QStringList{"rd"_s, "wr"_s, "mr"_s, "mw"_s, "me"_s, "ac"_s, "sd"_s}));
    const auto totals = totalsOf(regions);
    EXPECT_EQ(totals.rss, 520U * 1024);
    EXPECT_EQ(totals.pss, 516U * 1024);
    EXPECT_EQ(totals.swap, 64U * 1024);
    EXPECT_EQ(totals.vss, 8192U + 1024 * 1024);
}

TEST(ProcessMemory, AgreesWithTheKernelForThisProcess)
{
    const ProcessMemoryCollector collector(std::make_shared<HostFileSystem>());
    // The process grows while it reads itself, above all with AddressSanitizer.
    const auto before = collector.rollup(::getpid());
    const auto report = collector.inspect(::getpid());
    const auto after = collector.rollup(::getpid());
    ASSERT_TRUE(before && report && after);
    EXPECT_TRUE(report->detailed);
    constexpr quint64 kMargin = 4'000'000;
    EXPECT_GE(report->totals.rss + kMargin, before->rss);
    EXPECT_LE(report->totals.rss, after->rss + kMargin);
    EXPECT_GE(report->totals.rss, report->totals.pss);
    EXPECT_GE(report->totals.pss, report->totals.uss);
    EXPECT_FALSE(collector.inspect(-5));
}

TEST(Mmu, SplitsAnAddressByLevel)
{
    // Entries 1, 2, 3, 4 and the offset 5.
    const quint64 address = (1ULL << 39) | (2ULL << 30) | (3ULL << 21) | (4ULL << 12) | 5ULL;
    const auto four = translateAddress(address, 48);
    ASSERT_EQ(four.levels.size(), 4);
    EXPECT_EQ(four.levels[0].index, 1U);
    EXPECT_EQ(four.levels[1].index, 2U);
    EXPECT_EQ(four.levels[2].index, 3U);
    EXPECT_EQ(four.levels[3].index, 4U);
    EXPECT_EQ(four.offset, 5U);
    EXPECT_EQ(translateAddress(address, 57).levels.size(), 5);
}

TEST(Mmu, DecodesPagemap)
{
    const auto page = decodePageEntry((1ULL << 63) | (1ULL << 56) | 0x1234);
    EXPECT_TRUE(page.present);
    EXPECT_TRUE(page.exclusive);
    EXPECT_EQ(page.frame, 0x1234U);
    EXPECT_TRUE(decodePageEntry(1ULL << 62).swapped);
    EXPECT_FALSE(decodePageEntry(0).present);
}

TEST(Summary, CountsStatesAndPolicies)
{
    ProcessInfo a, b;
    a.state = QLatin1Char('R'), a.threads = 4;
    b.state = QLatin1Char('Z'), b.policy = SchedPolicy::Fifo;
    const auto summary = summarize({a, b});
    EXPECT_EQ(summary.threads, 5);
    EXPECT_EQ(summary.running, 1);
    EXPECT_EQ(summary.zombies, 1);
    EXPECT_EQ(summary.byPolicy.value(SchedPolicy::Fifo), 1);
}
