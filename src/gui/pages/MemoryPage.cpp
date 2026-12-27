#include "gui/pages/MemoryPage.h"

namespace lke {

MemoryPage::MemoryPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Memory"), tr("Physical memory, virtual memory, MMU and allocators of the kernel."), parent), m_use(new Bars), m_virtual(new FactsView), m_mmu(new FactsView), m_activity(new FactsView),
      m_zones(new Table({tr("Node"), tr("Zone"), tr("Free"), tr("Largest block"), tr("Fragmentation for 2 MiB"), tr("Free blocks by size (4 KiB, 8 KiB, …)")}, nullptr, false)),
      m_processes(new Table({tr("PID"), tr("Name"), tr("User"), "VSS"_s, "RSS"_s, "PSS"_s, "USS"_s, tr("Swap")})), m_slab(new Table({tr("Cache"), tr("Memory"), tr("Active objects"), tr("Objects"), tr("Object size")})), m_total(mutedLabel({})), m_slabButton(new QPushButton(tr("Read as administrator")))
{
    auto* tabs = new QTabWidget;
    body()->addWidget(tabs, 1);
    auto* grid = new ResponsiveGrid(400);
    const auto card = [grid](const QString& title, QWidget* content) {
        auto* box = new Card(title);
        box->body()->addWidget(content);
        box->body()->addStretch();
        grid->addWidget(box);
    };
    card(tr("Use of the physical memory"), m_use);
    card(tr("Activity"), m_activity);
    card(tr("Virtual memory and swap"), m_virtual);
    card(tr("MMU and pages"), m_mmu);
    auto* synthesis = new QWidget;
    auto* column = new QVBoxLayout(synthesis);
    column->addWidget(grid);
    auto* zones = new Card(tr("Buddy allocator"), tr("The kernel needs contiguous blocks. A high fragmentation prevents huge pages."));
    m_zones->setWidths({60, 90, 90, 110, 190});
    m_zones->setMinimumHeight(180);
    zones->body()->addWidget(m_zones);
    column->addWidget(zones);
    tabs->addTab(scrollable(synthesis), tr("Synthesis"));

    auto* processes = new QWidget;
    column = new QVBoxLayout(processes);
    auto* reload = iconButton("refresh"_s, tr("Refresh"), tr("Refresh"));
    m_processes->addTool(reload);
    m_processes->setWidths({80, 220, 110, 100, 100, 100, 100});
    m_processes->sortBy(5);
    column->addWidget(m_processes, 1);
    column->addWidget(m_total);
    tabs->addTab(processes, tr("Processes"));

    auto* slab = new QWidget;
    column = new QVBoxLayout(slab);
    column->addWidget(textLabel(tr("Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.")));
    column->addWidget(m_slabButton, 0, Qt::AlignLeft);
    m_slab->setWidths({260, 110, 130, 110});
    m_slab->sortBy(1);
    column->addWidget(m_slab, 1);
    tabs->addTab(slab, tr("Kernel objects"));

    connect(tabs, &QTabWidget::currentChanged, this, [this](int index) {
        if (index == 1) {
            loadProcesses();
        }
    });
    connect(reload, &QToolButton::clicked, this, &MemoryPage::loadProcesses);
    connect(m_processes, &Table::activated, this, [this](const QString& pid) { emit m_context.pageRequested("processes"_s, pid); });
    connect(m_slabButton, &QPushButton::clicked, this, &MemoryPage::loadSlab);
}

void MemoryPage::update(const Sample& sample)
{
    const auto& memory = sample.snapshot.memory;
    const auto size = [&memory](const char* name) { return static_cast<double>(memory.value(QString::fromLatin1(name))); };
    const auto shown = [&size](const char* name) { return text::formatBytes(size(name)); };
    const double total = size("MemTotal");
    QList<Bars::Bar> bars;
    for (const auto& [name, value] : {std::pair{tr("Programs"), size("AnonPages")}, {tr("Files in cache"), size("Cached") - size("Shmem")}, {tr("Shared memory"), size("Shmem")}, {tr("Buffers"), size("Buffers")}, {tr("Kernel objects"), size("Slab")}, {tr("Page tables"), size("PageTables")},
                                      {tr("Kernel stacks"), size("KernelStack")}, {tr("Free"), size("MemFree")}, {tr("Available"), size("MemAvailable")}}) {
        bars.append({name, value, text::formatBytes(value)});
    }
    m_use->setBars(bars, total);
    m_activity->setFacts({{tr("Total"), text::formatBytes(total), Tone::Neutral, {}},
                          {tr("Page faults"), text::formatCount(sample.rates.pageFaults) + "/s"_s, Tone::Neutral, tr("Normal: the memory is given at the first access.")},
                          {tr("Major faults"), text::formatCount(sample.rates.majorFaults) + "/s"_s, sample.rates.majorFaults > 100 ? Tone::Warning : Tone::Neutral, tr("The page had to be read from a disk.")},
                          {tr("Read from the swap"), text::formatBytes(sample.rates.swapInBytes) + "/s"_s, sample.rates.swapInBytes > 1e6 ? Tone::Warning : Tone::Neutral, {}},
                          {tr("Written to the swap"), text::formatBytes(sample.rates.swapOutBytes) + "/s"_s, sample.rates.swapOutBytes > 1e6 ? Tone::Warning : Tone::Neutral, {}},
                          {tr("Waiting to be written"), shown("Dirty"), Tone::Neutral, {}},
                          {tr("Pressure, 10 s"), sample.snapshot.memoryPressure.available ? text::formatPercent(sample.snapshot.memoryPressure.some.avg10) : tr("not available"), sample.snapshot.memoryPressure.some.avg10 > 10 ? Tone::Warning : Tone::Neutral, {}},
                          {tr("Processes killed (OOM)"), QString::number(sample.snapshot.vm.value("oom_kill"_s)), sample.snapshot.vm.value("oom_kill"_s) > 0 ? Tone::Warning : Tone::Neutral, tr("Since the boot.")}});
    m_virtual->setFacts({{tr("Swap used"), "%1 / %2"_s.arg(text::formatBytes(size("SwapTotal") - size("SwapFree")), shown("SwapTotal")), Tone::Neutral, {}},
                         {tr("Also in memory"), shown("SwapCached"), Tone::Neutral, {}},
                         {tr("Promised memory"), "%1 / %2"_s.arg(shown("Committed_AS"), shown("CommitLimit")), Tone::Neutral, tr("Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.")},
                         {tr("vmalloc"), shown("VmallocUsed"), Tone::Neutral, {}},
                         {tr("Active / inactive programs"), "%1 / %2"_s.arg(shown("Active(anon)"), shown("Inactive(anon)")), Tone::Neutral, {}},
                         {tr("Active / inactive files"), "%1 / %2"_s.arg(shown("Active(file)"), shown("Inactive(file)")), Tone::Neutral, {}},
                         {tr("Locked"), shown("Mlocked"), Tone::Neutral, {}}});
    const auto cpu = m_context.files()->read("/proc/cpuinfo"_s, 65536).value_or(QByteArray());
    const auto field = [&cpu](const QByteArray& name) {
        const auto start = cpu.indexOf(name);
        return start < 0 ? QString() : QString::fromLatin1(cpu.mid(start, cpu.indexOf('\n', start) - start)).section(QLatin1Char(':'), 1).trimmed();
    };
    const auto pages = selectedValue(m_context.files()->text("/sys/kernel/mm/transparent_hugepage/enabled"_s));
    m_mmu->setFacts({{tr("Address sizes"), field("address sizes"), Tone::Neutral, tr("The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.")},
                     {tr("TLB"), field("TLB size"), Tone::Neutral, {}},
                     {tr("Page tables"), shown("PageTables"), Tone::Neutral, {}},
                     {tr("Mapped with 4 KiB"), shown("DirectMap4k"), Tone::Neutral, tr("Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.")},
                     {tr("Mapped with 2 MiB"), shown("DirectMap2M"), Tone::Neutral, {}},
                     {tr("Mapped with 1 GiB"), shown("DirectMap1G"), Tone::Neutral, {}},
                     {tr("Transparent huge pages"), "%1, %2"_s.arg(pages, shown("AnonHugePages")), Tone::Neutral, {}},
                     {tr("Reserved huge pages"), tr("%1, of which %2 free").arg(memory.value("HugePages_Total"_s)).arg(memory.value("HugePages_Free"_s)), Tone::Neutral, {}}});
    QList<Row> rows;
    for (const auto& zone : parse::buddyInfo(m_context.files()->read("/proc/buddyinfo"_s).value_or(QByteArray()))) {
        double free = 0;
        int largest = 0;
        QStringList blocks;
        for (int order = 0; order < zone.free.size(); ++order) {
            free += static_cast<double>(zone.free[order]) * 4096 * static_cast<double>(1ULL << order);
            largest = zone.free[order] > 0 ? order : largest;
            blocks.append(QString::number(zone.free[order]));
        }
        const double unusable = 100 * zone.unusable(9);
        rows.append({"%1 %2"_s.arg(zone.node).arg(zone.zone), {Cell(QString::number(zone.node), zone.node), zone.zone, Cell(text::formatBytes(free), free), bytesCell(4096ULL << largest), Cell(text::formatPercent(unusable), unusable, unusable > 90 ? Tone::Warning : Tone::Neutral), blocks.join("  "_s)}});
    }
    m_zones->setRows(rows);
}

void MemoryPage::loadProcesses()
{
    m_total->setText(tr("Reading…"));
    using Entry = std::pair<ProcessInfo, MemoryTotals>;
    runAsync(this, [files = m_context.files()] {
        QList<Entry> list;
        const ProcessMemoryCollector memory(files);
        int hidden = 0;
        for (const auto& process : ProcessCollector(files).collect()) {
            if (process.kernelThread) {
                continue;
            }
            if (const auto totals = memory.rollup(process.pid)) {
                list.append({process, *totals});
            } else {
                ++hidden;
            }
        }
        return std::pair{list, hidden};
    }, [this](const std::pair<QList<Entry>, int>& result) {
        QList<Row> rows;
        double sum = 0;
        for (const auto& [p, t] : result.first) {
            sum += static_cast<double>(t.pss);
            rows.append({QString::number(p.pid), {Cell(QString::number(p.pid), p.pid), p.name, p.user, bytesCell(t.vss), bytesCell(t.rss), bytesCell(t.pss), bytesCell(t.uss), bytesCell(t.swap)}});
        }
        m_processes->setRows(rows);
        m_total->setText(tr("Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.").arg(text::formatBytes(sum)).arg(result.second));
    });
}

void MemoryPage::loadSlab()
{
    m_context.request(this, "inspect.file"_s, {{"path"_s, "/proc/slabinfo"_s}}, [this](const Result<QJsonValue>& result) {
        if (!result) {
            showError(this, result.error());
            return;
        }
        QList<Row> rows;
        for (const auto& cache : parse::slabInfo(QByteArray::fromBase64(result->toString().toLatin1()))) {
            rows.append({cache.name, {cache.name, bytesCell(cache.total * cache.objectSize), Cell(QString::number(cache.active), cache.active), Cell(QString::number(cache.total), cache.total), bytesCell(cache.objectSize)}});
        }
        m_slab->setRows(rows);
    });
}

} // namespace lke
