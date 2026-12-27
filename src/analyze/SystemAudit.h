/// @file SystemAudit.h
/// Global audit of the system: what can be optimized, with ready-to-apply settings.
///
/// The audit adds checks that depend on the hardware and on the counters since the boot, then
/// merges the bottleneck engine, the scheduler advisor and the readiness checks in one list.
/// It never changes anything. The user selects recommendations, and buildPlan() splits
/// them into what survives a reboot and what cannot.
#pragma once

#include "analyze/SchedulerAdvisor.h"

namespace lke {

enum class AuditArea { Processor, Process, Memory, Storage, Network, Limits, Security };
[[nodiscard]] QString areaName(AuditArea area);

struct Recommendation
{
    QString id;
    AuditArea area{AuditArea::Processor};
    QString title, evidence, explanation;
    Severity severity{Severity::Information};
    Risk risk{Risk::Low};
    QList<TuningChange> changes; ///< Settings, or empty.
    QList<TaskSettings> tasks;   ///< Processes, or empty.
    QString manual;              ///< What the user must do, when the program cannot.
    [[nodiscard]] bool applicable() const { return !changes.isEmpty() || !tasks.isEmpty(); }
};

struct AuditInput
{
    const AdvisorInput& scheduling;
    const QList<Finding>& findings; ///< Result of the bottleneck engine.
};

class SystemAudit
{
public:
    SystemAudit(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner) : m_files(std::move(files)), m_runner(std::move(runner)) {}
    /// The most severe first, then by area. A setting appears in one recommendation only.
    [[nodiscard]] QList<Recommendation> audit(const AuditInput& input) const;

private:
    using List = QList<Recommendation>;
    void processor(const AuditInput& input, List& list) const;
    void memory(const AuditInput& input, List& list) const;
    void storage(const AuditInput& input, List& list) const;
    void network(const AuditInput& input, List& list) const;
    void limits(const AuditInput& input, List& list) const;
    /// Keeps the changes that differ from the running system and that exist on it.
    [[nodiscard]] QList<TuningChange> needed(const QList<TuningChange>& changes) const;

    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
};

struct AuditPlan
{
    QList<TuningChange> persistent; ///< Can be written for the next boots.
    QList<TuningChange> temporary;  ///< Lost at the next boot: the target has no stable name.
    QList<TaskSettings> tasks;      ///< Lost when the process ends.
};
[[nodiscard]] AuditPlan buildPlan(const QList<Recommendation>& selected);

/// Directives that keep the scheduling of a service in its systemd unit.
[[nodiscard]] QString systemdDirectives(const TaskSettings& settings);

} // namespace lke
