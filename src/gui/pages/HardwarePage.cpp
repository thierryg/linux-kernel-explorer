#include "gui/pages/HardwarePage.h"

#include <QFileDialog>
#include <QHeaderView>
#include <QLineEdit>
#include <QSaveFile>
#include <QSplitter>
#include <QTreeWidget>

namespace lke {

HardwarePage::HardwarePage(AppContext& context, QWidget* parent)
    : Page(context, tr("Hardware"), tr("Every component that the kernel knows, with its driver and its module."), parent), m_grouping(new CalmComboBox), m_search(new QLineEdit), m_tree(new QTreeWidget), m_title(textLabel({})), m_facts(new FactsView),
      m_module(iconButton("modules"_s, {}, tr("Open the module"))), m_path(iconButton("explorer"_s, {}, tr("Explore in /sys")))
{
    m_grouping->addItem(tr("By component"));
    m_grouping->addItem(tr("By kernel module"));
    m_grouping->setAccessibleName(tr("Grouping"));
    auto* save = iconButton("export"_s, tr("Export"), tr("Saves the complete inventory as Markdown"));
    auto* administrator = new QPushButton(tr("Read the firmware tables"));
    administrator->setToolTip(tr("The memory slots and serial numbers need administrator rights"));
    actions()->addWidget(administrator);
    actions()->addWidget(save);
    auto* row = new QHBoxLayout;
    row->addWidget(m_grouping);
    m_search->setPlaceholderText(tr("Search in the names and properties"));
    m_search->setAccessibleName(tr("Search"));
    m_search->setClearButtonEnabled(true);
    row->addWidget(m_search, 1);
    body()->addLayout(row);
    m_tree->setHeaderLabels({tr("Component"), tr("Driver"), tr("Address")});
    m_tree->header()->resizeSection(0, 430);
    m_tree->header()->resizeSection(1, 120);
    m_tree->setAlternatingRowColors(true);
    m_title->setObjectName("cardTitle"_s);
    auto* card = new Card;
    card->body()->addWidget(m_title);
    auto* links = new QHBoxLayout;
    links->addWidget(m_module);
    links->addWidget(m_path);
    links->addStretch();
    card->body()->addLayout(links);
    card->body()->addWidget(m_facts);
    card->body()->addStretch();
    auto* splitter = new QSplitter;
    splitter->addWidget(m_tree);
    splitter->addWidget(scrollable(card));
    splitter->setSizes({640, 480});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);

    connect(m_grouping, &QComboBox::currentIndexChanged, this, &HardwarePage::fill);
    connect(m_search, &QLineEdit::textChanged, this, &HardwarePage::fill);
    connect(m_tree, &QTreeWidget::currentItemChanged, this, &HardwarePage::showComponent);
    connect(m_module, &QToolButton::clicked, this, [this] { emit m_context.pageRequested("modules"_s, m_module->text()); });
    connect(m_path, &QToolButton::clicked, this, [this] { emit m_context.pageRequested("explorer"_s, m_path->property("path").toString()); });
    connect(administrator, &QPushButton::clicked, this, [this, administrator] {
        m_context.request(this, "inspect.file"_s, {{"path"_s, "/sys/firmware/dmi/tables/DMI"_s}}, [this, administrator](const Result<QJsonValue>& result) {
            if (!result) {
                showError(this, result.error());
                return;
            }
            administrator->setEnabled(false);
            m_components += parse::smbios(QByteArray::fromBase64(result->toString().toLatin1()));
            fill();
        });
    });
    connect(save, &QToolButton::clicked, this, [this] {
        const auto file = QFileDialog::getSaveFileName(this, tr("Export"), "hardware.md"_s, "Markdown (*.md)"_s);
        if (file.isEmpty()) {
            return;
        }
        QSaveFile output(file);
        if (!output.open(QIODevice::WriteOnly) || output.write(hardwareReport(m_components).toUtf8()) < 0 || !output.commit()) {
            showError(this, {ErrorCode::Io, tr("The file could not be written."), output.errorString()});
        }
    });
}

void HardwarePage::setByModule(bool byModule)
{
    m_grouping->setCurrentIndex(byModule ? 1 : 0);
}

void HardwarePage::refresh()
{
    if (m_components.isEmpty()) {
        load();
    }
}

void HardwarePage::load()
{
    runAsync(this, [files = m_context.files()] { return HardwareCollector(files).collect(); }, [this](const QList<HardwareComponent>& components) {
        m_components = components;
        fill();
    });
}

void HardwarePage::fill()
{
    const bool byModule = m_grouping->currentIndex() == 1;
    const auto text = m_search->text();
    const QSignalBlocker blocker(m_tree);
    m_tree->clear();
    QMap<QString, QTreeWidgetItem*> groups;
    for (int i = 0; i < m_components.size(); ++i) {
        const auto& c = m_components[i];
        const auto contains = [&text](const QString& value) { return value.contains(text, Qt::CaseInsensitive); };
        if (!text.isEmpty() && !contains(c.name) && !contains(c.address) && !contains(c.driver) && !contains(c.module) && std::ranges::none_of(c.properties, [&](const auto& p) { return contains(p.value) || contains(p.name); })) {
            continue;
        }
        const auto name = !byModule ? categoryName(c.category) : !c.module.isEmpty() ? c.module : c.driver.isEmpty() ? tr("Without driver") : tr("%1 (built in the kernel)").arg(c.driver);
        // Keeps the order of the categories, and sorts the modules by name.
        const auto key = byModule ? (c.module.isEmpty() ? "~"_s : QString()) + name : "%1"_s.arg(static_cast<int>(c.category), 2, 10, QLatin1Char('0'));
        auto*& group = groups[key];
        if (!group) {
            group = new QTreeWidgetItem({name});
        }
        auto* item = new QTreeWidgetItem(group, {c.name, c.driver, c.address});
        item->setData(0, Qt::UserRole, i);
        item->setToolTip(0, c.name);
    }
    for (auto* group : groups) {
        group->setText(0, "%1 (%2)"_s.arg(group->text(0)).arg(group->childCount()));
        m_tree->addTopLevelItem(group);
        group->setExpanded(!byModule || !text.isEmpty() || groups.size() < 12);
    }
    if (m_tree->topLevelItemCount() > 0) {
        m_tree->setCurrentItem(m_tree->topLevelItem(0)->child(0));
    }
    showComponent();
}

void HardwarePage::showComponent()
{
    const auto* item = m_tree->currentItem();
    const auto index = item ? item->data(0, Qt::UserRole) : QVariant();
    const auto c = index.isValid() ? m_components.value(index.toInt()) : HardwareComponent{};
    m_title->setText(c.name);
    m_module->setText(c.module);
    m_module->setVisible(!c.module.isEmpty());
    m_path->setProperty("path", c.path);
    m_path->setText("sysfs"_s);
    m_path->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
    m_module->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
    m_path->setVisible(!c.path.isEmpty());
    QList<Fact> facts;
    for (const auto& [name, value] : {std::pair{tr("Address"), c.address}, {tr("Driver"), c.driver}, {tr("Module"), c.module}, {"sysfs"_s, c.path}}) {
        if (!value.isEmpty()) {
            facts.append({name, value, Tone::Neutral, {}});
        }
    }
    for (const auto& property : c.properties) {
        facts.append({property.name, property.value, Tone::Neutral, {}});
    }
    m_facts->setFacts(facts);
}

} // namespace lke
