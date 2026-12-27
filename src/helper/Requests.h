/// @file Requests.h
/// Vocabulary of the privileged helper: requests, permissions and their execution.
///
/// Each request is a name with JSON arguments. The dispatcher looks the name up in a
/// closed table (Command pattern), asks for the authorization, then runs it. There is no
/// generic "run this" or "read that file" request.
#pragma once

#include "collect/Tracing.h"
#include "core/ProcessRunner.h"
#include "tuning/TaskControl.h"
#include "tuning/TuningService.h"

#include <QJsonValue>

#include <functional>

namespace lke {

enum class Permission { Inspect, Tune, Modules };

struct Caller { QString busName; quint32 uid{0}; };

class IAuthorizer
{
public:
    using Callback = std::function<void(Status)>;
    virtual ~IAuthorizer() = default;
    virtual void authorize(const Caller& caller, Permission permission, Callback callback) = 0;
};

/// Root needs no authorization.
class RootAuthorizer final : public IAuthorizer
{
public:
    void authorize(const Caller&, Permission, Callback callback) override { callback({}); }
};

/// Accepts only the user who runs the helper. Used on a private bus by the tests.
class SameUserAuthorizer final : public IAuthorizer
{
public:
    void authorize(const Caller& caller, Permission permission, Callback callback) override;
};

/// Everything that the requests can use.
struct HelperServices
{
    std::shared_ptr<IFileSystem> files;
    std::shared_ptr<IProcessRunner> runner;
    std::shared_ptr<ITaskControl> tasks;
    std::shared_ptr<TuningService> tuning;
    std::shared_ptr<TraceFs> trace;
    std::function<Result<BpfInventory>()> bpf;

    /// Adapters of the real system.
    [[nodiscard]] static HelperServices system();
};

class RequestDispatcher
{
public:
    using Reply = std::function<void(Result<QJsonValue>)>;

    RequestDispatcher(HelperServices services, IAuthorizer& authorizer);

    void dispatch(const QString& request, const QJsonObject& arguments, const Caller& caller, const Reply& reply);
    [[nodiscard]] QStringList requests() const { return m_commands.keys(); }

private:
    struct Command
    {
        Permission permission;
        std::function<Result<QJsonValue>(const QJsonObject&, const Caller&)> run;
    };
    void registerInspection();
    void registerTuning();
    void registerModules();
    void registerTracing();

    HelperServices m_services;
    IAuthorizer& m_authorizer;
    QMap<QString, Command> m_commands;
};

/// Client side: the graphical interface and the command line use the helper through this
/// port, and call the dispatcher directly when they already run as root.
class IPrivilegedClient
{
public:
    using Reply = std::function<void(Result<QJsonValue>)>;
    virtual ~IPrivilegedClient() = default;
    virtual void execute(const QString& request, const QJsonObject& arguments, Reply reply) = 0;
};

class LocalClient final : public IPrivilegedClient
{
public:
    explicit LocalClient(HelperServices services);
    void execute(const QString& request, const QJsonObject& arguments, Reply reply) override;

private:
    RootAuthorizer m_authorizer;
    RequestDispatcher m_dispatcher;
};

namespace bus {
inline constexpr auto kService = "io.github.thierryg.LinuxKernelExplorer1";
inline constexpr auto kPath = "/io/github/thierryg/LinuxKernelExplorer1";
inline constexpr auto kInterface = "io.github.thierryg.LinuxKernelExplorer1";
[[nodiscard]] QString errorName(ErrorCode code);
[[nodiscard]] ErrorCode errorCode(const QString& name);
} // namespace bus

} // namespace lke
