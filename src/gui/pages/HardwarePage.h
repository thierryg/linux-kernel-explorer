/// @file HardwarePage.h
#pragma once

#include "collect/Hardware.h"
#include "gui/pages/Page.h"

class QLineEdit;
class QTreeWidget;

namespace lke {

/// Complete inventory, grouped by component or by kernel module.
class HardwarePage final : public Page
{
    Q_OBJECT

public:
    explicit HardwarePage(AppContext& context, QWidget* parent = nullptr);
    void setByModule(bool byModule);

protected:
    void refresh() override;

private:
    void load();
    void fill();
    void showComponent();

    QComboBox* m_grouping;
    QLineEdit* m_search;
    QTreeWidget* m_tree;
    QLabel* m_title;
    FactsView* m_facts;
    QToolButton *m_module, *m_path;
    QList<HardwareComponent> m_components;
};

} // namespace lke
