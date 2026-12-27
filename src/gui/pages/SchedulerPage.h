/// @file SchedulerPage.h
#pragma once

#include "analyze/SchedulerBenchmark.h"
#include "gui/pages/Page.h"

#include <QProgressBar>

class QLineEdit;

namespace lke {

/// State of the scheduler, advice for a game or a real-time task, and comparison of the
/// process and I/O schedulers on this hardware.
class SchedulerPage final : public Page
{
    Q_OBJECT

public:
    explicit SchedulerPage(AppContext& context, QWidget* parent = nullptr);
    ~SchedulerPage() override;

protected:
    void update(const Sample& sample) override;
    void refresh() override;

private:
    [[nodiscard]] QWidget* createState();
    [[nodiscard]] QWidget* createAdvice();
    /// One comparison tab. `io` compares the I/O schedulers.
    [[nodiscard]] QWidget* createComparison(bool io);
    void advise();
    void compare(bool io);

    struct Comparison
    {
        QComboBox* workload;
        QLineEdit* directory;
        QPushButton *start, *apply;
        QProgressBar* progress;
        Table* table;
        QLabel* conclusion;
        QList<TuningChange> best;
    };

    FactsView *m_summary, *m_settings;
    Table *m_queues, *m_interrupts, *m_advice;
    QComboBox *m_workload, *m_focus;
    QLabel* m_adviceText;
    QPushButton* m_adviceApply;
    QList<SchedulerAdvice> m_list;
    Comparison m_comparisons[2]{};
    std::shared_ptr<ProcessCollector> m_collector, m_threads;
    std::shared_ptr<std::atomic_bool> m_cancelled{std::make_shared<std::atomic_bool>(false)};
    bool m_busy{false}, m_comparing{false};
};

} // namespace lke
