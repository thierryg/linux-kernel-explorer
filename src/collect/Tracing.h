/// @file Tracing.h
/// eBPF objects and state of ftrace.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

#include <QJsonObject>

namespace lke {

struct BpfProgram
{
    quint32 id{0}, type{0}, uid{0}, instructions{0}, jitedBytes{0};
    QString name, tag;
    quint64 loadedNs{0}, runNs{0}, runCount{0};
    QList<quint32> maps;
    QStringList attachments; ///< Such as "tracepoint sched_switch" or "cgroup 1234 (inet_ingress)".
    QStringList holders;     ///< Processes that own a descriptor.
};
struct BpfMap { quint32 id{0}, type{0}, keyBytes{0}, valueBytes{0}, entries{0}; QString name; };
struct BpfInventory { QList<BpfProgram> programs; QList<BpfMap> maps; };

[[nodiscard]] QString bpfProgramTypeName(quint32 type);
/// What a program of this type can observe or change, in one sentence.
[[nodiscard]] QString bpfProgramAction(quint32 type);
[[nodiscard]] QString bpfMapTypeName(quint32 type);

/// Asks the kernel with bpf(2). Needs CAP_SYS_ADMIN, so only the helper calls it.
[[nodiscard]] Result<BpfInventory> readBpfInventory();

[[nodiscard]] QJsonObject toJson(const BpfInventory& inventory);
[[nodiscard]] BpfInventory bpfFromJson(const QJsonObject& json);

/// State of ftrace, and the settings that the interface can change.
struct FtraceStatus
{
    bool enabled{false};
    QString tracer, clock;
    QStringList availableTracers, enabledEvents, functionFilter, probes, instances, attachedFunctions;
    quint64 bufferKilobytes{0};
};

/// Changes requested by the user. Empty fields are not modified.
struct FtraceSettings
{
    QString tracer;
    QStringList events; ///< "sched:sched_switch". An empty list disables every event when `setEvents`.
    bool setEvents{false};
    QStringList functions;
    bool setFunctions{false};
    int enabled{-1}; ///< -1 unchanged, 0 stop, 1 start.
    quint64 bufferKilobytes{0};
};

/// Adapter of tracefs. Used by the helper, because only root can open this file system.
class TraceFs
{
public:
    static constexpr auto kRoot = "/sys/kernel/tracing";

    explicit TraceFs(std::shared_ptr<IFileSystem> files) : m_files(std::move(files)) {}

    [[nodiscard]] Result<FtraceStatus> status() const;
    [[nodiscard]] Result<QStringList> events() const;
    /// Applies the settings in a safe order: stop, configure, start.
    [[nodiscard]] Status configure(const FtraceSettings& settings);
    /// Non-destructive read of the ring buffer.
    [[nodiscard]] Result<QByteArray> trace(qint64 limit) const;
    /// Returns every setting to its default value.
    [[nodiscard]] Status reset();

private:
    [[nodiscard]] static QString path(const char* name);
    std::shared_ptr<IFileSystem> m_files;
};

[[nodiscard]] QJsonObject toJson(const FtraceStatus& status);
[[nodiscard]] FtraceStatus ftraceFromJson(const QJsonObject& json);
[[nodiscard]] QJsonObject toJson(const FtraceSettings& settings);
[[nodiscard]] FtraceSettings ftraceSettingsFromJson(const QJsonObject& json);

} // namespace lke
