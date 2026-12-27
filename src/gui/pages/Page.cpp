#include "gui/pages/Page.h"

#include "gui/Theme.h"

#include <QCheckBox>
#include <QDialog>
#include <QDialogButtonBox>
#include <QFontDatabase>
#include <QPlainTextEdit>

namespace lke {

Page::Page(AppContext& context, const QString& title, const QString& description, QWidget* parent)
    : QWidget(parent), m_context(context), m_body(new QVBoxLayout(this)), m_actions(new QHBoxLayout), m_notice(textLabel({}))
{
    setObjectName("pageContent"_s);
    m_body->setContentsMargins(24, 18, 24, 18);
    m_body->setSpacing(12);
    auto* head = new QHBoxLayout;
    auto* texts = new QVBoxLayout;
    texts->setSpacing(2);
    auto* heading = textLabel(title);
    heading->setObjectName("pageTitle"_s);
    texts->addWidget(heading);
    texts->addWidget(mutedLabel(description));
    head->addLayout(texts, 1);
    head->addLayout(m_actions);
    m_body->addLayout(head);
    m_notice->setObjectName("banner"_s);
    m_notice->setContentsMargins(12, 8, 12, 8);
    m_notice->hide();
    m_body->addWidget(m_notice);
    connect(&context.monitor(), &Monitor::sampled, this, [this](const SamplePtr& sample) {
        if (isVisible()) {
            update(*sample);
        }
    });
}

void Page::showEvent(QShowEvent* event)
{
    QWidget::showEvent(event);
    refresh();
    if (const auto sample = m_context.monitor().last()) {
        update(*sample);
    }
}

void Page::setNotice(const QString& text)
{
    m_notice->setText(text);
    m_notice->setVisible(!text.isEmpty());
}

FactsView::FactsView(QWidget* parent) : QWidget(parent), m_grid(new QGridLayout(this))
{
    m_grid->setContentsMargins(0, 0, 0, 0);
    m_grid->setHorizontalSpacing(8);
    m_grid->setVerticalSpacing(5);
    m_grid->setColumnStretch(2, 1);
}

void FactsView::setFacts(const QList<Fact>& facts)
{
    // The live values change every second: the labels are reused when the names are the same.
    const bool same = facts.size() == m_facts.size() && std::equal(facts.cbegin(), facts.cend(), m_facts.cbegin(), [](const Fact& a, const Fact& b) { return a.name == b.name && a.tone == b.tone; });
    m_facts = facts;
    if (same) {
        for (int row = 0; row < facts.size(); ++row) {
            qobject_cast<QLabel*>(m_grid->itemAtPosition(row, 2)->widget())->setText(facts[row].value.isEmpty() ? "-"_s : facts[row].value);
        }
        return;
    }
    clearLayout(m_grid);
    const bool marked = std::ranges::any_of(facts, [](const Fact& fact) { return fact.tone != Tone::Neutral; });
    for (int row = 0; row < facts.size(); ++row) {
        const auto& fact = facts[row];
        auto* icon = new QLabel;
        icon->setFixedWidth(marked ? 14 : 0);
        if (fact.tone != Tone::Neutral) {
            icon->setPixmap(tintedIcon(toneIcon(fact.tone), toneColor(fact.tone), 14, devicePixelRatioF()));
        }
        auto* name = mutedLabel(fact.name);
        name->setMinimumWidth(130);
        name->setMaximumWidth(220);
        auto* value = textLabel(fact.value.isEmpty() ? "-"_s : fact.value);
        value->setTextInteractionFlags(Qt::TextSelectableByMouse);
        name->setToolTip(fact.help);
        value->setToolTip(fact.help);
        m_grid->addWidget(icon, row, 0, Qt::AlignTop);
        m_grid->addWidget(name, row, 1, Qt::AlignTop);
        m_grid->addWidget(value, row, 2, Qt::AlignTop);
    }
    m_grid->setRowStretch(static_cast<int>(facts.size()), 1);
}

Tile::Tile(const QString& caption, bool sentence, QWidget* parent) : QFrame(parent), m_value(new QLabel("-"_s)), m_detail(new Badge)
{
    setObjectName("card"_s);
    auto* layout = new QVBoxLayout(this);
    layout->setContentsMargins(14, 10, 14, 10);
    layout->setSpacing(2);
    layout->addWidget(mutedLabel(caption));
    m_value->setObjectName(sentence ? "figureText"_s : "figure"_s);
    m_value->setWordWrap(sentence);
    layout->addWidget(m_value);
    layout->addWidget(m_detail);
}

void Tile::set(const QString& value, const QString& detail, Tone tone)
{
    m_value->setText(value);
    m_detail->set(tone == Tone::Neutral ? QString() : toneIcon(tone), detail, toneColor(tone));
}

Tone severityTone(Severity severity)
{
    return severity == Severity::Critical ? Tone::Bad : severity == Severity::Warning ? Tone::Warning : Tone::Neutral;
}

QString severityName(Severity severity)
{
    return severity == Severity::Critical ? QObject::tr("Critical") : severity == Severity::Warning ? QObject::tr("Warning") : QObject::tr("Information");
}

QPlainTextEdit* textView(QWidget* parent)
{
    auto* view = new QPlainTextEdit(parent);
    view->setReadOnly(true);
    view->setLineWrapMode(QPlainTextEdit::NoWrap);
    view->setFont(QFontDatabase::systemFont(QFontDatabase::FixedFont));
    return view;
}

QWidget* scrollable(QWidget* content)
{
    auto* area = new QScrollArea;
    content->setObjectName("pageContent"_s);
    area->setWidgetResizable(true);
    area->setWidget(content);
    return area;
}

QComboBox* workloadBox(QWidget* parent)
{
    auto* box = new CalmComboBox(parent);
    box->setAccessibleName(QObject::tr("Use of the computer"));
    for (const auto workload : {Workload::Gaming, Workload::LowLatency, Workload::RealTime, Workload::Server}) {
        box->addItem(workloadName(workload), static_cast<int>(workload));
    }
    return box;
}

void confirmAndApply(AppContext& context, QWidget* parent, const AuditPlan& plan, const QString& reason, const std::function<void()>& done)
{
    const auto changes = plan.persistent + plan.temporary;
    if (changes.isEmpty() && plan.tasks.isEmpty()) {
        return;
    }
    QDialog dialog(parent);
    dialog.setObjectName("applyDialog"_s);
    dialog.setWindowTitle(QObject::tr("Apply the settings"));
    auto* layout = new QVBoxLayout(&dialog);
    layout->addWidget(textLabel(QObject::tr("The changes are applied together, verified and recorded. They can be undone in the history.")));
    QList<Row> rows;
    bool irreversible = false;
    for (const auto& change : changes) {
        const auto* parameter = SysctlCatalog::builtIn().find(change.target);
        const auto risk = parameter ? parameter->risk : Risk::Low;
        irreversible |= parameter && parameter->irreversible;
        const auto path = tunablePath(change.target);
        rows.append({change.target, {change.target, path ? selectedValue(context.files()->text(*path)) : QString(), change.value,
                                     Cell(risk == Risk::High ? QObject::tr("High") : risk == Risk::Medium ? QObject::tr("Medium") : QObject::tr("Low"), static_cast<int>(risk), risk == Risk::High ? Tone::Bad : risk == Risk::Medium ? Tone::Warning : Tone::Neutral),
                                     isPersistable(change.target) ? QObject::tr("yes") : QObject::tr("no: its name can change")}});
    }
    for (const auto& task : plan.tasks) {
        const auto process = context.files()->text("/proc/%1/comm"_s.arg(task.pid));
        rows.append({"pid %1"_s.arg(task.pid), {"%1 (%2)"_s.arg(process).arg(task.pid), QString(), "%1 nice %2 prio %3 CPU %4"_s.arg(policyName(task.policy)).arg(task.nice).arg(task.priority).arg(task.affinity.isEmpty() ? "-"_s : text::formatCpuList(task.affinity)),
                                               Cell(QObject::tr("Medium"), 1, Tone::Warning), QObject::tr("no: ends with the process")}});
    }
    auto* table = new Table({QObject::tr("Setting"), QObject::tr("Current"), QObject::tr("New"), QObject::tr("Risk"), QObject::tr("Can be kept")}, nullptr, false);
    table->setRows(rows);
    table->setWidths({360, 120, 170, 80});
    layout->addWidget(table, 1);
    if (irreversible) {
        layout->addWidget(textLabel(QObject::tr("Attention: one of these settings cannot be undone before the next reboot.")));
    }
    auto* keep = new QCheckBox(QObject::tr("Keep these settings after a reboot"));
    keep->setObjectName("persistent"_s);
    keep->setEnabled(!plan.persistent.isEmpty());
    keep->setToolTip(QObject::tr("Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first."));
    layout->addWidget(keep);
    auto* buttons = new QDialogButtonBox(QDialogButtonBox::Cancel);
    auto* apply = primaryButton(QObject::tr("Apply"));
    buttons->addButton(apply, QDialogButtonBox::AcceptRole);
    QObject::connect(buttons, &QDialogButtonBox::accepted, &dialog, &QDialog::accept);
    QObject::connect(buttons, &QDialogButtonBox::rejected, &dialog, &QDialog::reject);
    layout->addWidget(buttons);
    dialog.resize(900, 420);
    if (dialog.exec() != QDialog::Accepted) {
        return;
    }

    // One step after the other: a refusal of the user stops the rest.
    using Step = std::function<void(std::function<void(Status)>)>;
    auto steps = std::make_shared<QList<Step>>();
    const bool persistent = keep->isChecked();
    const QPointer<QWidget> owner(parent);
    if (persistent) {
        steps->append([&context, owner, list = plan.persistent, reason](auto next) { context.apply(owner, list, true, reason, next); });
    }
    if (const auto rest = persistent ? plan.temporary : changes; !rest.isEmpty()) {
        steps->append([&context, owner, rest, reason](auto next) { context.apply(owner, rest, false, reason, next); });
    }
    for (const auto& task : plan.tasks) {
        steps->append([&context, owner, task](auto next) { context.schedule(owner, task, next); });
    }
    auto run = std::make_shared<std::function<void()>>();
    *run = [steps, run, owner, done, &context] {
        if (steps->isEmpty()) {
            emit context.messageRequested(QObject::tr("The settings were applied."));
            if (done) {
                done();
            }
            QTimer::singleShot(0, [run] { *run = {}; }); // Breaks the reference cycle.
            return;
        }
        steps->takeFirst()([run, owner](const Status& status) {
            if (status) {
                (*run)();
                return;
            }
            if (owner) {
                showError(owner, status.error());
            }
            QTimer::singleShot(0, [run] { *run = {}; });
        });
    };
    (*run)();
}

} // namespace lke
