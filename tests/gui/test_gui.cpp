#include "../unit/Fixtures.h"
#include "collect/KernelLog.h"
#include "gui/Languages.h"
#include "gui/dialogs/AboutDialog.h"
#include "gui/MainWindow.h"
#include "gui/Theme.h"
#include "gui/pages/AuditPage.h"
#include "gui/pages/BottlenecksPage.h"
#include "gui/pages/ExplorerPage.h"
#include "gui/pages/LogPage.h"
#include "gui/pages/ModulesPage.h"
#include "gui/pages/OverviewPage.h"
#include "gui/pages/ProcessesPage.h"
#include "gui/pages/TuningPage.h"
#include "gui/widgets/Chart.h"

#include <QApplication>
#include <QCheckBox>
#include <QDialog>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QSignalSpy>
#include <QTest>
#include <QTreeWidget>

using namespace lke;
using namespace testing;
using namespace lke::test;

namespace {

class RecordingClient final : public IPrivilegedClient
{
public:
    struct Call { QString request; QJsonObject arguments; };
    QList<Call> calls;
    Result<QJsonValue> answer{QJsonValue(QJsonObject{{"id"_s, "1"_s}})};
    void execute(const QString& request, const QJsonObject& arguments, Reply reply) override
    {
        calls.append({request, arguments});
        reply(answer);
    }
};

template <typename Predicate> bool waitFor(Predicate predicate, int milliseconds = 5000)
{
    return QTest::qWaitFor(predicate, milliseconds);
}

/// Answers the next modal dialog. `persistent` checks the box that keeps the settings.
void acceptDialog(bool persistent)
{
    QTimer::singleShot(50, qApp, [persistent] {
        auto* dialog = qobject_cast<QDialog*>(QApplication::activeModalWidget());
        ASSERT_NE(dialog, nullptr);
        if (auto* keep = dialog->findChild<QCheckBox*>("persistent"_s)) {
            keep->setChecked(persistent && keep->isEnabled());
        }
        dialog->accept();
    });
}

} // namespace

class GuiTest : public Test
{
protected:
    GuiTest()
    {
        system.add("/proc/sys/vm/swappiness"_s, "60\n").add("/proc/sys/vm/dirty_ratio"_s, "20\n").add("/proc/sys/kernel/split_lock_mitigate"_s, "1\n").add("/proc/version"_s, "Linux").add("/proc/meminfo"_s, "MemTotal: 1000 kB\n");
        system.add("/proc/modules"_s, "a 1 0 - Live 0x0\nb 1 1 a, Live 0x0\n");
        ON_CALL(*runner, run).WillByDefault(Return(Result<ProcessOutput>(fail(ErrorCode::NotFound, "missing"_s))));
        auto owned = std::make_unique<RecordingClient>();
        client = owned.get();
        context = std::make_unique<AppContext>(system.files, runner, tasks, std::move(owned));
    }
    [[nodiscard]] static SamplePtr sample()
    {
        auto result = std::make_shared<Sample>();
        result->snapshot.time = QDateTime::currentDateTime();
        result->snapshot.stat.cpuIds = {0, 1};
        result->snapshot.memory = {{"MemTotal"_s, 1000000}};
        result->rates.valid = true;
        result->rates.cpu.busy = 42;
        result->rates.cpus.resize(2);
        result->rates.disks = {{"sda"_s, 1, 2, 3, 4, 5, 6, 77}};
        result->findings = {{"disk.saturated"_s, "disk"_s, "The disk is busy"_s, "77 %"_s, "Wait"_s, Severity::Warning, 50, {"vm.dirty_ratio"_s}}};
        return result;
    }
    void TearDown() override { QThreadPool::globalInstance()->waitForDone(); }

    FakeSystem system;
    std::shared_ptr<NiceMock<MockRunner>> runner{std::make_shared<NiceMock<MockRunner>>()};
    std::shared_ptr<NiceMock<MockTaskControl>> tasks{std::make_shared<NiceMock<MockTaskControl>>()};
    RecordingClient* client{nullptr};
    std::unique_ptr<AppContext> context;
};

TEST_F(GuiTest, EveryPageOpensOnAnAlmostEmptySystem)
{
    MainWindow window(*context);
    window.show();
    EXPECT_EQ(window.pageIds().size(), 16);
    for (const auto& id : window.pageIds()) {
        window.showPage(id);
        context->monitor().publish(sample());
        QTest::qWait(20);
        EXPECT_EQ(window.currentPage(), id);
        EXPECT_FALSE(window.grab().isNull());
    }
    window.showPage("no-such-page"_s);
}

TEST_F(GuiTest, TheAboutButtonShowsTheLicenseAndTheRepository)
{
    MainWindow window(*context);
    window.show();
    bool seen = false;
    QTimer::singleShot(50, qApp, [&seen] {
        auto* dialog = qobject_cast<AboutDialog*>(QApplication::activeModalWidget());
        ASSERT_NE(dialog, nullptr);
        EXPECT_TRUE(dialog->findChild<QPlainTextEdit*>("license"_s)->toPlainText().startsWith("MIT License"_s));
        EXPECT_TRUE(dialog->findChild<QLabel*>("projectLink"_s)->text().contains(QLatin1String(kProjectUrl)));
        seen = true;
        dialog->reject();
    });
    window.findChild<QToolButton*>("about"_s)->click();
    EXPECT_FALSE(window.findChild<QLabel*>("tux"_s)->pixmap().isNull());
    EXPECT_TRUE(seen);
}

TEST_F(GuiTest, TheMapShowsEveryBrickAndOpensPages)
{
    OverviewPage page(*context);
    page.resize(1200, 800);
    page.show();
    context->monitor().publish(sample());
    auto* map = page.findChild<KernelMap*>();
    ASSERT_NE(map, nullptr);
    for (int i = 0; i < map->bricks().size(); ++i) {
        for (int j = 0; j < i; ++j) {
            EXPECT_FALSE(map->brickRect(i).intersects(map->brickRect(j)));
        }
    }
    QTest::mouseClick(map, Qt::LeftButton, {}, map->brickRect(7).center().toPoint());
    EXPECT_EQ(map->current(), 7);
    QTest::keyClick(map, Qt::Key_Right);
    EXPECT_NE(map->current(), 7);
    QSignalSpy requested(context.get(), &AppContext::pageRequested);
    for (int i = 0; i < map->bricks().size(); ++i) {
        if (!map->bricks()[i].page.isEmpty()) {
            map->setCurrent(i);
            QTest::keyClick(map, Qt::Key_Return);
        }
    }
    MainWindow window(*context);
    EXPECT_GT(requested.count(), 20);
    for (const auto& call : requested) {
        EXPECT_TRUE(window.pageIds().contains(call[0].toString())) << call[0].toString().toStdString();
    }
}

TEST_F(GuiTest, TheConfiguratorStagesAppliesAndKeeps)
{
    TuningPage page(*context);
    page.show();
    EXPECT_FALSE(page.stage("vm.swappiness"_s, "5000"_s));
    EXPECT_TRUE(page.stage("vm.swappiness"_s, "10"_s));
    EXPECT_EQ(page.staged().size(), 1);
    EXPECT_TRUE(page.stage("vm.swappiness"_s, "60"_s)); // The present value.
    EXPECT_TRUE(page.staged().isEmpty());
    ASSERT_TRUE(page.stage("vm.swappiness"_s, "10"_s));
    EXPECT_TRUE(client->calls.isEmpty()); // Nothing before the confirmation.
    acceptDialog(true);
    for (auto* button : page.findChildren<QPushButton*>()) {
        if (button->property("primary").toBool() && button->isEnabled() && button->isVisible()) {
            button->click();
            break;
        }
    }
    ASSERT_EQ(client->calls.size(), 1);
    EXPECT_EQ(client->calls[0].request, "tuning.apply"_s);
    EXPECT_TRUE(client->calls[0].arguments["persistent"_s].toBool());
    EXPECT_TRUE(page.staged().isEmpty());
}

TEST_F(GuiTest, ApplyingSplitsWhatCannotBeKeptAndStopsAfterAnError)
{
    QWidget parent;
    AuditPlan plan;
    plan.persistent = {{"vm.swappiness"_s, "10"_s}};
    plan.temporary = {{"/proc/irq/1/smp_affinity_list"_s, "0"_s}};
    bool done = false;
    acceptDialog(true);
    confirmAndApply(*context, &parent, plan, "test"_s, [&] { done = true; });
    ASSERT_EQ(client->calls.size(), 2);
    EXPECT_TRUE(client->calls[0].arguments["persistent"_s].toBool());
    EXPECT_FALSE(client->calls[1].arguments["persistent"_s].toBool());
    EXPECT_TRUE(done);

    client->calls.clear();
    client->answer = fail(ErrorCode::Denied, "refused"_s);
    done = false;
    acceptDialog(true);
    QTimer::singleShot(300, qApp, [] { if (auto* box = QApplication::activeModalWidget()) { box->close(); } });
    confirmAndApply(*context, &parent, plan, "test"_s, [&] { done = true; });
    EXPECT_EQ(client->calls.size(), 1);
    EXPECT_FALSE(done);
}

TEST_F(GuiTest, TheAuditListsAndSelectsRecommendations)
{
    AuditPage page(*context);
    page.resize(1100, 800);
    page.show();
    context->monitor().publish(sample());
    ASSERT_TRUE(waitFor([&] { return !page.recommendations().isEmpty(); }));
    EXPECT_TRUE(page.selected().isEmpty()); // Nothing is selected in advance.
    auto* tree = page.findChild<QTreeWidget*>();
    for (QTreeWidgetItemIterator it(tree, QTreeWidgetItemIterator::NotChecked); *it; ++it) {
        if ((*it)->flags() & Qt::ItemIsUserCheckable && (*it)->data(0, Qt::CheckStateRole).isValid()) {
            (*it)->setCheckState(0, Qt::Checked);
        }
    }
    ASSERT_FALSE(page.selected().isEmpty());
    for (const auto& item : page.selected()) {
        EXPECT_TRUE(item.applicable());
    }
}

TEST_F(GuiTest, BottlenecksLinkToTheirParameters)
{
    BottlenecksPage page(*context);
    page.show();
    context->monitor().publish(sample());
    QSignalSpy requested(context.get(), &AppContext::pageRequested);
    for (auto* button : page.findChildren<QToolButton*>()) {
        if (button->text() == "vm.dirty_ratio"_s) {
            button->click();
        }
    }
    ASSERT_EQ(requested.count(), 1);
    EXPECT_EQ(requested[0][1].toString(), "vm.dirty_ratio"_s);
}

TEST_F(GuiTest, TheExplorerOpensPathsAndExplains)
{
    ExplorerPage page(*context);
    page.show();
    page.open("/proc/sys/vm/swappiness"_s);
    EXPECT_EQ(page.currentPath(), "/proc/sys/vm/swappiness"_s);
    auto* content = page.findChild<QPlainTextEdit*>();
    EXPECT_TRUE(waitFor([&] { return content->toPlainText().trimmed() == "60"_s; }));
    page.open("/proc/no/such/file"_s);
    EXPECT_EQ(page.currentPath(), "/proc/sys/vm/swappiness"_s);
}

TEST_F(GuiTest, TheExplorerShowsSysInItsOwnTree)
{
    system.add("/sys/devices/pci0/net/eth0/mtu"_s, "1500").directory("/sys/class/net"_s);
    system.link("/sys/class/net/eth0"_s, "../../devices/pci0/net/eth0"_s);
    ExplorerPage page(*context);
    page.show();
    auto* roots = page.findChild<QTabBar*>("roots"_s);
    auto* tree = page.findChild<QTreeWidget*>();
    ASSERT_EQ(roots->count(), 2);
    EXPECT_FALSE(tree->topLevelItem(0)->isHidden());
    EXPECT_TRUE(tree->topLevelItem(1)->isHidden());
    page.open("/proc/sys/vm/swappiness"_s);
    roots->setCurrentIndex(1);
    EXPECT_EQ(page.currentPath(), "/sys"_s);
    EXPECT_TRUE(tree->topLevelItem(0)->isHidden());
    EXPECT_GT(tree->topLevelItem(1)->childCount(), 0);
    page.open("/sys/class/net/eth0/mtu"_s); // Through a link, as almost everything in /sys/class.
    EXPECT_EQ(page.currentPath(), "/sys/class/net/eth0/mtu"_s);
    roots->setCurrentIndex(0); // Each tree remembers its selection.
    EXPECT_EQ(page.currentPath(), "/proc/sys/vm/swappiness"_s);
    page.open("/sys/class/net/eth0/mtu"_s);
    EXPECT_EQ(roots->currentIndex(), 1);
    auto* content = page.findChild<QPlainTextEdit*>();
    EXPECT_TRUE(waitFor([&] { return content->toPlainText().trimmed() == "1500"_s; }));
}

TEST_F(GuiTest, TheLogIsFiltered)
{
    LogPage page(*context);
    page.append({{1, 6, "usb"_s, "usb: new device"_s, LogSignature::None}, {2, 3, "nvme"_s, "nvme: error"_s, LogSignature::IoError}});
    EXPECT_EQ(page.visibleEntries(), 2);
    page.open("level<=err"_s);
    EXPECT_TRUE(waitFor([&] { return page.visibleEntries() == 1; }));
    page.open("/(/"_s); // An invalid expression keeps the previous filter.
    QTest::qWait(300);
    EXPECT_EQ(page.visibleEntries(), 1);
}

TEST_F(GuiTest, TheGraphShowsTheDependencies)
{
    ModulesPage page(*context);
    page.show();
    page.open("a"_s);
    EXPECT_TRUE(waitFor([&] { return page.graph()->nodeCount() == 2; }));
}

TEST_F(GuiTest, SchedulingTriesWithoutPrivilegeFirst)
{
    TaskSettings settings;
    settings.pid = 5;
    EXPECT_CALL(*tasks, apply).WillOnce(Return(Status{})).WillOnce(Return(Status(fail(ErrorCode::Denied, "no"_s)))).WillOnce(Return(Status(fail(ErrorCode::NotFound, "gone"_s))));
    int answers = 0;
    context->schedule(this->context.get(), settings, [&](const Status& status) { answers += status ? 1 : 0; });
    EXPECT_TRUE(client->calls.isEmpty());
    context->schedule(this->context.get(), settings, [&](const Status& status) { answers += status ? 1 : 0; });
    EXPECT_EQ(client->calls.size(), 1);
    context->schedule(this->context.get(), settings, [&](const Status& status) { EXPECT_FALSE(status); });
    EXPECT_EQ(client->calls.size(), 1); // Only a refusal needs more rights.
    EXPECT_EQ(answers, 2);
}

TEST_F(GuiTest, TablesKeepTheSelectionWhenRowsMove)
{
    Table table({"A"_s, "B"_s});
    QSignalSpy changed(&table, &Table::currentChanged);
    table.setRows({{"1"_s, {"one"_s, bytesCell(2000)}}, {"2"_s, {"two"_s, bytesCell(900)}}, {"3"_s, {"three"_s, bytesCell(5)}}});
    table.select("2"_s);
    EXPECT_EQ(table.currentKey(), "2"_s);
    changed.clear();
    table.setRows({{"2"_s, {"two"_s, bytesCell(900)}}, {"9"_s, {"nine"_s, bytesCell(1)}}});
    EXPECT_EQ(table.currentKey(), "2"_s);
    EXPECT_EQ(changed.count(), 0);
    table.setRows({{"9"_s, {"nine"_s, bytesCell(1)}}});
    EXPECT_NE(table.currentKey(), "2"_s);
    table.setRows({{"a"_s, {"x"_s, bytesCell(1 << 20)}}, {"b"_s, {"y"_s, bytesCell(900)}}});
    table.sortBy(1); // By size, not by text.
    EXPECT_EQ(table.view()->model()->index(0, 0).data().toString(), "x"_s);
    table.setSearch("Y"_s);
    EXPECT_EQ(table.visibleRows(), 1);
}

TEST_F(GuiTest, ChartsAcceptMissingAndEmptyData)
{
    Chart chart("T"_s, {"a"_s, "b"_s}, [](double value) { return QString::number(value); });
    chart.resize(400, 200);
    EXPECT_FALSE(chart.grab().isNull());
    const auto now = QDateTime::currentDateTime();
    for (int i = 0; i < 700; ++i) {
        chart.append(now.addSecs(i), {i % 5 == 0 ? -1.0 : i, 0});
    }
    EXPECT_EQ(chart.count(), 600);
    QTest::mouseMove(&chart, {200, 80});
    EXPECT_FALSE(chart.grab().isNull());
}

TEST_F(GuiTest, EveryLanguageBuildsTheWindow)
{
    for (const auto& language : Languages::all()) {
        Languages::apply(language.code);
        MainWindow window(*context);
        window.resize(1400, 900);
        window.show();
        if (language.code != "en"_s) {
            EXPECT_NE(QCoreApplication::translate("lke::MainWindow", "Overview"), "Overview"_s) << language.code.toStdString();
        }
        EXPECT_EQ(QCoreApplication::translate("lke::MainWindow", "no such text"), "no such text"_s);
    }
    Languages::apply("en"_s);
}

TEST(Monitor, SamplesInItsOwnThread)
{
    Monitor monitor;
    QSignalSpy sampled(&monitor, &Monitor::sampled);
    monitor.start(std::make_shared<HostFileSystem>(), std::make_shared<SystemProcessRunner>(), {}, 200);
    ASSERT_TRUE(waitFor([&] { return sampled.count() >= 3; }, 10000));
    EXPECT_TRUE(monitor.last()->rates.valid);
    EXPECT_GT(monitor.last()->snapshot.memory.value("MemTotal"_s), 0U);
}
