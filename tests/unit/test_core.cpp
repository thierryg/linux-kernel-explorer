#include "Fixtures.h"
#include "collect/PseudoFiles.h"

using namespace lke;
using namespace testing;
using lke::test::FakeSystem;

TEST(Text, CpuListsRoundTrip)
{
    EXPECT_EQ(text::cpuList("0-3,8,10-11"_s), (QList<int>{0, 1, 2, 3, 8, 10, 11}));
    EXPECT_EQ(text::formatCpuList({11, 0, 1, 2, 3, 8, 10}), "0-3,8,10-11"_s);
    EXPECT_TRUE(text::cpuList({}).isEmpty());
    EXPECT_TRUE(text::cpuList("abc"_s).isEmpty());
    EXPECT_EQ(text::cpuList("x,5"_s), QList<int>{5});
}

TEST(Text, CountersConvertKilobytes)
{
    const auto counters = text::counters("MemTotal:  2 kB\nnr_free_pages 7\nbroken\n");
    EXPECT_EQ(counters.value("MemTotal"_s), 2048U);
    EXPECT_EQ(counters.value("nr_free_pages"_s), 7U);
    EXPECT_FALSE(counters.contains("broken"_s));
}

struct GlobCase { const char *pattern, *value; bool expected; };
class Glob : public TestWithParam<GlobCase> {};
TEST_P(Glob, FollowsUdevSyntax)
{
    const auto& [pattern, value, expected] = GetParam();
    EXPECT_EQ(text::globMatch(QString::fromLatin1(pattern), QString::fromLatin1(value)), expected) << pattern << " " << value;
}
INSTANTIATE_TEST_SUITE_P(Patterns, Glob, Values(GlobCase{"sd*", "sda1", true}, GlobCase{"sd?", "sda1", false}, GlobCase{"sd[a-c]", "sdb", true}, GlobCase{"sd[!a]", "sda", false}, GlobCase{"tty|console", "console", true}, GlobCase{"tty|console", "ttyS0", false}, GlobCase{"?*", "", false},
                                                GlobCase{"*", "", true}, GlobCase{"a.c", "abc", false}, GlobCase{"loop*|nvme*n?", "nvme0n1", true}));

TEST(Text, FormatsUnits)
{
    EXPECT_EQ(text::formatBytes(0), "0 B"_s);
    EXPECT_EQ(text::formatBytes(1536), "1.5 KiB"_s);
    EXPECT_EQ(text::formatNanoseconds(3200), "3.2 µs"_s);
    EXPECT_EQ(text::formatPercent(42), "42.0 %"_s);
}

TEST(HostFileSystem, ReadsListsAndResolvesBelowItsRoot)
{
    FakeSystem system;
    system.add("/proc/b"_s, " value \n").add("/proc/a"_s, "1").link("/proc/link"_s, "a"_s);
    EXPECT_EQ(system.files->text("/proc/b"_s), "value"_s);
    EXPECT_EQ(system.files->list("/proc"_s), (QStringList{"a"_s, "b"_s, "link"_s}));
    EXPECT_EQ(system.files->link("/proc/link"_s), "a"_s);
    EXPECT_EQ(system.files->canonical("/proc/link"_s), "/proc/a"_s);
    EXPECT_EQ(system.files->status("/proc/link"_s)->type, FileStatus::Type::Link);
    EXPECT_EQ(std::as_const(*system.files).read("/proc/none"_s, 4096).error().code, ErrorCode::NotFound);
    EXPECT_EQ(system.files->read("/proc/b"_s, 3)->size(), 3);
}

TEST(HostFileSystem, NeverCreatesAFileAndReplacesTheWholeContent)
{
    FakeSystem system;
    system.add("/sys/x"_s, "a long value");
    EXPECT_FALSE(system.files->write("/sys/new"_s, "1"));
    EXPECT_FALSE(system.files->exists("/sys/new"_s));
    EXPECT_TRUE(system.files->write("/sys/x"_s, "1"));
    EXPECT_EQ(system.content("/sys/x"_s), "1");
}

TEST(ProcessRunner, ReportsExitCodesErrorsAndTimeouts)
{
    SystemProcessRunner runner;
    const auto result = runner.run("sh"_s, {"-c"_s, "echo out; echo err >&2; exit 3"_s}, 5000);
    ASSERT_TRUE(result);
    EXPECT_EQ(result->exitCode, 3);
    EXPECT_EQ(result->output, "out\n");
    EXPECT_EQ(result->errors, "err\n");
    EXPECT_FALSE(runner.run("no-such-program"_s, {}, 1000));
    EXPECT_EQ(runner.run("sleep"_s, {"5"_s}, 100).error().code, ErrorCode::Timeout);
    EXPECT_TRUE(runner.locate("no-such-program"_s).isEmpty());
}

TEST(PseudoFileExplorer, ExplainsFilesAndNormalizesSelf)
{
    FakeSystem system;
    const PseudoFileExplorer explorer(system.files);
    for (const auto& path : {"/proc/meminfo"_s, "/proc/interrupts"_s, "/proc/self/status"_s, "/proc/1234/smaps"_s, "/sys/block/sda/queue/scheduler"_s}) {
        EXPECT_FALSE(explorer.help(path).isEmpty()) << path.toStdString();
    }
    EXPECT_EQ(explorer.help("/proc/self/maps"_s), explorer.help("/proc/42/maps"_s));
    // The precise patterns must win over the general ones.
    QSet<QString> texts;
    for (const auto& name : {"meminfo"_s, "interrupts"_s, "cmdline"_s, "buddyinfo"_s, "unknown"_s, "42"_s}) {
        texts.insert(explorer.help("/proc/"_s + name));
    }
    EXPECT_EQ(texts.size(), 6);
}

TEST(PseudoFileExplorer, RefusesBlockingFilesMemoryAndOtherTrees)
{
    FakeSystem system;
    system.add("/etc/shadow"_s, "secret");
    const PseudoFileExplorer explorer(system.files);
    for (const auto& path : {"/proc/kmsg"_s, "/proc/kcore"_s, "/proc/1/mem"_s, "/sys/kernel/tracing/per_cpu/cpu0/trace_pipe"_s, "/etc/shadow"_s}) {
        EXPECT_FALSE(explorer.read(path)) << path.toStdString();
    }
}

TEST(PseudoFileExplorer, SeparatesArgumentsAndDetectsBinaryContent)
{
    FakeSystem system;
    system.add("/proc/1/cmdline"_s, QByteArray("init\0--flag\0", 12)).add("/sys/firmware/table"_s, QByteArray("a\0b", 3));
    const PseudoFileExplorer explorer(system.files);
    EXPECT_EQ(explorer.read("/proc/1/cmdline"_s)->bytes, "init\n--flag\n");
    EXPECT_FALSE(explorer.read("/proc/1/cmdline"_s)->binary);
    EXPECT_TRUE(explorer.read("/sys/firmware/table"_s)->binary);
}

TEST(PseudoFileExplorer, SearchDoesNotFollowLoops)
{
    FakeSystem system;
    system.add("/sys/devices/a/power"_s, "").link("/sys/devices/a/loop"_s, "../a"_s);
    EXPECT_EQ(PseudoFileExplorer(system.files).search("/sys"_s, "POWER"_s), QStringList{"/sys/devices/a/power"_s});
}
