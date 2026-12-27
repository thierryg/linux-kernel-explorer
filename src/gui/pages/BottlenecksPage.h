/// @file BottlenecksPage.h
#pragma once

#include "analyze/Benchmarks.h"
#include "gui/pages/Page.h"

#include <QProgressBar>

namespace lke {

/// Live bottlenecks, readiness of the machine for a use, and measurements.
class BottlenecksPage final : public Page
{
    Q_OBJECT

public:
    explicit BottlenecksPage(AppContext& context, QWidget* parent = nullptr);
    ~BottlenecksPage() override;

protected:
    void update(const Sample& sample) override;
    void refresh() override { checkReadiness(); }

private:
    void checkReadiness();
    void measure();

    Badge* m_limit;
    QVBoxLayout* m_findings;
    QStringList m_shown;
    Table *m_usage, *m_checks;
    QComboBox* m_workload;
    QLabel* m_score;
    QList<ReadinessCheck> m_readiness;
    FactsView* m_results;
    QProgressBar* m_progress;
    QPushButton* m_measure;
    std::shared_ptr<std::atomic_bool> m_cancelled{std::make_shared<std::atomic_bool>(false)};
};

} // namespace lke
