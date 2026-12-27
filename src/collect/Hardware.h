/// @file Hardware.h
/// Exhaustive inventory of the hardware, in the spirit of lshw and dmidecode.
///
/// The source of truth is sysfs. The SMBIOS tables add the physical description that the
/// firmware knows (memory slots, serial numbers), and only root can read them.
#pragma once

#include "core/FileSystem.h"
#include "core/Text.h"

namespace lke {

enum class HardwareCategory {
    System, Firmware, Processor, Memory, Graphics, Display, Storage, Network, Audio, Usb, Input, Camera, Bridge, Bus,
    Power, Sensor, Security, Other
};
[[nodiscard]] QString categoryName(HardwareCategory category);

struct HardwareProperty { QString name, value; };

struct HardwareComponent
{
    HardwareCategory category{HardwareCategory::Other};
    QString name;
    QString address;  ///< Such as "pci 0000:01:00.0" or "usb 1-2".
    QString driver;   ///< Bound driver, or empty.
    QString module;   ///< Kernel module that provides the driver; empty when built in.
    QString path;     ///< Directory in sysfs.
    QList<HardwareProperty> properties;

    void add(const QString& property, const QString& value); ///< Ignores an empty value.
};

/// Names of the vendors and devices (pci.ids and usb.ids).
class HardwareNames
{
public:
    static HardwareNames load(const IFileSystem& files);
    void parse(const QByteArray& bytes, bool usb);

    [[nodiscard]] QString vendor(bool usb, const QString& id) const;
    [[nodiscard]] QString device(bool usb, const QString& vendor, const QString& id) const;
    [[nodiscard]] QString pciClass(const QString& code) const; ///< Four hexadecimal digits.

private:
    QHash<QString, QString> m_names;
};

namespace parse {
/// Structures of the SMBIOS specification 3.x that describe the machine.
[[nodiscard]] QList<HardwareComponent> smbios(const QByteArray& table);
/// Category from the PCI class code ("0x010802").
[[nodiscard]] HardwareCategory pciCategory(const QString& classCode);
} // namespace parse

class HardwareCollector
{
public:
    explicit HardwareCollector(std::shared_ptr<const IFileSystem> files);

    [[nodiscard]] QList<HardwareComponent> collect() const;

private:
    using List = QList<HardwareComponent>;
    void system(List& list) const;
    void processors(List& list) const;
    void memory(List& list) const;
    void pci(List& list) const;
    void usb(List& list) const;
    void storage(List& list) const;
    void network(List& list) const;
    void displays(List& list) const;
    void audio(List& list) const;
    void input(List& list) const;
    void power(List& list) const;
    void sensors(List& list) const;
    void security(List& list) const;
    void buses(List& list) const;
    void bindDriver(HardwareComponent& component) const;
    [[nodiscard]] QString attribute(const HardwareComponent& component, const QString& name) const;

    std::shared_ptr<const IFileSystem> m_files;
    HardwareNames m_names;
};

/// Complete inventory as Markdown, for a bug report.
[[nodiscard]] QString hardwareReport(const QList<HardwareComponent>& components);

} // namespace lke
