/// @file PerformancePage.h
#pragma once

#include "gui/pages/Page.h"
#include "gui/widgets/Chart.h"

namespace lke {

/// Live curves, and the recorded history of the last week.
class PerformancePage final : public Page
{
    Q_OBJECT

public:
    explicit PerformancePage(AppContext& context, QWidget* parent = nullptr);
    /// Database read by the history tab.
    [[nodiscard]] static QString historyFile();

protected:
    void update(const Sample& sample) override;

private:
    struct Series { Chart* chart; std::function<QList<double>(const Sample&)> values; };
    void loadHistory();

    QList<Series> m_live;
    QList<std::pair<Chart*, std::function<QList<double>(const HistoryPoint&)>>> m_history;
    Bars *m_processors, *m_sensors;
    QComboBox* m_period;
    QDateTime m_last;
};

} // namespace lke
