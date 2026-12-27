#include "helper/Requests.h"

#include "collect/ProcessCollector.h"

#include <QJsonArray>
#include <QRegularExpression>

#include <unistd.h>

namespace lke {
namespace {

/// Files that only root can read and that the interface displays. Nothing else is served.
const QStringList& readableFiles()
{
    static const QStringList files{"/proc/slabinfo"_s, "/proc/pagetypeinfo"_s, "/proc/vmallocinfo"_s, "/proc/iomem"_s, "/proc/timer_list"_s, "/sys/firmware/dmi/tables/DMI"_s,
        "/sys/kernel/debug/sched/base_slice_ns"_s, "/sys/kernel/debug/sched/migration_cost_ns"_s, "/sys/kernel/debug/sched/nr_migrate"_s, "/sys/kernel/debug/sched/preempt"_s,
        "/sys/kernel/debug/sched/latency_ns"_s, "/sys/kernel/debug/sched/min_granularity_ns"_s, "/sys/kernel/debug/sched/wakeup_granularity_ns"_s, "/sys/kernel/debug/sched/features"_s,
        "/sys/kernel/debug/sched/debug"_s, "/sys/kernel/security/apparmor/profiles"_s, "/var/log/boot.log"_s, "/var/log/dmesg"_s};
    return files;
}

QString base64(const QByteArray& bytes)
{
    return QString::fromLatin1(bytes.toBase64()); // The files are not always valid UTF-8.
}

} // namespace

QString bus::errorName(ErrorCode code)
{
    return "%1.Error.E%2"_s.arg(QLatin1String(kInterface)).arg(static_cast<int>(code));
}

ErrorCode bus::errorCode(const QString& name)
{
    const auto prefix = "%1.Error.E"_s.arg(QLatin1String(kInterface));
    bool valid = false;
    const int code = name.startsWith(prefix) ? name.mid(prefix.size()).toInt(&valid) : 0;
    return valid && code >= 0 && code <= static_cast<int>(ErrorCode::Integrity) ? static_cast<ErrorCode>(code) : ErrorCode::Unavailable;
}

void SameUserAuthorizer::authorize(const Caller& caller, Permission, Callback callback)
{
    callback(caller.uid == ::geteuid() ? Status{} : Status(fail(ErrorCode::Denied, "Another user runs this helper."_s)));
}

HelperServices HelperServices::system()
{
    HelperServices services;
    auto files = std::make_shared<HostFileSystem>();
    services.files = files;
    services.runner = std::make_shared<SystemProcessRunner>();
    services.tasks = std::make_shared<LinuxTaskControl>(files);
    services.tuning = std::make_shared<TuningService>(files, SysctlCatalog::builtIn());
    services.trace = std::make_shared<TraceFs>(files);
    services.bpf = readBpfInventory;
    return services;
}

RequestDispatcher::RequestDispatcher(HelperServices services, IAuthorizer& authorizer) : m_services(std::move(services)), m_authorizer(authorizer)
{
    registerInspection();
    registerTuning();
    registerModules();
    registerTracing();
}

void RequestDispatcher::registerInspection()
{
    m_commands.insert("inspect.file"_s, {Permission::Inspect, [this](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        const auto path = arguments["path"_s].toString();
        if (!readableFiles().contains(path)) {
            return fail(ErrorCode::Denied, "This file is not served by the helper."_s);
        }
        return mapResult(m_services.files->read(path), [](const QByteArray& bytes) { return QJsonValue(base64(bytes)); });
    }});
    m_commands.insert("inspect.process"_s, {Permission::Inspect, [this](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        const int pid = arguments["pid"_s].toInt();
        if (pid < 1) {
            return fail(ErrorCode::InvalidArgument, "Invalid process identifier."_s);
        }
        const auto directory = "/proc/%1/"_s.arg(pid);
        const auto smaps = m_services.files->read(directory + "smaps"_s);
        const auto status = m_services.files->read(directory + "status"_s);
        if (!smaps || !status) {
            return std::unexpected(smaps ? status.error() : smaps.error());
        }
        return QJsonValue(QJsonObject{{"smaps"_s, base64(*smaps)}, {"status"_s, base64(*status)}});
    }});
    m_commands.insert("inspect.bpf"_s, {Permission::Inspect, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        return mapResult(m_services.bpf(), [](const BpfInventory& inventory) { return QJsonValue(toJson(inventory)); });
    }});
}

void RequestDispatcher::registerTuning()
{
    m_commands.insert("tuning.apply"_s, {Permission::Tune, [this](const QJsonObject& arguments, const Caller& caller) -> Result<QJsonValue> {
        return mapResult(m_services.tuning->apply(changesFromJson(arguments["changes"_s].toArray()), arguments["persistent"_s].toBool(), arguments["reason"_s].toString(), caller.uid),
                         [](const TuningTransaction& transaction) { return QJsonValue(toJson(transaction)); });
    }});
    m_commands.insert("tuning.rollback"_s, {Permission::Tune, [this](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        return mapResult(m_services.tuning->rollback(arguments["id"_s].toString()), [](const TuningTransaction& transaction) { return QJsonValue(toJson(transaction)); });
    }});
    m_commands.insert("tuning.history"_s, {Permission::Inspect, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        QJsonArray result;
        for (const auto& transaction : m_services.tuning->history()) {
            result.append(toJson(transaction));
        }
        return QJsonValue(result);
    }});
    m_commands.insert("task.schedule"_s, {Permission::Tune, [this](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        const auto status = m_services.tasks->apply(taskSettingsFromJson(arguments));
        return status ? Result<QJsonValue>(QJsonValue(true)) : Result<QJsonValue>(std::unexpected(status.error()));
    }});
}

void RequestDispatcher::registerModules()
{
    const auto run = [this](QStringList arguments) -> Result<QJsonValue> {
        const auto output = m_services.runner->run("modprobe"_s, arguments, 60000);
        if (!output) {
            return std::unexpected(output.error());
        }
        if (output->exitCode != 0) {
            return fail(ErrorCode::Process, Tr::tr("modprobe refused the operation."), text::decode(output->errors));
        }
        return QJsonValue(true);
    };
    static const QRegularExpression moduleName("^[A-Za-z0-9_][A-Za-z0-9_-]*\\z"_s), parameter("^\\w[\\w.]*=[\\w,.:/+-]*\\z"_s);
    m_commands.insert("module.load"_s, {Permission::Modules, [run](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        QStringList command{"--"_s, arguments["name"_s].toString()};
        if (!moduleName.match(command.last()).hasMatch()) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("Invalid module name."));
        }
        for (const auto& value : arguments["parameters"_s].toArray()) {
            if (!parameter.match(value.toString()).hasMatch()) {
                return fail(ErrorCode::InvalidArgument, Tr::tr("Invalid module parameter: %1").arg(value.toString()));
            }
            command.append(value.toString());
        }
        return run(command);
    }});
    m_commands.insert("module.unload"_s, {Permission::Modules, [run](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        const auto name = arguments["name"_s].toString();
        if (!moduleName.match(name).hasMatch()) {
            return fail(ErrorCode::InvalidArgument, Tr::tr("Invalid module name."));
        }
        return run({"-r"_s, "--"_s, name}); // The kernel refuses a module that is in use.
    }});
}

void RequestDispatcher::registerTracing()
{
    m_commands.insert("trace.status"_s, {Permission::Inspect, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        return mapResult(m_services.trace->status(), [](const FtraceStatus& status) { return QJsonValue(toJson(status)); });
    }});
    m_commands.insert("trace.events"_s, {Permission::Inspect, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        return mapResult(m_services.trace->events(), [](const QStringList& events) { return QJsonValue(QJsonArray::fromStringList(events)); });
    }});
    m_commands.insert("trace.read"_s, {Permission::Inspect, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        return mapResult(m_services.trace->trace(1024 * 1024), [](const QByteArray& bytes) { return QJsonValue(base64(bytes)); });
    }});
    m_commands.insert("trace.configure"_s, {Permission::Tune, [this](const QJsonObject& arguments, const Caller&) -> Result<QJsonValue> {
        const auto status = m_services.trace->configure(ftraceSettingsFromJson(arguments));
        return status ? Result<QJsonValue>(QJsonValue(true)) : Result<QJsonValue>(std::unexpected(status.error()));
    }});
    m_commands.insert("trace.reset"_s, {Permission::Tune, [this](const QJsonObject&, const Caller&) -> Result<QJsonValue> {
        const auto status = m_services.trace->reset();
        return status ? Result<QJsonValue>(QJsonValue(true)) : Result<QJsonValue>(std::unexpected(status.error()));
    }});
}

void RequestDispatcher::dispatch(const QString& request, const QJsonObject& arguments, const Caller& caller, const Reply& reply)
{
    const auto found = m_commands.constFind(request);
    if (found == m_commands.constEnd()) {
        reply(fail(ErrorCode::InvalidArgument, "Unknown request: %1"_s.arg(request.left(64))));
        return;
    }
    m_authorizer.authorize(caller, found->permission, [command = *found, arguments, caller, reply](const Status& status) {
        if (!status) {
            reply(std::unexpected(status.error()));
        } else {
            reply(command.run(arguments, caller));
        }
    });
}

LocalClient::LocalClient(HelperServices services) : m_dispatcher(std::move(services), m_authorizer) {}

void LocalClient::execute(const QString& request, const QJsonObject& arguments, Reply reply)
{
    m_dispatcher.dispatch(request, arguments, {QString(), ::geteuid()}, reply);
}

} // namespace lke
