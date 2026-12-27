/// @file ModulesPage.h
#pragma once

#include "gui/pages/Page.h"
#include "gui/widgets/ModuleGraph.h"

class QCheckBox;

namespace lke {

/// Modules of the kernel: parameters, load options, dependencies and their graph.
class ModulesPage final : public Page
{
    Q_OBJECT

public:
    explicit ModulesPage(AppContext& context, QWidget* parent = nullptr);
    void open(const QString& argument) override;
    [[nodiscard]] ModuleGraph* graph() const { return m_graph; }

protected:
    void refresh() override;

private:
    void showModule(const QString& name);
    void load();
    void unload();

    Table *m_table, *m_parameters;
    QLabel* m_title;
    FactsView* m_facts;
    ModuleGraph* m_graph;
    QTabWidget* m_tabs;
    QCheckBox* m_whole;
    QList<KernelModule> m_modules;
    QString m_wanted;
};

} // namespace lke
