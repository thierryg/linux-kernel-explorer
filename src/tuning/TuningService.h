/// @file TuningService.h
/// Transactional modification of kernel settings: validate, apply, verify, record, undo.
#pragma once

#include "core/FileSystem.h"
#include "tuning/SysctlCatalog.h"

#include <QDateTime>
#include <QJsonObject>

namespace lke {

/// Path of a tunable: a sysctl key, or an attribute that belongs to the allowed list.
[[nodiscard]] Result<QString> tunablePath(const QString& target);
/// Parameters that would give an indirect way to run a program as root.
[[nodiscard]] bool isForbidden(const QString& target);
/// False when the name of the target can designate something else after a reboot, such as
/// an interrupt number or "sda". Writing such a setting for the next boots would be unsafe.
[[nodiscard]] bool isPersistable(const QString& target);
/// "none [bfq] kyber" gives "bfq". Other texts are returned unchanged.
[[nodiscard]] QString selectedValue(const QString& text);
/// Ignores differences of white space.
[[nodiscard]] bool sameValue(const QString& a, const QString& b);

/// One group of changes that succeeded or failed as a whole.
struct TuningTransaction
{
    QString id;
    QDateTime time;
    quint32 uid{0};
    QString reason;
    QList<TuningChange> changes;
    bool persistent{false};
    bool rolledBack{false};
};
[[nodiscard]] QJsonObject toJson(const TuningTransaction& transaction);
[[nodiscard]] TuningTransaction transactionFromJson(const QJsonObject& json);
[[nodiscard]] QJsonArray toJson(const QList<TuningChange>& changes);
[[nodiscard]] QList<TuningChange> changesFromJson(const QJsonArray& json);

/// Where the service keeps its files. Replaced by the tests.
struct TuningPaths
{
    QString journal{"/var/lib/linux-kernel-explorer/journal"_s};
    /// Sorted after "99-sysctl.conf", which is a link to /etc/sysctl.conf and would win.
    QString sysctlFile{"/etc/sysctl.d/99-zz-linux-kernel-explorer.conf"_s};
    QString attributeFile{"/etc/tmpfiles.d/linux-kernel-explorer.conf"_s};
};

/// History of the transactions, one JSON file each (Memento).
class TuningJournal
{
public:
    explicit TuningJournal(QString directory) : m_directory(std::move(directory)) {}
    [[nodiscard]] Status save(const TuningTransaction& transaction) const;
    [[nodiscard]] Result<TuningTransaction> load(const QString& id) const;
    [[nodiscard]] QList<TuningTransaction> all() const; ///< Most recent first.

private:
    QString m_directory;
};

/// Settings applied again at each boot: sysctl.d for the parameters, and tmpfiles.d for
/// the attributes of /sys.
class PersistentSettings
{
public:
    explicit PersistentSettings(const TuningPaths& paths) : m_paths(paths) {}
    [[nodiscard]] QMap<QString, QString> load() const;
    [[nodiscard]] Status save(const QMap<QString, QString>& settings) const;

private:
    TuningPaths m_paths;
};

class TuningService
{
public:
    TuningService(std::shared_ptr<IFileSystem> files, const SysctlCatalog& catalog, TuningPaths paths = {});

    /// Applies every change or none. Each value is read again after it was written.
    [[nodiscard]] Result<TuningTransaction> apply(QList<TuningChange> changes, bool persistent, const QString& reason, quint32 uid);
    /// Restores the previous values of a transaction.
    [[nodiscard]] Result<TuningTransaction> rollback(const QString& id);
    /// Undoes every transaction, the most recent first. Used by the uninstallation.
    [[nodiscard]] Status rollbackAll();
    [[nodiscard]] QList<TuningTransaction> history() const { return m_journal.all(); }

private:
    [[nodiscard]] Status validate(const QList<TuningChange>& changes, bool persistent) const;
    [[nodiscard]] Status writeVerified(const QString& target, const QString& value) const;
    [[nodiscard]] Status restore(const QList<TuningChange>& changes) const;

    std::shared_ptr<IFileSystem> m_files;
    const SysctlCatalog& m_catalog;
    TuningJournal m_journal;
    PersistentSettings m_persistent;
};

} // namespace lke
