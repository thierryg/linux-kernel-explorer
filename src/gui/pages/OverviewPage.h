/// @file OverviewPage.h
#pragma once

#include "gui/pages/Page.h"
#include "gui/widgets/KernelMap.h"

namespace lke {

/// Synthesis: identity, main figures and the clickable map of the kernel.
class OverviewPage final : public Page
{
    Q_OBJECT

public:
    explicit OverviewPage(AppContext& context, QWidget* parent = nullptr);
    void open(const QString& argument) override;

protected:
    void update(const Sample& sample) override;

private:
    void showBrick(int index);

    KernelMap* m_map;
    QList<BrickReport> m_reports;
    Tile *m_cpu, *m_memory, *m_disk, *m_gpu, *m_switches, *m_health;
    QLabel *m_identity, *m_title, *m_description, *m_sources;
    FactsView* m_facts;
    QWidget* m_links;
    bool m_busy{false};
};

} // namespace lke
