/// @file ProcessMemory.h
/// Memory of one process, as pmap, smem and /proc/PID/smaps describe it.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

namespace lke {

/// Origin of a virtual memory area.
enum class RegionKind { Heap, Stack, Anonymous, Program, Library, File, SharedMemory, Device, Kernel };
[[nodiscard]] QString regionKindName(RegionKind kind);

/// One virtual memory area. Sizes are in bytes.
struct MemoryRegion
{
    quint64 start{0}, end{0}, offset{0}, inode{0};
    QString permissions, device, path;
    RegionKind kind{RegionKind::Anonymous};
    quint64 rss{0}, pss{0}, sharedClean{0}, sharedDirty{0}, privateClean{0}, privateDirty{0};
    quint64 anonymous{0}, swap{0}, swapPss{0}, hugePages{0}, locked{0}, pageSize{0};
    QStringList flags; ///< Two-letter VmFlags of the kernel.

    [[nodiscard]] quint64 size() const { return end - start; }
    [[nodiscard]] quint64 uss() const { return privateClean + privateDirty; }
};

struct MemoryTotals
{
    quint64 vss{0}, rss{0}, pss{0}, uss{0}, swap{0}, sharedClean{0}, sharedDirty{0}, privateClean{0}, privateDirty{0};
    quint64 anonymous{0}, hugePages{0}, locked{0};
};

struct ProcessMemoryReport
{
    int pid{0};
    QList<MemoryRegion> regions;
    MemoryTotals totals;
    Counters status; ///< Vm* and Rss* fields of /proc/PID/status, in bytes.
    quint64 statmPages[7]{}; ///< size resident shared text lib data dt.
    bool detailed{false}; ///< False when only /proc/PID/maps was readable.
};

/// Translation of a virtual address by the MMU: one index per level of page tables.
struct AddressTranslation
{
    struct Level { QString name; quint64 index{0}; int firstBit{0}, bits{0}; };
    QList<Level> levels;
    quint64 offset{0};
};
/// `virtualBits` is 48 (four levels) or 57 (five levels) with pages of 4 KiB, 39 for three levels.
[[nodiscard]] AddressTranslation translateAddress(quint64 address, int virtualBits, int pageShift = 12);

/// Entry of /proc/PID/pagemap.
struct PageEntry
{
    bool present{false}, swapped{false}, fileOrShared{false}, exclusive{false}, softDirty{false};
    quint64 frame{0}; ///< Physical frame number, 0 without CAP_SYS_ADMIN.
};
[[nodiscard]] PageEntry decodePageEntry(quint64 value);

/// Meaning of a VmFlags code, such as "dd" (do not include in core dump).
[[nodiscard]] QString vmFlagDescription(const QString& flag);

namespace parse {
/// Accepts the format of maps and of smaps.
[[nodiscard]] QList<MemoryRegion> memoryRegions(const QByteArray& bytes);
} // namespace parse
[[nodiscard]] MemoryTotals totalsOf(const QList<MemoryRegion>& regions);

class ProcessMemoryCollector
{
public:
    explicit ProcessMemoryCollector(std::shared_ptr<const IFileSystem> files) : m_files(std::move(files)) {}

    [[nodiscard]] Result<ProcessMemoryReport> inspect(int pid) const;
    /// Fast synthesis from smaps_rollup, for the comparison of every process.
    [[nodiscard]] Result<MemoryTotals> rollup(int pid) const;
    /// Builds the report from text obtained by the privileged helper.
    [[nodiscard]] static ProcessMemoryReport fromText(int pid, const QByteArray& smaps, const QByteArray& status);
    [[nodiscard]] Result<PageEntry> page(int pid, quint64 address) const;

private:
    std::shared_ptr<const IFileSystem> m_files;
};

} // namespace lke
