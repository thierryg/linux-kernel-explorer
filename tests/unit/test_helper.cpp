#include "Fixtures.h"
#include "client/DbusClient.h"
#include "helper/BusService.h"

#include <QJsonArray>
#include <QSignalSpy>

#include <unistd.h>

using namespace lke;
using namespace testing;
using namespace lke::test;

class HelperTest : public Test
{
protected:
    HelperTest()
    {
        system.add("/proc/sys/vm/swappiness"_s, "60\n").add("/proc/slabinfo"_s, "slab").add("/etc/shadow"_s, "secret");
        services.files = system.files, services.runner = runner, services.tasks = tasks;
        services.tuning = std::make_shared<TuningService>(system.files, SysctlCatalog::builtIn(), TuningPaths{system.at("/var/j"_s), system.at("/etc/s.conf"_s), system.at("/etc/t.conf"_s)});
        services.trace = std::make_shared<TraceFs>(system.files);
        services.bpf = []() -> Result<BpfInventory> { return BpfInventory{}; };
        ON_CALL(authorizer, authorize).WillByDefault([](const Caller&, Permission, const IAuthorizer::Callback& callback) { callback({}); });
        dispatcher = std::make_unique<RequestDispatcher>(services, authorizer);
    }
    Result<QJsonValue> send(const QString& request, const QJsonObject& arguments = {})
    {
        Result<QJsonValue> answer = fail(ErrorCode::Timeout, "no answer"_s);
        dispatcher->dispatch(request, arguments, {":1.5"_s, 1000}, [&](Result<QJsonValue> result) { answer = std::move(result); });
        return answer;
    }
    FakeSystem system;
    std::shared_ptr<StrictMock<MockRunner>> runner{std::make_shared<StrictMock<MockRunner>>()};
    std::shared_ptr<StrictMock<MockTaskControl>> tasks{std::make_shared<StrictMock<MockTaskControl>>()};
    NiceMock<MockAuthorizer> authorizer;
    HelperServices services;
    std::unique_ptr<RequestDispatcher> dispatcher;
};

TEST_F(HelperTest, EveryRequestNeedsAnAuthorization)
{
    EXPECT_CALL(authorizer, authorize).Times(static_cast<int>(dispatcher->requests().size())).WillRepeatedly([](const Caller& caller, Permission, const IAuthorizer::Callback& callback) {
        EXPECT_EQ(caller.uid, 1000U);
        callback(fail(ErrorCode::Denied, "no"_s));
    });
    for (const auto& request : dispatcher->requests()) {
        EXPECT_EQ(send(request).error().code, ErrorCode::Denied) << request.toStdString(); // The strict mocks see nothing.
    }
}

TEST_F(HelperTest, AsksForTheRightPermission)
{
    EXPECT_CALL(authorizer, authorize(_, Permission::Tune, _));
    EXPECT_TRUE(send("tuning.apply"_s, {{"changes"_s, toJson(QList<TuningChange>{{"vm.swappiness"_s, "10"_s}})}}));
    EXPECT_EQ(system.content("/proc/sys/vm/swappiness"_s), "10");
    EXPECT_CALL(authorizer, authorize(_, Permission::Inspect, _));
    EXPECT_EQ(send("tuning.history"_s)->toArray().size(), 1);
}

TEST_F(HelperTest, ServesOnlyTheKnownFiles)
{
    EXPECT_EQ(QByteArray::fromBase64(send("inspect.file"_s, {{"path"_s, "/proc/slabinfo"_s}})->toString().toLatin1()), "slab");
    EXPECT_FALSE(send("inspect.file"_s, {{"path"_s, "/etc/shadow"_s}}));
    EXPECT_FALSE(send("inspect.file"_s, {{"path"_s, "/proc/../etc/shadow"_s}}));
    EXPECT_FALSE(send("inspect.process"_s, {{"pid"_s, 0}}));
    EXPECT_FALSE(send("run"_s, {{"command"_s, "id"_s}}));
}

TEST_F(HelperTest, ValidatesModuleNamesAndParameters)
{
    EXPECT_CALL(*runner, run("modprobe"_s, QStringList{"--"_s, "loop"_s, "max_loop=8"_s}, _)).WillOnce(Return(ProcessOutput{0, {}, {}}));
    EXPECT_TRUE(send("module.load"_s, {{"name"_s, "loop"_s}, {"parameters"_s, QJsonArray{"max_loop=8"_s}}}));
    for (const auto& name : {"-C/tmp/evil"_s, "../x"_s, "a b"_s, ""_s, "x\n"_s}) {
        EXPECT_FALSE(send("module.load"_s, {{"name"_s, name}})) << name.toStdString();
        EXPECT_FALSE(send("module.unload"_s, {{"name"_s, name}})) << name.toStdString();
    }
    EXPECT_FALSE(send("module.load"_s, {{"name"_s, "loop"_s}, {"parameters"_s, QJsonArray{"--config=/x"_s}}}));
    EXPECT_CALL(*runner, run("modprobe"_s, QStringList{"-r"_s, "--"_s, "loop"_s}, _)).WillOnce(Return(ProcessOutput{1, {}, "in use"}));
    EXPECT_EQ(send("module.unload"_s, {{"name"_s, "loop"_s}}).error().details, "in use"_s);
}

TEST_F(HelperTest, SchedulesTasks)
{
    EXPECT_CALL(*tasks, apply(AllOf(Field(&TaskSettings::pid, 42), Field(&TaskSettings::policy, SchedPolicy::Fifo)))).WillOnce(Return(Status{}));
    TaskSettings settings;
    settings.pid = 42, settings.policy = SchedPolicy::Fifo, settings.priority = 10;
    EXPECT_TRUE(send("task.schedule"_s, toJson(settings)));
}

TEST_F(HelperTest, WorksThroughTheBus)
{
    // A name on the session bus, when the test environment has one.
    auto server = QDBusConnection::connectToBus(QDBusConnection::SessionBus, "server"_s);
    auto connection = QDBusConnection::connectToBus(QDBusConnection::SessionBus, "client"_s);
    if (!server.isConnected()) {
        GTEST_SKIP() << "No session bus.";
    }
    BusService service(*dispatcher, 60000);
    if (!service.publish(server)) {
        GTEST_SKIP() << "The name is already used.";
    }
    DbusClient client(connection);
    const auto call = [&](const QString& name, const QJsonObject& arguments) {
        std::optional<Result<QJsonValue>> answer;
        client.execute(name, arguments, [&](Result<QJsonValue> result) { answer = std::move(result); });
        for (int i = 0; i < 200 && !answer; ++i) {
            QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
            ::usleep(5000);
        }
        return answer.value_or(Result<QJsonValue>(fail(ErrorCode::Timeout, "no answer"_s)));
    };
    ON_CALL(authorizer, authorize).WillByDefault([](const Caller& caller, Permission, const IAuthorizer::Callback& callback) {
        EXPECT_EQ(caller.uid, ::geteuid());
        callback({});
    });
    EXPECT_TRUE(call("tuning.history"_s, {})->isArray());
    EXPECT_EQ(call("inspect.file"_s, {{"path"_s, "/etc/shadow"_s}}).error().code, ErrorCode::Denied);
}

TEST_F(HelperTest, StopsWhenIdle)
{
    BusService service(*dispatcher, 30);
    QSignalSpy idle(&service, &BusService::idle);
    EXPECT_TRUE(idle.wait(2000));
}

TEST(Authorizers, SameUserOnly)
{
    SameUserAuthorizer authorizer;
    authorizer.authorize({{}, ::geteuid()}, Permission::Tune, [](const Status& status) { EXPECT_TRUE(status); });
    authorizer.authorize({{}, ::geteuid() + 1}, Permission::Tune, [](const Status& status) { EXPECT_FALSE(status); });
}

TEST(Bus, ErrorCodesRoundTrip)
{
    for (int code = 0; code <= static_cast<int>(ErrorCode::Integrity); ++code) {
        EXPECT_EQ(bus::errorCode(bus::errorName(static_cast<ErrorCode>(code))), static_cast<ErrorCode>(code));
    }
    EXPECT_EQ(bus::errorCode("org.freedesktop.DBus.Error.ServiceUnknown"_s), ErrorCode::Unavailable);
}
