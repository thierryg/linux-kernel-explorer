/// @file Devices.h
/// Nodes of /dev, the driver behind each one, and the udev rules that concern it.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

#include <QMap>

namespace lke {

struct DeviceNode
{
    QString path, subsystem, driver, module, systemPath, owner, group;
    bool block{false};
    quint32 major{0}, minor{0}, mode{0};
    QStringList links;                 ///< Symbolic links created by udev.
    QMap<QString, QString> properties; ///< Database of udev.
};

/// One rule file line, already split in conditions and actions.
struct UdevRule
{
    struct Token { QString key, attribute, operation, value; };
    QString file;
    int line{0};
    QString source;
    QList<Token> conditions, actions;
    QString label, jump; ///< LABEL and GOTO.
};

struct UdevMatch
{
    UdevRule rule;
    bool certain{true}; ///< False when a condition can only be evaluated by udev itself.
};

namespace parse {
[[nodiscard]] QList<UdevRule> udevRules(const QString& file, const QByteArray& bytes);
/// Database file /run/udev/data/b8:0.
void udevDatabase(const QByteArray& bytes, DeviceNode& device);
/// Maps "block 8" or "char 10" to the name registered by the driver (/proc/devices).
[[nodiscard]] QHash<QString, QString> majorNumbers(const QByteArray& bytes);
} // namespace parse

class DeviceCollector
{
public:
    explicit DeviceCollector(std::shared_ptr<const IFileSystem> files) : m_files(std::move(files)) {}

    /// Every character and block device below /dev.
    [[nodiscard]] QList<DeviceNode> devices() const;
    /// Rules of every directory, in the order used by udev. A file in /etc replaces the
    /// file of the same name in /usr/lib.
    [[nodiscard]] QList<UdevRule> rules() const;
    /// Rules with an effect whose conditions match the device, following GOTO jumps.
    [[nodiscard]] QList<UdevMatch> matches(const DeviceNode& device, const QList<UdevRule>& rules) const;

private:
    void walk(const QString& directory, QList<DeviceNode>& result) const;
    void describe(DeviceNode& device) const;

    std::shared_ptr<const IFileSystem> m_files;
};

} // namespace lke
