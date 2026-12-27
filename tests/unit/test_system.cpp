#include "Fixtures.h"
#include "collect/Devices.h"
#include "collect/Hardware.h"
#include "collect/KernelLog.h"
#include "collect/Modules.h"
#include "collect/Security.h"
#include "collect/Tracing.h"

using namespace lke;
using namespace testing;
using namespace lke::test;

TEST(Modules, ParsesUsersAndDerivesDependencies)
{
    const auto modules = parse::modules("snd_hda_intel 53248 3 - Live 0x0\nsnd_pcm 143360 2 snd_hda_intel,snd_hda_codec, Live 0x0\nsnd_hda_codec 1000 1 snd_hda_intel, Live 0x0 (OE)\n");
    ASSERT_EQ(modules.size(), 3);
    const auto find = [&](const QString& name) { return *std::ranges::find(modules, name, &KernelModule::name); };
    EXPECT_EQ(find("snd_pcm"_s).usedBy, (QStringList{"snd_hda_intel"_s, "snd_hda_codec"_s}));
    EXPECT_THAT(find("snd_hda_intel"_s).dependencies, UnorderedElementsAre("snd_pcm"_s, "snd_hda_codec"_s));
    EXPECT_EQ(find("snd_hda_codec"_s).taints, "OE"_s);
}

TEST(Modules, GraphPointsDownwards)
{
    const auto modules = parse::modules("a 1 0 - Live 0x0\nb 1 1 a, Live 0x0\nc 1 2 a,b, Live 0x0\nother 1 0 - Live 0x0\n");
    const auto layout = layoutModules(modules, "b"_s);
    QHash<QString, int> layers;
    for (const auto& node : layout.nodes) {
        layers.insert(node.name, node.layer);
    }
    EXPECT_EQ(layers.size(), 3); // "other" is not related.
    for (const auto& edge : layout.edges) {
        EXPECT_LT(layers[edge.from], layers[edge.to]) << edge.from.toStdString();
    }
    EXPECT_TRUE(layoutModules({}, "x"_s).nodes.isEmpty());
}

TEST(Modules, ReadsModinfoAndLiveValues)
{
    FakeSystem system;
    system.add("/sys/module/usbcore/parameters/autosuspend"_s, "2\n").add("/etc/modprobe.d/usb.conf"_s, "# comment\noptions usbcore autosuspend=5\noptions other x=1\n");
    const auto runner = std::make_shared<NiceMock<MockRunner>>();
    ON_CALL(*runner, run(_, _, _)).WillByDefault(Return(ProcessOutput{0, "filename:       /lib/usbcore.ko\nlicense:        GPL\ndepends:        a,b\nparm:           autosuspend:default autosuspend delay (int)\nparm:           nousb:bool\n", {}}));
    const auto details = ModuleCollector(system.files, runner).details("usbcore"_s);
    ASSERT_GE(details.parameters.size(), 1);
    EXPECT_EQ(details.parameters[0].name, "autosuspend"_s);
    EXPECT_EQ(details.parameters[0].value, "2"_s);
    EXPECT_EQ(details.dependencies, (QStringList{"a"_s, "b"_s}));
    ASSERT_EQ(details.configuration.size(), 1);
    EXPECT_THAT(details.configuration[0].toStdString(), HasSubstr("autosuspend=5"));
}

class UdevTest : public Test
{
protected:
    UdevTest()
    {
        device.path = "/dev/sda"_s, device.subsystem = "block"_s, device.block = true;
        device.systemPath = "/sys/devices/usb1/1-2/block/sda"_s;
        system.add("/sys/devices/usb1/1-2/block/sda/size"_s, "100\n").add("/sys/devices/usb1/1-2/idVendor"_s, "0781\n").add("/sys/devices/usb1/1-2/uevent"_s, "").add("/sys/devices/usb1/1-2/block/sda/uevent"_s, "").link("/sys/devices/usb1/1-2/subsystem"_s, "../../../bus/usb"_s).directory("/sys/bus/usb"_s).link("/sys/devices/usb1/1-2/block/sda/subsystem"_s, "../../../../../class/block"_s).directory("/sys/class/block"_s);
    }
    [[nodiscard]] QList<int> lines(const QByteArray& rules) const
    {
        QList<int> result;
        for (const auto& match : DeviceCollector(system.files).matches(device, parse::udevRules("/lib/udev/rules.d/x.rules"_s, rules))) {
            result.append(match.rule.line);
        }
        return result;
    }
    FakeSystem system;
    DeviceNode device;
};

TEST_F(UdevTest, MatchesKernelNamesAttributesAndParents)
{
    EXPECT_EQ(lines("KERNEL==\"sd*\", MODE=\"0660\"\nKERNEL==\"nvme*\", MODE=\"0600\"\nATTR{size}==\"100\", TAG+=\"x\"\nATTRS{idVendor}==\"0781\", GROUP=\"disk\"\nATTRS{idVendor}==\"9999\", GROUP=\"no\"\n"), (QList<int>{1, 3, 4}));
}

TEST_F(UdevTest, FollowsJumpsAndJoinsContinuedLines)
{
    EXPECT_EQ(lines("SUBSYSTEM!=\"usb\", GOTO=\"end\"\nKERNEL==\"sd*\", MODE=\"0666\"\nLABEL=\"end\"\nKERNEL==\"sd*\", \\\n  OWNER=\"root\"\n"), QList<int>{4});
}

TEST_F(UdevTest, ReadsTheDatabase)
{
    parse::udevDatabase("S:disk/by-id/usb-X\nE:ID_BUS=usb\nE:ID_MODEL=A=B\n", device);
    EXPECT_EQ(device.links, QStringList{"/dev/disk/by-id/usb-X"_s});
    EXPECT_EQ(device.properties.value("ID_MODEL"_s), "A=B"_s);
}

TEST(Devices, EtcReplacesTheRulesOfTheDistribution)
{
    FakeSystem system;
    system.add("/usr/lib/udev/rules.d/50-a.rules"_s, "KERNEL==\"a\", MODE=\"1\"\n").add("/etc/udev/rules.d/50-a.rules"_s, "KERNEL==\"a\", MODE=\"2\"\n").add("/usr/lib/udev/rules.d/10-b.rules"_s, "KERNEL==\"b\", MODE=\"3\"\n");
    const auto rules = DeviceCollector(system.files).rules();
    ASSERT_EQ(rules.size(), 2);
    EXPECT_THAT(rules[0].file.toStdString(), HasSubstr("10-b"));
    EXPECT_THAT(rules[1].file.toStdString(), StartsWith("/etc"));
}

TEST(KernelLog, ParsesEveryFormat)
{
    const auto record = parse::kmsgRecord("3,339,5140900,-;usb 1-2: device not accepting address\n SUBSYSTEM=usb\n");
    ASSERT_TRUE(record);
    EXPECT_EQ(record->level, 3);
    EXPECT_DOUBLE_EQ(record->seconds, 5.1409);
    EXPECT_EQ(record->source, "usb 1-2"_s);
    EXPECT_EQ(record->message, "usb 1-2: device not accepting address"_s);
    EXPECT_EQ(parse::kmsgRecord("30,1,1,-;x")->level, 6); // The facility is in the high bits.
    EXPECT_FALSE(parse::kmsgRecord("garbage"));
    const auto journal = parse::journalLine(R"({"MESSAGE":"Out of memory: Killed process 1","PRIORITY":"3","_SOURCE_MONOTONIC_TIMESTAMP":"2500000"})");
    ASSERT_TRUE(journal);
    EXPECT_DOUBLE_EQ(journal->seconds, 2.5);
    EXPECT_EQ(journal->signature, LogSignature::OutOfMemory);
    EXPECT_FALSE(parse::journalLine("not json"));
    EXPECT_EQ(parse::dmesgText("[    1.250000] a\n[    2.0] b\n").size(), 2);
}

struct QueryCase { const char* query; bool expected; };
class Query : public TestWithParam<QueryCase> {};
TEST_P(Query, Matches)
{
    const LogEntry entry{12.5, 4, "usb 1-2"_s, "usb 1-2: reset high-speed device"_s, LogSignature::UsbError};
    const auto query = LogQuery::compile(QString::fromUtf8(GetParam().query));
    ASSERT_TRUE(query) << GetParam().query;
    EXPECT_EQ(query->matches(entry), GetParam().expected) << GetParam().query;
}
INSTANTIATE_TEST_SUITE_P(Terms, Query, Values(QueryCase{"", true}, QueryCase{"RESET usb", true}, QueryCase{"reset nvme", false}, QueryCase{"-reset", false}, QueryCase{"\"high-speed device\"", true}, QueryCase{"\"device high\"", false}, QueryCase{"/res.t.*device/", true}, QueryCase{"level<=warn", true},
                                              QueryCase{"level<=err", false}, QueryCase{"source:usb", true}, QueryCase{"-source:usb", false}, QueryCase{"after:12 before:13", true}, QueryCase{"after:13", false}));

TEST(KernelLog, RefusesInvalidQueries)
{
    EXPECT_FALSE(LogQuery::compile("/unclosed(/"_s));
    EXPECT_FALSE(LogQuery::compile("level<=nothing"_s));
}

TEST(Hardware, FindsPciDevicesDriversAndNames)
{
    FakeSystem system;
    const auto device = "/sys/devices/pci0000:00/0000:01:00.0/"_s;
    system.add(device + "class"_s, "0x010802\n").add(device + "vendor"_s, "0x144d\n").add(device + "device"_s, "0xa808\n").link("/sys/bus/pci/devices/0000:01:00.0"_s, "../../../devices/pci0000:00/0000:01:00.0"_s).directory("/sys/bus/pci/drivers/nvme"_s).directory("/sys/module/nvme"_s)
        .link("/sys/bus/pci/drivers/nvme/module"_s, "../../../../module/nvme"_s).link(device + "driver"_s, "../../../bus/pci/drivers/nvme"_s).add("/usr/share/misc/pci.ids"_s, "144d  Samsung Electronics\n\ta808  NVMe SSD Controller\nC 01  Mass storage controller\n\t08  Non-Volatile memory controller\n");
    const auto components = HardwareCollector(system.files).collect();
    const auto found = std::ranges::find_if(components, [](const auto& c) { return c.address.contains("0000:01:00.0"_s); });
    ASSERT_NE(found, components.end());
    EXPECT_EQ(found->driver, "nvme"_s);
    EXPECT_EQ(found->module, "nvme"_s);
    EXPECT_EQ(found->category, HardwareCategory::Storage);
    EXPECT_THAT(found->name.toStdString(), HasSubstr("NVMe SSD Controller"));
    EXPECT_THAT(hardwareReport(components).toStdString(), HasSubstr("nvme"));
}

TEST(Hardware, DecodesMemorySlotsAndSurvivesTruncation)
{
    QByteArray structure(0x28, '\0');
    structure[0] = 17, structure[1] = 0x28;
    structure[0x0c] = 0x00, structure[0x0d] = 0x40; // 16384 MiB.
    structure[0x10] = 1, structure[0x12] = 0x22, structure[0x17] = 2;
    const auto table = structure + QByteArray("DIMM A\0Maker\0\0", 14);
    const auto components = parse::smbios(table);
    ASSERT_EQ(components.size(), 1);
    EXPECT_THAT(components[0].name.toStdString(), AllOf(HasSubstr("16"), HasSubstr("DDR5"), HasSubstr("DIMM A")));
    for (qsizetype size = 0; size < table.size(); ++size) {
        EXPECT_LE(parse::smbios(table.left(size)).size(), 1); // Never reads outside.
    }
}

TEST(Security, DecodesTaintAndCommandLine)
{
    EXPECT_TRUE(decodeTaint(0).isEmpty());
    EXPECT_EQ(decodeTaint((1U << 0U) | (1U << 12U)).size(), 2);
    EXPECT_EQ(splitCommandLine("quiet dyndbg=\"file a.c +p; x\" ro"_s), (QStringList{"quiet"_s, "dyndbg=\"file a.c +p; x\""_s, "ro"_s}));
    EXPECT_FALSE(bootParameterHelp("isolcpus=2-3"_s).isEmpty());
}

TEST(Security, ListsActiveModules)
{
    FakeSystem system;
    system.add("/sys/kernel/security/lsm"_s, "lockdown,yama,apparmor").add("/proc/sys/kernel/yama/ptrace_scope"_s, "1\n").add("/proc/sys/kernel/osrelease"_s, "6.8.0\n");
    const auto runner = std::make_shared<NiceMock<MockRunner>>();
    ON_CALL(*runner, run).WillByDefault(Return(Result<ProcessOutput>(fail(ErrorCode::NotFound, {}))));
    QStringList active;
    for (const auto& module : SecurityCollector(system.files, runner).modules()) {
        if (module.active) {
            active.append(module.id);
        }
    }
    EXPECT_TRUE(active.contains("apparmor"_s) && active.contains("yama"_s) && active.contains("lockdown"_s));
    EXPECT_FALSE(active.contains("selinux"_s) || active.contains("smack"_s));
}

TEST(Security, ParsesTheKernelConfiguration)
{
    const auto config = KernelConfig::parse("# comment\nCONFIG_A=y\nCONFIG_B=m\n# CONFIG_C is not set\nCONFIG_D=\"text\"\n");
    EXPECT_EQ(config.value("CONFIG_A"_s), "y"_s);
    EXPECT_EQ(config.value("CONFIG_B"_s), "m"_s);
    EXPECT_TRUE(config.value("CONFIG_C"_s).isEmpty());
}

class TraceTest : public Test
{
protected:
    TraceTest()
    {
        const auto root = "/sys/kernel/tracing/"_s;
        for (const auto& [name, content] : {std::pair{"available_tracers"_s, "function nop"}, {"current_tracer"_s, "nop"}, {"tracing_on"_s, "1"}, {"trace_clock"_s, "[local] global"}, {"set_event"_s, ""}, {"available_events"_s, "sched:sched_switch\nirq:irq_handler_entry\n"}, {"set_ftrace_filter"_s, "#### all functions enabled ####"},
                                            {"kprobe_events"_s, ""}, {"uprobe_events"_s, ""}, {"buffer_size_kb"_s, "1408"}, {"enabled_functions"_s, ""}, {"trace"_s, "# tracer: nop\n"}, {"set_ftrace_notrace"_s, ""}}) {
            system.add(root + name, content);
        }
        system.directory(root + "instances"_s);
    }
    FakeSystem system;
};

TEST_F(TraceTest, ReadsConfiguresAndResets)
{
    TraceFs trace(system.files);
    const auto status = trace.status();
    ASSERT_TRUE(status);
    EXPECT_EQ(status->tracer, "nop"_s);
    EXPECT_EQ(status->clock, "local"_s);
    EXPECT_TRUE(status->enabledEvents.isEmpty());
    EXPECT_EQ(trace.events()->size(), 2);
    FtraceSettings settings;
    settings.tracer = "function"_s, settings.events = {"sched:sched_switch"_s}, settings.setEvents = true, settings.enabled = 1;
    ASSERT_TRUE(trace.configure(settings));
    EXPECT_EQ(system.content("/sys/kernel/tracing/current_tracer"_s), "function");
    EXPECT_EQ(system.content("/sys/kernel/tracing/set_event"_s), "sched:sched_switch");
    ASSERT_TRUE(trace.reset());
    EXPECT_EQ(system.content("/sys/kernel/tracing/current_tracer"_s), "nop");
    EXPECT_EQ(system.content("/sys/kernel/tracing/set_event"_s), "");
}

TEST_F(TraceTest, RefusesUnknownTracersAndInjectedNames)
{
    TraceFs trace(system.files);
    FtraceSettings settings;
    settings.tracer = "nothing"_s;
    EXPECT_FALSE(trace.configure(settings));
    settings.tracer.clear();
    settings.setEvents = true, settings.events = {"sched:a\n!irq:*"_s};
    EXPECT_FALSE(trace.configure(settings));
}

TEST(Tracing, JsonRoundTrips)
{
    BpfInventory inventory;
    BpfProgram program;
    program.id = 7, program.type = 2, program.name = "probe"_s, program.runNs = 123456789012ULL, program.attachments = {"kprobe x"_s};
    inventory.programs = {program};
    inventory.maps = {{3, 1, 4, 8, 100, "map"_s}};
    const auto copy = bpfFromJson(toJson(inventory));
    ASSERT_EQ(copy.programs.size(), 1);
    EXPECT_EQ(copy.programs[0].runNs, program.runNs);
    EXPECT_EQ(copy.programs[0].attachments, program.attachments);
    EXPECT_EQ(copy.maps[0].name, "map"_s);
    EXPECT_FALSE(bpfProgramAction(2).isEmpty());
    EXPECT_FALSE(bpfProgramTypeName(9999).isEmpty());
}
