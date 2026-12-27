/// @file MemoryPage.h
#pragma once

#include "collect/ProcessMemory.h"
#include "gui/pages/Page.h"
#include "gui/widgets/Chart.h"

namespace lke {

/// Physical memory, allocators, MMU and comparison of the processes.
class MemoryPage final : public Page
{
    Q_OBJECT

public:
    explicit MemoryPage(AppContext& context, QWidget* parent = nullptr);

protected:
    void update(const Sample& sample) override;

private:
    void loadProcesses();
    void loadSlab();

    Bars* m_use;
    FactsView *m_virtual, *m_mmu, *m_activity;
    Table *m_zones, *m_processes, *m_slab;
    QLabel* m_total;
    QPushButton* m_slabButton;
};

} // namespace lke
