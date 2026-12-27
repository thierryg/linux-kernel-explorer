#include "collect/Tracing.h"

#include <QDir>
#include <QFile>
#include <QJsonArray>
#include <QRegularExpression>

#include <algorithm>
#include <cerrno>
#include <cstring>
#include <functional>
#include <linux/bpf.h>
#include <net/if.h>
#include <sys/syscall.h>
#include <unistd.h>

namespace lke {
namespace {

struct TypeInfo { const char* name; const char* action; };

/// Indexed by enum bpf_prog_type, which is a stable part of the kernel interface.
constexpr TypeInfo kProgramTypes[]{
    {"unspec", "Unknown"},
    {"socket_filter", "Filters or observes the packets received by a socket"},
    {"kprobe", "Observes the entry or the return of a kernel or user function"},
    {"sched_cls", "Classifies, modifies or redirects packets in the traffic control layer"},
    {"sched_act", "Performs a traffic control action on packets"},
    {"tracepoint", "Observes a static tracepoint of the kernel"},
    {"xdp", "Drops, passes or redirects packets in the network driver, before the network stack"},
    {"perf_event", "Runs at each sample of a performance counter (profiling)"},
    {"cgroup_skb", "Accepts or drops the packets of the processes of a cgroup"},
    {"cgroup_sock", "Controls the creation of sockets in a cgroup"},
    {"lwt_in", "Processes incoming packets of a lightweight tunnel"},
    {"lwt_out", "Processes outgoing packets of a lightweight tunnel"},
    {"lwt_xmit", "Rewrites or redirects packets of a lightweight tunnel at transmission"},
    {"sock_ops", "Changes TCP parameters of the connections of a cgroup"},
    {"sk_skb", "Parses or redirects data between sockets"},
    {"cgroup_device", "Allows or denies access to device nodes in a cgroup"},
    {"sk_msg", "Controls or redirects the messages sent by a socket"},
    {"raw_tracepoint", "Observes a tracepoint with its raw arguments"},
    {"cgroup_sock_addr", "Controls or rewrites the addresses of bind, connect and sendmsg in a cgroup"},
    {"lwt_seg6local", "Processes packets with segment routing over IPv6"},
    {"lirc_mode2", "Decodes infrared remote control signals"},
    {"sk_reuseport", "Selects the socket that receives a connection in a SO_REUSEPORT group"},
    {"flow_dissector", "Replaces the parser of packet headers of the kernel"},
    {"cgroup_sysctl", "Controls access to sysctl parameters from a cgroup"},
    {"raw_tracepoint_writable", "Observes a tracepoint and can change some arguments"},
    {"cgroup_sockopt", "Controls getsockopt and setsockopt in a cgroup"},
    {"tracing", "Observes or modifies kernel functions with BTF types (fentry, fexit, iterators)"},
    {"struct_ops", "Implements a kernel interface, such as TCP congestion control or a scheduler"},
    {"ext", "Replaces a function of another eBPF program"},
    {"lsm", "Enforces a security policy on Linux Security Module hooks"},
    {"sk_lookup", "Selects the socket that receives a new connection"},
    {"syscall", "Runs on demand from user space and can call bpf()"},
    {"netfilter", "Accepts or drops packets in a netfilter hook"},
};
constexpr const char* kMapTypes[]{
    "unspec", "hash", "array", "prog_array", "perf_event_array", "percpu_hash", "percpu_array", "stack_trace", "cgroup_array",
    "lru_hash", "lru_percpu_hash", "lpm_trie", "array_of_maps", "hash_of_maps", "devmap", "sockmap", "cpumap", "xskmap",
    "sockhash", "cgroup_storage", "reuseport_sockarray", "percpu_cgroup_storage", "queue", "stack", "sk_storage",
    "devmap_hash", "struct_ops", "ringbuf", "inode_storage", "task_storage", "bloom_filter", "user_ringbuf", "cgrp_storage", "arena"};
constexpr const char* kLinkTypes[]{"unspec", "raw_tracepoint", "tracing", "cgroup", "iter", "netns", "xdp", "perf_event",
                                   "kprobe_multi", "struct_ops", "netfilter", "tcx", "uprobe_multi", "netkit", "sockmap"};

template <std::size_t Size> QString nameOf(const char* const (&names)[Size], quint32 type)
{
    return type < Size ? QLatin1String(names[type]) : "type %1"_s.arg(type);
}

long bpf(int command, bpf_attr& attributes)
{
    return ::syscall(SYS_bpf, command, &attributes, sizeof(attributes));
}

/// Calls `visit` with a descriptor of each object of one kind.
template <typename Visitor> int forEachObject(int nextCommand, int openCommand, Visitor&& visit)
{
    quint32 id = 0;
    while (true) {
        bpf_attr attributes{};
        attributes.start_id = id;
        if (bpf(nextCommand, attributes) != 0) {
            return errno == ENOENT ? 0 : errno; // ENOENT is the end of the list.
        }
        id = attributes.next_id;
        bpf_attr open{};
        open.prog_id = id; // Same union member offset for maps and links.
        const auto descriptor = static_cast<int>(bpf(openCommand, open));
        if (descriptor >= 0) { // The object can disappear meanwhile.
            visit(descriptor);
            ::close(descriptor);
        }
    }
}

template <typename Info> bool objectInfo(int descriptor, Info& info)
{
    bpf_attr attributes{};
    attributes.info.bpf_fd = static_cast<quint32>(descriptor);
    attributes.info.info_len = sizeof(info);
    attributes.info.info = reinterpret_cast<quintptr>(&info);
    return bpf(BPF_OBJ_GET_INFO_BY_FD, attributes) == 0;
}

/// Which processes hold a program: their descriptors expose "prog_id" in fdinfo.
QHash<quint32, QStringList> programHolders()
{
    QHash<quint32, QStringList> result;
    const QDir proc("/proc"_s);
    for (const auto& pid : proc.entryList({"[0-9]*"_s}, QDir::Dirs)) {
        const QDir descriptors("/proc/%1/fd"_s.arg(pid));
        for (const auto& entry : descriptors.entryInfoList(QDir::Files | QDir::System | QDir::NoDotAndDotDot)) {
            const auto target = QFile::symLinkTarget(entry.filePath());
            if (!target.contains("bpf"_s)) {
                continue;
            }
            QFile info("/proc/%1/fdinfo/%2"_s.arg(pid, entry.fileName()));
            QFile name("/proc/%1/comm"_s.arg(pid));
            if (!info.open(QIODevice::ReadOnly) || !name.open(QIODevice::ReadOnly)) {
                continue;
            }
            const auto id = static_cast<quint32>(text::counters(info.readAll()).value("prog_id"_s));
            const auto holder = "%1 (%2)"_s.arg(text::decode(name.readAll()), pid);
            if (id != 0 && !result[id].contains(holder)) {
                result[id].append(holder);
            }
        }
    }
    return result;
}

QString linkTarget(int descriptor, bpf_link_info& info)
{
    char name[256]{};
    if (info.type == BPF_LINK_TYPE_RAW_TRACEPOINT) {
        bpf_link_info second{};
        second.raw_tracepoint.tp_name = reinterpret_cast<quintptr>(name);
        second.raw_tracepoint.tp_name_len = sizeof(name) - 1;
        if (objectInfo(descriptor, second)) {
            return QString::fromLatin1(name);
        }
    } else if (info.type == BPF_LINK_TYPE_CGROUP) {
        return "cgroup %1"_s.arg(info.cgroup.cgroup_id);
    } else if (info.type == BPF_LINK_TYPE_XDP) {
        char interface[IF_NAMESIZE]{};
        return ::if_indextoname(info.xdp.ifindex, interface) ? QString::fromLatin1(interface) : QString::number(info.xdp.ifindex);
    }
    return {};
}

QJsonArray array(const QStringList& values)
{
    return QJsonArray::fromStringList(values);
}

QStringList strings(const QJsonValue& value)
{
    QStringList result;
    for (const auto& item : value.toArray()) {
        result.append(item.toString());
    }
    return result;
}

quint32 number32(const QJsonValue& value)
{
    return static_cast<quint32>(value.toDouble());
}

} // namespace

QString bpfProgramTypeName(quint32 type)
{
    return type < std::size(kProgramTypes) ? QLatin1String(kProgramTypes[type].name) : "type %1"_s.arg(type);
}

QString bpfProgramAction(quint32 type)
{
    return type < std::size(kProgramTypes) ? QLatin1String(kProgramTypes[type].action) : QString();
}

QString bpfMapTypeName(quint32 type)
{
    return nameOf(kMapTypes, type);
}

Result<BpfInventory> readBpfInventory()
{
    BpfInventory result;
    const int failure = forEachObject(BPF_PROG_GET_NEXT_ID, BPF_PROG_GET_FD_BY_ID, [&result](int descriptor) {
        bpf_prog_info info{};
        if (!objectInfo(descriptor, info)) {
            return;
        }
        BpfProgram program;
        program.id = info.id, program.type = info.type, program.uid = info.created_by_uid;
        program.instructions = info.xlated_prog_len / 8;
        program.jitedBytes = info.jited_prog_len;
        program.name = QString::fromLatin1(info.name, static_cast<qsizetype>(::strnlen(info.name, sizeof(info.name))));
        program.tag = QString::fromLatin1(QByteArray(reinterpret_cast<const char*>(info.tag), sizeof(info.tag)).toHex());
        program.loadedNs = info.load_time, program.runNs = info.run_time_ns, program.runCount = info.run_cnt;
        if (info.nr_map_ids > 0) {
            program.maps.resize(info.nr_map_ids);
            bpf_prog_info second{};
            second.nr_map_ids = info.nr_map_ids;
            second.map_ids = reinterpret_cast<quintptr>(program.maps.data());
            if (!objectInfo(descriptor, second)) {
                program.maps.clear();
            }
        }
        result.programs.append(program);
    });
    if (failure != 0) {
        return fail(failure == EPERM ? ErrorCode::Denied : ErrorCode::Unavailable,
                    "The eBPF programs could not be listed: %1"_s.arg(QString::fromLocal8Bit(std::strerror(failure))));
    }
    (void)forEachObject(BPF_MAP_GET_NEXT_ID, BPF_MAP_GET_FD_BY_ID, [&result](int descriptor) {
        bpf_map_info info{};
        if (objectInfo(descriptor, info)) {
            result.maps.append({info.id, info.type, info.key_size, info.value_size, info.max_entries,
                                QString::fromLatin1(info.name, static_cast<qsizetype>(::strnlen(info.name, sizeof(info.name))))});
        }
    });
    (void)forEachObject(BPF_LINK_GET_NEXT_ID, BPF_LINK_GET_FD_BY_ID, [&result](int descriptor) {
        bpf_link_info info{};
        if (!objectInfo(descriptor, info)) {
            return;
        }
        const auto program = std::ranges::find(result.programs, info.prog_id, &BpfProgram::id);
        if (program != result.programs.end()) {
            program->attachments.append("%1 %2"_s.arg(nameOf(kLinkTypes, info.type), linkTarget(descriptor, info)).trimmed());
        }
    });
    const auto holders = programHolders();
    for (auto& program : result.programs) {
        program.holders = holders.value(program.id);
    }
    return result;
}

QJsonObject toJson(const BpfInventory& inventory)
{
    QJsonArray programs, maps;
    for (const auto& p : inventory.programs) {
        QJsonArray ids;
        for (const auto id : p.maps) {
            ids.append(static_cast<qint64>(id));
        }
        programs.append(QJsonObject{{"id"_s, qint64{p.id}}, {"type"_s, qint64{p.type}}, {"uid"_s, qint64{p.uid}}, {"instructions"_s, qint64{p.instructions}},
            {"jited"_s, qint64{p.jitedBytes}}, {"name"_s, p.name}, {"tag"_s, p.tag}, {"loaded"_s, static_cast<qint64>(p.loadedNs)},
            {"runNs"_s, static_cast<qint64>(p.runNs)}, {"runCount"_s, static_cast<qint64>(p.runCount)}, {"maps"_s, ids},
            {"attachments"_s, array(p.attachments)}, {"holders"_s, array(p.holders)}});
    }
    for (const auto& m : inventory.maps) {
        maps.append(QJsonObject{{"id"_s, qint64{m.id}}, {"type"_s, qint64{m.type}}, {"key"_s, qint64{m.keyBytes}}, {"value"_s, qint64{m.valueBytes}},
            {"entries"_s, qint64{m.entries}}, {"name"_s, m.name}});
    }
    return {{"programs"_s, programs}, {"maps"_s, maps}};
}

BpfInventory bpfFromJson(const QJsonObject& json)
{
    BpfInventory result;
    for (const auto& value : json.value("programs"_s).toArray()) {
        const auto o = value.toObject();
        BpfProgram p;
        p.id = number32(o["id"_s]), p.type = number32(o["type"_s]), p.uid = number32(o["uid"_s]);
        p.instructions = number32(o["instructions"_s]), p.jitedBytes = number32(o["jited"_s]);
        p.name = o["name"_s].toString(), p.tag = o["tag"_s].toString();
        p.loadedNs = static_cast<quint64>(o["loaded"_s].toDouble());
        p.runNs = static_cast<quint64>(o["runNs"_s].toDouble());
        p.runCount = static_cast<quint64>(o["runCount"_s].toDouble());
        for (const auto& id : o["maps"_s].toArray()) {
            p.maps.append(number32(id));
        }
        p.attachments = strings(o["attachments"_s]);
        p.holders = strings(o["holders"_s]);
        result.programs.append(p);
    }
    for (const auto& value : json.value("maps"_s).toArray()) {
        const auto o = value.toObject();
        result.maps.append({number32(o["id"_s]), number32(o["type"_s]), number32(o["key"_s]), number32(o["value"_s]), number32(o["entries"_s]), o["name"_s].toString()});
    }
    return result;
}

// ---- ftrace -------------------------------------------------------------------------

QString TraceFs::path(const char* name)
{
    return QLatin1String(kRoot) + QLatin1Char('/') + QLatin1String(name);
}

Result<FtraceStatus> TraceFs::status() const
{
    const auto tracer = m_files->read(path("current_tracer"));
    if (!tracer) {
        return std::unexpected(tracer.error());
    }
    const auto list = [this](const char* name) {
        QStringList values;
        for (const auto& line : text::lines(m_files->read(path(name), 1024 * 1024).value_or(QByteArray()))) {
            if (!line.startsWith(QLatin1Char('#')) && !line.trimmed().isEmpty()) {
                values.append(line.trimmed());
            }
        }
        return values;
    };
    FtraceStatus result;
    result.tracer = text::decode(*tracer);
    result.enabled = m_files->text(path("tracing_on")) == "1"_s;
    static const QRegularExpression selected("\\[([^\\]]+)\\]"_s);
    result.clock = selected.match(m_files->text(path("trace_clock"))).captured(1);
    result.availableTracers = text::words(m_files->text(path("available_tracers")));
    result.enabledEvents = list("set_event");
    result.functionFilter = list("set_ftrace_filter");
    result.probes = list("kprobe_events") + list("uprobe_events");
    result.attachedFunctions = list("enabled_functions");
    result.instances = m_files->list(path("instances"));
    result.bufferKilobytes = text::number(text::words(m_files->text(path("buffer_size_kb"))).value(0));
    return result;
}

Result<QStringList> TraceFs::events() const
{
    const auto content = m_files->read(path("available_events"));
    if (!content) {
        return std::unexpected(content.error());
    }
    return text::lines(*content);
}

Status TraceFs::configure(const FtraceSettings& settings)
{
    static const QRegularExpression eventName("^[\\w*-]+(:[\\w*-]+)?\\z"_s), functionName("^[\\w.*?]+\\z"_s), tracerName("^\\w+\\z"_s);
    // Everything is verified before the first change.
    if (!settings.tracer.isEmpty() && !tracerName.match(settings.tracer).hasMatch()) {
        return fail(ErrorCode::InvalidArgument, "Invalid tracer: %1"_s.arg(settings.tracer));
    }
    for (const auto& event : settings.events) {
        if (!eventName.match(event).hasMatch()) {
            return fail(ErrorCode::InvalidArgument, "Invalid event: %1"_s.arg(event));
        }
    }
    for (const auto& function : settings.functions) {
        if (!functionName.match(function).hasMatch()) {
            return fail(ErrorCode::InvalidArgument, "Invalid function: %1"_s.arg(function));
        }
    }
    if (!settings.tracer.isEmpty() && !text::words(m_files->text(path("available_tracers"))).contains(settings.tracer)) {
        return fail(ErrorCode::Unavailable, "This kernel does not have the tracer %1."_s.arg(settings.tracer));
    }
    constexpr quint64 kMaximumBuffer = 512 * 1024; // Per processor: more could exhaust the memory.
    if (settings.bufferKilobytes > kMaximumBuffer) {
        return fail(ErrorCode::InvalidArgument, "The buffer is limited to 512 MiB per processor."_s);
    }

    using Write = std::pair<const char*, QByteArray>;
    QList<Write> writes;
    const bool reconfigured = !settings.tracer.isEmpty() || settings.setEvents || settings.setFunctions || settings.bufferKilobytes > 0;
    const bool wasEnabled = m_files->text(path("tracing_on")) == "1"_s;
    if (reconfigured || settings.enabled == 0) {
        writes.append(Write{"tracing_on", "0"});
    }
    if (settings.bufferKilobytes > 0) {
        writes.append(Write{"buffer_size_kb", QByteArray::number(settings.bufferKilobytes)});
    }
    if (settings.setFunctions) {
        writes.append(Write{"set_ftrace_filter", settings.functions.join(QLatin1Char(' ')).toLatin1() + '\n'});
    }
    if (settings.setEvents) {
        // Opening the file for replacement disables every event first.
        writes.append(Write{"set_event", settings.events.join(QLatin1Char('\n')).toLatin1() + '\n'});
    }
    if (!settings.tracer.isEmpty()) {
        writes.append(Write{"current_tracer", settings.tracer.toLatin1()});
    }
    if (settings.enabled == 1 || (reconfigured && settings.enabled == -1 && wasEnabled)) {
        writes.append(Write{"tracing_on", "1"});
    }
    for (const auto& [name, value] : writes) {
        if (const auto status = m_files->write(path(name), value); !status) {
            return status;
        }
    }
    return {};
}

Result<QByteArray> TraceFs::trace(qint64 limit) const
{
    return m_files->read(path("trace"), limit);
}

Status TraceFs::reset()
{
    FtraceSettings defaults;
    defaults.tracer = "nop"_s;
    defaults.setEvents = true;
    defaults.setFunctions = true;
    defaults.enabled = 1; // State after the boot: recording is on, and nothing is selected.
    return configure(defaults);
}

QJsonObject toJson(const FtraceStatus& s)
{
    return {{"enabled"_s, s.enabled}, {"tracer"_s, s.tracer}, {"clock"_s, s.clock}, {"tracers"_s, array(s.availableTracers)},
            {"events"_s, array(s.enabledEvents)}, {"filter"_s, array(s.functionFilter)}, {"probes"_s, array(s.probes)},
            {"instances"_s, array(s.instances)}, {"functions"_s, array(s.attachedFunctions)}, {"buffer"_s, static_cast<qint64>(s.bufferKilobytes)}};
}

FtraceStatus ftraceFromJson(const QJsonObject& o)
{
    FtraceStatus s;
    s.enabled = o["enabled"_s].toBool();
    s.tracer = o["tracer"_s].toString(), s.clock = o["clock"_s].toString();
    s.availableTracers = strings(o["tracers"_s]), s.enabledEvents = strings(o["events"_s]);
    s.functionFilter = strings(o["filter"_s]), s.probes = strings(o["probes"_s]);
    s.instances = strings(o["instances"_s]), s.attachedFunctions = strings(o["functions"_s]);
    s.bufferKilobytes = static_cast<quint64>(o["buffer"_s].toDouble());
    return s;
}

QJsonObject toJson(const FtraceSettings& s)
{
    QJsonObject o{{"enabled"_s, s.enabled}, {"tracer"_s, s.tracer}, {"buffer"_s, static_cast<qint64>(s.bufferKilobytes)}};
    if (s.setEvents) {
        o.insert("events"_s, array(s.events));
    }
    if (s.setFunctions) {
        o.insert("functions"_s, array(s.functions));
    }
    return o;
}

FtraceSettings ftraceSettingsFromJson(const QJsonObject& o)
{
    FtraceSettings s;
    s.enabled = o["enabled"_s].toInt(-1);
    s.tracer = o["tracer"_s].toString();
    s.bufferKilobytes = static_cast<quint64>(std::max(0.0, o["buffer"_s].toDouble()));
    s.setEvents = o.contains("events"_s), s.setFunctions = o.contains("functions"_s);
    s.events = strings(o["events"_s]), s.functions = strings(o["functions"_s]);
    return s;
}

} // namespace lke
