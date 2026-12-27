#include "gui/pages/TracingPage.h"

#include <QLineEdit>
#include <QListWidget>
#include <QSplitter>

namespace lke {

TracingPage::TracingPage(AppContext& context, QWidget* parent) : Page(context, tr("Tracing"), tr("eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access."), parent)
{
    auto* tabs = new QTabWidget;
    tabs->addTab(createBpf(), "eBPF"_s);
    tabs->addTab(createFtrace(), "ftrace"_s);
    body()->addWidget(tabs, 1);
}

QWidget* TracingPage::createBpf()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    auto* load = primaryButton(tr("List the programs"));
    column->addWidget(load, 0, Qt::AlignLeft);
    m_programs = new Table({"ID"_s, tr("Name"), tr("Type"), tr("Attached to"), tr("Runs"), tr("Mean time"), tr("Instructions"), tr("Held by"), tr("What it can do")});
    m_programs->setWidths({60, 170, 130, 230, 90, 90, 90, 150});
    m_maps = new Table({"ID"_s, tr("Name"), tr("Type"), tr("Key"), tr("Value"), tr("Entries")});
    m_maps->setWidths({60, 200, 160, 80, 80});
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(m_programs);
    auto* maps = new Card(tr("Maps: data shared with the programs"));
    maps->body()->addWidget(m_maps, 1);
    splitter->addWidget(maps);
    splitter->setSizes({400, 220});
    column->addWidget(splitter, 1);
    column->addWidget(mutedLabel(tr("The number of runs and the time need kernel.bpf_stats_enabled = 1.")));
    connect(load, &QPushButton::clicked, this, &TracingPage::loadBpf);
    return page;
}

QWidget* TracingPage::createFtrace()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    auto* load = primaryButton(tr("Read the state"));
    column->addWidget(load, 0, Qt::AlignLeft);
    m_controls = new QWidget;
    m_controls->setEnabled(false);
    auto* row = new QHBoxLayout(m_controls);
    row->setContentsMargins(0, 0, 0, 0);
    auto* state = new Card(tr("State"));
    state->body()->addWidget(m_state = new FactsView);
    state->body()->addStretch();
    row->addWidget(state, 1);
    auto* settings = new Card(tr("Record"));
    m_tracer = new CalmComboBox;
    m_tracer->setAccessibleName(tr("Tracer"));
    m_functions = new QLineEdit;
    m_functions->setPlaceholderText(tr("Functions, for example: vfs_* schedule"));
    m_functions->setAccessibleName(tr("Functions"));
    m_eventSearch = new QLineEdit;
    m_eventSearch->setPlaceholderText(tr("Find an event"));
    m_eventSearch->setAccessibleName(tr("Find an event"));
    m_events = new QListWidget;
    m_events->setAccessibleName(tr("Events"));
    for (auto* widget : QList<QWidget*>{m_tracer, m_functions, m_eventSearch}) {
        settings->body()->addWidget(widget);
    }
    settings->body()->addWidget(m_events, 1);
    auto* buttons = new QHBoxLayout;
    auto* start = primaryButton(tr("Start"));
    auto* stop = new QPushButton(tr("Stop"));
    auto* reset = new QPushButton(tr("Reset everything"));
    reset->setToolTip(tr("Also stops the traces started by other tools"));
    for (auto* button : {start, stop, reset}) {
        buttons->addWidget(button);
    }
    settings->body()->addLayout(buttons);
    row->addWidget(settings, 1);
    column->addWidget(m_controls, 1);
    auto* output = new Card(tr("Trace"));
    auto* refresh = iconButton("refresh"_s, tr("Read the trace"), tr("Read the trace"));
    output->body()->addWidget(refresh, 0, Qt::AlignLeft);
    output->body()->addWidget(m_trace = textView(), 1);
    column->addWidget(output, 1);

    const auto done = [this](const Result<QJsonValue>& result) {
        if (!result) {
            showError(this, result.error());
        }
        loadFtrace();
    };
    connect(load, &QPushButton::clicked, this, &TracingPage::loadFtrace);
    connect(refresh, &QToolButton::clicked, this, &TracingPage::readTrace);
    connect(m_eventSearch, &QLineEdit::textChanged, this, [this](const QString& text) {
        for (int i = 0; i < m_events->count(); ++i) {
            m_events->item(i)->setHidden(!m_events->item(i)->text().contains(text, Qt::CaseInsensitive));
        }
    });
    connect(start, &QPushButton::clicked, this, [this, done] {
        FtraceSettings request;
        request.tracer = m_tracer->currentText();
        request.functions = text::words(m_functions->text());
        request.setFunctions = request.setEvents = true;
        request.enabled = 1;
        for (int i = 0; i < m_events->count(); ++i) {
            if (m_events->item(i)->checkState() == Qt::Checked) {
                request.events.append(m_events->item(i)->text());
            }
        }
        m_context.request(this, "trace.configure"_s, toJson(request), done);
    });
    connect(stop, &QPushButton::clicked, this, [this, done] {
        FtraceSettings request;
        request.enabled = 0;
        m_context.request(this, "trace.configure"_s, toJson(request), [this, done](const Result<QJsonValue>& result) {
            done(result);
            readTrace();
        });
    });
    connect(reset, &QPushButton::clicked, this, [this, done] { m_context.request(this, "trace.reset"_s, {}, done); });
    return page;
}

void TracingPage::loadBpf()
{
    m_context.request(this, "inspect.bpf"_s, {}, [this](const Result<QJsonValue>& result) {
        if (result) {
            setInventory(bpfFromJson(result->toObject()));
        } else {
            showError(this, result.error());
        }
    });
}

void TracingPage::setInventory(const BpfInventory& inventory)
{
    QList<Row> rows;
    for (const auto& p : inventory.programs) {
        rows.append({QString::number(p.id), {Cell(QString::number(p.id), p.id), p.name, bpfProgramTypeName(p.type), p.attachments.join("; "_s), Cell(p.runCount == 0 ? "-"_s : text::formatCount(static_cast<double>(p.runCount)), p.runCount),
                                             Cell(p.runCount == 0 ? "-"_s : text::formatNanoseconds(static_cast<double>(p.runNs) / static_cast<double>(p.runCount)), p.runCount == 0 ? 0.0 : static_cast<double>(p.runNs) / static_cast<double>(p.runCount)), Cell(QString::number(p.instructions), p.instructions), p.holders.join(", "_s), bpfProgramAction(p.type)}});
    }
    m_programs->setRows(rows);
    rows.clear();
    for (const auto& m : inventory.maps) {
        rows.append({QString::number(m.id), {Cell(QString::number(m.id), m.id), m.name, bpfMapTypeName(m.type), bytesCell(m.keyBytes), bytesCell(m.valueBytes), Cell(QString::number(m.entries), m.entries)}});
    }
    m_maps->setRows(rows);
}

void TracingPage::loadFtrace()
{
    m_context.request(this, "trace.status"_s, {}, [this](const Result<QJsonValue>& result) {
        if (!result) {
            showError(this, result.error());
            return;
        }
        const auto status = ftraceFromJson(result->toObject());
        if (m_events->count() > 0) {
            setStatus(status);
            return;
        }
        m_context.request(this, "trace.events"_s, {}, [this, status](const Result<QJsonValue>& events) {
            for (const auto& event : events.value_or(QJsonValue()).toArray()) {
                auto* item = new QListWidgetItem(event.toString(), m_events);
                item->setCheckState(Qt::Unchecked);
            }
            setStatus(status);
        });
    });
}

void TracingPage::setStatus(const FtraceStatus& status)
{
    m_controls->setEnabled(true);
    m_tracer->clear();
    m_tracer->addItems(status.availableTracers);
    m_tracer->setCurrentText(status.tracer);
    for (int i = 0; i < m_events->count(); ++i) {
        m_events->item(i)->setCheckState(status.enabledEvents.contains(m_events->item(i)->text()) ? Qt::Checked : Qt::Unchecked);
    }
    const auto list = [](const QStringList& values) { return values.isEmpty() ? tr("none") : values.mid(0, 40).join(", "_s); };
    m_state->setFacts({{tr("Recording"), status.enabled ? tr("yes") : tr("no"), Tone::Neutral, {}},
                       {tr("Tracer"), status.tracer, Tone::Neutral, {}},
                       {tr("Clock"), status.clock, Tone::Neutral, {}},
                       {tr("Buffer of each CPU"), text::formatBytes(static_cast<double>(status.bufferKilobytes) * 1024), Tone::Neutral, {}},
                       {tr("Active events"), list(status.enabledEvents), Tone::Neutral, {}},
                       {tr("Function filter"), list(status.functionFilter), Tone::Neutral, {}},
                       {tr("Dynamic probes"), list(status.probes), Tone::Neutral, tr("kprobe and uprobe points.")},
                       {tr("Instances"), list(status.instances), Tone::Neutral, tr("Separate buffers created by other tools.")},
                       {tr("Traced functions"), list(status.attachedFunctions), Tone::Neutral, tr("Functions of the kernel that call ftrace, live patching or eBPF now.")}});
}

void TracingPage::readTrace()
{
    m_context.request(this, "trace.read"_s, {}, [this](const Result<QJsonValue>& result) {
        if (result) {
            m_trace->setPlainText(QString::fromUtf8(QByteArray::fromBase64(result->toString().toLatin1())));
        } else {
            showError(this, result.error());
        }
    });
}

} // namespace lke
