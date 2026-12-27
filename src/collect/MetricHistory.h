/// @file MetricHistory.h
/// Long-term history of the main metrics, in SQLite.
#pragma once

#include "collect/SnapshotCollector.h"

struct sqlite3;

namespace lke {

struct HistoryPoint
{
    qint64 time{0}; ///< Seconds since the epoch.
    double cpu{0}, memory{0}, swap{0}, contextSwitches{0}, diskBytes{0}, networkBytes{0}, gpu{-1};
    double cpuPressure{0}, memoryPressure{0}, ioPressure{0};
};

/// Mean of one period. Rows older than the retention are deleted.
class MetricHistory
{
public:
    static constexpr int kPeriodSeconds = 10;
    static constexpr int kRetentionDays = 7;

    [[nodiscard]] static Result<std::unique_ptr<MetricHistory>> open(const QString& file);
    ~MetricHistory();
    MetricHistory(const MetricHistory&) = delete;
    MetricHistory& operator=(const MetricHistory&) = delete;

    /// Accumulates a sample, and writes the mean at the end of each period.
    [[nodiscard]] Status add(const Snapshot& snapshot, const Rates& rates);
    [[nodiscard]] Status insert(const HistoryPoint& point);
    /// Points since a date, averaged in at most `maximum` groups.
    [[nodiscard]] Result<QList<HistoryPoint>> since(qint64 time, int maximum = 600) const;

private:
    explicit MetricHistory(sqlite3* database) : m_database(database) {}
    [[nodiscard]] Status execute(const char* sql) const;

    sqlite3* m_database;
    QList<HistoryPoint> m_pending;
    int m_written{0};
};

[[nodiscard]] HistoryPoint historyPoint(const Snapshot& snapshot, const Rates& rates);

} // namespace lke
