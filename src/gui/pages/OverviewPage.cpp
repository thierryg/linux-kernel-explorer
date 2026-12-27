#include "gui/pages/OverviewPage.h"

#include <QSplitter>

namespace lke {

OverviewPage::OverviewPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Overview"), tr("Map of the running kernel. Select a brick to inspect it, and double-click to open its page."), parent), m_map(new KernelMap), m_cpu(new Tile(tr("Processor"))), m_memory(new Tile(tr("Memory"))),
      m_disk(new Tile(tr("Busiest disk"))), m_gpu(new Tile(tr("Graphics"))), m_switches(new Tile(tr("Context switches"))), m_health(new Tile(tr("Limiting factor"), true)), m_identity(mutedLabel({})), m_title(textLabel({})),
      m_description(textLabel({})), m_sources(mutedLabel({})), m_facts(new FactsView), m_links(new QWidget)
{
    m_identity->setWordWrap(true);
    body()->addWidget(m_identity);
    auto* tiles = new ResponsiveGrid(150);
    for (auto* tile : {m_cpu, m_memory, m_disk, m_gpu, m_switches, m_health}) {
        tiles->addWidget(tile);
    }
    body()->addWidget(tiles);
    m_title->setObjectName("cardTitle"_s);
    m_sources->setTextInteractionFlags(Qt::TextSelectableByMouse);
    auto* card = new Card;
    card->body()->addWidget(m_title);
    card->body()->addWidget(m_description);
    card->body()->addWidget(m_facts);
    card->body()->addWidget(m_sources);
    new FlowLayout(m_links);
    card->body()->addWidget(m_links);
    card->body()->addStretch();
    auto* details = scrollable(card);
    details->setMinimumWidth(270);
    auto* splitter = new QSplitter;
    splitter->addWidget(m_map);
    splitter->addWidget(details);
    splitter->setStretchFactor(0, 3);
    splitter->setStretchFactor(1, 1);
    splitter->setSizes({820, 320});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);

    connect(m_map, &KernelMap::currentChanged, this, &OverviewPage::showBrick);
    connect(m_map, &KernelMap::activated, this, [this](int index) {
        const auto& brick = m_map->bricks()[index];
        if (!brick.page.isEmpty()) {
            emit m_context.pageRequested(brick.page, {});
        }
    });
    runAsync(this, [files = context.files(), runner = context.runner()] { return SecurityCollector(files, runner).identity(); }, [this](const KernelIdentity& identity) {
        m_identity->setText("%1  ·  Linux %2  ·  %3  ·  %4"_s.arg(identity.distribution, identity.release, identity.machine, identity.preemption));
        m_identity->setToolTip(identity.version + QLatin1Char('\n') + identity.commandLine);
    });
    showBrick(0);
}

void OverviewPage::open(const QString& argument)
{
    for (int i = 0; i < m_map->bricks().size(); ++i) {
        if (m_map->bricks()[i].id == argument) {
            m_map->setCurrent(i);
        }
    }
}

void OverviewPage::showBrick(int index)
{
    const auto& brick = m_map->bricks()[index];
    m_title->setText(brick.title);
    m_description->setText(brick.description);
    m_facts->setFacts(m_reports.value(index).facts);
    m_sources->setVisible(!brick.sources.isEmpty());
    m_sources->setText(tr("Kernel sources: %1").arg(brick.sources));
    clearLayout(m_links->layout());
    const auto link = [this](const QString& icon, const QString& text, const QString& page, const QString& argument) {
        auto* button = iconButton(icon, text, text);
        connect(button, &QToolButton::clicked, this, [this, page, argument] { emit m_context.pageRequested(page, argument); });
        m_links->layout()->addWidget(button);
    };
    if (!brick.page.isEmpty()) {
        link(brick.page, tr("Details"), brick.page, {});
    }
    if (!brick.sysctlPrefix.isEmpty()) {
        link("tuning"_s, tr("Parameters"), "tuning"_s, brick.sysctlPrefix);
    }
    for (const auto& file : brick.files) {
        link("explorer"_s, file, "explorer"_s, file);
    }
}

void OverviewPage::update(const Sample& sample)
{
    const auto& rates = sample.rates;
    const auto& snapshot = sample.snapshot;
    if (rates.valid) {
        const auto tone = [](double value, double warning, double bad) { return value >= bad ? Tone::Bad : value >= warning ? Tone::Warning : Tone::Neutral; };
        m_cpu->set(text::formatPercent(rates.cpu.busy), tr("load %1").arg(snapshot.load.one, 0, 'f', 1), tone(rates.cpu.busy, 85, 97));
        m_memory->set(text::formatPercent(rates.memoryUsedPercent), tr("of %1").arg(text::formatBytes(static_cast<double>(snapshot.memory.value("MemTotal"_s)))), tone(rates.memoryUsedPercent, 85, 95));
        const auto disk = std::ranges::max_element(rates.disks, {}, &DiskRate::utilization);
        if (disk != rates.disks.end()) {
            m_disk->set(text::formatPercent(disk->utilization), "%1, %2 ms"_s.arg(disk->name).arg(disk->awaitMs, 0, 'f', 1), tone(disk->utilization, 80, 95));
        }
        const double gpu = rates.gpuUtilization.isEmpty() ? -1 : *std::ranges::max_element(rates.gpuUtilization);
        m_gpu->set(gpu < 0 ? "-"_s : text::formatPercent(gpu), snapshot.gpus.isEmpty() ? tr("not detected") : snapshot.gpus[rates.gpuUtilization.indexOf(gpu)].name.section(QLatin1Char(' '), 0, 2));
        m_switches->set(text::formatCount(rates.contextSwitches) + "/s"_s, tr("%1 running").arg(snapshot.stat.running));
        const auto serious = std::ranges::count_if(sample.findings, [](const auto& f) { return f.severity != Severity::Information; });
        m_health->set(limitingFactorName(sample.limit), serious == 0 ? tr("no bottleneck") : tr("%1 bottleneck(s)").arg(serious), serious == 0 ? Tone::Good : severityTone(sample.findings.first().severity));
    }
    if (m_busy) {
        return; // A slow machine must not accumulate the inspections.
    }
    m_busy = true;
    runAsync(this, [files = m_context.files(), copy = sample] {
        QList<BrickReport> reports;
        const InspectionContext context{*files, copy.snapshot, copy.rates};
        for (const auto& brick : kernelMap()) {
            reports.append(brick.inspect(context));
        }
        return reports;
    }, [this](QList<BrickReport> reports) {
        m_busy = false;
        m_reports = std::move(reports);
        m_map->setReports(m_reports);
        m_facts->setFacts(m_reports.value(m_map->current()).facts);
    });
}

} // namespace lke
