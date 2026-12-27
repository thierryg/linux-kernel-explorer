#include "gui/pages/SchedulerPage.h"

#include <QDir>
#include <QLineEdit>
#include <QSplitter>

namespace lke {

SchedulerPage::SchedulerPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Scheduler"), tr("Run queues, policies and interrupts, with advice and comparisons to choose the best configuration."), parent), m_collector(std::make_shared<ProcessCollector>(context.files())), m_threads(std::make_shared<ProcessCollector>(context.files()))
{
    auto* tabs = new QTabWidget;
    tabs->addTab(createState(), tr("State"));
    tabs->addTab(createAdvice(), tr("Advice"));
    tabs->addTab(createComparison(false), tr("Compare process schedulers"));
    tabs->addTab(createComparison(true), tr("Compare I/O schedulers"));
    body()->addWidget(tabs, 1);
}

SchedulerPage::~SchedulerPage()
{
    *m_cancelled = true;
}

QWidget* SchedulerPage::createState()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    auto* cards = new ResponsiveGrid(380);
    auto* summary = new Card(tr("Tasks"));
    summary->body()->addWidget(m_summary = new FactsView);
    auto* settings = new Card(tr("Configuration"));
    settings->body()->addWidget(m_settings = new FactsView);
    auto* change = new QPushButton(tr("Change the parameters"));
    connect(change, &QPushButton::clicked, this, [this] { emit m_context.pageRequested("tuning"_s, "kernel.sched"_s); });
    settings->body()->addWidget(change, 0, Qt::AlignLeft);
    cards->addWidget(summary);
    cards->addWidget(settings);
    column->addWidget(cards);
    auto* splitter = new QSplitter;
    m_queues = new Table({"CPU"_s, tr("Busy"), tr("Wait ms/s"), tr("Slices/s"), tr("Mean slice")}, nullptr, false);
    m_queues->setWidths({60, 80, 90, 90});
    m_interrupts = new Table({tr("Interrupt"), tr("Total"), tr("Main CPU"), tr("Description")});
    m_interrupts->setWidths({80, 110, 90});
    m_interrupts->sortBy(1);
    splitter->addWidget(m_queues);
    splitter->addWidget(m_interrupts);
    splitter->setMinimumHeight(300);
    column->addWidget(splitter, 1);
    return scrollable(page);
}

QWidget* SchedulerPage::createAdvice()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    column->addWidget(textLabel(tr("Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.")));
    auto* row = new QHBoxLayout;
    m_workload = workloadBox();
    m_focus = new CalmComboBox;
    m_focus->setAccessibleName(tr("Program"));
    m_focus->setMinimumContentsLength(28);
    m_adviceApply = primaryButton(tr("Correct…"));
    m_adviceApply->setEnabled(false);
    row->addWidget(m_workload);
    row->addWidget(m_focus);
    row->addStretch();
    row->addWidget(m_adviceApply);
    column->addLayout(row);
    m_advice = new Table({tr("Importance"), tr("Advice"), tr("Measured")}, nullptr, false);
    m_advice->setWidths({110, 460});
    column->addWidget(m_advice, 1);
    m_adviceText = textLabel({});
    column->addWidget(m_adviceText);
    connect(m_workload, &QComboBox::currentIndexChanged, this, &SchedulerPage::advise);
    connect(m_focus, &QComboBox::currentIndexChanged, this, &SchedulerPage::advise);
    connect(m_advice, &Table::currentChanged, this, [this](const QString& key) {
        const auto advice = key.isEmpty() ? SchedulerAdvice{} : m_list.value(key.toInt());
        m_adviceText->setText(advice.explanation);
        m_adviceApply->setEnabled(advice.hasFix());
    });
    connect(m_adviceApply, &QPushButton::clicked, this, [this] {
        const auto advice = m_list.value(m_advice->currentKey().toInt());
        Recommendation item;
        item.changes = advice.changes;
        item.tasks = advice.tasks;
        confirmAndApply(m_context, this, buildPlan({item}), "scheduler: %1"_s.arg(advice.id));
    });
    return page;
}

QWidget* SchedulerPage::createComparison(bool io)
{
    auto& c = m_comparisons[io ? 1 : 0];
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    column->addWidget(textLabel(io ? tr("Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.")
                                   : tr("Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.")));
    auto* row = new QHBoxLayout;
    c.workload = workloadBox();
    row->addWidget(c.workload);
    c.directory = new QLineEdit(QDir::homePath());
    c.directory->setAccessibleName(tr("Directory on the disk to test"));
    c.directory->setToolTip(tr("Directory on the disk to test"));
    c.directory->setVisible(io);
    row->addWidget(c.directory, 1);
    c.start = primaryButton(tr("Compare"));
    row->addWidget(c.start);
    c.progress = new QProgressBar;
    c.progress->setTextVisible(false);
    c.progress->hide();
    row->addWidget(c.progress, 1);
    if (!io) {
        row->addStretch();
    }
    column->addLayout(row);
    c.table = io ? new Table({tr("Configuration"), tr("Score"), metricName(TrialMetric::Kind::Latency), metricName(TrialMetric::Kind::TailLatency), metricName(TrialMetric::Kind::LoadedLatency), metricName(TrialMetric::Kind::Throughput), metricName(TrialMetric::Kind::Bandwidth), tr("Remark")}, nullptr, false)
                 : new Table({tr("Configuration"), tr("Score"), metricName(TrialMetric::Kind::Latency), metricName(TrialMetric::Kind::LoadedLatency), metricName(TrialMetric::Kind::Throughput), tr("Remark")}, nullptr, false);
    c.table->setWidths(io ? QList<int>{180, 70, 120, 120, 190, 110, 110} : QList<int>{200, 70, 130, 200, 120});
    column->addWidget(c.table, 1);
    auto* bottom = new QHBoxLayout;
    c.conclusion = textLabel({});
    c.conclusion->setObjectName("cardTitle"_s);
    c.apply = new QPushButton(tr("Use the best one…"));
    c.apply->setEnabled(false);
    bottom->addWidget(c.conclusion, 1);
    bottom->addWidget(c.apply);
    column->addLayout(bottom);
    connect(c.start, &QPushButton::clicked, this, [this, io] { compare(io); });
    connect(c.apply, &QPushButton::clicked, this, [this, &c] {
        Recommendation item;
        item.changes = c.best;
        confirmAndApply(m_context, this, buildPlan({item}), "comparison of schedulers"_s);
    });
    return page;
}

void SchedulerPage::refresh()
{
    const auto files = m_context.files();
    const auto value = [&files](const QString& key) { return files->text(*sysctlPath(key)); };
    const auto shown = [](const QString& text) { return text.isEmpty() ? tr("not available") : text; };
    const auto extension = readExtensibleScheduler(*files);
    const auto layout = CpuLayout::read(*files);
    const auto runtime = value("kernel.sched_rt_runtime_us"_s);
    QList<Fact> facts{{tr("Real-time bandwidth"), runtime == "-1"_s ? tr("unlimited") : "%1 / %2 µs"_s.arg(runtime, value("kernel.sched_rt_period_us"_s)), runtime == "-1"_s ? Tone::Warning : Tone::Good, tr("Time that the real-time tasks can use in each period.")},
                      {tr("Round-robin slice"), shown(value("kernel.sched_rr_timeslice_ms"_s)) + " ms"_s, Tone::Neutral, {}},
                      {tr("Automatic groups"), shown(value("kernel.sched_autogroup_enabled"_s)), Tone::Neutral, {}},
                      {tr("NUMA balancing"), shown(value("kernel.numa_balancing"_s)), Tone::Neutral, {}},
                      {tr("Scheduler statistics"), shown(value("kernel.sched_schedstats"_s)), Tone::Neutral, {}},
                      {tr("eBPF scheduler (sched_ext)"), extension.enabled ? extension.name : extension.supported ? tr("supported, not used") : tr("not supported by this kernel"), Tone::Neutral, {}},
                      {tr("Isolated CPUs"), layout.isolated.isEmpty() ? tr("none") : text::formatCpuList(layout.isolated), Tone::Neutral, {}}};
    if (!layout.efficient.isEmpty()) {
        facts.append({tr("Performance / efficient cores"), "%1 / %2"_s.arg(text::formatCpuList(layout.performance), text::formatCpuList(layout.efficient)), Tone::Neutral, {}});
    }
    m_settings->setFacts(facts);
}

void SchedulerPage::update(const Sample& sample)
{
    QList<Row> rows;
    for (const auto& queue : sample.rates.runQueues) {
        rows.append({QString::number(queue.cpu), {Cell(QString::number(queue.cpu), queue.cpu), Cell(text::formatPercent(queue.busy), queue.busy, queue.busy > 95 ? Tone::Warning : Tone::Neutral), numberCell(queue.waitMsPerSecond, 1, queue.waitMsPerSecond > 200 ? Tone::Warning : Tone::Neutral), numberCell(queue.slicesPerSecond),
                                                  Cell(queue.slicesPerSecond > 0 ? text::formatNanoseconds(queue.busy / 100 * 1e9 / queue.slicesPerSecond) : "-"_s, queue.slicesPerSecond > 0 ? queue.busy / queue.slicesPerSecond : 0.0)}});
    }
    m_queues->setRows(rows);
    rows.clear();
    for (const auto& [path, prefix] : {std::pair{"/proc/interrupts"_s, "IRQ"_s}, {"/proc/softirqs"_s, "softirq"_s}}) {
        for (const auto& line : parse::interrupts(m_context.files()->read(path).value_or(QByteArray()))) {
            if (const auto total = line.total(); total > 0) {
                const auto main = std::ranges::max_element(line.perCpu) - line.perCpu.begin();
                rows.append({prefix + line.id, {line.id, Cell(text::formatCount(static_cast<double>(total)), total), Cell(QString::number(main), static_cast<int>(main)), line.description.isEmpty() ? prefix : line.description}});
            }
        }
    }
    m_interrupts->setRows(rows);
    if (m_busy) {
        return;
    }
    m_busy = true;
    const auto last = m_context.monitor().last();
    runAsync(this, [collector = m_collector] { return collector->collect(); }, [this, last](const QList<ProcessInfo>& processes) {
        m_busy = false;
        const auto summary = summarize(processes);
        QStringList policies;
        for (auto it = summary.byPolicy.cbegin(); it != summary.byPolicy.cend(); ++it) {
            policies.append("%1 %2"_s.arg(policyName(it.key())).arg(it.value()));
        }
        policies.sort();
        m_summary->setFacts({{tr("Context switches"), text::formatCount(last->rates.contextSwitches) + "/s"_s, Tone::Neutral, {}},
                             {tr("Since the boot"), text::formatCount(static_cast<double>(last->snapshot.stat.contextSwitches)), Tone::Neutral, {}},
                             {tr("Processes and threads"), tr("%1 processes, %2 threads").arg(summary.processes).arg(summary.threads), Tone::Neutral, {}},
                             {tr("Kernel threads"), QString::number(summary.kernelThreads), Tone::Neutral, {}},
                             {tr("Running / waiting for a disk"), "%1 / %2"_s.arg(summary.running).arg(summary.uninterruptible), Tone::Neutral, {}},
                             {tr("Zombies"), QString::number(summary.zombies), summary.zombies > 0 ? Tone::Warning : Tone::Neutral, tr("Ended, but not yet acknowledged by their parent.")},
                             {tr("New processes"), text::formatCount(last->rates.forks) + "/s"_s, Tone::Neutral, {}},
                             {tr("Policies"), policies.join(", "_s), Tone::Neutral, {}}});
        if (m_focus->count() == 0) { // Filled once: a list that moves cannot be used.
            const QSignalBlocker blocker(m_focus);
            m_focus->addItem(tr("No program in particular"), 0);
            auto sorted = processes;
            std::ranges::sort(sorted, std::ranges::greater{}, &ProcessInfo::residentBytes);
            for (const auto& p : sorted.mid(0, 60)) {
                m_focus->addItem("%1 (%2)"_s.arg(p.name).arg(p.pid), p.pid);
            }
        }
        advise();
    });
}

void SchedulerPage::advise()
{
    const auto sample = m_context.monitor().last();
    if (!sample || !m_advice->isVisible()) {
        return;
    }
    runAsync(this, [sample, files = m_context.files(), threads = m_threads, workload = static_cast<Workload>(m_workload->currentData().toInt()), focus = m_focus->currentData().toInt()] {
        static QMutex mutex; // Two choices in a row must not share the collector.
        const QMutexLocker lock(&mutex);
        ProcessCollector collector(files);
        (void)collector.collect();
        if (focus > 0) {
            (void)threads->collectThreads(focus);
        }
        QThread::msleep(500);
        const auto processes = collector.collect();
        return SchedulerAdvisor(files).advise({workload, processes, sample->snapshot, sample->rates, focus, focus > 0 ? threads->collectThreads(focus) : QList<ProcessInfo>{}});
    }, [this](const QList<SchedulerAdvice>& list) {
        m_list = list;
        QList<Row> rows;
        for (int i = 0; i < list.size(); ++i) {
            rows.append({QString::number(i), {Cell(severityName(list[i].severity), static_cast<int>(list[i].severity), severityTone(list[i].severity)), list[i].title, list[i].evidence}});
        }
        m_advice->setRows(rows);
        if (list.isEmpty()) {
            m_adviceText->setText(tr("No problem was found for this use."));
        }
    });
}

void SchedulerPage::compare(bool io)
{
    auto& c = m_comparisons[io ? 1 : 0];
    if (m_comparing) {
        return; // Two measurements at once would disturb each other.
    }
    const auto files = m_context.files();
    const auto directory = c.directory->text();
    QList<Trial> trials;
    if (io) {
        const auto disks = disksOf(*files, directory);
        if (disks.isEmpty()) {
            showError(this, {ErrorCode::NotFound, tr("This directory is not on a physical disk of this computer.")});
            return;
        }
        trials = ioTrials(*files, disks.first());
    } else {
        trials = processTrials(*files);
    }
    m_comparing = true;
    c.start->setEnabled(false);
    c.apply->setEnabled(false);
    c.progress->setValue(0);
    c.progress->show();
    c.conclusion->setText(tr("Measurement in progress…"));

    // The trials run in another thread, and the privileged client belongs to this one.
    const auto call = [this](const QString& name, const QJsonObject& arguments) -> Result<QJsonValue> {
        auto promise = std::make_shared<QPromise<Result<QJsonValue>>>();
        auto future = promise->future();
        promise->start();
        QMetaObject::invokeMethod(&m_context, [this, name, arguments, promise] {
            m_context.request(&m_context, name, arguments, [promise](Result<QJsonValue> result) {
                promise->addResult(std::move(result));
                promise->finish();
            });
        }, Qt::QueuedConnection);
        return future.result();
    };
    const TrialEnvironment environment{[call](const QList<TuningChange>& changes) -> Result<QString> {
                                           return mapResult(call("tuning.apply"_s, {{"changes"_s, toJson(changes)}, {"persistent"_s, false}, {"reason"_s, "benchmark"_s}}), [](const QJsonValue& value) { return value.toObject()["id"_s].toString(); });
                                       },
                                       [call](const QString& id) { return toStatus(call("tuning.rollback"_s, {{"id"_s, id}})); }};
    const auto progress = [bar = QPointer<QProgressBar>(c.progress)](int value) { QMetaObject::invokeMethod(qApp, [bar, value] { if (bar) { bar->setValue(value); } }, Qt::QueuedConnection); };
    const auto cancelled = m_cancelled;
    runAsync(this, [=] {
        return runTrials(trials, environment, [&](const Trial& trial) { return io ? measureIo(directory, 1500, *cancelled) : measureScheduling(trial, 2000, *cancelled); }, progress, *cancelled);
    }, [this, &c, io](const Result<QList<TrialResult>>& results) {
        m_comparing = false;
        c.start->setEnabled(true);
        c.progress->hide();
        if (!results) {
            c.conclusion->setText(results.error().message);
            showError(this, results.error());
            return;
        }
        const auto ranking = rankTrials(*results, static_cast<Workload>(c.workload->currentData().toInt()));
        const auto kinds = io ? QList<TrialMetric::Kind>{TrialMetric::Kind::Latency, TrialMetric::Kind::TailLatency, TrialMetric::Kind::LoadedLatency, TrialMetric::Kind::Throughput, TrialMetric::Kind::Bandwidth}
                              : QList<TrialMetric::Kind>{TrialMetric::Kind::Latency, TrialMetric::Kind::LoadedLatency, TrialMetric::Kind::Throughput};
        QList<Row> rows;
        for (qsizetype i = 0; i < results->size(); ++i) {
            const auto& result = (*results)[i];
            Row row{result.trial.name, {result.trial.name, result.error.isEmpty() ? numberCell(ranking.scores[i], 0, result.trial.name == ranking.best ? Tone::Good : Tone::Neutral) : Cell("-"_s, -1.0)}};
            for (const auto kind : kinds) {
                const auto metric = std::ranges::find(result.metrics, kind, &TrialMetric::kind);
                row.cells.append(metric == result.metrics.end() ? Cell("-"_s, -1.0) : Cell(metric->text(), metric->value));
            }
            row.cells.append(!result.error.isEmpty() ? result.error : result.trial.current ? tr("current configuration") : QString());
            rows.append(row);
            if (result.trial.name == ranking.best) {
                c.best = result.trial.changes;
            }
        }
        c.table->setRows(rows);
        c.conclusion->setText(conclusion(*results, ranking));
        // A policy belongs to a program, so only settings can be applied from here.
        c.apply->setEnabled(ranking.significant && !c.best.isEmpty());
    });
}

} // namespace lke
