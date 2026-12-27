#include "gui/pages/PerformancePage.h"

#include <QStandardPaths>

namespace lke {
namespace {

QString perSecond(double value) { return text::formatBytes(value) + "/s"_s; }
QString countPerSecond(double value) { return text::formatCount(value) + "/s"_s; }
QString milliseconds(double value) { return "%1 ms"_s.arg(value, 0, 'f', 1); }

} // namespace

QString PerformancePage::historyFile()
{
    return QStandardPaths::writableLocation(QStandardPaths::AppDataLocation) + "/history.sqlite"_s;
}

PerformancePage::PerformancePage(AppContext& context, QWidget* parent)
    : Page(context, tr("Performance"), tr("Live activity of the processors, the memory, the disks, the network and the graphics."), parent), m_processors(new Bars), m_sensors(new Bars), m_period(new CalmComboBox)
{
    auto* tabs = new QTabWidget;
    body()->addWidget(tabs, 1);
    auto* live = new ResponsiveGrid(380);
    const auto percent = [](double value) { return text::formatPercent(value); };
    const auto add = [&](const QString& title, const QStringList& names, Chart::Formatter formatter, double maximum, std::function<QList<double>(const Sample&)> values) {
        auto* card = new Card;
        auto* chart = new Chart(title, names, std::move(formatter), maximum);
        card->body()->addWidget(chart);
        live->addWidget(card);
        m_live.append({chart, std::move(values)});
    };
    add(tr("Processor"), {tr("User"), tr("System"), tr("I/O wait")}, percent, 100, [](const Sample& s) { return QList<double>{s.rates.cpu.user, s.rates.cpu.system, s.rates.cpu.ioWait}; });
    add(tr("Pressure: time lost waiting"), {tr("Processor"), tr("Memory"), tr("Disk")}, percent, 0, [](const Sample& s) {
        const auto value = [](const Pressure& p) { return p.available ? p.some.avg10 : -1.0; };
        return QList<double>{value(s.snapshot.cpuPressure), value(s.snapshot.memoryPressure), value(s.snapshot.ioPressure)};
    });
    add(tr("Memory"), {tr("Used"), tr("Swap")}, percent, 100, [](const Sample& s) { return QList<double>{s.rates.memoryUsedPercent, s.rates.swapUsedPercent}; });
    add(tr("Scheduler and interrupts"), {tr("Context switches"), tr("Interrupts")}, countPerSecond, 0, [](const Sample& s) { return QList<double>{s.rates.contextSwitches, s.rates.interrupts}; });
    add(tr("Disk throughput"), {tr("Read"), tr("Write")}, perSecond, 0, [](const Sample& s) {
        double read = 0, write = 0;
        for (const auto& disk : s.rates.disks) {
            read += disk.readBytes, write += disk.writeBytes;
        }
        return QList<double>{read, write};
    });
    add(tr("Disk latency"), {tr("Slowest disk")}, milliseconds, 0, [](const Sample& s) {
        double slowest = 0;
        for (const auto& disk : s.rates.disks) {
            slowest = std::max(slowest, disk.awaitMs);
        }
        return QList<double>{slowest};
    });
    add(tr("Network throughput"), {tr("Received"), tr("Sent")}, perSecond, 0, [](const Sample& s) {
        double received = 0, sent = 0;
        for (const auto& interface : s.rates.interfaces) {
            if (interface.name != "lo"_s) {
                received += interface.rxBytes, sent += interface.txBytes;
            }
        }
        return QList<double>{received, sent};
    });
    add(tr("Graphics"), {"GPU 1"_s, "GPU 2"_s}, percent, 100, [](const Sample& s) { return QList<double>{s.rates.gpuUtilization.value(0, -1), s.rates.gpuUtilization.value(1, -1)}; });
    auto* processors = new Card(tr("Load of each processor"));
    processors->body()->addWidget(m_processors);
    processors->body()->addStretch();
    live->addWidget(processors);
    auto* sensors = new Card(tr("Temperatures"));
    sensors->body()->addWidget(m_sensors);
    sensors->body()->addStretch();
    live->addWidget(sensors);
    tabs->addTab(scrollable(live), tr("Live"));

    auto* history = new QWidget;
    auto* column = new QVBoxLayout(history);
    for (const auto& [name, hours] : {std::pair{tr("Last hour"), 1}, {tr("Last 6 hours"), 6}, {tr("Last day"), 24}, {tr("Last week"), 168}}) {
        m_period->addItem(name, hours);
    }
    m_period->setAccessibleName(tr("Period"));
    column->addWidget(m_period, 0, Qt::AlignLeft);
    const auto addHistory = [&](const QString& title, const QStringList& names, Chart::Formatter formatter, double maximum, std::function<QList<double>(const HistoryPoint&)> values) {
        auto* card = new Card;
        auto* chart = new Chart(title, names, std::move(formatter), maximum);
        card->body()->addWidget(chart);
        column->addWidget(card);
        m_history.append({chart, std::move(values)});
    };
    addHistory(tr("Load"), {tr("Processor"), tr("Memory"), tr("Graphics")}, percent, 100, [](const HistoryPoint& p) { return QList<double>{p.cpu, p.memory, p.gpu}; });
    addHistory(tr("Pressure: time lost waiting"), {tr("Processor"), tr("Memory"), tr("Disk")}, percent, 0, [](const HistoryPoint& p) { return QList<double>{p.cpuPressure, p.memoryPressure, p.ioPressure}; });
    addHistory(tr("Throughput"), {tr("Disk"), tr("Network")}, perSecond, 0, [](const HistoryPoint& p) { return QList<double>{p.diskBytes, p.networkBytes}; });
    addHistory(tr("Context switches"), {tr("Context switches")}, countPerSecond, 0, [](const HistoryPoint& p) { return QList<double>{p.contextSwitches}; });
    column->addStretch();
    tabs->addTab(scrollable(history), tr("History"));
    connect(m_period, &QComboBox::currentIndexChanged, this, &PerformancePage::loadHistory);
    connect(tabs, &QTabWidget::currentChanged, this, [this](int index) {
        if (index == 1) {
            loadHistory();
        }
    });
    // Starts with what was sampled before the first display.
    for (const auto& sample : context.monitor().recent()) {
        for (const auto& series : m_live) {
            series.chart->append(sample->snapshot.time, series.values(*sample));
        }
        m_last = sample->snapshot.time;
    }
    // The curves have no hole after a visit of another page.
    connect(&context.monitor(), &Monitor::sampled, this, [this](const SamplePtr& sample) {
        if (sample->rates.valid && sample->snapshot.time != m_last) {
            for (const auto& series : m_live) {
                series.chart->append(sample->snapshot.time, series.values(*sample));
            }
            m_last = sample->snapshot.time;
        }
    });
}

void PerformancePage::loadHistory()
{
    const qint64 since = QDateTime::currentSecsSinceEpoch() - m_period->currentData().toInt() * 3600;
    runAsync(this, [since] {
        const auto history = MetricHistory::open(historyFile());
        return history ? (*history)->since(since) : Result<QList<HistoryPoint>>(std::unexpected(history.error()));
    }, [this](const Result<QList<HistoryPoint>>& points) {
        setNotice(points ? QString() : points.error().fullText());
        for (const auto& [chart, values] : m_history) {
            QList<QDateTime> times;
            QList<QList<double>> lines;
            for (const auto& point : points.value_or(QList<HistoryPoint>())) {
                times.append(QDateTime::fromSecsSinceEpoch(point.time));
                lines.append(values(point));
            }
            chart->setPoints(times, lines);
        }
    });
}

void PerformancePage::update(const Sample& sample)
{
    QList<Bars::Bar> processors, sensors;
    for (int i = 0; i < sample.rates.cpus.size(); ++i) {
        const double busy = sample.rates.cpus[i].busy;
        processors.append({"CPU %1"_s.arg(sample.snapshot.stat.cpuIds.value(i)), busy, text::formatPercent(busy)});
    }
    for (const auto& sensor : sample.snapshot.sensors) {
        sensors.append({"%1 %2"_s.arg(sensor.chip, sensor.label), sensor.celsius, "%1 °C"_s.arg(sensor.celsius, 0, 'f', 0)});
    }
    m_processors->setBars(processors, 100);
    m_sensors->setBars(sensors.mid(0, 24), 105);
}

} // namespace lke
