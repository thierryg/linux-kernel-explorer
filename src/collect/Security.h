/// @file Security.h
/// Identity of the kernel and state of its protections.
#pragma once

#include "core/FileSystem.h"
#include "core/ProcessRunner.h"
#include "core/Text.h"

#include <QMap>

namespace lke {

enum class Tone { Neutral, Good, Warning, Bad }; ///< Severity of a displayed fact.

struct Fact
{
    QString name, value;
    Tone tone{Tone::Neutral};
    QString help;
};

struct SecurityModule
{
    QString id, name, description;
    bool active{false};
    QList<Fact> facts;
};

/// Build options of the kernel (/proc/config.gz or /boot/config-RELEASE).
class KernelConfig
{
public:
    static KernelConfig load(const IFileSystem& files, IProcessRunner& runner, const QString& release);
    static KernelConfig parse(const QByteArray& bytes);
    /// "y", "m", a value, or an empty string when the option is not set.
    [[nodiscard]] QString value(const QString& option) const { return m_options.value(option); }
    [[nodiscard]] bool isEmpty() const { return m_options.isEmpty(); }
    [[nodiscard]] const QMap<QString, QString>& options() const { return m_options; }

private:
    QMap<QString, QString> m_options;
};

struct KernelIdentity
{
    QString release, version, machine, distribution, compiler;
    QString preemption;  ///< Such as "PREEMPT_RT" or "PREEMPT_DYNAMIC (voluntary)".
    QString commandLine;
    QList<Fact> parameters; ///< Each parameter of the command line, with its meaning.
    QStringList taints;
};

class SecurityCollector
{
public:
    SecurityCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner);

    [[nodiscard]] KernelIdentity identity() const;
    /// Every known LSM and hardening patch, active or not.
    [[nodiscard]] QList<SecurityModule> modules() const;
    /// Hardware vulnerabilities and their mitigations.
    [[nodiscard]] QList<Fact> vulnerabilities() const;
    /// Settings that reduce the attack surface.
    [[nodiscard]] QList<Fact> hardening() const;
    [[nodiscard]] KernelConfig config() const;

private:
    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
};

/// Meaning of each bit of /proc/sys/kernel/tainted that is set.
[[nodiscard]] QStringList decodeTaint(quint64 value);
/// Splits a command line, keeping quoted values together.
[[nodiscard]] QStringList splitCommandLine(const QString& line);
[[nodiscard]] QString bootParameterHelp(const QString& parameter);

} // namespace lke
