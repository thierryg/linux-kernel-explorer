/// @file Monitor.h
/// Periodic sampling, outside of the thread of the interface.
#pragma once

#include "analyze/Bottlenecks.h"
#include "collect/MetricHistory.h"

#include <QObject>
#include <QThread>
#include <QTimer>

namespace lke {

/// Immutable result of one sampling, shared by the pages.
struct Sample
{
    Snapshot snapshot;
    Rates rates;
    QList<Finding> findings;
    QList<ResourceUsage> usage;
    LimitingFactor limit{LimitingFactor::None};
};
using SamplePtr = std::shared_ptr<const Sample>;

/// Lives in the sampling thread.
class SamplingWorker final : public QObject
{
    Q_OBJECT

public:
    SamplingWorker(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner, QString historyFile);

public slots:
    void start(int intervalMs);
    void sample();

signals:
    void sampled(lke::SamplePtr sample);

private:
    SnapshotCollector m_collector;
    BottleneckEngine m_engine;
    QString m_historyFile;
    std::unique_ptr<MetricHistory> m_history;
    std::optional<Snapshot> m_previous;
    QTimer* m_timer{nullptr};
};

/// Observer: the pages connect to sampled(). The last sample stays available.
class Monitor final : public QObject
{
    Q_OBJECT

public:
    explicit Monitor(QObject* parent = nullptr);
    ~Monitor() override;

    /// `historyFile` is empty when nothing must be recorded.
    void start(const std::shared_ptr<const IFileSystem>& files, const std::shared_ptr<IProcessRunner>& runner, const QString& historyFile, int intervalMs);
    void setInterval(int intervalMs);
    /// Delivers a sample as if it were measured. Used by the sampling thread and the tests.
    void publish(const lke::SamplePtr& sample);
    [[nodiscard]] SamplePtr last() const { return m_last; }
    /// The last two minutes of samples.
    [[nodiscard]] const std::deque<SamplePtr>& recent() const { return m_recent; }

signals:
    void sampled(const lke::SamplePtr& sample);
    void intervalRequested(int intervalMs);

private:
    QThread m_thread;
    SamplePtr m_last;
    std::deque<SamplePtr> m_recent;
};

} // namespace lke

Q_DECLARE_METATYPE(lke::SamplePtr)
