#include "gui/pages/ProcessesPage.h"

#include <QCheckBox>
#include <QDialog>
#include <QDialogButtonBox>
#include <QFormLayout>
#include <QLineEdit>
#include <QSpinBox>
#include <QSplitter>

namespace lke {

ProcessesPage::ProcessesPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Processes"), tr("Activity, scheduling and memory of every process."), parent),
      m_processes(new Table({tr("PID"), tr("Name"), tr("User"), tr("CPU %"), tr("Memory"), tr("Swap"), tr("Threads"), tr("State"), tr("Policy"), tr("Priority"), tr("Switches/s"), tr("Wait ms/s"), "CPU"_s, tr("Command")})),
      m_regions(new Table({tr("Address"), tr("Size"), "RSS"_s, "PSS"_s, "USS"_s, tr("Swap"), tr("Shared clean"), tr("Shared dirty"), tr("Private clean"), tr("Private dirty"), tr("Anonymous"), tr("Huge pages"), tr("Locked"), tr("Rights"), tr("Type"), tr("Mapping")})),
      m_threads(new Table({"TID"_s, tr("Name"), tr("State"), tr("Policy"), tr("Priority"), "CPU"_s, tr("Voluntary switches"), tr("Forced switches"), tr("Allowed CPUs")})), m_kernel(new QCheckBox(tr("Kernel threads"))), m_title(textLabel({})), m_region(mutedLabel({})),
      m_totals(new FactsView), m_scheduling(new FactsView), m_mmu(new FactsView), m_address(new QLineEdit), m_tabs(new QTabWidget), m_elevate(new QPushButton(tr("Read as administrator"))), m_collector(std::make_shared<ProcessCollector>(context.files()))
{
    m_processes->addTool(m_kernel);
    m_processes->setWidths({76, 170, 90, 66, 86, 80, 66, 56, 116, 66, 86, 82, 46});
    m_processes->sortBy(3);
    m_regions->setWidths({130, 80, 80, 80, 80, 70, 90, 90, 90, 90, 90, 90, 70, 60, 110});
    m_threads->setWidths({80, 170, 60, 120, 70, 50, 140, 130});
    m_title->setObjectName("cardTitle"_s);
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(m_processes);
    auto* details = new QWidget;
    auto* column = new QVBoxLayout(details);
    column->setContentsMargins(0, 4, 0, 0);
    auto* row = new QHBoxLayout;
    auto* schedule = new QPushButton(tr("Scheduling…"));
    row->addWidget(m_title, 1);
    row->addWidget(m_elevate);
    row->addWidget(schedule);
    column->addLayout(row);
    column->addWidget(m_tabs, 1);
    m_tabs->addTab(scrollable(m_totals), tr("Memory summary"));
    auto* regions = new QWidget;
    auto* regionColumn = new QVBoxLayout(regions);
    regionColumn->setContentsMargins(0, 6, 0, 0);
    regionColumn->addWidget(m_regions, 1);
    regionColumn->addWidget(m_region);
    m_tabs->addTab(regions, tr("Memory areas"));
    m_tabs->addTab(m_threads, tr("Threads"));
    m_tabs->addTab(scrollable(m_scheduling), tr("Scheduling"));
    auto* mmu = new QWidget;
    auto* mmuColumn = new QVBoxLayout(mmu);
    mmuColumn->addWidget(mutedLabel(tr("The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.")));
    m_address->setPlaceholderText("7f12a4c03010"_s);
    m_address->setAccessibleName(tr("Virtual address"));
    mmuColumn->addWidget(m_address);
    mmuColumn->addWidget(m_mmu);
    mmuColumn->addStretch();
    m_tabs->addTab(scrollable(mmu), tr("Address translation"));
    splitter->addWidget(details);
    splitter->setSizes({360, 320});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);
    m_elevate->hide();

    connect(m_processes, &Table::currentChanged, this, [this](const QString& key) { showProcess(key.toInt()); });
    connect(m_regions, &Table::currentChanged, this, &ProcessesPage::showRegion);
    connect(m_address, &QLineEdit::textChanged, this, &ProcessesPage::translate);
    connect(schedule, &QPushButton::clicked, this, [this] {
        if (const auto* process = current()) {
            editScheduling(m_context, this, *process);
        }
    });
    connect(m_elevate, &QPushButton::clicked, this, [this] {
        m_context.request(this, "inspect.process"_s, {{"pid"_s, m_pid}}, [this, pid = m_pid](const Result<QJsonValue>& result) {
            if (!result) {
                showError(this, result.error());
            } else if (pid == m_pid) {
                const auto object = result->toObject();
                showReport(ProcessMemoryCollector::fromText(pid, QByteArray::fromBase64(object["smaps"_s].toString().toLatin1()), QByteArray::fromBase64(object["status"_s].toString().toLatin1())));
            }
        });
    });
}

void ProcessesPage::open(const QString& argument)
{
    m_pid = argument.toInt();
    m_processes->select(argument);
}

const ProcessInfo* ProcessesPage::current() const
{
    const auto found = std::ranges::find(m_list, m_pid, &ProcessInfo::pid);
    return found == m_list.end() ? nullptr : &*found;
}

void ProcessesPage::update(const Sample&)
{
    if (m_busy) {
        return;
    }
    m_busy = true;
    runAsync(this, [collector = m_collector] { return collector->collect(); }, [this](const QList<ProcessInfo>& list) {
        m_busy = false;
        m_list = list;
        QList<Row> rows;
        for (const auto& p : list) {
            if (p.kernelThread && !m_kernel->isChecked()) {
                continue;
            }
            const auto priority = isRealTime(p.policy) ? p.realTimePriority : p.nice;
            rows.append({QString::number(p.pid),
                         {Cell(QString::number(p.pid), p.pid), p.name, p.user, numberCell(p.cpuPercent, 1, p.cpuPercent > 90 ? Tone::Warning : Tone::Neutral), bytesCell(p.residentBytes), bytesCell(p.swapBytes), Cell(QString::number(p.threads), p.threads), QString(p.state),
                          Cell(policyName(p.policy)), Cell(QString::number(priority), priority), numberCell(p.switchesPerSecond), numberCell(p.waitMsPerSecond, 1, p.waitMsPerSecond > 100 ? Tone::Warning : Tone::Neutral), Cell(QString::number(p.processor), p.processor), p.commandLine}});
        }
        m_processes->setRows(rows);
        if (m_pid != 0 && m_processes->currentKey() != QString::number(m_pid)) {
            m_processes->select(QString::number(m_pid));
        } else if (m_pid == 0 && std::ranges::any_of(list, [](const auto& p) { return p.cpuPercent > 0; })) { // The first list has no activity yet.
            m_processes->view()->selectRow(0);
        }
    });
}

void ProcessesPage::showProcess(int pid)
{
    m_pid = pid;
    const auto* process = current();
    if (!process) {
        return;
    }
    m_title->setText("%1 (%2)"_s.arg(process->name).arg(pid));
    m_title->setToolTip(process->commandLine);
    const auto total = process->voluntarySwitches + process->involuntarySwitches;
    m_scheduling->setFacts({{tr("Policy"), policyName(process->policy), Tone::Neutral, {}},
                            {tr("Nice value"), QString::number(process->nice), Tone::Neutral, tr("From -20, the most favorable, to 19.")},
                            {tr("Real-time priority"), isRealTime(process->policy) ? QString::number(process->realTimePriority) : tr("none"), Tone::Neutral, {}},
                            {tr("Allowed CPUs"), text::formatCpuList(process->affinity), Tone::Neutral, {}},
                            {tr("Last CPU"), QString::number(process->processor), Tone::Neutral, {}},
                            {tr("Voluntary switches"), text::formatCount(static_cast<double>(process->voluntarySwitches)), Tone::Neutral, tr("The process waited for something.")},
                            {tr("Forced switches"), "%1 (%2)"_s.arg(text::formatCount(static_cast<double>(process->involuntarySwitches)), text::formatPercent(total > 0 ? 100.0 * static_cast<double>(process->involuntarySwitches) / static_cast<double>(total) : 0)), Tone::Neutral, tr("The scheduler took the processor away.")},
                            {tr("Total time spent waiting"), text::formatNanoseconds(static_cast<double>(process->runDelayNs)), Tone::Neutral, {}},
                            {tr("Page faults"), tr("%1 minor, %2 major").arg(process->minorFaults).arg(process->majorFaults), Tone::Neutral, {}}});
    runAsync(this, [files = m_context.files(), pid] { return ProcessMemoryCollector(files).inspect(pid); }, [this, pid](const Result<ProcessMemoryReport>& report) {
        if (pid == m_pid) {
            showReport(report);
        }
    });
    runAsync(this, [files = m_context.files(), pid] { return ProcessCollector(files).threads(pid); }, [this, pid](const QList<ProcessInfo>& threads) {
        if (pid != m_pid) {
            return;
        }
        QList<Row> rows;
        for (const auto& t : threads) {
            const auto priority = isRealTime(t.policy) ? t.realTimePriority : t.nice;
            rows.append({QString::number(t.pid), {Cell(QString::number(t.pid), t.pid), t.name, QString(t.state), policyName(t.policy), Cell(QString::number(priority), priority), Cell(QString::number(t.processor), t.processor), Cell(QString::number(t.voluntarySwitches), t.voluntarySwitches),
                                                  Cell(QString::number(t.involuntarySwitches), t.involuntarySwitches), text::formatCpuList(t.affinity)}});
        }
        m_threads->setRows(rows);
    });
}

void ProcessesPage::showReport(const Result<ProcessMemoryReport>& report)
{
    const auto* process = current();
    m_elevate->setVisible(!report && process && !process->kernelThread);
    if (!report) {
        m_report = {};
        m_regions->setRows({});
        m_totals->setFacts({{tr("Memory"), process && process->kernelThread ? tr("A kernel thread has no memory of its own.") : report.error().message, Tone::Neutral, {}}});
        return;
    }
    m_report = *report;
    const auto& t = report->totals;
    const auto size = [](quint64 bytes) { return text::formatBytes(static_cast<double>(bytes)); };
    const auto status = [&](const char* name) { return size(report->status.value(QString::fromLatin1(name))); };
    m_totals->setFacts({{tr("VSS: virtual size"), size(t.vss), Tone::Neutral, tr("Reserved addresses. Most of them may have no memory.")},
                        {tr("RSS: resident size"), size(t.rss), Tone::Neutral, tr("Physical memory, with the shared pages counted in full.")},
                        {tr("PSS: proportional size"), size(t.pss), Tone::Neutral, tr("Shared pages are divided by the number of processes. The sum over the processes is the real use.")},
                        {tr("USS: unique size"), size(t.uss), Tone::Neutral, tr("Memory that would be freed if the process ended.")},
                        {tr("Swap"), size(t.swap), t.swap > t.rss ? Tone::Warning : Tone::Neutral, {}},
                        {tr("Shared clean / dirty"), "%1 / %2"_s.arg(size(t.sharedClean), size(t.sharedDirty)), Tone::Neutral, {}},
                        {tr("Private clean / dirty"), "%1 / %2"_s.arg(size(t.privateClean), size(t.privateDirty)), Tone::Neutral, {}},
                        {tr("Anonymous"), size(t.anonymous), Tone::Neutral, tr("Not backed by a file.")},
                        {tr("Huge pages"), size(t.hugePages), Tone::Neutral, {}},
                        {tr("Locked"), size(t.locked), Tone::Neutral, tr("mlock(2): never sent to the swap.")},
                        {tr("Peak resident size"), status("VmHWM"), Tone::Neutral, {}},
                        {tr("Heap and data"), status("VmData"), Tone::Neutral, {}},
                        {tr("Stack"), status("VmStk"), Tone::Neutral, {}},
                        {tr("Program code"), status("VmExe"), Tone::Neutral, {}},
                        {tr("Libraries"), status("VmLib"), Tone::Neutral, {}},
                        {tr("Page tables"), status("VmPTE"), Tone::Neutral, tr("Memory used by the MMU for this process.")}});
    QList<Row> rows;
    for (const auto& r : report->regions) {
        const auto address = QString::number(r.start, 16);
        rows.append({address, {Cell(address, r.start), bytesCell(r.size()), bytesCell(r.rss), bytesCell(r.pss), bytesCell(r.uss()), bytesCell(r.swap), bytesCell(r.sharedClean), bytesCell(r.sharedDirty), bytesCell(r.privateClean), bytesCell(r.privateDirty), bytesCell(r.anonymous), bytesCell(r.hugePages),
                               bytesCell(r.locked), r.permissions, regionKindName(r.kind), r.path}});
    }
    m_regions->setRows(rows);
}

void ProcessesPage::showRegion(const QString& key)
{
    const auto region = std::ranges::find_if(m_report.regions, [&](const auto& r) { return QString::number(r.start, 16) == key; });
    if (region == m_report.regions.end()) {
        m_region->clear();
        return;
    }
    QStringList flags;
    for (const auto& flag : region->flags) {
        flags.append("%1: %2"_s.arg(flag, vmFlagDescription(flag)));
    }
    m_region->setText(flags.join("  ·  "_s));
    m_address->setText(key);
}

void ProcessesPage::translate()
{
    bool valid = false;
    const auto address = m_address->text().trimmed().remove("0x"_s).toULongLong(&valid, 16);
    if (!valid) {
        m_mmu->setFacts({});
        return;
    }
    const auto translation = translateAddress(address, address >> 47 != 0 ? 57 : 48);
    QList<Fact> facts;
    for (const auto& level : translation.levels) {
        facts.append({level.name, tr("entry %1 (bits %2 to %3)").arg(level.index).arg(level.firstBit).arg(level.firstBit + level.bits - 1), Tone::Neutral, {}});
    }
    facts.append({tr("Offset in the page"), "0x%1"_s.arg(translation.offset, 0, 16), Tone::Neutral, {}});
    if (const auto page = ProcessMemoryCollector(m_context.files()).page(m_pid, address)) {
        facts.append({tr("State of the page"), page->present ? tr("in memory") : page->swapped ? tr("in the swap") : tr("not allocated"), Tone::Neutral, {}});
        facts.append({tr("Physical frame"), page->frame == 0 ? tr("hidden without administrator rights") : "0x%1"_s.arg(page->frame, 0, 16), Tone::Neutral, {}});
    }
    m_mmu->setFacts(facts);
}

void editScheduling(AppContext& context, QWidget* parent, const ProcessInfo& process)
{
    QDialog dialog(parent);
    dialog.setObjectName("schedulingDialog"_s);
    dialog.setWindowTitle(QObject::tr("Scheduling of %1").arg(process.name));
    auto* form = new QFormLayout(&dialog);
    auto* policy = new CalmComboBox;
    for (const auto value : {SchedPolicy::Other, SchedPolicy::Batch, SchedPolicy::Idle, SchedPolicy::Fifo, SchedPolicy::RoundRobin, SchedPolicy::Deadline}) {
        policy->addItem(policyName(value), static_cast<int>(value));
    }
    policy->setCurrentIndex(std::max(0, policy->findData(static_cast<int>(process.policy))));
    const auto spin = [](int minimum, int maximum, int value, const QString& suffix = {}) {
        auto* box = new QSpinBox;
        box->setRange(minimum, maximum);
        box->setValue(value);
        box->setSuffix(suffix);
        return box;
    };
    auto* nice = spin(-20, 19, process.nice);
    auto* priority = spin(1, 99, std::max(1, process.realTimePriority));
    auto* runtime = spin(1, 1000000, 1000, " µs"_s);
    auto* deadline = spin(1, 1000000, 10000, " µs"_s);
    auto* period = spin(1, 1000000, 10000, " µs"_s);
    auto* affinity = new QLineEdit(text::formatCpuList(process.affinity));
    auto* threads = new QCheckBox(QObject::tr("Every thread of the process"));
    threads->setChecked(true);
    auto* help = mutedLabel({});
    form->addRow(QObject::tr("Policy"), policy);
    form->addRow(help);
    form->addRow(QObject::tr("Nice value"), nice);
    form->addRow(QObject::tr("Real-time priority"), priority);
    form->addRow(QObject::tr("Runtime"), runtime);
    form->addRow(QObject::tr("Deadline"), deadline);
    form->addRow(QObject::tr("Period"), period);
    form->addRow(QObject::tr("Allowed CPUs"), affinity);
    form->addRow(threads);
    const auto adapt = [=] {
        const auto value = static_cast<SchedPolicy>(policy->currentData().toInt());
        const bool fixed = value == SchedPolicy::Fifo || value == SchedPolicy::RoundRobin, isDeadline = value == SchedPolicy::Deadline;
        nice->setEnabled(!isRealTime(value) && value != SchedPolicy::Idle);
        priority->setEnabled(fixed);
        runtime->setEnabled(isDeadline), deadline->setEnabled(isDeadline), period->setEnabled(isDeadline);
        affinity->setEnabled(!isDeadline);
        help->setText(value == SchedPolicy::Other ? QObject::tr("Fair sharing between ordinary tasks.")
                      : value == SchedPolicy::Batch ? QObject::tr("For long computations: fewer preemptions, and slower reactions.")
                      : value == SchedPolicy::Idle ? QObject::tr("Runs only when nothing else needs the processor.")
                      : value == SchedPolicy::Fifo ? QObject::tr("Real time: runs until it sleeps. An endless loop freezes its processor.")
                      : value == SchedPolicy::RoundRobin ? QObject::tr("Real time: tasks of the same priority take turns.")
                                                         : QObject::tr("Real time: the kernel guarantees the runtime in each period, and refuses an impossible load."));
    };
    QObject::connect(policy, &QComboBox::currentIndexChanged, &dialog, adapt);
    adapt();
    auto* buttons = new QDialogButtonBox(QDialogButtonBox::Cancel);
    buttons->addButton(primaryButton(QObject::tr("Apply")), QDialogButtonBox::AcceptRole);
    QObject::connect(buttons, &QDialogButtonBox::accepted, &dialog, &QDialog::accept);
    QObject::connect(buttons, &QDialogButtonBox::rejected, &dialog, &QDialog::reject);
    form->addRow(buttons);
    dialog.resize(480, dialog.sizeHint().height());
    if (dialog.exec() != QDialog::Accepted) {
        return;
    }
    TaskSettings settings;
    settings.pid = process.pid;
    settings.startTicks = process.startTicks;
    settings.policy = static_cast<SchedPolicy>(policy->currentData().toInt());
    settings.nice = nice->isEnabled() ? nice->value() : 0;
    settings.priority = priority->isEnabled() ? priority->value() : 0;
    settings.allThreads = threads->isChecked();
    if (settings.policy == SchedPolicy::Deadline) {
        settings.runtimeNs = static_cast<quint64>(runtime->value()) * 1000, settings.deadlineNs = static_cast<quint64>(deadline->value()) * 1000, settings.periodNs = static_cast<quint64>(period->value()) * 1000;
    } else if (affinity->text().trimmed() != text::formatCpuList(process.affinity)) {
        settings.affinity = text::cpuList(affinity->text());
        if (settings.affinity.isEmpty()) {
            showError(parent, {ErrorCode::InvalidArgument, QObject::tr("The list of CPUs is not valid. Example: 0-3,8")});
            return;
        }
    }
    context.schedule(parent, settings, [parent, &context](const Status& status) {
        if (status) {
            emit context.messageRequested(QObject::tr("The scheduling was changed until the process ends."));
        } else {
            showError(parent, status.error());
        }
    });
}

} // namespace lke
