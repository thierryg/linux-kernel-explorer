#include "gui/pages/AuditPage.h"

#include <QHeaderView>
#include <QSplitter>
#include <QTreeWidget>

namespace lke {

AuditPage::AuditPage(AppContext& context, QWidget* parent)
    : Page(context, tr("System audit"), tr("Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer."), parent), m_workload(workloadBox()), m_tree(new QTreeWidget), m_summary(mutedLabel({})),
      m_title(textLabel({})), m_text(textLabel({})), m_manual(textLabel({})), m_changes(new Table({tr("Setting"), tr("Current"), tr("Proposed"), tr("Kept after a reboot")}, nullptr, false)), m_apply(primaryButton(tr("Apply the selection…")))
{
    auto* again = iconButton("refresh"_s, tr("Audit again"), tr("Repeats the audit with the present activity"));
    actions()->addWidget(m_workload);
    actions()->addWidget(again);
    body()->addWidget(m_summary);
    m_tree->setHeaderLabels({tr("Recommendation"), tr("Measured")});
    m_tree->setAlternatingRowColors(true);
    m_tree->header()->resizeSection(0, 480);
    m_tree->setAccessibleName(tr("Recommendations"));
    m_title->setObjectName("cardTitle"_s);
    m_changes->setWidths({420, 130, 130});
    auto* card = new Card;
    card->body()->addWidget(m_title);
    card->body()->addWidget(m_text);
    card->body()->addWidget(m_manual);
    card->body()->addWidget(m_changes, 1);
    card->body()->addStretch();
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(m_tree);
    splitter->addWidget(card);
    splitter->setSizes({380, 260});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);
    auto* row = new QHBoxLayout;
    row->addWidget(mutedLabel(tr("Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.")), 1);
    row->addWidget(m_apply);
    body()->addLayout(row);

    connect(again, &QToolButton::clicked, this, &AuditPage::run);
    connect(m_workload, &QComboBox::currentIndexChanged, this, &AuditPage::run);
    connect(m_tree, &QTreeWidget::currentItemChanged, this, &AuditPage::showDetails);
    connect(m_tree, &QTreeWidget::itemChanged, this, &AuditPage::updateButton);
    connect(&context, &AppContext::settingsChanged, this, [this] { m_wanted = true; });
    connect(m_apply, &QPushButton::clicked, this, [this] { confirmAndApply(m_context, this, buildPlan(selected()), "audit: %1"_s.arg(m_workload->currentText()), [this] { run(); }); });
    updateButton();
}

void AuditPage::update(const Sample& sample)
{
    // The first audit waits for some activity to look at.
    if (m_wanted && sample.rates.valid) {
        run();
    }
}

void AuditPage::run()
{
    const auto sample = m_context.monitor().last();
    if (m_running || !sample) {
        m_wanted = true;
        return;
    }
    m_running = true;
    m_wanted = false;
    m_summary->setText(tr("Audit in progress…"));
    runAsync(this, [sample, files = m_context.files(), runner = m_context.runner(), workload = static_cast<Workload>(m_workload->currentData().toInt())] {
        ProcessCollector collector(files);
        (void)collector.collect();
        QThread::msleep(1000);
        const auto processes = collector.collect();
        const AdvisorInput scheduling{workload, processes, sample->snapshot, sample->rates, 0, {}};
        return SystemAudit(files, runner).audit({scheduling, sample->findings});
    }, [this](const QList<Recommendation>& list) {
        m_running = false;
        showList(list);
    });
}

void AuditPage::showList(const QList<Recommendation>& list)
{
    m_list = list;
    const QSignalBlocker blocker(m_tree);
    m_tree->clear();
    QMap<AuditArea, QTreeWidgetItem*> areas;
    int applicable = 0;
    for (int i = 0; i < list.size(); ++i) {
        const auto& item = list[i];
        auto*& area = areas[item.area];
        if (!area) {
            area = new QTreeWidgetItem(m_tree, {areaName(item.area)});
            area->setFirstColumnSpanned(true);
            area->setFlags(Qt::ItemIsEnabled);
            area->setExpanded(true);
        }
        auto* row = new QTreeWidgetItem(area, {item.title, item.evidence});
        row->setData(0, Qt::UserRole, i);
        row->setIcon(0, QIcon(tintedIcon(toneIcon(severityTone(item.severity)), toneColor(severityTone(item.severity)), 16, devicePixelRatioF())));
        row->setToolTip(0, severityName(item.severity));
        row->setToolTip(1, item.evidence);
        if (item.applicable()) {
            ++applicable;
            row->setCheckState(0, Qt::Unchecked);
        }
    }
    m_summary->setText(tr("%1 recommendations, %2 of which can be applied here.").arg(list.size()).arg(applicable));
    if (m_tree->topLevelItemCount() > 0) {
        m_tree->setCurrentItem(m_tree->topLevelItem(0)->child(0));
    }
    showDetails();
    updateButton();
}

void AuditPage::showDetails()
{
    const auto* item = m_tree->currentItem();
    const auto index = item ? item->data(0, Qt::UserRole) : QVariant();
    const auto recommendation = index.isValid() ? m_list.value(index.toInt()) : Recommendation{};
    m_title->setText(recommendation.title);
    m_text->setText(recommendation.explanation);
    m_manual->setText(recommendation.manual);
    m_manual->setVisible(!recommendation.manual.isEmpty());
    QList<Row> rows;
    for (const auto& change : recommendation.changes) {
        rows.append({change.target, {change.target, change.previous, change.value, isPersistable(change.target) ? tr("possible") : tr("impossible: its name can change")}});
    }
    for (const auto& task : recommendation.tasks) {
        rows.append({QString::number(task.pid), {tr("Process %1").arg(task.pid), QString(), "%1, nice %2"_s.arg(policyName(task.policy)).arg(task.nice), tr("until the process ends")}});
    }
    m_changes->setVisible(!rows.isEmpty());
    m_changes->setRows(rows);
}

QList<Recommendation> AuditPage::selected() const
{
    QList<Recommendation> result;
    for (QTreeWidgetItemIterator it(m_tree, QTreeWidgetItemIterator::Checked); *it; ++it) {
        result.append(m_list[(*it)->data(0, Qt::UserRole).toInt()]);
    }
    return result;
}

void AuditPage::updateButton()
{
    m_apply->setEnabled(!selected().isEmpty());
}

} // namespace lke
