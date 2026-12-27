/// @file SysctlCatalog.h
/// Documented kernel parameters, and workload profiles.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

#include <QMap>

#include <optional>

namespace lke {

enum class Risk { Low, Medium, High };
enum class ValueType { Integer, Boolean, Choice, List, Text };

struct SysctlParameter
{
    QString key;
    QString group;   ///< "Memory", "Scheduler"...
    QString summary; ///< One line.
    QString details; ///< Effects, trade-offs and advice.
    ValueType type{ValueType::Integer};
    std::optional<qint64> minimum, maximum;
    QStringList choices;       ///< Accepted values, for Choice.
    QStringList choiceLabels;  ///< Parallel to `choices`.
    QString unit, defaultValue;
    Risk risk{Risk::Low};
    bool irreversible{false};  ///< The kernel refuses to return to the previous value.
};

struct TuningChange
{
    QString target;   ///< "vm.swappiness", or the path of an attribute in /sys.
    QString value;
    QString previous{}; ///< Filled when the change is applied.
    /// Persistent value before the change; null when there was none.
    QString persistedBefore{};
    friend bool operator==(const TuningChange&, const TuningChange&) = default;
};

struct TuningProfile
{
    QString id, name, description;
    QList<TuningChange> changes;
};

/// Converts between "net.ipv4.conf.eth0/100.rp_filter" and its path, like sysctl(8): dots
/// and slashes are exchanged, so an interface name may contain a dot.
[[nodiscard]] Result<QString> sysctlPath(const QString& key);
[[nodiscard]] QString sysctlKey(const QString& path);

class SysctlCatalog
{
public:
    [[nodiscard]] static Result<SysctlCatalog> parse(const QByteArray& parameters, const QByteArray& profiles);
    /// Catalog compiled in the program.
    [[nodiscard]] static const SysctlCatalog& builtIn();

    /// Exact entry, or the one of "net.ipv4.conf.*.rp_filter" for an interface.
    [[nodiscard]] const SysctlParameter* find(const QString& key) const;
    [[nodiscard]] const QMap<QString, SysctlParameter>& parameters() const { return m_parameters; }
    [[nodiscard]] const QList<TuningProfile>& profiles() const { return m_profiles; }
    /// Checks the type and the bounds. An unknown parameter only has generic checks.
    [[nodiscard]] Status validate(const QString& key, const QString& value) const;

private:
    QMap<QString, SysctlParameter> m_parameters;
    QList<TuningProfile> m_profiles;
};

struct SysctlValue { QString key, value; bool writable{false}; bool readable{true}; };

/// Every parameter of the running kernel.
[[nodiscard]] QList<SysctlValue> readSysctls(const IFileSystem& files, const QString& prefix = {});
/// Changes of a profile that differ from the running system and that exist on it.
[[nodiscard]] QList<TuningChange> profileDifferences(const TuningProfile& profile, const IFileSystem& files);

} // namespace lke
