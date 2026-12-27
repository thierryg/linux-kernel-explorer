/// @file main.cpp
/// Command line interface, for servers and scripts.
#include "analyze/Benchmarks.h"
#include "analyze/Bottlenecks.h"
#include "analyze/Readiness.h"
#include "analyze/SchedulerAdvisor.h"
#include "analyze/SchedulerBenchmark.h"
#include "analyze/SystemAudit.h"
#include "client/DbusClient.h"
#include "collect/Devices.h"
#include "collect/Hardware.h"
#include "collect/KernelLog.h"
#include "collect/Modules.h"
#include "collect/ProcessMemory.h"
#include "collect/PseudoFiles.h"
#include "collect/Subsystems.h"

#include <QCommandLineParser>
#include <QCoreApplication>
#include <QDir>
#include <QEventLoop>
#include <QJsonArray>
#include <QJsonDocument>
#include <QProcess>
#include <QTextStream>
#include <QThread>

#include <algorithm>
#include <csignal>

using namespace lke;

namespace {

/// Adapters shared by the commands, and their output.
struct Session
{
    std::shared_ptr<HostFileSystem> files = std::make_shared<HostFileSystem>();
    std::shared_ptr<SystemProcessRunner> runner = std::make_shared<SystemProcessRunner>();
    QTextStream out{stdout};
    bool json{false};
    bool persistent{false};
    int interval{1000};

    int error(const Error& error)
    {
        QTextStream(stderr) << "lke-cli: " << error.fullText() << Qt::endl;
        return EXIT_FAILURE;
    }
    /// Aligned columns. The first row is the header.
    void table(const QList<QStringList>& rows)
    {
        QList<qsizetype> widths;
        for (const auto& row : rows) {
            for (qsizetype i = 0; i < row.size(); ++i) {
                if (i >= widths.size()) {
                    widths.append(0);
                }
                widths[i] = std::max(widths[i], row[i].size());
            }
        }
        for (const auto& row : rows) {
            QString line;
            for (qsizetype i = 0; i < row.size(); ++i) {
                line += i + 1 < row.size() ? row[i].leftJustified(widths[i] + 2) : row[i];
            }
            out << line << '\n';
        }
        out.flush();
    }
    /// Sends a request to the helper and waits for its answer.
    Result<QJsonValue> request(const QString& name, const QJsonObject& arguments)
    {
        const auto client = makePrivilegedClient();
        QEventLoop loop;
        Result<QJsonValue> result = fail(ErrorCode::Unavailable, "No answer."_s);
        bool done = false;
        client->execute(name, arguments, [&](Result<QJsonValue> answer) {
            result = std::move(answer);
            done = true;
            loop.quit();
        });
        if (!done) {
            loop.exec();
        }
        return result;
    }
    /// Two samples, so that the rates are known.
    std::pair<Snapshot, Rates> sample()
    {
        SnapshotCollector collector(files, runner);
        const auto first = collector.collect();
        QThread::msleep(static_cast<unsigned long>(interval));
        auto second = collector.collect();
        return {second, deriveRates(first, second)};
    }
};

QString bytes(quint64 value)
{
    return text::formatBytes(static_cast<double>(value));
}

int overview(Session& s, const QStringList&)
{
    const auto [snapshot, rates] = s.sample();
    const InspectionContext context{*s.files, snapshot, rates};
    const auto identity = SecurityCollector(s.files, s.runner).identity();
    if (s.json) {
        QJsonObject bricks;
        for (const auto& brick : kernelMap()) {
            const auto report = brick.inspect(context);
            QJsonObject facts;
            for (const auto& fact : report.facts) {
                facts.insert(fact.name, fact.value);
            }
            bricks.insert(brick.id, QJsonObject{{"metric"_s, report.metric}, {"tone"_s, static_cast<int>(report.tone)}, {"facts"_s, facts}});
        }
        s.out << QJsonDocument(QJsonObject{{"release"_s, identity.release}, {"distribution"_s, identity.distribution}, {"map"_s, bricks}}).toJson();
        return EXIT_SUCCESS;
    }
    s.out << identity.distribution << ", Linux " << identity.release << ' ' << identity.machine << ' ' << identity.preemption << "\n";
    auto layer = KernelLayer::Hardware;
    for (const auto& brick : kernelMap()) {
        if (std::exchange(layer, brick.layer) != brick.layer) {
            s.out << "\n[" << layerName(brick.layer) << "]\n";
        }
        s.out << "  " << brick.title.leftJustified(22) << brick.inspect(context).metric << '\n';
    }
    return EXIT_SUCCESS;
}

int analyze(Session& s, const QStringList&)
{
    SnapshotCollector collector(s.files, s.runner);
    BottleneckEngine engine;
    auto previous = collector.collect();
    QList<Finding> findings;
    for (int i = 0; i < 5; ++i) {
        QThread::msleep(static_cast<unsigned long>(s.interval));
        const auto current = collector.collect();
        findings = engine.analyze(current, deriveRates(previous, current));
        previous = current;
    }
    QList<QStringList> rows{{"RESOURCE"_s, "UTILIZATION"_s, "SATURATION"_s, "ERRORS"_s}};
    for (const auto& usage : engine.usage(previous)) {
        rows.append({usage.resource, usage.utilization < 0 ? "-"_s : text::formatPercent(usage.utilization), usage.saturation, usage.errors});
    }
    s.table(rows);
    s.out << '\n' << (findings.isEmpty() ? "No bottleneck was found.\n"_s : QString());
    for (const auto& finding : findings) {
        s.out << (finding.severity == Severity::Critical ? "CRITICAL " : finding.severity == Severity::Warning ? "WARNING  " : "INFO     ") << finding.title << "\n         " << finding.evidence << "\n         "
              << finding.explanation << '\n';
        if (!finding.tunables.isEmpty()) {
            s.out << "         sysctl: " << finding.tunables.join(", "_s) << '\n';
        }
    }
    return findings.isEmpty() || findings.first().severity != Severity::Critical ? EXIT_SUCCESS : 2;
}

int top(Session& s, const QStringList&)
{
    ProcessCollector collector(s.files);
    (void)collector.collect();
    QThread::msleep(static_cast<unsigned long>(s.interval));
    auto processes = collector.collect();
    std::ranges::sort(processes, std::ranges::greater{}, &ProcessInfo::cpuPercent);
    QList<QStringList> rows{{"PID"_s, "USER"_s, "POLICY"_s, "PRIO"_s, "CPU%"_s, "RSS"_s, "SWITCHES/s"_s, "WAIT ms/s"_s, "NAME"_s}};
    for (const auto& p : processes.mid(0, 30)) {
        rows.append({QString::number(p.pid), p.user, policyName(p.policy), QString::number(isRealTime(p.policy) ? p.realTimePriority : p.nice), QString::number(p.cpuPercent, 'f', 1), bytes(p.residentBytes),
                     QString::number(p.switchesPerSecond, 'f', 0), QString::number(p.waitMsPerSecond, 'f', 1), p.name});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int process(Session& s, const QStringList& arguments)
{
    const int pid = arguments.value(0).toInt();
    if (pid < 1) {
        return s.error({ErrorCode::InvalidArgument, "Usage: lke-cli process PID"_s});
    }
    const auto info = ProcessCollector(s.files).process(pid);
    auto report = ProcessMemoryCollector(s.files).inspect(pid);
    if (!info || !report) {
        return s.error(info ? report.error() : info.error());
    }
    s.out << info->name << " (" << pid << "), " << policyName(info->policy) << ", " << info->threads << " threads, CPUs " << text::formatCpuList(info->affinity) << '\n';
    const auto& t = report->totals;
    s.table({{"VSS"_s, "RSS"_s, "PSS"_s, "USS"_s, "SWAP"_s, "PAGE TABLES"_s}, {bytes(t.vss), bytes(t.rss), bytes(t.pss), bytes(t.uss), bytes(t.swap), bytes(report->status.value("VmPTE"_s))}});
    s.out << '\n';
    QList<QStringList> rows{{"ADDRESS"_s, "SIZE"_s, "RSS"_s, "PSS"_s, "USS"_s, "SWAP"_s, "MODE"_s, "MAPPING"_s}};
    for (const auto& r : report->regions) {
        rows.append({QString::number(r.start, 16), bytes(r.size()), bytes(r.rss), bytes(r.pss), bytes(r.uss()), bytes(r.swap), r.permissions, r.path.isEmpty() ? regionKindName(r.kind) : r.path});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int memory(Session& s, const QStringList&)
{
    const ProcessMemoryCollector collector(s.files);
    QList<std::pair<ProcessInfo, MemoryTotals>> list;
    ProcessCollector processes(s.files);
    for (const auto& p : processes.collect()) {
        if (const auto totals = p.kernelThread ? Result<MemoryTotals>(fail(ErrorCode::NotFound, {})) : collector.rollup(p.pid)) {
            list.append({p, *totals});
        }
    }
    std::ranges::sort(list, [](const auto& a, const auto& b) { return a.second.pss > b.second.pss; });
    QList<QStringList> rows{{"PID"_s, "USER"_s, "VSS"_s, "RSS"_s, "PSS"_s, "USS"_s, "SWAP"_s, "NAME"_s}};
    for (const auto& [p, t] : list) {
        rows.append({QString::number(p.pid), p.user, bytes(t.vss), bytes(t.rss), bytes(t.pss), bytes(t.uss), bytes(t.swap), p.name});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int hardware(Session& s, const QStringList& arguments)
{
    const auto components = HardwareCollector(s.files).collect();
    if (arguments.contains("full"_s)) {
        s.out << hardwareReport(components);
        return EXIT_SUCCESS;
    }
    QList<QStringList> rows{{"CATEGORY"_s, "ADDRESS"_s, "DRIVER"_s, "MODULE"_s, "NAME"_s}};
    for (const auto& c : components) {
        rows.append({categoryName(c.category), c.address, c.driver.isEmpty() ? "-"_s : c.driver, c.module.isEmpty() ? "-"_s : c.module, c.name});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int modules(Session& s, const QStringList& arguments)
{
    const ModuleCollector collector(s.files, s.runner);
    const auto loaded = collector.loaded();
    if (arguments.isEmpty()) {
        QList<QStringList> rows{{"MODULE"_s, "SIZE"_s, "REFS"_s, "NEEDS"_s, "USED BY"_s}};
        for (const auto& m : loaded) {
            rows.append({m.name, bytes(m.size), QString::number(m.references), m.dependencies.join(QLatin1Char(',')), m.usedBy.join(QLatin1Char(','))});
        }
        s.table(rows);
        return EXIT_SUCCESS;
    }
    const auto details = collector.details(arguments[0]);
    s.table({{"File"_s, details.file}, {"Description"_s, details.description}, {"License"_s, details.license}, {"Signer"_s, details.signer}, {"Depends on"_s, details.dependencies.join(", "_s)},
             {"Configuration"_s, details.configuration.join("; "_s)}});
    s.out << '\n';
    QList<QStringList> rows{{"PARAMETER"_s, "VALUE"_s, "TYPE"_s, "DESCRIPTION"_s}};
    for (const auto& p : details.parameters) {
        rows.append({p.name, p.value, p.type, p.description});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int devices(Session& s, const QStringList& arguments)
{
    const DeviceCollector collector(s.files);
    const auto list = collector.devices();
    if (arguments.isEmpty()) {
        QList<QStringList> rows{{"DEVICE"_s, "TYPE"_s, "NUMBER"_s, "SUBSYSTEM"_s, "DRIVER"_s, "OWNER"_s}};
        for (const auto& d : list) {
            rows.append({d.path, d.block ? "block"_s : "char"_s, "%1:%2"_s.arg(d.major).arg(d.minor), d.subsystem, d.driver, "%1:%2"_s.arg(d.owner, d.group)});
        }
        s.table(rows);
        return EXIT_SUCCESS;
    }
    const auto found = std::ranges::find_if(list, [&](const auto& d) { return d.path == arguments[0] || d.links.contains(arguments[0]); });
    if (found == list.end()) {
        return s.error({ErrorCode::NotFound, "Unknown device: %1"_s.arg(arguments[0])});
    }
    s.table({{"Device"_s, found->path}, {"Driver"_s, found->driver}, {"Module"_s, found->module}, {"Subsystem"_s, found->subsystem}, {"sysfs"_s, found->systemPath}, {"Links"_s, found->links.join(QLatin1Char(' '))}});
    s.out << "\nudev rules:\n";
    for (const auto& match : collector.matches(*found, collector.rules())) {
        s.out << "  " << match.rule.file << ':' << match.rule.line << (match.certain ? "" : " (conditional)") << "\n    " << match.rule.source << '\n';
    }
    return EXIT_SUCCESS;
}

void print(QTextStream& out, const LogEntry& entry)
{
    out << '[' << QString::number(entry.seconds, 'f', 6).rightJustified(14) << "] " << levelName(entry.level).leftJustified(7) << entry.message << '\n';
}

int log(Session& s, const QStringList& arguments)
{
    const auto follow = arguments.contains("--follow"_s) || arguments.contains("follow"_s);
    auto terms = arguments;
    terms.removeAll("--follow"_s), terms.removeAll("follow"_s);
    const auto query = LogQuery::compile(terms.join(QLatin1Char(' ')));
    if (!query) {
        return s.error(query.error());
    }
    if (follow) {
        QProcess journal;
        journal.setStandardInputFile(QProcess::nullDevice());
        journal.start("journalctl"_s, {"-k"_s, "-f"_s, "-n"_s, "50"_s, "-o"_s, "json"_s});
        while (journal.state() != QProcess::NotRunning && (journal.canReadLine() || journal.waitForReadyRead(-1))) {
            while (journal.canReadLine()) {
                if (const auto entry = parse::journalLine(journal.readLine()); entry && query->matches(*entry)) {
                    print(s.out, *entry);
                }
            }
            s.out.flush();
        }
        return journal.error() == QProcess::FailedToStart ? s.error({ErrorCode::NotFound, "journalctl is not installed."_s}) : EXIT_SUCCESS;
    }
    const BootLogReader reader(s.files, s.runner);
    for (const auto& source : reader.sources()) {
        if (source.available && (source.id == "journal"_s || source.id == "/var/log/dmesg"_s)) {
            const auto entries = reader.read(source.id);
            if (!entries) {
                return s.error(entries.error());
            }
            for (const auto& entry : *entries) {
                if (query->matches(entry)) {
                    print(s.out, entry);
                }
            }
            return EXIT_SUCCESS;
        }
    }
    return s.error({ErrorCode::Unavailable, "No kernel log can be read. Try as root."_s});
}

int security(Session& s, const QStringList&)
{
    const SecurityCollector collector(s.files, s.runner);
    const auto identity = collector.identity();
    s.out << "Command line: " << identity.commandLine << "\nTaint: " << (identity.taints.isEmpty() ? "none"_s : identity.taints.join("; "_s)) << "\n\n";
    QList<QStringList> rows{{"MODULE"_s, "STATE"_s, "DETAILS"_s}};
    for (const auto& m : collector.modules()) {
        QStringList facts;
        for (const auto& fact : m.facts) {
            facts.append("%1: %2"_s.arg(fact.name, fact.value));
        }
        rows.append({m.name, m.active ? "active"_s : "-"_s, facts.join("; "_s)});
    }
    rows.append(QStringList{QString()});
    for (const auto& fact : collector.hardening() + collector.vulnerabilities()) {
        rows.append({fact.name, fact.tone == Tone::Good ? "ok"_s : fact.tone == Tone::Neutral ? "-"_s : "WARNING"_s, fact.value});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int bpf(Session& s, const QStringList&)
{
    const auto answer = s.request("inspect.bpf"_s, {});
    if (!answer) {
        return s.error(answer.error());
    }
    QList<QStringList> rows{{"ID"_s, "TYPE"_s, "NAME"_s, "ATTACHED TO"_s, "RUNS"_s, "HELD BY"_s, "ACTION"_s}};
    for (const auto& p : bpfFromJson(answer->toObject()).programs) {
        rows.append({QString::number(p.id), bpfProgramTypeName(p.type), p.name, p.attachments.join("; "_s), QString::number(p.runCount), p.holders.join(", "_s), bpfProgramAction(p.type)});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int ftrace(Session& s, const QStringList& arguments)
{
    if (arguments.value(0) == "reset"_s) {
        const auto answer = s.request("trace.reset"_s, {});
        return answer ? EXIT_SUCCESS : s.error(answer.error());
    }
    const auto answer = s.request("trace.status"_s, {});
    if (!answer) {
        return s.error(answer.error());
    }
    const auto status = ftraceFromJson(answer->toObject());
    s.table({{"Recording"_s, status.enabled ? "on"_s : "off"_s}, {"Tracer"_s, status.tracer}, {"Available"_s, status.availableTracers.join(QLatin1Char(' '))}, {"Clock"_s, status.clock}, {"Buffer"_s, "%1 KiB per CPU"_s.arg(status.bufferKilobytes)},
             {"Events"_s, status.enabledEvents.join(QLatin1Char(' '))}, {"Filter"_s, status.functionFilter.join(QLatin1Char(' '))}, {"Probes"_s, status.probes.join("; "_s)}, {"Attached functions"_s, QString::number(status.attachedFunctions.size())}});
    return EXIT_SUCCESS;
}

QJsonObject changesArgument(Session& s, const QList<TuningChange>& changes, const QString& reason)
{
    return {{"changes"_s, toJson(changes)}, {"persistent"_s, s.persistent}, {"reason"_s, reason}};
}

int printTransaction(Session& s, const Result<QJsonValue>& answer)
{
    if (!answer) {
        return s.error(answer.error());
    }
    const auto transaction = transactionFromJson(answer->toObject());
    for (const auto& change : transaction.changes) {
        s.out << change.target << ": " << (transaction.rolledBack ? change.value : change.previous) << " -> " << (transaction.rolledBack ? change.previous : change.value) << '\n';
    }
    s.out << (transaction.rolledBack ? "Undone: " : "To undo: lke-cli rollback ") << transaction.id << '\n';
    return EXIT_SUCCESS;
}

int sysctl(Session& s, const QStringList& arguments)
{
    const auto& catalog = SysctlCatalog::builtIn();
    QList<TuningChange> changes;
    for (const auto& argument : arguments) {
        if (argument.contains(QLatin1Char('='))) {
            changes.append({argument.section(QLatin1Char('='), 0, 0).trimmed(), argument.section(QLatin1Char('='), 1).trimmed()});
        }
    }
    if (!changes.isEmpty()) {
        return printTransaction(s, s.request("tuning.apply"_s, changesArgument(s, changes, "command line"_s)));
    }
    for (const auto& value : readSysctls(*s.files, arguments.value(0))) {
        s.out << value.key << " = " << (value.readable ? value.value : "(root only)"_s) << '\n';
        if (const auto* help = arguments.isEmpty() ? nullptr : catalog.find(value.key)) {
            s.out << "    " << help->summary << ". " << help->details << "\n    default: " << help->defaultValue << ' ' << help->unit << '\n';
        }
    }
    return EXIT_SUCCESS;
}

int profile(Session& s, const QStringList& arguments)
{
    const auto& profiles = SysctlCatalog::builtIn().profiles();
    if (arguments.isEmpty()) {
        QList<QStringList> rows{{"PROFILE"_s, "DIFFERENCES"_s, "DESCRIPTION"_s}};
        for (const auto& p : profiles) {
            rows.append({p.id, QString::number(profileDifferences(p, *s.files).size()), p.description});
        }
        s.table(rows);
        return EXIT_SUCCESS;
    }
    const auto found = std::ranges::find(profiles, arguments[0], &TuningProfile::id);
    if (found == profiles.end()) {
        return s.error({ErrorCode::NotFound, "Unknown profile: %1"_s.arg(arguments[0])});
    }
    const auto changes = profileDifferences(*found, *s.files);
    if (arguments.value(1) != "apply"_s || changes.isEmpty()) {
        for (const auto& change : changes) {
            s.out << change.target << ": " << change.previous << " -> " << change.value << '\n';
        }
        s.out << (changes.isEmpty() ? "The system already matches this profile.\n"_s : "Apply with: lke-cli profile %1 apply\n"_s.arg(found->id));
        return EXIT_SUCCESS;
    }
    return printTransaction(s, s.request("tuning.apply"_s, changesArgument(s, changes, "profile "_s + found->id)));
}

int history(Session& s, const QStringList&)
{
    const auto answer = s.request("tuning.history"_s, {});
    if (!answer) {
        return s.error(answer.error());
    }
    QList<QStringList> rows{{"ID"_s, "DATE"_s, "UID"_s, "STATE"_s, "CHANGES"_s, "REASON"_s}};
    for (const auto& value : answer->toArray()) {
        const auto t = transactionFromJson(value.toObject());
        QStringList changes;
        for (const auto& change : t.changes) {
            changes.append("%1: %2 -> %3"_s.arg(change.target, change.previous.simplified(), change.value));
        }
        rows.append({t.id, t.time.toLocalTime().toString(Qt::ISODate), QString::number(t.uid), t.rolledBack ? "undone"_s : t.persistent ? "persistent"_s : "applied"_s, changes.join("; "_s), t.reason});
    }
    s.table(rows);
    return EXIT_SUCCESS;
}

int rollback(Session& s, const QStringList& arguments)
{
    return printTransaction(s, s.request("tuning.rollback"_s, {{"id"_s, arguments.value(0)}}));
}

/// Name of a workload given on the command line.
const QHash<QString, Workload>& workloads()
{
    static const QHash<QString, Workload> names{{"gaming"_s, Workload::Gaming}, {"latency"_s, Workload::LowLatency}, {"realtime"_s, Workload::RealTime}, {"server"_s, Workload::Server}};
    return names;
}

int scheduler(Session& s, const QStringList& arguments)
{
    const auto name = arguments.value(0, "gaming"_s);
    if (!workloads().contains(name)) {
        return s.error({ErrorCode::InvalidArgument, "Expected: gaming, latency, realtime or server"_s});
    }
    SnapshotCollector metrics(s.files, s.runner);
    ProcessCollector collector(s.files), threads(s.files);
    const int focus = arguments.value(1).toInt();
    const auto first = metrics.collect();
    (void)collector.collect();
    if (focus > 0) {
        (void)threads.collectThreads(focus);
    }
    QThread::msleep(static_cast<unsigned long>(s.interval));
    const auto second = metrics.collect();
    const auto rates = deriveRates(first, second);
    const auto processes = collector.collect();
    const auto summary = summarize(processes);
    s.out << "Context switches: " << text::formatCount(rates.contextSwitches) << "/s, tasks: " << summary.processes << " processes, " << summary.threads << " threads, " << summary.running << " running\n\n";
    QList<QStringList> rows{{"CPU"_s, "BUSY"_s, "WAIT ms/s"_s, "SLICES/s"_s}};
    for (const auto& queue : rates.runQueues) {
        rows.append({QString::number(queue.cpu), text::formatPercent(queue.busy), QString::number(queue.waitMsPerSecond, 'f', 1), QString::number(queue.slicesPerSecond, 'f', 0)});
    }
    s.table(rows);
    s.out << '\n';
    for (const auto& advice : SchedulerAdvisor(s.files).advise({workloads().value(name), processes, second, rates, focus, focus > 0 ? threads.collectThreads(focus) : QList<ProcessInfo>{}})) {
        s.out << (advice.severity == Severity::Critical ? "CRITICAL " : advice.severity == Severity::Warning ? "WARNING  " : "INFO     ") << advice.title << "\n         " << advice.evidence << "\n         " << advice.explanation << '\n';
    }
    return EXIT_SUCCESS;
}

int readiness(Session& s, const QStringList& arguments)
{
    const auto name = arguments.value(0, "gaming"_s);
    if (!workloads().contains(name)) {
        return s.error({ErrorCode::InvalidArgument, "Expected: gaming, latency, realtime or server"_s});
    }
    const auto checks = ReadinessChecker(s.files, s.runner).check(workloads().value(name));
    QList<QStringList> rows{{"STATE"_s, "CHECK"_s, "VALUE"_s, "ADVICE"_s}};
    for (const auto& check : checks) {
        rows.append({check.tone == Tone::Good ? "ok"_s : check.tone == Tone::Neutral ? "-"_s : "WARNING"_s, check.title, check.value, check.advice});
    }
    s.table(rows);
    s.out << "Score: " << ReadinessChecker::score(checks) << " / 100\n";
    return EXIT_SUCCESS;
}

int audit(Session& s, const QStringList& arguments)
{
    const auto name = arguments.value(0, "gaming"_s);
    if (!workloads().contains(name)) {
        return s.error({ErrorCode::InvalidArgument, "Expected: gaming, latency, realtime or server"_s});
    }
    SnapshotCollector collector(s.files, s.runner);
    ProcessCollector tasks(s.files);
    BottleneckEngine engine;
    auto previous = collector.collect();
    (void)tasks.collect();
    Rates rates;
    QList<Finding> findings;
    for (int i = 0; i < 5; ++i) {
        QThread::msleep(static_cast<unsigned long>(s.interval));
        const auto current = collector.collect();
        rates = deriveRates(previous, current);
        findings = engine.analyze(current, rates);
        previous = current;
    }
    const auto processes = tasks.collect();
    const AdvisorInput scheduling{workloads().value(name), processes, previous, rates, 0, {}};
    const auto list = SystemAudit(s.files, s.runner).audit({scheduling, findings});
    // The identifiers after "apply" select what to change.
    QList<Recommendation> selected;
    const bool apply = arguments.value(1) == "apply"_s;
    for (const auto& word : arguments.mid(2)) {
        const auto found = std::ranges::find(list, word, &Recommendation::id);
        if (found == list.end() && word != "all"_s) {
            return s.error({ErrorCode::NotFound, "Unknown or already solved recommendation: %1"_s.arg(word)});
        }
        word == "all"_s ? void(std::ranges::copy_if(list, std::back_inserter(selected), [](const auto& r) { return r.risk == Risk::Low; })) : void(selected.append(*found));
    }
    if (!apply) {
        for (const auto& item : list) {
            s.out << (item.severity == Severity::Critical ? "CRITICAL " : item.severity == Severity::Warning ? "WARNING  " : "INFO     ") << '[' << areaName(item.area) << "] " << item.title << " (" << item.evidence << ")\n         " << item.explanation << '\n';
            constexpr qsizetype kShown = 3; // The same change often applies to every CPU.
            if (item.changes.size() > kShown) {
                s.out << "         " << item.changes.size() << " settings, among them:\n";
            }
            for (const auto& change : item.changes.mid(0, kShown)) {
                s.out << "         " << change.target << ": " << change.previous << " -> " << change.value << (isPersistable(change.target) ? "\n" : " (until the reboot)\n");
            }
            if (!item.manual.isEmpty()) {
                s.out << "         " << item.manual << '\n';
            }
            if (!item.changes.isEmpty()) {
                s.out << "         Apply with: lke-cli --persistent audit " << name << " apply '" << item.id << "'\n";
            }
        }
        s.out << '\n' << list.size() << " recommendations. \"apply all\" takes those of low risk. Without --persistent, a reboot restores the previous values.\n";
        return EXIT_SUCCESS;
    }
    const auto plan = buildPlan(selected);
    if (plan.persistent.isEmpty() && plan.temporary.isEmpty()) {
        return s.error({ErrorCode::InvalidArgument, "Nothing to apply. Give recommendation identifiers, or \"all\"."_s});
    }
    int code = EXIT_SUCCESS;
    for (const auto& [changes, persistent] : {std::pair{plan.persistent, s.persistent}, {plan.temporary, false}}) {
        if (!changes.isEmpty()) {
            code = std::max(code, printTransaction(s, s.request("tuning.apply"_s, {{"changes"_s, toJson(changes)}, {"persistent"_s, persistent}, {"reason"_s, "audit "_s + name}})));
        }
    }
    return code;
}

int bench(Session& s, const QStringList&)
{
    const std::atomic_bool cancelled{false};
    const auto r = runBenchmarks([](int) {}, cancelled);
    s.table({{"Wake-up latency"_s, "median %1 µs, 99 % %2 µs, maximum %3 µs (%4)"_s.arg(r.wakeUp.percentile(50), 0, 'f', 1).arg(r.wakeUp.percentile(99), 0, 'f', 1).arg(r.wakeUp.maximum(), 0, 'f', 1).arg(r.wakeUp.realTime ? "SCHED_FIFO"_s : "SCHED_OTHER"_s)},
             {"Context switch"_s, "%1 µs"_s.arg(r.contextSwitchUs, 0, 'f', 2)}, {"Memory copy"_s, text::formatBytes(r.memoryCopyBytes) + "/s"_s}, {"One thread"_s, text::formatCount(r.singleThreadScore) + " it/s"_s},
             {"%1 threads"_s.arg(r.threads), "%1 it/s, scaling x%2"_s.arg(text::formatCount(r.allThreadsScore)).arg(r.scaling(), 0, 'f', 1)}});
    return EXIT_SUCCESS;
}

/// Changes the settings through the helper, one transaction for each trial.
TrialEnvironment trialEnvironment(Session& s)
{
    return {[&s](const QList<TuningChange>& changes) -> Result<QString> {
                const auto answer = s.request("tuning.apply"_s, {{"changes"_s, toJson(changes)}, {"persistent"_s, false}, {"reason"_s, "benchmark"_s}});
                return mapResult(answer, [](const QJsonValue& value) { return value.toObject()["id"_s].toString(); });
            },
            [&s](const QString& id) { return toStatus(s.request("tuning.rollback"_s, {{"id"_s, id}})); }};
}

int compare(Session& s, const QList<Trial>& trials, const Measurement& measure, Workload workload)
{
    const std::atomic_bool cancelled{false};
    const auto results = runTrials(trials, trialEnvironment(s), measure, [](int) {}, cancelled);
    if (!results) {
        return s.error(results.error());
    }
    const auto ranking = rankTrials(*results, workload);
    QList<QStringList> rows{{"CONFIGURATION"_s, "SCORE"_s}};
    for (qsizetype i = 0; i < results->size(); ++i) {
        const auto& result = (*results)[i];
        QStringList row{result.trial.name + (result.trial.current ? " *"_s : QString()), result.error.isEmpty() ? QString::number(ranking.scores[i], 'f', 0) : "-"_s};
        for (const auto& metric : result.metrics) {
            if (rows.first().size() < 2 + result.metrics.size()) {
                rows.first().append(metricName(metric.kind));
            }
            row.append(metric.text());
        }
        if (!result.error.isEmpty()) {
            row.append(result.error);
        }
        rows.append(row);
    }
    s.table(rows);
    s.out << "\n* current configuration\n" << workloadName(workload) << ": " << conclusion(*results, ranking) << '\n';
    return EXIT_SUCCESS;
}

int benchIo(Session& s, const QStringList& arguments)
{
    const auto directory = arguments.value(0, QDir::tempPath());
    const auto workload = workloads().value(arguments.value(1, "gaming"_s), Workload::Gaming);
    const auto disks = disksOf(*s.files, directory);
    if (disks.isEmpty()) {
        return s.error({ErrorCode::NotFound, "%1 is not on a physical disk. Give a directory of the disk to test."_s.arg(directory)});
    }
    const auto trials = ioTrials(*s.files, disks.first());
    s.out << "Disk " << disks.join(", "_s) << ", directory " << directory << "\n\n";
    const std::atomic_bool cancelled{false};
    return compare(s, trials, [&](const Trial&) { return measureIo(directory, 1500, cancelled); }, workload);
}

int benchProcess(Session& s, const QStringList& arguments)
{
    const std::atomic_bool cancelled{false};
    return compare(s, processTrials(*s.files), [&](const Trial& trial) { return measureScheduling(trial, 2000, cancelled); }, workloads().value(arguments.value(0, "gaming"_s), Workload::Gaming));
}

int explain(Session& s, const QStringList& arguments)
{
    const PseudoFileExplorer explorer(s.files);
    const auto path = arguments.value(0);
    s.out << explorer.help(path) << "\n\n";
    const auto content = explorer.read(path);
    if (!content) {
        return s.error(content.error());
    }
    s.out << QString::fromUtf8(content->bytes) << '\n';
    return EXIT_SUCCESS;
}

struct CliCommand { const char* name; const char* usage; const char* description; int (*run)(Session&, const QStringList&); };
constexpr CliCommand kCommands[]{
    {"overview", "", "Map of the kernel with the live state of each subsystem", overview},
    {"analyze", "", "USE matrix and bottlenecks (exit code 2 for a critical one)", analyze},
    {"audit", "[WORKLOAD [apply ID...|all]]", "Global audit: what can be optimized, and how", audit},
    {"readiness", "[gaming|latency|realtime|server]", "Is the machine configured for this workload?", readiness},
    {"scheduler", "[WORKLOAD [PID]]", "Run queues, and scheduling bottlenecks of a game or a real-time task", scheduler},
    {"bench", "", "Latency, context switch, memory and CPU measurements", bench},
    {"top", "", "Processes with their scheduling policy and context switches", top},
    {"process", "PID", "Memory areas of a process (pmap, smaps)", process},
    {"memory", "", "VSS, RSS, PSS and USS of every process (smem)", memory},
    {"hardware", "[full]", "Hardware inventory with drivers and modules (lshw)", hardware},
    {"modules", "[NAME]", "Kernel modules, or details of one", modules},
    {"devices", "[/dev/NODE]", "Device nodes, or driver and udev rules of one", devices},
    {"log", "[follow] [QUERY]", "Kernel log: level<=warn source:usb is:oom -word /regex/", log},
    {"security", "", "LSM, hardening and hardware vulnerabilities", security},
    {"bpf", "", "eBPF programs and what they do", bpf},
    {"ftrace", "[reset]", "State of ftrace", ftrace},
    {"sysctl", "[PREFIX | KEY=VALUE...]", "Reads or changes kernel parameters", sysctl},
    {"profile", "[ID [apply]]", "Tuning profiles", profile},
    {"history", "", "Recorded changes", history},
    {"rollback", "ID", "Undoes a change", rollback},
    {"bench-process", "[WORKLOAD]", "Compares policies, preemption, time slices and governors", benchProcess},
    {"bench-io", "[DIRECTORY [WORKLOAD]]", "Compares the I/O schedulers of a disk", benchIo},
    {"explain", "PATH", "Explains and shows a file of /proc or /sys", explain},
};

} // namespace

int main(int argc, char* argv[])
{
    std::signal(SIGPIPE, SIG_DFL); // "lke-cli top | head" ends quietly.
    QCoreApplication application(argc, argv);
    QCoreApplication::setApplicationName("lke-cli"_s);
    QCoreApplication::setApplicationVersion(QStringLiteral(LKE_VERSION));
    QCommandLineParser parser;
    QString description = "Observability, analysis and tuning of the Linux kernel.\n\nCommands:\n"_s;
    for (const auto& command : kCommands) {
        description += "  %1 %2\n"_s.arg("%1 %2"_s.arg(QLatin1String(command.name), QLatin1String(command.usage)), -36).arg(QLatin1String(command.description));
    }
    parser.setApplicationDescription(description);
    parser.addHelpOption();
    parser.addVersionOption();
    const QCommandLineOption json("json"_s, "JSON output (overview)."_s), persistent("persistent"_s, "Also apply the change at each boot (sysctl, profile)."_s);
    const QCommandLineOption interval("interval"_s, "Sampling interval in milliseconds."_s, "ms"_s, "1000"_s);
    parser.addOptions({json, persistent, interval});
    parser.addPositionalArgument("command"_s, "Command to run (default: overview)."_s, "[command]"_s);
    // Terms of a log query can start with "-".
    parser.setOptionsAfterPositionalArgumentsMode(QCommandLineParser::ParseAsOptions);
    auto raw = QCoreApplication::arguments();
    if (const auto position = raw.indexOf("log"_s); position > 0) {
        raw.insert(position + 1, "--"_s);
    }
    parser.process(raw);

    Session session;
    session.json = parser.isSet(json);
    session.persistent = parser.isSet(persistent);
    session.interval = std::clamp(parser.value(interval).toInt(), 100, 60000);
    auto arguments = parser.positionalArguments();
    const auto name = arguments.isEmpty() ? "overview"_s : arguments.takeFirst();
    for (const auto& command : kCommands) {
        if (name == QLatin1String(command.name)) {
            return command.run(session, arguments);
        }
    }
    return session.error({ErrorCode::InvalidArgument, "Unknown command: %1 (see --help)"_s.arg(name)});
}
