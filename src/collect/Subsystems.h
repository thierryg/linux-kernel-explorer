/// @file Subsystems.h
/// Synthetic map of the kernel: one brick per subsystem, with its live state.
#pragma once

#include "collect/Security.h"
#include "collect/SnapshotCollector.h"

namespace lke {

/// Horizontal layers of the map, from the applications to the hardware.
enum class KernelLayer { Interface, Core, Internal, Abstraction, Drivers, Hardware };
[[nodiscard]] QString layerName(KernelLayer layer);

/// Vertical functions, as in the "Linux kernel map".
enum class KernelFunction { System, Processing, Memory, Storage, Network, Human };
[[nodiscard]] QString functionName(KernelFunction function);

struct BrickReport
{
    Tone tone{Tone::Neutral};
    QString metric;       ///< Short live value drawn on the map.
    QList<Fact> facts;    ///< Detailed introspection.
};

struct InspectionContext
{
    const IFileSystem& files;
    const Snapshot& snapshot;
    const Rates& rates;
};

/// Static description of a subsystem and the strategy that inspects it.
struct KernelBrick
{
    QString id;
    KernelLayer layer;
    KernelFunction function;
    QString title, description;
    QString sources;       ///< Directory in the kernel source tree.
    QStringList files;     ///< Entry points in /proc and /sys.
    QString sysctlPrefix;  ///< Related parameters, or empty.
    QString page;          ///< Page of the interface that gives more details, or empty.
    BrickReport (*inspect)(const InspectionContext&);
};

/// Every brick, ordered by layer and function. Built again after a change of language.
[[nodiscard]] QList<KernelBrick> kernelMap();

} // namespace lke
