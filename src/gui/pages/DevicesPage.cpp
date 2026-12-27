#include "gui/pages/DevicesPage.h"

#include <QSplitter>

namespace lke {

DevicesPage::DevicesPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Devices"), tr("Nodes of /dev: the driver behind each one, and the udev rules that configure it."), parent), m_table(new Table({tr("Device"), tr("Type"), tr("Number"), tr("Subsystem"), tr("Driver"), tr("Module"), tr("Owner"), tr("Mode")})),
      m_rules(new Table({tr("Rule"), tr("Applies"), tr("Content")})), m_title(textLabel({})), m_facts(new FactsView), m_properties(new FactsView), m_module(iconButton("modules"_s, tr("Open the module"), tr("Open the module")))
{
    auto* reload = iconButton("refresh"_s, tr("Refresh"), tr("Refresh"));
    actions()->addWidget(reload);
    m_table->setWidths({250, 80, 80, 120, 140, 140, 120});
    m_rules->setWidths({330, 110});
    m_title->setObjectName("cardTitle"_s);
    auto* details = new QWidget;
    auto* column = new QVBoxLayout(details);
    column->setContentsMargins(0, 4, 0, 0);
    auto* row = new QHBoxLayout;
    row->addWidget(m_title, 1);
    row->addWidget(m_module);
    column->addLayout(row);
    auto* tabs = new QTabWidget;
    tabs->addTab(scrollable(m_facts), tr("Driver"));
    tabs->addTab(m_rules, tr("udev rules"));
    tabs->addTab(scrollable(m_properties), tr("udev properties"));
    column->addWidget(tabs, 1);
    auto* splitter = new QSplitter(Qt::Vertical);
    splitter->addWidget(m_table);
    splitter->addWidget(details);
    splitter->setSizes({380, 300});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);
    connect(reload, &QToolButton::clicked, this, &DevicesPage::refresh);
    connect(m_table, &Table::currentChanged, this, &DevicesPage::showDevice);
    connect(m_module, &QToolButton::clicked, this, [this] { emit m_context.pageRequested("modules"_s, m_module->property("module").toString()); });
}

void DevicesPage::refresh()
{
    runAsync(this, [files = m_context.files()] {
        const DeviceCollector collector(files);
        return std::pair{collector.devices(), collector.rules()};
    }, [this](const std::pair<QList<DeviceNode>, QList<UdevRule>>& result) {
        m_devices = result.first;
        m_udev = result.second;
        QList<Row> rows;
        for (const auto& d : m_devices) {
            rows.append({d.path, {d.path, d.block ? tr("block") : tr("character"), Cell("%1:%2"_s.arg(d.major).arg(d.minor), (quint64{d.major} << 32U) + d.minor), d.subsystem, d.driver, d.module, "%1:%2"_s.arg(d.owner, d.group), Cell(QString::number(d.mode & 0777, 8), QVariant(QString::number(d.mode & 0777, 8)))}});
        }
        m_table->setRows(rows);
        if (m_table->currentKey().isEmpty() && !rows.isEmpty()) {
            m_table->view()->selectRow(0);
        }
    });
}

void DevicesPage::showDevice(const QString& path)
{
    const auto device = std::ranges::find(m_devices, path, &DeviceNode::path);
    if (device == m_devices.end()) {
        return;
    }
    m_title->setText(path);
    m_module->setVisible(!device->module.isEmpty());
    m_module->setProperty("module", device->module);
    const auto shown = [](const QString& value) { return value.isEmpty() ? "-"_s : value; };
    m_facts->setFacts({{tr("Driver"), shown(device->driver), Tone::Neutral, {}},
                       {tr("Module"), device->module.isEmpty() ? tr("built in the kernel, or virtual device") : device->module, Tone::Neutral, {}},
                       {tr("Subsystem"), shown(device->subsystem), Tone::Neutral, {}},
                       {tr("Number"), "%1:%2"_s.arg(device->major).arg(device->minor), Tone::Neutral, tr("The major number selects the driver, and the minor number the device.")},
                       {"sysfs"_s, shown(device->systemPath), Tone::Neutral, {}},
                       {tr("Links"), shown(device->links.join(QLatin1Char('\n'))), Tone::Neutral, {}}});
    QList<Fact> properties;
    for (auto it = device->properties.cbegin(); it != device->properties.cend(); ++it) {
        properties.append({it.key(), it.value(), Tone::Neutral, {}});
    }
    m_properties->setFacts(properties);
    runAsync(this, [files = m_context.files(), device = *device, rules = m_udev] { return DeviceCollector(files).matches(device, rules); }, [this, path](const QList<UdevMatch>& matches) {
        if (path != m_table->currentKey()) {
            return;
        }
        QList<Row> rows;
        for (const auto& match : matches) {
            const auto place = "%1:%2"_s.arg(match.rule.file).arg(match.rule.line);
            rows.append({place, {place, match.certain ? tr("yes") : Cell(tr("perhaps"), QVariant(tr("perhaps")), Tone::Neutral, tr("One condition runs a program or depends on the event: only udev can evaluate it.")), match.rule.source}});
        }
        m_rules->setRows(rows);
    });
}

} // namespace lke
