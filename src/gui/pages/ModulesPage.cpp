#include "gui/pages/ModulesPage.h"

#include <QCheckBox>
#include <QInputDialog>
#include <QMessageBox>
#include <QSplitter>

namespace lke {

ModulesPage::ModulesPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Modules"), tr("Loaded modules, with their parameters and their dependencies."), parent), m_table(new Table({tr("Module"), tr("Size"), tr("Uses"), tr("Needs"), tr("Used by"), tr("State")})), m_parameters(new Table({tr("Parameter"), tr("Value"), tr("Type"), tr("Can be changed"), tr("Description")})),
      m_title(textLabel({})), m_facts(new FactsView), m_graph(new ModuleGraph), m_tabs(new QTabWidget), m_whole(new QCheckBox(tr("Every module")))
{
    auto* reload = iconButton("refresh"_s, tr("Refresh"), tr("Refresh"));
    auto* add = new QPushButton(tr("Load a module…"));
    actions()->addWidget(add);
    actions()->addWidget(reload);
    m_table->setWidths({190, 90, 60, 230, 230});
    m_parameters->setWidths({220, 130, 90, 120});
    m_title->setObjectName("cardTitle"_s);
    auto* details = new QWidget;
    auto* column = new QVBoxLayout(details);
    column->setContentsMargins(0, 4, 0, 0);
    auto* row = new QHBoxLayout;
    auto* remove = new QPushButton(tr("Unload…"));
    row->addWidget(m_title, 1);
    row->addWidget(remove);
    column->addLayout(row);
    auto* graph = new QWidget;
    auto* graphColumn = new QVBoxLayout(graph);
    graphColumn->setContentsMargins(0, 6, 0, 0);
    graphColumn->addWidget(m_whole);
    graphColumn->addWidget(m_graph, 1);
    graphColumn->addWidget(mutedLabel(tr("An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.")));
    m_tabs->addTab(graph, tr("Dependency graph"));
    m_tabs->addTab(m_parameters, tr("Parameters"));
    m_tabs->addTab(scrollable(m_facts), tr("Information"));
    column->addWidget(m_tabs, 1);
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(m_table);
    splitter->addWidget(details);
    splitter->setSizes({300, 400});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);
    connect(reload, &QToolButton::clicked, this, &ModulesPage::refresh);
    connect(add, &QPushButton::clicked, this, &ModulesPage::load);
    connect(remove, &QPushButton::clicked, this, &ModulesPage::unload);
    connect(m_table, &Table::currentChanged, this, &ModulesPage::showModule);
    connect(m_graph, &ModuleGraph::moduleRequested, this, &ModulesPage::open);
    connect(m_whole, &QCheckBox::toggled, this, [this] { showModule(m_table->currentKey()); });
}

void ModulesPage::open(const QString& argument)
{
    if (argument.isEmpty()) {
        return;
    }
    m_wanted = argument;
    m_wanted.replace(QLatin1Char('-'), QLatin1Char('_'));
    m_table->setSearch({});
    m_table->select(m_wanted);
}

void ModulesPage::refresh()
{
    runAsync(this, [files = m_context.files(), runner = m_context.runner()] { return ModuleCollector(files, runner).loaded(); }, [this](const QList<KernelModule>& modules) {
        m_modules = modules;
        QList<Row> rows;
        for (const auto& m : modules) {
            rows.append({m.name, {m.name, bytesCell(m.size), Cell(QString::number(m.references), m.references), m.dependencies.join(", "_s), m.usedBy.join(", "_s), m.taints.isEmpty() ? m.state : Cell("%1 (%2)"_s.arg(m.state, m.taints), QVariant(m.state), Tone::Warning, tr("O: outside of the kernel tree, P: proprietary, E: not signed"))}});
        }
        m_table->setRows(rows);
        if (!m_wanted.isEmpty()) {
            m_table->select(std::exchange(m_wanted, {}));
        } else if (m_table->currentKey().isEmpty() && !rows.isEmpty()) {
            m_table->view()->selectRow(0);
        }
    });
}

void ModulesPage::showModule(const QString& name)
{
    m_title->setText(name);
    const bool whole = m_whole->isChecked();
    m_graph->setLayout(layoutModules(m_modules, whole ? QString() : name), name);
    runAsync(this, [files = m_context.files(), runner = m_context.runner(), name] { return ModuleCollector(files, runner).details(name); }, [this, name](const ModuleDetails& d) {
        if (name != m_table->currentKey()) {
            return;
        }
        QList<Row> rows;
        for (const auto& p : d.parameters) {
            rows.append({p.name, {p.name, p.value, p.type, p.writable ? tr("while loaded") : tr("at the load"), p.description}});
        }
        m_parameters->setRows(rows);
        QList<Fact> facts;
        for (const auto& [label, value] : {std::pair{tr("Description"), d.description}, {tr("File"), d.file}, {tr("Version"), d.version}, {tr("License"), d.license}, {tr("Author"), d.author}, {tr("Signed by"), d.signer}, {tr("Needs"), d.dependencies.join(", "_s)}, {tr("Firmware"), d.firmware.join(QLatin1Char('\n'))},
                                           {tr("Load options"), d.configuration.join(QLatin1Char('\n'))}, {tr("Devices"), d.aliases.mid(0, 20).join(QLatin1Char('\n'))}}) {
            if (!value.isEmpty()) {
                facts.append({label, value, Tone::Neutral, {}});
            }
        }
        m_facts->setFacts(facts);
    });
}

void ModulesPage::load()
{
    const auto text = QInputDialog::getText(this, tr("Load a module"), tr("Name of the module, then its parameters if necessary:"));
    auto words = text::words(text);
    if (words.isEmpty()) {
        return;
    }
    const auto name = words.takeFirst();
    m_context.request(this, "module.load"_s, {{"name"_s, name}, {"parameters"_s, QJsonArray::fromStringList(words)}}, [this, name](const Result<QJsonValue>& result) {
        if (!result) {
            showError(this, result.error());
            return;
        }
        m_wanted = name;
        refresh();
    });
}

void ModulesPage::unload()
{
    const auto name = m_table->currentKey();
    const auto module = std::ranges::find(m_modules, name, &KernelModule::name);
    if (module == m_modules.end()) {
        return;
    }
    if (module->references > 0) {
        showError(this, {ErrorCode::Conflict, tr("%1 is in use, so the kernel would refuse.").arg(name), module->usedBy.join(", "_s)});
        return;
    }
    if (QMessageBox::warning(this, tr("Unload a module"), tr("The devices driven by %1 will stop working until the module is loaded again.").arg(name), QMessageBox::Ok | QMessageBox::Cancel, QMessageBox::Cancel) != QMessageBox::Ok) {
        return;
    }
    m_context.request(this, "module.unload"_s, {{"name"_s, name}}, [this](const Result<QJsonValue>& result) {
        if (!result) {
            showError(this, result.error());
        }
        refresh();
    });
}

} // namespace lke
