#include "gui/pages/BottlenecksPage.h"

namespace lke {

BottlenecksPage::BottlenecksPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Bottlenecks"), tr("What limits the computer now, for games, for real time and for servers."), parent), m_limit(new Badge), m_findings(new QVBoxLayout), m_usage(new Table({tr("Resource"), tr("Utilization"), tr("Saturation"), tr("Errors")}, nullptr, false)),
      m_checks(new Table({tr("Check"), tr("State"), tr("Advice")}, nullptr, false)), m_workload(workloadBox()), m_score(textLabel({})), m_results(new FactsView), m_progress(new QProgressBar), m_measure(primaryButton(tr("Measure")))
{
    auto* tabs = new QTabWidget;
    body()->addWidget(tabs, 1);

    auto* live = new QWidget;
    auto* column = new QVBoxLayout(live);
    column->addWidget(m_limit);
    column->addLayout(m_findings);
    auto* matrix = new Card(tr("USE method"), tr("Utilization, saturation and errors of every resource."));
    m_usage->setWidths({260, 110, 260});
    m_usage->setMinimumHeight(330);
    matrix->body()->addWidget(m_usage, 1);
    column->addWidget(matrix, 1);
    tabs->addTab(scrollable(live), tr("Live analysis"));

    auto* readiness = new QWidget;
    column = new QVBoxLayout(readiness);
    auto* row = new QHBoxLayout;
    auto* fix = new QPushButton(tr("Correct…"));
    m_score->setObjectName("cardTitle"_s);
    row->addWidget(m_workload);
    row->addWidget(m_score, 1);
    row->addWidget(fix);
    column->addLayout(row);
    m_checks->setWidths({230, 260});
    column->addWidget(m_checks, 1);
    tabs->addTab(readiness, tr("Readiness"));

    auto* measures = new QWidget;
    column = new QVBoxLayout(measures);
    column->addWidget(textLabel(tr("Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.")));
    row = new QHBoxLayout;
    m_progress->setTextVisible(false);
    m_progress->hide();
    row->addWidget(m_measure);
    row->addWidget(m_progress, 1);
    row->addStretch();
    column->addLayout(row);
    column->addWidget(m_results);
    column->addStretch();
    tabs->addTab(measures, tr("Measurements"));

    connect(m_workload, &QComboBox::currentIndexChanged, this, &BottlenecksPage::checkReadiness);
    connect(m_measure, &QPushButton::clicked, this, &BottlenecksPage::measure);
    connect(fix, &QPushButton::clicked, this, [this] {
        QList<Recommendation> selected;
        for (const auto& check : m_readiness) {
            selected.append({{}, AuditArea::Processor, check.title, {}, {}, Severity::Information, Risk::Low, check.fix, {}, {}});
        }
        confirmAndApply(m_context, this, buildPlan(selected), "readiness: %1"_s.arg(m_workload->currentText()), [this] { checkReadiness(); });
    });
}

BottlenecksPage::~BottlenecksPage()
{
    *m_cancelled = true;
}

void BottlenecksPage::update(const Sample& sample)
{
    m_limit->set("bottlenecks"_s, tr("Limiting factor: %1").arg(limitingFactorName(sample.limit)), toneColor(Tone::Neutral));
    QStringList identifiers;
    for (const auto& finding : sample.findings) {
        identifiers.append(finding.id + finding.evidence);
    }
    if (identifiers != m_shown || m_findings->isEmpty()) {
        m_shown = identifiers;
        clearLayout(m_findings);
        if (sample.findings.isEmpty()) {
            m_findings->addWidget(new Badge("check"_s, tr("No bottleneck at the moment"), toneColor(Tone::Good)));
        }
        for (const auto& finding : sample.findings) {
            auto* card = new Card;
            card->body()->addWidget(new Badge(toneIcon(severityTone(finding.severity)), finding.title, toneColor(severityTone(finding.severity))));
            card->body()->addWidget(mutedLabel(finding.evidence));
            card->body()->addWidget(textLabel(finding.explanation));
            if (!finding.tunables.isEmpty()) {
                auto* row = new QHBoxLayout;
                for (const auto& key : finding.tunables) {
                    auto* button = iconButton("tuning"_s, key, tr("Open this parameter"));
                    connect(button, &QToolButton::clicked, this, [this, key] { emit m_context.pageRequested("tuning"_s, key); });
                    row->addWidget(button);
                }
                row->addStretch();
                card->body()->addLayout(row);
            }
            m_findings->addWidget(card);
        }
    }
    QList<Row> rows;
    for (const auto& usage : sample.usage) {
        rows.append({usage.resource, {usage.resource, usage.utilization < 0 ? Cell("-"_s, -1.0) : Cell(text::formatPercent(usage.utilization), usage.utilization, usage.utilizationTone), Cell(usage.saturation, usage.saturation, usage.saturationTone), Cell(usage.errors, usage.errors, usage.errorsTone)}});
    }
    m_usage->setRows(rows);
}

void BottlenecksPage::checkReadiness()
{
    runAsync(this, [files = m_context.files(), runner = m_context.runner(), workload = static_cast<Workload>(m_workload->currentData().toInt())] { return ReadinessChecker(files, runner).check(workload); }, [this](const QList<ReadinessCheck>& checks) {
        m_readiness = checks;
        m_score->setText(tr("%1 % of the checks are satisfied").arg(ReadinessChecker::score(checks)));
        QList<Row> rows;
        for (const auto& check : checks) {
            rows.append({check.title, {check.title, Cell(check.value, check.value, check.tone), check.advice}});
        }
        m_checks->setRows(rows);
    });
}

void BottlenecksPage::measure()
{
    m_measure->setEnabled(false);
    m_progress->setValue(0);
    m_progress->show();
    const auto progress = [bar = QPointer<QProgressBar>(m_progress)](int value) { QMetaObject::invokeMethod(qApp, [bar, value] { if (bar) { bar->setValue(value); } }, Qt::QueuedConnection); };
    runAsync(this, [progress, cancelled = m_cancelled] { return runBenchmarks(progress, *cancelled); }, [this](const BenchmarkReport& r) {
        m_measure->setEnabled(true);
        m_progress->hide();
        const auto us = [](double value) { return text::formatNanoseconds(value * 1000); };
        const double worst = r.wakeUp.percentile(99);
        m_results->setFacts({{tr("Wake-up latency, median"), us(r.wakeUp.percentile(50)), Tone::Neutral, {}},
                             {tr("Wake-up latency, 99 %"), us(worst), worst > 1000 ? Tone::Warning : Tone::Good, tr("A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.")},
                             {tr("Wake-up latency, maximum"), us(r.wakeUp.maximum()), Tone::Neutral, {}},
                             {tr("Policy of the measurement"), r.wakeUp.realTime ? "SCHED_FIFO"_s : "SCHED_OTHER"_s, Tone::Neutral, {}},
                             {tr("Context switch"), us(r.contextSwitchUs), Tone::Neutral, {}},
                             {tr("Memory copy, one thread"), text::formatBytes(r.memoryCopyBytes) + "/s"_s, Tone::Neutral, {}},
                             {tr("Speed with %1 threads").arg(r.threads), tr("%1 times one thread").arg(r.scaling(), 0, 'f', 1), Tone::Neutral, {}}});
    });
}

} // namespace lke
