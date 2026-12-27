/// @file ProcessRunner.h
/// Port to external programs (journalctl, modinfo, nvidia-smi).
#pragma once

#include "core/Result.h"

#include <QByteArray>
#include <QStringList>

namespace lke {

struct ProcessOutput
{
    int exitCode{0};
    QByteArray output;
    QByteArray errors;
};

class IProcessRunner
{
public:
    virtual ~IProcessRunner() = default;

    /// Runs a program without a shell and waits for its end. An exit code other than
    /// zero is not an error of this function.
    [[nodiscard]] virtual Result<ProcessOutput> run(const QString& program, const QStringList& arguments,
                                                    int timeoutMs = 10000) = 0;
    /// Absolute path of a program, or an empty string.
    [[nodiscard]] virtual QString locate(const QString& program) const = 0;
};

/// Runs real programs with a neutral locale, so their output can be parsed.
class SystemProcessRunner final : public IProcessRunner
{
public:
    [[nodiscard]] Result<ProcessOutput> run(const QString& program, const QStringList& arguments,
                                            int timeoutMs) override;
    [[nodiscard]] QString locate(const QString& program) const override;
};

} // namespace lke
