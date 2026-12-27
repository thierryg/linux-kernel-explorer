/// @file DevicesPage.h
#pragma once

#include "collect/Devices.h"
#include "gui/pages/Page.h"

namespace lke {

/// Nodes of /dev, with the driver and the udev rules of each one.
class DevicesPage final : public Page
{
    Q_OBJECT

public:
    explicit DevicesPage(AppContext& context, QWidget* parent = nullptr);
    void open(const QString& argument) override { m_table->select(argument); }

protected:
    void refresh() override;

private:
    void showDevice(const QString& path);

    Table *m_table, *m_rules;
    QLabel* m_title;
    FactsView *m_facts, *m_properties;
    QToolButton* m_module;
    QList<DeviceNode> m_devices;
    QList<UdevRule> m_udev;
};

} // namespace lke
