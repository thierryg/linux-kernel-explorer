#include "gui/pages/TuningPage.h"

#include "collect/PseudoFiles.h"

#include <QLineEdit>
#include <QRegularExpression>
#include <QSplitter>

namespace lke {
namespace {

struct Attribute { QString value; QStringList choices; };

/// Settings that are not sysctl parameters: frequency, disks, huge pages and interrupts.
QMap<QString, Attribute> readAttributes(const IFileSystem& files)
{
    QMap<QString, Attribute> result;
    const auto add = [&](const QString& path, const QStringList& choices = {}) {
        const auto content = files.text(path);
        if (content.isEmpty()) {
            return;
        }
        auto list = choices;
        if (list.isEmpty() && (content.contains(QLatin1Char('[')) || content.contains(QLatin1Char('(')))) {
            list = text::words(QString(content).remove(QRegularExpression("[\\[\\]()]"_s)));
        }
        result.insert(path, {selectedValue(content), list});
    };
    const auto cpus = "/sys/devices/system/cpu/"_s;
    for (const auto& cpu : files.list(cpus).filter(QRegularExpression("^cpu\\d+$"_s))) {
        const auto directory = cpus + cpu + "/cpufreq/"_s;
        add(directory + "scaling_governor"_s, text::words(files.text(directory + "scaling_available_governors"_s)));
        add(directory + "energy_performance_preference"_s, text::words(files.text(directory + "energy_performance_available_preferences"_s)));
        add(directory + "scaling_min_freq"_s);
        add(directory + "scaling_max_freq"_s);
    }
    add(cpus + "intel_pstate/no_turbo"_s, {"0"_s, "1"_s});
    add(cpus + "cpufreq/boost"_s, {"0"_s, "1"_s});
    add(cpus + "smt/control"_s, {"on"_s, "off"_s});
    for (const auto& disk : files.list("/sys/block"_s)) {
        if (isPhysicalDisk(files, disk)) {
            for (const auto& name : {"scheduler"_s, "read_ahead_kb"_s, "nr_requests"_s, "rq_affinity"_s, "nomerges"_s, "wbt_lat_usec"_s}) {
                add("/sys/block/%1/queue/%2"_s.arg(disk, name));
            }
        }
    }
    for (const auto& name : {"enabled"_s, "defrag"_s}) {
        add("/sys/kernel/mm/transparent_hugepage/"_s + name);
    }
    for (const auto& name : {"ksm/run"_s, "ksm/pages_to_scan"_s, "ksm/sleep_millisecs"_s, "lru_gen/enabled"_s, "lru_gen/min_ttl_ms"_s}) {
        add("/sys/kernel/mm/"_s + name);
    }
    for (const auto& irq : files.list("/proc/irq"_s)) {
        add("/proc/irq/%1/smp_affinity_list"_s.arg(irq));
    }
    return result;
}

} // namespace

TuningPage::TuningPage(AppContext& context, QWidget* parent) : Page(context, tr("Tuning"), tr("Changes the behavior of the kernel. Each change is checked, recorded and reversible."), parent)
{
    auto* tabs = new QTabWidget;
    tabs->addTab(createParameters(), tr("Parameters"));
    tabs->addTab(createProfiles(), tr("Profiles"));
    tabs->addTab(createHistory(), tr("History"));
    body()->addWidget(tabs, 1);
    connect(tabs, &QTabWidget::currentChanged, this, [this](int index) {
        if (index == 2) {
            loadHistory();
        }
    });
    connect(&context, &AppContext::settingsChanged, this, &TuningPage::loadParameters);
}

QWidget* TuningPage::createParameters()
{
    m_parameters = new Table({tr("Parameter"), tr("Value"), tr("Default"), tr("Group"), tr("Summary")});
    m_parameters->setWidths({250, 110, 90, 80});
    m_name = textLabel({});
    m_name->setObjectName("cardTitle"_s);
    m_name->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_help = textLabel({});
    m_facts = new FactsView;
    m_value = new QLineEdit;
    m_value->setAccessibleName(tr("New value"));
    m_choice = new CalmComboBox;
    m_choice->setAccessibleName(tr("New value"));
    m_problem = textLabel({});
    m_problem->setObjectName("errorText"_s);
    m_problem->hide();
    m_add = new QPushButton(tr("Add to the changes"));
    auto* card = new Card;
    for (auto* widget : QList<QWidget*>{m_name, m_help, m_facts, m_value, m_choice, m_problem}) {
        card->body()->addWidget(widget);
    }
    card->body()->addWidget(m_add, 0, Qt::AlignLeft);
    card->body()->addStretch();

    m_staging = new Table({tr("Setting"), tr("Current"), tr("New")}, nullptr, false);
    m_staging->setWidths({330, 130});
    m_apply = primaryButton(tr("Apply…"));
    auto* remove = new QPushButton(tr("Remove"));
    auto* staging = new Card(tr("Changes to apply"));
    staging->body()->addWidget(m_staging, 1);
    auto* row = new QHBoxLayout;
    row->addWidget(remove);
    row->addStretch();
    row->addWidget(m_apply);
    staging->body()->addLayout(row);

    auto* top = new QSplitter;
    top->addWidget(m_parameters);
    top->addWidget(scrollable(card));
    top->setSizes({760, 380});
    top->setChildrenCollapsible(false);
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(top);
    splitter->addWidget(staging);
    splitter->setSizes({470, 190});
    splitter->setChildrenCollapsible(false);

    connect(m_parameters, &Table::currentChanged, this, &TuningPage::showParameter);
    connect(m_add, &QPushButton::clicked, this, [this] {
        const auto status = stage(m_parameters->currentKey(), m_choice->isVisibleTo(m_choice->parentWidget()) ? m_choice->currentData().toString() : m_value->text());
        m_problem->setText(status ? QString() : status.error().message);
        m_problem->setVisible(!status);
    });
    connect(m_value, &QLineEdit::returnPressed, m_add, &QPushButton::click);
    connect(remove, &QPushButton::clicked, this, [this] {
        m_staged.remove(m_staging->currentKey());
        showStaged();
    });
    connect(m_apply, &QPushButton::clicked, this, [this] {
        AuditPlan plan;
        for (auto it = m_staged.cbegin(); it != m_staged.cend(); ++it) {
            (isPersistable(it.key()) ? plan.persistent : plan.temporary).append({it.key(), it.value()});
        }
        confirmAndApply(m_context, this, plan, "configurator"_s, [this] {
            m_staged.clear();
            showStaged();
        });
    });
    showStaged();
    return splitter;
}

QWidget* TuningPage::createProfiles()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    column->addWidget(textLabel(tr("A profile is a starting point for one use. Only the values that differ from the present ones are listed.")));
    m_profiles = new CalmComboBox;
    m_profiles->setAccessibleName(tr("Profile"));
    for (const auto& profile : SysctlCatalog::builtIn().profiles()) {
        m_profiles->addItem(profile.name);
    }
    column->addWidget(m_profiles, 0, Qt::AlignLeft);
    auto* description = mutedLabel({});
    column->addWidget(description);
    m_profileChanges = new Table({tr("Parameter"), tr("Current"), tr("Proposed"), tr("Reason")}, nullptr, false);
    m_profileChanges->setWidths({320, 120, 120});
    column->addWidget(m_profileChanges, 1);
    auto* add = primaryButton(tr("Add to the changes"));
    column->addWidget(add, 0, Qt::AlignRight);
    const auto show = [this, description] {
        const auto profile = SysctlCatalog::builtIn().profiles().value(m_profiles->currentIndex());
        description->setText(profile.description);
        QList<Row> rows;
        for (const auto& change : profileDifferences(profile, *m_context.files())) {
            const auto* parameter = SysctlCatalog::builtIn().find(change.target);
            rows.append({change.target, {change.target, change.previous, change.value, Cell(parameter ? parameter->summary : QString(), QVariant(QString()), Tone::Neutral, parameter ? parameter->details : QString())}});
        }
        m_profileChanges->setRows(rows);
    };
    connect(m_profiles, &QComboBox::currentIndexChanged, this, show);
    connect(&m_context, &AppContext::settingsChanged, this, show);
    show();
    connect(add, &QPushButton::clicked, this, [this] {
        for (const auto& change : profileDifferences(SysctlCatalog::builtIn().profiles().value(m_profiles->currentIndex()), *m_context.files())) {
            if (const auto status = stage(change.target, change.value); !status) {
                showError(this, status.error());
            }
        }
        emit m_context.messageRequested(tr("The profile was added to the changes. Nothing is applied yet."));
    });
    return page;
}

QWidget* TuningPage::createHistory()
{
    auto* page = new QWidget;
    auto* column = new QVBoxLayout(page);
    m_history = new Table({tr("Date"), tr("State"), tr("Reason"), tr("Changes")});
    m_history->setWidths({170, 160, 200});
    column->addWidget(m_history, 1);
    auto* undo = new QPushButton(tr("Undo this change"));
    column->addWidget(undo, 0, Qt::AlignRight);
    connect(undo, &QPushButton::clicked, this, [this] {
        if (const auto id = m_history->currentKey(); !id.isEmpty()) {
            m_context.rollback(this, id, [this](const Status& status) {
                if (!status) {
                    showError(this, status.error());
                }
                loadHistory();
            });
        }
    });
    return page;
}

void TuningPage::refresh()
{
    loadParameters();
}

void TuningPage::loadParameters()
{
    runAsync(this, [files = m_context.files()] { return std::pair{readSysctls(*files), readAttributes(*files)}; }, [this](const std::pair<QList<SysctlValue>, QMap<QString, Attribute>>& result) {
        m_values.clear();
        QList<Row> rows;
        const auto& catalog = SysctlCatalog::builtIn();
        for (const auto& item : result.first) {
            m_values.insert(item.key, item.value);
            const auto* parameter = catalog.find(item.key);
            const bool changed = parameter && !parameter->defaultValue.isEmpty() && !sameValue(parameter->defaultValue, item.value);
            rows.append({item.key, {item.key, Cell(item.readable ? item.value.simplified() : tr("(administrator)"), item.value.contains(QRegularExpression("^-?\\d+$"_s)) ? QVariant(item.value.toLongLong()) : QVariant(item.value), changed ? Tone::Warning : Tone::Neutral), parameter ? parameter->defaultValue : QString(),
                                    parameter ? parameter->group : QString(), parameter ? parameter->summary : QString()}});
        }
        for (auto it = result.second.cbegin(); it != result.second.cend(); ++it) {
            m_values.insert(it.key(), it->value);
            const auto group = it.key().contains("/queue/"_s) ? tr("Disk") : it.key().startsWith("/proc/irq"_s) ? tr("Interrupt") : it.key().contains("/cpu"_s) ? tr("Processor") : tr("Memory");
            rows.append({it.key(), {it.key(), it->value, QString(), group, PseudoFileExplorer(m_context.files()).help(it.key())}});
        }
        // The explained parameters first.
        std::ranges::stable_partition(rows, [](const Row& row) { return !row.cells.last().text.isEmpty(); });
        m_parameters->setRows(rows);
        if (m_parameters->currentKey().isEmpty() && !m_parameters->property("wanted").toString().isEmpty()) {
            m_parameters->select(m_parameters->property("wanted").toString());
        }
        if (m_parameters->currentKey().isEmpty()) {
            m_parameters->view()->selectRow(0);
        }
        showStaged();
    });
}

void TuningPage::open(const QString& argument)
{
    m_parameters->setProperty("wanted", argument);
    m_parameters->setSearch(argument);
    m_parameters->select(argument);
}

void TuningPage::showParameter(const QString& target)
{
    const auto* parameter = SysctlCatalog::builtIn().find(target);
    m_name->setText(target);
    m_problem->hide();
    m_add->setEnabled(!target.isEmpty() && !isForbidden(target));
    QList<Fact> facts{{tr("Current value"), m_values.value(target).simplified(), Tone::Neutral, {}}};
    QStringList choices, labels;
    if (parameter) {
        m_help->setText(parameter->summary + ".\n\n"_s + parameter->details);
        if (!parameter->defaultValue.isEmpty()) {
            facts.append({tr("Usual default"), "%1 %2"_s.arg(parameter->defaultValue, parameter->unit), Tone::Neutral, {}});
        }
        if (parameter->minimum && parameter->maximum) {
            facts.append({tr("Range"), "%1 – %2"_s.arg(*parameter->minimum).arg(*parameter->maximum), Tone::Neutral, {}});
        }
        facts.append({tr("Risk"), parameter->risk == Risk::High ? tr("High") : parameter->risk == Risk::Medium ? tr("Medium") : tr("Low"), parameter->risk == Risk::High ? Tone::Bad : parameter->risk == Risk::Medium ? Tone::Warning : Tone::Good, {}});
        if (parameter->irreversible) {
            facts.append({tr("Attention"), tr("Cannot be undone before a reboot"), Tone::Bad, {}});
        }
        choices = parameter->type == ValueType::Boolean ? QStringList{"0"_s, "1"_s} : parameter->choices;
        labels = parameter->type == ValueType::Boolean ? QStringList{tr("disabled"), tr("enabled")} : parameter->choiceLabels;
    } else {
        const auto path = tunablePath(target);
        m_help->setText(path ? PseudoFileExplorer(m_context.files()).help(*path) : QString());
        if (target.startsWith(QLatin1Char('/'))) {
            choices = readAttributes(*m_context.files()).value(target).choices;
        }
    }
    if (isForbidden(target)) {
        facts.append({tr("Protected"), tr("This program never changes this parameter"), Tone::Warning, {}});
    }
    m_facts->setFacts(facts);
    m_choice->clear();
    for (int i = 0; i < choices.size(); ++i) {
        const auto label = labels.value(i);
        m_choice->addItem(label.isEmpty() ? choices[i] : "%1: %2"_s.arg(choices[i], label), choices[i]);
    }
    const auto wanted = m_staged.value(target, m_values.value(target));
    m_choice->setCurrentIndex(std::max(0, m_choice->findData(wanted)));
    m_choice->setVisible(!choices.isEmpty());
    m_value->setVisible(choices.isEmpty());
    m_value->setText(wanted.simplified());
}

Status TuningPage::stage(const QString& target, const QString& value)
{
    const auto path = tunablePath(target);
    if (!path) {
        return std::unexpected(path.error());
    }
    if (const auto status = SysctlCatalog::builtIn().validate(target, value); !status) {
        return status;
    }
    if (sameValue(selectedValue(m_context.files()->text(*path)), value)) {
        m_staged.remove(target); // Back to the present value: nothing to do.
    } else {
        m_staged.insert(target, value);
    }
    showStaged();
    return {};
}

void TuningPage::showStaged()
{
    QList<Row> rows;
    for (auto it = m_staged.cbegin(); it != m_staged.cend(); ++it) {
        const auto path = tunablePath(it.key());
        rows.append({it.key(), {it.key(), path ? selectedValue(m_context.files()->text(*path)).simplified() : QString(), it.value()}});
    }
    m_staging->setRows(rows);
    m_apply->setEnabled(!rows.isEmpty());
}

void TuningPage::loadHistory()
{
    m_context.request(this, "tuning.history"_s, {}, [this](const Result<QJsonValue>& result) {
        setNotice(result ? QString() : result.error().message);
        QList<Row> rows;
        for (const auto& value : result.value_or(QJsonValue()).toArray()) {
            const auto t = transactionFromJson(value.toObject());
            QStringList changes;
            for (const auto& change : t.changes) {
                changes.append("%1: %2 → %3"_s.arg(change.target, change.previous.simplified(), change.value));
            }
            rows.append({t.id, {Cell(QLocale().toString(t.time.toLocalTime(), QLocale::ShortFormat), t.time), t.rolledBack ? tr("undone") : t.persistent ? tr("kept after a reboot") : tr("until the next reboot"), t.reason, changes.join("; "_s)}});
        }
        m_history->setRows(rows);
    });
}

} // namespace lke
