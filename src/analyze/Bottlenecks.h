/// @file Bottlenecks.h
/// Explainable detection of bottlenecks.
///
/// The method combines the USE method of Brendan Gregg (Utilization, Saturation, Errors
/// for every resource) with the Pressure Stall Information of the kernel. A rule never
/// looks at one sample: it uses the averages of a sliding window, so a short peak does
/// not raise an alarm.
#pragma once

#include "collect/Security.h"
#include "collect/SnapshotCollector.h"

#include <deque>
#include <optional>

namespace lke {

enum class Severity { Information, Warning, Critical };

struct Finding
{
    QString id, resource, title;
    QString evidence;     ///< Measured values that triggered the rule.
    QString explanation;  ///< Cause, and what to do about it.
    Severity severity{Severity::Warning};
    double score{0};      ///< 0 to 100, to order the findings.
    QStringList tunables; ///< Related sysctl parameters.
};

/// One line of the USE matrix.
struct ResourceUsage
{
    QString resource;
    double utilization{-1}; ///< Percent, -1 when unknown.
    QString saturation, errors;
    Tone utilizationTone{Tone::Neutral}, saturationTone{Tone::Neutral}, errorsTone{Tone::Neutral};
};

/// Averages over the sliding window, given to the rules.
struct AnalysisContext
{
    const Snapshot& snapshot; ///< Latest sample.
    Rates mean;               ///< Averages; event counters (OOM, throttling) are sums.
    qsizetype samples{0};
    int cpus{1};
};

/// Strategy: one independent bottleneck detector.
class IBottleneckRule
{
public:
    virtual ~IBottleneckRule() = default;
    [[nodiscard]] virtual std::optional<Finding> evaluate(const AnalysisContext& context) const = 0;
};

class BottleneckEngine
{
public:
    /// With the standard rules.
    BottleneckEngine();
    explicit BottleneckEngine(std::vector<std::unique_ptr<IBottleneckRule>> rules, qsizetype window = 10);

    /// Adds a sample and returns the findings, the most severe first.
    QList<Finding> analyze(const Snapshot& snapshot, const Rates& rates);
    /// USE matrix for the current window.
    [[nodiscard]] QList<ResourceUsage> usage(const Snapshot& snapshot) const;
    void reset() { m_window.clear(); }

    [[nodiscard]] static std::vector<std::unique_ptr<IBottleneckRule>> standardRules();

private:
    [[nodiscard]] Rates average() const;

    std::vector<std::unique_ptr<IBottleneckRule>> m_rules;
    std::deque<Rates> m_window;
    qsizetype m_size;
};

/// What limits an interactive or graphical load, as the overlays of games describe it.
enum class LimitingFactor { None, Gpu, SingleThread, AllCores, Memory, Disk, Heat };
[[nodiscard]] LimitingFactor limitingFactor(const Rates& rates);
[[nodiscard]] QString limitingFactorName(LimitingFactor factor);

} // namespace lke
