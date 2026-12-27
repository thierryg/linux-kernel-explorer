/// @file Readiness.h
/// Static verification of the machine for a workload. The checks come from the practices
/// of the gaming community (GameMode, MangoHud, Proton) and of real-time engineering.
#pragma once

#include "collect/Security.h"
#include "tuning/SysctlCatalog.h"

namespace lke {

enum class Workload { Gaming, LowLatency, RealTime, Server };

struct ReadinessCheck
{
    QString title, value, advice;
    Tone tone{Tone::Neutral};
    QList<TuningChange> fix; ///< Changes that satisfy the check, or empty.
};

class ReadinessChecker
{
public:
    ReadinessChecker(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner);

    [[nodiscard]] QList<ReadinessCheck> check(Workload workload) const;
    /// Share of the satisfied checks, 0 to 100.
    [[nodiscard]] static int score(const QList<ReadinessCheck>& checks);

    [[nodiscard]] static ReadinessCheck governorOf(const IFileSystem& files);

private:
    [[nodiscard]] ReadinessCheck parameter(const QString& key, qint64 value, bool atLeast, const QString& title, const QString& advice) const;
    [[nodiscard]] ReadinessCheck program(const QString& name, const QString& advice) const;
    [[nodiscard]] QList<ReadinessCheck> graphicsLinks() const;

    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
};

} // namespace lke
