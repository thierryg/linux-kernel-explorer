/// @file ProcessesPage.h
#pragma once

#include "collect/ProcessMemory.h"
#include "gui/pages/Page.h"

class QCheckBox;
class QLineEdit;

namespace lke {

/// Processes as top shows them, and the memory of one of them as pmap and smem do.
class ProcessesPage final : public Page
{
    Q_OBJECT

public:
    explicit ProcessesPage(AppContext& context, QWidget* parent = nullptr);
    void open(const QString& argument) override; ///< A PID.
    [[nodiscard]] int currentPid() const { return m_pid; }

protected:
    void update(const Sample& sample) override;

private:
    void showProcess(int pid);
    void showReport(const Result<ProcessMemoryReport>& report);
    void showRegion(const QString& key);
    void translate();
    [[nodiscard]] const ProcessInfo* current() const;

    Table *m_processes, *m_regions, *m_threads;
    QCheckBox* m_kernel;
    QLabel *m_title, *m_region;
    FactsView *m_totals, *m_scheduling, *m_mmu;
    QLineEdit* m_address;
    QTabWidget* m_tabs;
    QPushButton* m_elevate;
    std::shared_ptr<ProcessCollector> m_collector;
    QList<ProcessInfo> m_list;
    ProcessMemoryReport m_report;
    int m_pid{0};
    bool m_busy{false};
};

/// Changes the policy, the priority and the processors of a process.
void editScheduling(AppContext& context, QWidget* parent, const ProcessInfo& process);

} // namespace lke
