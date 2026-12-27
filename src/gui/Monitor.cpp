#include "gui/Monitor.h"

namespace lke {

SamplingWorker::SamplingWorker(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner, QString historyFile)
    : m_collector(std::move(files), std::move(runner)), m_historyFile(std::move(historyFile))
{
}

void SamplingWorker::start(int intervalMs)
{
    if (!m_timer) { // Created here, so that it belongs to the sampling thread.
        m_timer = new QTimer(this);
        connect(m_timer, &QTimer::timeout, this, &SamplingWorker::sample);
        if (!m_historyFile.isEmpty()) {
            if (auto history = MetricHistory::open(m_historyFile)) {
                m_history = std::move(*history);
            } else {
                qWarning("%s", qPrintable(history.error().fullText())); // The live display still works.
            }
        }
        sample();
    }
    m_timer->start(intervalMs);
}

void SamplingWorker::sample()
{
    auto sample = std::make_shared<Sample>();
    sample->snapshot = m_collector.collect();
    if (m_previous) {
        sample->rates = deriveRates(*m_previous, sample->snapshot);
        sample->findings = m_engine.analyze(sample->snapshot, sample->rates);
        sample->usage = m_engine.usage(sample->snapshot);
        sample->limit = limitingFactor(sample->rates);
        if (m_history) {
            if (const auto status = m_history->add(sample->snapshot, sample->rates); !status) {
                qWarning("%s", qPrintable(status.error().fullText()));
                m_history.reset(); // A full disk must not repeat the warning forever.
            }
        }
    }
    m_previous = sample->snapshot;
    emit sampled(sample);
}

Monitor::Monitor(QObject* parent) : QObject(parent)
{
    qRegisterMetaType<lke::SamplePtr>("lke::SamplePtr");
}

Monitor::~Monitor()
{
    m_thread.quit();
    m_thread.wait();
}

void Monitor::start(const std::shared_ptr<const IFileSystem>& files, const std::shared_ptr<IProcessRunner>& runner, const QString& historyFile, int intervalMs)
{
    auto* worker = new SamplingWorker(files, runner, historyFile);
    worker->moveToThread(&m_thread);
    connect(&m_thread, &QThread::finished, worker, &QObject::deleteLater);
    connect(this, &Monitor::intervalRequested, worker, &SamplingWorker::start);
    connect(worker, &SamplingWorker::sampled, this, &Monitor::publish);
    m_thread.setObjectName("sampling"_s);
    m_thread.start(QThread::LowPriority);
    setInterval(intervalMs);
}

void Monitor::setInterval(int intervalMs)
{
    emit intervalRequested(intervalMs);
}

void Monitor::publish(const lke::SamplePtr& sample)
{
    constexpr std::size_t kRecent = 120;
    m_last = sample;
    if (sample->rates.valid) {
        m_recent.push_back(sample);
        if (m_recent.size() > kRecent) {
            m_recent.pop_front();
        }
    }
    emit sampled(sample);
}

} // namespace lke
