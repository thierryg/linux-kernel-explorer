#include "collect/ProcessMemory.h"

#include <QRegularExpression>

#include <cerrno>
#include <cstring>
#include <fcntl.h>
#include <unistd.h>

namespace lke {
namespace {

RegionKind classify(const MemoryRegion& region)
{
    const auto& path = region.path;
    if (path == "[heap]"_s) {
        return RegionKind::Heap;
    }
    if (path.startsWith("[stack"_s)) {
        return RegionKind::Stack;
    }
    if (path.isEmpty() || path.startsWith("[anon"_s)) {
        return RegionKind::Anonymous;
    }
    if (path.startsWith(QLatin1Char('['))) {
        return RegionKind::Kernel; // vdso, vvar, vsyscall
    }
    if (path.startsWith("/dev/shm/"_s) || path.startsWith("/SYSV"_s) || path.startsWith("/memfd:"_s) || path.startsWith("/dev/zero"_s)) {
        return RegionKind::SharedMemory;
    }
    if (path.startsWith("/dev/"_s) || path.startsWith("anon_inode:"_s)) {
        return RegionKind::Device;
    }
    static const QRegularExpression library("\\.so(\\.|$|\\s)"_s);
    if (path.contains(library)) {
        return RegionKind::Library;
    }
    return region.permissions.contains(QLatin1Char('x')) ? RegionKind::Program : RegionKind::File;
}

quint64 MemoryRegion::*fieldOf(const QString& name)
{
    static const QHash<QString, quint64 MemoryRegion::*> fields{
        {"Rss"_s, &MemoryRegion::rss}, {"Pss"_s, &MemoryRegion::pss},
        {"Shared_Clean"_s, &MemoryRegion::sharedClean}, {"Shared_Dirty"_s, &MemoryRegion::sharedDirty},
        {"Private_Clean"_s, &MemoryRegion::privateClean}, {"Private_Dirty"_s, &MemoryRegion::privateDirty},
        {"Anonymous"_s, &MemoryRegion::anonymous}, {"Swap"_s, &MemoryRegion::swap}, {"SwapPss"_s, &MemoryRegion::swapPss},
        {"AnonHugePages"_s, &MemoryRegion::hugePages}, {"Locked"_s, &MemoryRegion::locked},
        {"KernelPageSize"_s, &MemoryRegion::pageSize}};
    return fields.value(name, nullptr);
}

} // namespace

QString regionKindName(RegionKind kind)
{
    switch (kind) {
    case RegionKind::Heap: return Tr::tr("Heap");
    case RegionKind::Stack: return Tr::tr("Stack");
    case RegionKind::Anonymous: return Tr::tr("Anonymous");
    case RegionKind::Program: return Tr::tr("Program");
    case RegionKind::Library: return Tr::tr("Library");
    case RegionKind::File: return Tr::tr("File");
    case RegionKind::SharedMemory: return Tr::tr("Shared memory");
    case RegionKind::Device: return Tr::tr("Device");
    case RegionKind::Kernel: return Tr::tr("Kernel");
    }
    return {};
}

AddressTranslation translateAddress(quint64 address, int virtualBits, int pageShift)
{
    // Each table fills one page of 8-byte entries, so a level decodes pageShift - 3 bits.
    static const QStringList names{"PTE"_s, "PMD"_s, "PUD"_s, "P4D"_s, "PGD"_s};
    AddressTranslation result;
    result.offset = address & ((1ULL << pageShift) - 1);
    const int width = pageShift - 3;
    for (int bit = pageShift, level = 0; bit < virtualBits && level < names.size(); bit += width, ++level) {
        const int bits = std::min(width, virtualBits - bit);
        result.levels.prepend({names[level], (address >> bit) & ((1ULL << bits) - 1), bit, bits});
    }
    if (!result.levels.isEmpty()) {
        result.levels.first().name = "PGD"_s; // The top level always has this name.
    }
    return result;
}

PageEntry decodePageEntry(quint64 value)
{
    const auto bit = [value](int index) { return ((value >> index) & 1U) != 0; };
    PageEntry entry{bit(63), bit(62), bit(61), bit(56), bit(55), 0};
    if (entry.present) {
        entry.frame = value & ((1ULL << 55) - 1);
    }
    return entry;
}

QString vmFlagDescription(const QString& flag)
{
    static const QHash<QString, QString> meanings{
        {"rd"_s, "readable"_s}, {"wr"_s, "writable"_s}, {"ex"_s, "executable"_s}, {"sh"_s, "shared"_s},
        {"mr"_s, "may read"_s}, {"mw"_s, "may write"_s}, {"me"_s, "may execute"_s}, {"ms"_s, "may share"_s},
        {"gd"_s, "stack segment grows down"_s}, {"pf"_s, "pure PFN range"_s}, {"lo"_s, "pages are locked in memory"_s},
        {"io"_s, "memory mapped I/O area"_s}, {"sr"_s, "sequential read advise provided"_s},
        {"rr"_s, "random read advise provided"_s}, {"dc"_s, "do not copy area on fork"_s},
        {"de"_s, "do not expand area on remapping"_s}, {"ac"_s, "area is accountable"_s},
        {"nr"_s, "swap space is not reserved"_s}, {"ht"_s, "area uses huge TLB pages"_s}, {"sf"_s, "synchronous page fault"_s},
        {"ar"_s, "architecture specific flag"_s}, {"wf"_s, "wipe on fork"_s}, {"dd"_s, "do not include area in core dump"_s},
        {"sd"_s, "soft dirty flag"_s}, {"mm"_s, "mixed map area"_s}, {"hg"_s, "huge page advise flag"_s},
        {"nh"_s, "no huge page advise flag"_s}, {"mg"_s, "mergeable advise flag"_s}, {"um"_s, "userfaultfd missing tracking"_s},
        {"uw"_s, "userfaultfd write protect tracking"_s}, {"ss"_s, "shadow stack page"_s}, {"sl"_s, "sealed"_s}};
    return meanings.value(flag, "unknown"_s);
}

QList<MemoryRegion> parse::memoryRegions(const QByteArray& bytes)
{
    static const QRegularExpression header(
        "^([0-9a-f]+)-([0-9a-f]+) (\\S{4}) ([0-9a-f]+) (\\S+) (\\d+)\\s*(.*)$"_s);
    QList<MemoryRegion> result;
    for (const auto& line : text::lines(bytes)) {
        // Attributes start with a capital letter, addresses with a lower case digit.
        if (!line.isEmpty() && !line[0].isUpper()) {
            const auto match = header.match(line);
            if (match.hasMatch()) {
                MemoryRegion region;
                region.start = match.captured(1).toULongLong(nullptr, 16);
                region.end = match.captured(2).toULongLong(nullptr, 16);
                region.permissions = match.captured(3);
                region.offset = match.captured(4).toULongLong(nullptr, 16);
                region.device = match.captured(5);
                region.inode = text::number(match.captured(6));
                region.path = match.captured(7);
                region.kind = classify(region);
                result.append(region);
            }
            continue;
        }
        if (result.isEmpty()) {
            continue;
        }
        const auto name = line.section(QLatin1Char(':'), 0, 0);
        const auto value = line.section(QLatin1Char(':'), 1).trimmed();
        if (name == "VmFlags"_s) {
            result.last().flags = text::words(value);
        } else if (auto field = fieldOf(name)) {
            result.last().*field = text::number(value.section(QLatin1Char(' '), 0, 0)) * 1024;
        }
    }
    return result;
}

MemoryTotals totalsOf(const QList<MemoryRegion>& regions)
{
    MemoryTotals t;
    for (const auto& r : regions) {
        t.vss += r.size(), t.rss += r.rss, t.pss += r.pss, t.uss += r.uss(), t.swap += r.swap;
        t.sharedClean += r.sharedClean, t.sharedDirty += r.sharedDirty;
        t.privateClean += r.privateClean, t.privateDirty += r.privateDirty;
        t.anonymous += r.anonymous, t.hugePages += r.hugePages, t.locked += r.locked;
    }
    return t;
}

ProcessMemoryReport ProcessMemoryCollector::fromText(int pid, const QByteArray& smaps, const QByteArray& status)
{
    ProcessMemoryReport report;
    report.pid = pid;
    report.regions = parse::memoryRegions(smaps);
    report.totals = totalsOf(report.regions);
    report.status = text::counters(status);
    report.detailed = smaps.contains("\nRss:");
    return report;
}

Result<ProcessMemoryReport> ProcessMemoryCollector::inspect(int pid) const
{
    const auto directory = "/proc/%1/"_s.arg(pid);
    const auto status = m_files->read(directory + "status"_s);
    if (!status) {
        return std::unexpected(status.error());
    }
    auto regions = m_files->read(directory + "smaps"_s);
    if (!regions) {
        regions = m_files->read(directory + "maps"_s);
    }
    if (!regions) {
        return std::unexpected(regions.error());
    }
    auto report = fromText(pid, *regions, *status);
    const auto statm = text::words(m_files->text(directory + "statm"_s));
    for (int i = 0; i < 7; ++i) {
        report.statmPages[i] = text::number(statm.value(i));
    }
    return report;
}

Result<MemoryTotals> ProcessMemoryCollector::rollup(int pid) const
{
    const auto content = m_files->read("/proc/%1/smaps_rollup"_s.arg(pid));
    if (!content) {
        return std::unexpected(content.error());
    }
    auto totals = totalsOf(parse::memoryRegions(*content));
    // The rollup header covers the whole address space, so its size is meaningless.
    totals.vss = text::number(text::words(m_files->text("/proc/%1/statm"_s.arg(pid))).value(0)) *
                 static_cast<quint64>(::sysconf(_SC_PAGESIZE));
    return totals;
}

Result<PageEntry> ProcessMemoryCollector::page(int pid, quint64 address) const
{
    // The file is sparse and needs a seek, which IFileSystem deliberately does not offer.
    const auto path = "/proc/%1/pagemap"_s.arg(pid);
    const int file = ::open(path.toLatin1().constData(), O_RDONLY | O_CLOEXEC);
    if (file < 0) {
        return fail(ErrorCode::Denied, "%1: %2"_s.arg(path, QString::fromLocal8Bit(std::strerror(errno))));
    }
    quint64 value = 0;
    const auto index = address / static_cast<quint64>(::sysconf(_SC_PAGESIZE)) * sizeof(value);
    const auto count = ::pread(file, &value, sizeof(value), static_cast<off_t>(index));
    ::close(file);
    if (count != sizeof(value)) {
        return fail(ErrorCode::NotFound, "The address is not mapped."_s);
    }
    return decodePageEntry(value);
}

} // namespace lke
