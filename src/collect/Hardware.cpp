#include "collect/Hardware.h"

#include <QMap>
#include <QRegularExpression>
#include <QSet>

#include <algorithm>
#include <sys/utsname.h>

namespace lke {
namespace {

QString last(const QString& path)
{
    return path.section(QLatin1Char('/'), -1);
}

QString hexadecimal(QString value)
{
    return value.startsWith("0x"_s) ? value.mid(2) : value;
}

/// Little-endian reader with bounds checking, for tables written by the firmware.
class TableReader
{
public:
    explicit TableReader(const QByteArray& bytes) : m_bytes(bytes) {}
    [[nodiscard]] quint64 value(qsizetype offset, int size) const
    {
        quint64 result = 0;
        for (int i = size - 1; i >= 0; --i) {
            result = result << 8U | (offset + i < m_bytes.size() ? static_cast<quint8>(m_bytes[offset + i]) : 0U);
        }
        return result;
    }

private:
    const QByteArray& m_bytes;
};

} // namespace

QString categoryName(HardwareCategory category)
{
    using enum HardwareCategory;
    switch (category) {
    case System: return Tr::tr("System");
    case Firmware: return Tr::tr("Firmware");
    case Processor: return Tr::tr("Processor");
    case Memory: return Tr::tr("Memory");
    case Graphics: return Tr::tr("Graphics");
    case Display: return Tr::tr("Display");
    case Storage: return Tr::tr("Storage");
    case Network: return Tr::tr("Network");
    case Audio: return Tr::tr("Audio");
    case Usb: return Tr::tr("USB");
    case Input: return Tr::tr("Input");
    case Camera: return Tr::tr("Camera");
    case Bridge: return Tr::tr("Bridges and controllers");
    case Bus: return Tr::tr("Buses");
    case Power: return Tr::tr("Power");
    case Sensor: return Tr::tr("Sensors");
    case Security: return Tr::tr("Security");
    case Other: return Tr::tr("Other");
    }
    return {};
}

void HardwareComponent::add(const QString& property, const QString& value)
{
    if (!value.isEmpty()) {
        properties.append({property, value});
    }
}

// ---- Names --------------------------------------------------------------------------

HardwareNames HardwareNames::load(const IFileSystem& files)
{
    HardwareNames names;
    for (const bool usb : {false, true}) {
        for (const auto& directory : {"/usr/share/hwdata/"_s, "/usr/share/misc/"_s, "/var/lib/usbutils/"_s}) {
            if (const auto content = files.read(directory + (usb ? "usb.ids"_s : "pci.ids"_s))) {
                names.parse(*content, usb);
                break;
            }
        }
    }
    return names;
}

void HardwareNames::parse(const QByteArray& bytes, bool usb)
{
    // Keys: "p8086", "p80861234", "c0108". The class list starts with "C xx".
    const auto prefix = usb ? "u"_s : "p"_s;
    QString vendor;
    bool classes = false;
    for (const auto& line : text::lines(bytes)) {
        if (line.isEmpty() || line.startsWith(QLatin1Char('#')) || line.startsWith("\t\t"_s)) {
            continue;
        }
        if (line.startsWith(QLatin1Char('\t'))) {
            if (!vendor.isEmpty()) {
                const int width = classes ? 2 : 4;
                m_names.insert(vendor + line.mid(1, width).toLower(), line.mid(1 + width).trimmed());
            }
            continue;
        }
        classes = line.startsWith("C "_s) && !usb;
        const auto code = classes ? line.mid(2, 2) : line.left(4);
        bool valid = false;
        (void)code.toUInt(&valid, 16);
        vendor = valid ? (classes ? "c"_s : prefix) + code.toLower() : QString();
        if (valid) {
            m_names.insert(vendor, line.mid(4).trimmed());
        }
    }
}

QString HardwareNames::vendor(bool usb, const QString& id) const
{
    return m_names.value((usb ? "u"_s : "p"_s) + hexadecimal(id), id);
}

QString HardwareNames::device(bool usb, const QString& vendor, const QString& id) const
{
    return m_names.value((usb ? "u"_s : "p"_s) + hexadecimal(vendor) + hexadecimal(id));
}

QString HardwareNames::pciClass(const QString& code) const
{
    return m_names.value("c"_s + code.left(4), m_names.value("c"_s + code.left(2)));
}

// ---- Tables -------------------------------------------------------------------------

HardwareCategory parse::pciCategory(const QString& classCode)
{
    using enum HardwareCategory;
    const auto code = hexadecimal(classCode);
    switch (code.left(2).toInt(nullptr, 16)) {
    case 0x01: return Storage;
    case 0x02:
    case 0x0d: return Network;
    case 0x03: return Graphics;
    case 0x04: return code.mid(2, 2) == "00"_s ? Camera : Audio;
    case 0x05: return Memory;
    case 0x06: return Bridge;
    case 0x0c: return code.mid(2, 2) == "03"_s ? Usb : Bus;
    case 0x10: return Security;
    default: return Other;
    }
}

QList<HardwareComponent> parse::smbios(const QByteArray& table)
{
    QList<HardwareComponent> result;
    static const QHash<int, QString> memoryTypes{{0x12, "DDR"_s}, {0x13, "DDR2"_s}, {0x18, "DDR3"_s}, {0x1a, "DDR4"_s},
                                                 {0x1b, "LPDDR"_s}, {0x1c, "LPDDR2"_s}, {0x1d, "LPDDR3"_s}, {0x1e, "LPDDR4"_s},
                                                 {0x20, "HBM"_s}, {0x21, "HBM2"_s}, {0x22, "DDR5"_s}, {0x23, "LPDDR5"_s}};
    static const QHash<int, QString> formFactors{{0x09, "DIMM"_s}, {0x0d, "SODIMM"_s}, {0x0b, "Row of chips"_s}, {0x10, "Die"_s}};
    static const QHash<int, QString> slotTypes{{0x06, "PCI"_s}, {0xa5, "PCI Express"_s}, {0x14, "M.2 (key A)"_s}, {0x15, "M.2 (key E)"_s}, {0x16, "M.2 (key B)"_s}, {0x17, "M.2 (key M)"_s}};
    qsizetype offset = 0;
    while (offset + 4 <= table.size()) {
        const auto type = static_cast<quint8>(table[offset]);
        const auto length = static_cast<quint8>(table[offset + 1]);
        if (length < 4 || offset + length > table.size()) {
            break;
        }
        // The formatted area is followed by strings that end with a zero, then another zero.
        const auto end = table.indexOf(QByteArray(2, '\0'), offset + length);
        if (end < 0) {
            break;
        }
        const auto body = table.mid(offset, length);
        const auto strings = table.mid(offset + length, end - offset - length).split('\0');
        const TableReader reader(body);
        const auto string = [&](int at) {
            const auto index = static_cast<qsizetype>(reader.value(at, 1));
            return index > 0 && index <= strings.size() ? text::decode(strings[index - 1]).trimmed() : QString();
        };
        HardwareComponent item;
        item.address = "smbios type %1"_s.arg(type);
        item.path = "/sys/firmware/dmi/tables/DMI"_s;
        if (type == 0) {
            item.category = HardwareCategory::Firmware;
            item.name = "%1 %2"_s.arg(string(0x04), string(0x05));
            item.add(Tr::tr("Date"), string(0x08));
        } else if (type == 2) {
            item.category = HardwareCategory::System;
            item.name = Tr::tr("Motherboard %1 %2").arg(string(0x04), string(0x05));
            item.add(Tr::tr("Version"), string(0x06));
            item.add(Tr::tr("Serial number"), string(0x07));
        } else if (type == 4) {
            item.category = HardwareCategory::Processor;
            item.name = Tr::tr("Socket %1").arg(string(0x04));
            item.add(Tr::tr("Model"), string(0x10));
            item.add(Tr::tr("Maximum frequency"), "%1 MHz"_s.arg(reader.value(0x14, 2)));
            item.add(Tr::tr("Current frequency"), "%1 MHz"_s.arg(reader.value(0x16, 2)));
            item.add(Tr::tr("External clock"), "%1 MHz"_s.arg(reader.value(0x12, 2)));
        } else if (type == 16) {
            item.category = HardwareCategory::Memory;
            item.name = Tr::tr("Memory array");
            const auto capacity = reader.value(0x07, 4);
            item.add(Tr::tr("Maximum capacity"), text::formatBytes(capacity == 0x80000000U ? static_cast<double>(reader.value(0x0f, 8)) : static_cast<double>(capacity) * 1024));
            item.add(Tr::tr("Slots"), QString::number(reader.value(0x0d, 2)));
            const auto correction = reader.value(0x06, 1);
            item.add("ECC"_s, correction >= 5 ? Tr::tr("yes") : Tr::tr("no"));
        } else if (type == 17) {
            item.category = HardwareCategory::Memory;
            const auto size = reader.value(0x0c, 2);
            const double bytes = size == 0x7fff ? static_cast<double>(reader.value(0x1c, 4) & 0x7fffffffU) * 1048576
                                 : (size & 0x8000U) != 0 ? static_cast<double>(size & 0x7fffU) * 1024
                                                         : static_cast<double>(size) * 1048576;
            const auto slot = string(0x10);
            if (size == 0 || size == 0xffff) {
                item.name = Tr::tr("Empty slot %1").arg(slot);
            } else {
                item.name = "%1 %2 (%3)"_s.arg(text::formatBytes(bytes), memoryTypes.value(static_cast<int>(reader.value(0x12, 1)), "RAM"_s), slot);
                item.add(Tr::tr("Manufacturer"), string(0x17));
                item.add(Tr::tr("Part number"), string(0x1a));
                item.add(Tr::tr("Serial number"), string(0x18));
                item.add(Tr::tr("Form factor"), formFactors.value(static_cast<int>(reader.value(0x0e, 1))));
                item.add(Tr::tr("Maximum speed"), "%1 MT/s"_s.arg(reader.value(0x15, 2)));
                item.add(Tr::tr("Configured speed"), "%1 MT/s"_s.arg(reader.value(0x20, 2)));
                item.add(Tr::tr("Voltage"), "%1 mV"_s.arg(reader.value(0x26, 2)));
                item.add(Tr::tr("Bank"), string(0x11));
                item.add(Tr::tr("Ranks"), QString::number(reader.value(0x1b, 1) & 0x0fU));
            }
        } else if (type == 9) {
            item.category = HardwareCategory::Bus;
            item.name = Tr::tr("Slot %1").arg(string(0x04));
            item.add(Tr::tr("Type"), slotTypes.value(static_cast<int>(reader.value(0x05, 1))));
            item.add(Tr::tr("State"), reader.value(0x07, 1) == 4 ? Tr::tr("in use") : Tr::tr("available"));
        }
        if (!item.name.isEmpty()) {
            result.append(item);
        }
        if (type == 127) {
            break;
        }
        offset = end + 2;
    }
    return result;
}

// ---- Collection ---------------------------------------------------------------------

HardwareCollector::HardwareCollector(std::shared_ptr<const IFileSystem> files)
    : m_files(std::move(files)), m_names(HardwareNames::load(*m_files))
{
}

QString HardwareCollector::attribute(const HardwareComponent& component, const QString& name) const
{
    return m_files->text(component.path + QLatin1Char('/') + name).trimmed();
}

void HardwareCollector::bindDriver(HardwareComponent& component) const
{
    component.driver = last(m_files->link(component.path + "/driver"_s));
    component.module = last(m_files->link(component.path + "/driver/module"_s));
}

QList<HardwareComponent> HardwareCollector::collect() const
{
    List list;
    system(list);
    processors(list);
    memory(list);
    pci(list);
    displays(list);
    storage(list);
    network(list);
    audio(list);
    usb(list);
    input(list);
    power(list);
    sensors(list);
    security(list);
    buses(list);
    return list;
}

void HardwareCollector::system(List& list) const
{
    HardwareComponent machine{HardwareCategory::System, {}, "dmi"_s, {}, {}, "/sys/class/dmi/id"_s, {}};
    machine.name = "%1 %2"_s.arg(attribute(machine, "sys_vendor"_s), attribute(machine, "product_name"_s)).trimmed();
    if (machine.name.isEmpty()) {
        machine.name = m_files->text("/proc/device-tree/model"_s); // ARM and RISC-V boards.
    }
    utsname kernel{};
    ::uname(&kernel);
    static const QHash<QString, QString> chassis{{"3"_s, "Desktop"_s}, {"7"_s, "Tower"_s}, {"8"_s, "Portable"_s}, {"9"_s, "Laptop"_s},
        {"10"_s, "Notebook"_s}, {"13"_s, "All in one"_s}, {"17"_s, "Main server chassis"_s}, {"23"_s, "Rack mount"_s}, {"31"_s, "Convertible"_s}};
    machine.add(Tr::tr("Architecture"), QString::fromLatin1(kernel.machine));
    machine.add(Tr::tr("Chassis"), chassis.value(attribute(machine, "chassis_type"_s)));
    machine.add(Tr::tr("Family"), attribute(machine, "product_family"_s));
    machine.add(Tr::tr("Reference"), attribute(machine, "product_sku"_s));
    machine.add(Tr::tr("Serial number"), attribute(machine, "product_serial"_s));
    machine.add(Tr::tr("Motherboard"), "%1 %2 %3"_s.arg(attribute(machine, "board_vendor"_s), attribute(machine, "board_name"_s), attribute(machine, "board_version"_s)).trimmed());
    machine.add("Modalias"_s, attribute(machine, "modalias"_s));
    list.append(machine);

    HardwareComponent firmware{HardwareCategory::Firmware, {}, "bios"_s, {}, {}, "/sys/class/dmi/id"_s, {}};
    firmware.name = "%1 %2"_s.arg(attribute(firmware, "bios_vendor"_s), attribute(firmware, "bios_version"_s)).trimmed();
    firmware.add(Tr::tr("Date"), attribute(firmware, "bios_date"_s));
    firmware.add(Tr::tr("Release"), attribute(firmware, "bios_release"_s));
    firmware.add(Tr::tr("Controller firmware"), attribute(firmware, "ec_firmware_release"_s));
    firmware.add(Tr::tr("Boot mode"), m_files->exists("/sys/firmware/efi"_s) ? "UEFI %1 bit"_s.arg(m_files->text("/sys/firmware/efi/fw_platform_size"_s)) : "BIOS (legacy)"_s);
    firmware.add(Tr::tr("ACPI tables"), m_files->list("/sys/firmware/acpi/tables"_s).filter(QRegularExpression("^[A-Z0-9]{3,}$"_s)).join(QLatin1Char(' ')));
    list.append(firmware);
    // Only the memory modules and slots add something to what sysfs already gives.
    for (const auto& item : parse::smbios(m_files->read("/sys/firmware/dmi/tables/DMI"_s).value_or(QByteArray()))) {
        if (item.category != HardwareCategory::Firmware) {
            list.append(item);
        }
    }
}

void HardwareCollector::processors(List& list) const
{
    // One component per package; /proc/cpuinfo repeats a block per logical processor.
    QMap<QString, HardwareComponent> packages;
    QHash<QString, QStringList> logical;
    QHash<QString, QSet<QString>> cores;
    const auto content = QString::fromUtf8(m_files->read("/proc/cpuinfo"_s).value_or(QByteArray()));
    for (const auto& block : content.split("\n\n"_s, Qt::SkipEmptyParts)) {
        QHash<QString, QString> fields;
        for (const auto& line : block.split(QLatin1Char('\n'))) {
            fields.insert(line.section(QLatin1Char(':'), 0, 0).trimmed(), line.section(QLatin1Char(':'), 1).trimmed());
        }
        if (!fields.contains("processor"_s)) {
            continue;
        }
        const auto package = fields.value("physical id"_s, "0"_s);
        logical[package].append(fields.value("processor"_s));
        cores[package].insert(fields.value("core id"_s, fields.value("processor"_s)));
        if (packages.contains(package)) {
            continue;
        }
        auto& cpu = packages[package];
        cpu.category = HardwareCategory::Processor;
        cpu.address = "cpu package %1"_s.arg(package);
        cpu.path = "/sys/devices/system/cpu"_s;
        cpu.name = fields.value("model name"_s, fields.value("CPU part"_s, "CPU"_s));
        cpu.driver = m_files->text(cpu.path + "/cpufreq/policy0/scaling_driver"_s);
        cpu.add(Tr::tr("Vendor"), fields.value("vendor_id"_s, fields.value("CPU implementer"_s)));
        if (fields.contains("cpu family"_s)) {
            cpu.add(Tr::tr("Family, model, stepping"), "%1, %2, %3"_s.arg(fields.value("cpu family"_s), fields.value("model"_s), fields.value("stepping"_s)));
        }
        cpu.add(Tr::tr("Microcode"), fields.value("microcode"_s));
        cpu.add(Tr::tr("Address sizes"), fields.value("address sizes"_s));
        cpu.add("TLB"_s, fields.value("TLB size"_s));
        const auto flags = fields.value("flags"_s, fields.value("Features"_s)).split(QLatin1Char(' '));
        QStringList notable;
        for (const auto& [flag, meaning] : {std::pair{"vmx"_s, "Intel VT-x"_s}, {"svm"_s, "AMD-V"_s}, {"aes"_s, "AES-NI"_s}, {"sha_ni"_s, "SHA"_s},
                 {"avx"_s, "AVX"_s}, {"avx2"_s, "AVX2"_s}, {"avx512f"_s, "AVX-512"_s}, {"amx_tile"_s, "AMX"_s}, {"smep"_s, "SMEP"_s}, {"smap"_s, "SMAP"_s},
                 {"umip"_s, "UMIP"_s}, {"pku"_s, "PKU"_s}, {"la57"_s, "5-level paging"_s}, {"pdpe1gb"_s, "1 GiB pages"_s}, {"pcid"_s, "PCID"_s},
                 {"invpcid"_s, "INVPCID"_s}, {"nx"_s, "NX"_s}, {"rdrand"_s, "RDRAND"_s}, {"user_shstk"_s, "CET shadow stack"_s}, {"ibt"_s, "CET IBT"_s},
                 {"constant_tsc"_s, "constant TSC"_s}, {"nonstop_tsc"_s, "nonstop TSC"_s}, {"tsc_deadline_timer"_s, "TSC deadline timer"_s}, {"hypervisor"_s, "virtual machine"_s}}) {
            if (flags.contains(flag)) {
                notable.append(meaning);
            }
        }
        cpu.add(Tr::tr("Notable features"), notable.join(", "_s));
        cpu.add(Tr::tr("Hardware bugs"), fields.value("bugs"_s));
        cpu.add(Tr::tr("All flags"), flags.join(QLatin1Char(' ')));
    }
    for (auto it = packages.begin(); it != packages.end(); ++it) {
        QList<int> ids;
        for (const auto& id : logical.value(it.key())) {
            ids.append(id.toInt());
        }
        it->properties.prepend({Tr::tr("Cores, threads"), Tr::tr("%1 cores, %2 threads (%3)").arg(cores.value(it.key()).size()).arg(ids.size()).arg(text::formatCpuList(ids))});
        list.append(*it);
    }
    // Hybrid processors declare one PMU per type of core.
    for (const auto& [pmu, name] : {std::pair{"cpu_core"_s, Tr::tr("Performance cores")}, {"cpu_atom"_s, Tr::tr("Efficient cores")}}) {
        const auto path = "/sys/devices/"_s + pmu;
        if (const auto cpus = m_files->text(path + "/cpus"_s); !cpus.isEmpty()) {
            HardwareComponent item{HardwareCategory::Processor, name, pmu, {}, {}, path, {}};
            item.add(Tr::tr("Processors"), cpus);
            const auto first = text::cpuList(cpus).value(0);
            item.add(Tr::tr("Maximum frequency"), "%1 MHz"_s.arg(m_files->number("/sys/devices/system/cpu/cpu%1/cpufreq/cpuinfo_max_freq"_s.arg(first)) / 1000));
            list.append(item);
        }
    }
    QSet<QString> seen;
    for (const auto& cpu : m_files->list("/sys/devices/system/cpu"_s).filter(QRegularExpression("^cpu\\d+$"_s))) {
        const auto directory = "/sys/devices/system/cpu/%1/cache"_s.arg(cpu);
        for (const auto& index : m_files->list(directory).filter("index"_s)) {
            HardwareComponent cache{HardwareCategory::Processor, {}, {}, {}, {}, directory + QLatin1Char('/') + index, {}};
            const auto shared = attribute(cache, "shared_cpu_list"_s);
            const auto key = attribute(cache, "level"_s) + attribute(cache, "type"_s) + shared;
            if (seen.contains(key)) {
                continue;
            }
            seen.insert(key);
            cache.name = Tr::tr("Cache L%1 %2, %3").arg(attribute(cache, "level"_s), attribute(cache, "type"_s), attribute(cache, "size"_s));
            cache.address = "cpu "_s + shared;
            cache.add(Tr::tr("Associativity"), attribute(cache, "ways_of_associativity"_s));
            cache.add(Tr::tr("Sets"), attribute(cache, "number_of_sets"_s));
            cache.add(Tr::tr("Line"), attribute(cache, "coherency_line_size"_s) + " B"_s);
            list.append(cache);
        }
    }
}

void HardwareCollector::memory(List& list) const
{
    for (const auto& node : m_files->list("/sys/devices/system/node"_s).filter(QRegularExpression("^node\\d+$"_s))) {
        HardwareComponent item{HardwareCategory::Memory, Tr::tr("NUMA node %1").arg(node.mid(4)), node, {}, {}, "/sys/devices/system/node/"_s + node, {}};
        const auto total = text::words(attribute(item, "meminfo"_s).section(QLatin1Char('\n'), 0, 0)).value(3);
        item.add(Tr::tr("Capacity"), text::formatBytes(static_cast<double>(text::number(total)) * 1024));
        item.add(Tr::tr("Processors"), attribute(item, "cpulist"_s));
        item.add(Tr::tr("Distances"), attribute(item, "distance"_s));
        list.append(item);
    }
    for (const auto& controller : m_files->list("/sys/devices/system/edac/mc"_s).filter(QRegularExpression("^mc\\d+$"_s))) {
        HardwareComponent item{HardwareCategory::Memory, {}, controller, {}, {}, "/sys/devices/system/edac/mc/"_s + controller, {}};
        item.name = Tr::tr("Memory controller %1").arg(attribute(item, "mc_name"_s));
        item.add(Tr::tr("Corrected errors"), attribute(item, "ce_count"_s));
        item.add(Tr::tr("Uncorrected errors"), attribute(item, "ue_count"_s));
        list.append(item);
    }
}

void HardwareCollector::pci(List& list) const
{
    for (const auto& address : m_files->list("/sys/bus/pci/devices"_s)) {
        HardwareComponent item;
        item.address = "pci "_s + address;
        item.path = "/sys/bus/pci/devices/"_s + address;
        const auto code = attribute(item, "class"_s), vendor = attribute(item, "vendor"_s), device = attribute(item, "device"_s);
        item.category = parse::pciCategory(code);
        const auto model = m_names.device(false, vendor, device);
        item.name = "%1 %2"_s.arg(m_names.vendor(false, vendor), model.isEmpty() ? device : model);
        bindDriver(item);
        item.add(Tr::tr("Class"), "%1 (%2)"_s.arg(m_names.pciClass(hexadecimal(code)), code));
        item.add(Tr::tr("Identifier"), "%1:%2, rev %3"_s.arg(hexadecimal(vendor), hexadecimal(device), hexadecimal(attribute(item, "revision"_s))));
        const auto subsystemVendor = attribute(item, "subsystem_vendor"_s);
        item.add(Tr::tr("Subsystem"), "%1 (%2:%3)"_s.arg(m_names.vendor(false, subsystemVendor), hexadecimal(subsystemVendor), hexadecimal(attribute(item, "subsystem_device"_s))));
        const auto speed = attribute(item, "current_link_speed"_s), width = attribute(item, "current_link_width"_s);
        if (!speed.isEmpty() && width != "0"_s) {
            item.add(Tr::tr("PCI Express link"), Tr::tr("%1 x%2 (maximum: %3 x%4)").arg(speed, width, attribute(item, "max_link_speed"_s), attribute(item, "max_link_width"_s)));
        }
        item.add("IRQ"_s, attribute(item, "irq"_s));
        const auto vectors = m_files->list(item.path + "/msi_irqs"_s).size();
        item.add("MSI/MSI-X"_s, vectors > 0 ? Tr::tr("%1 vectors").arg(vectors) : QString());
        item.add(Tr::tr("IOMMU group"), last(m_files->link(item.path + "/iommu_group"_s)));
        item.add(Tr::tr("NUMA node"), attribute(item, "numa_node"_s) == "-1"_s ? QString() : attribute(item, "numa_node"_s));
        item.add(Tr::tr("Power state"), "%1, %2"_s.arg(attribute(item, "power_state"_s), attribute(item, "power/runtime_status"_s)));
        QStringList regions;
        const auto resources = attribute(item, "resource"_s).split(QLatin1Char('\n'));
        for (qsizetype i = 0; i < std::min<qsizetype>(resources.size(), 6); ++i) {
            const auto fields = resources[i].split(QLatin1Char(' '));
            const auto start = fields.value(0).toULongLong(nullptr, 16), end = fields.value(1).toULongLong(nullptr, 16);
            if (end > start) {
                regions.append("BAR%1 %2 [%3]"_s.arg(i).arg(fields[0], text::formatBytes(static_cast<double>(end - start + 1))));
            }
        }
        item.add(Tr::tr("Memory regions"), regions.join("\n"_s));
        const auto errors = text::words(attribute(item, "aer_dev_correctable"_s).section("TOTAL_ERR_COR"_s, 1)).value(0);
        item.add(Tr::tr("Corrected PCIe errors"), errors == "0"_s ? QString() : errors);
        item.add("Modalias"_s, attribute(item, "modalias"_s));
        list.append(item);
    }
}

void HardwareCollector::usb(List& list) const
{
    for (const auto& name : m_files->list("/sys/bus/usb/devices"_s)) {
        if (name.contains(QLatin1Char(':'))) {
            continue; // Interfaces are read with their device.
        }
        HardwareComponent item{HardwareCategory::Usb, {}, "usb "_s + name, {}, {}, "/sys/bus/usb/devices/"_s + name, {}};
        const auto vendor = attribute(item, "idVendor"_s), product = attribute(item, "idProduct"_s);
        const auto model = m_names.device(true, vendor, product);
        item.name = "%1 %2"_s.arg(m_names.vendor(true, vendor), model.isEmpty() ? attribute(item, "product"_s) : model).trimmed();
        item.add(Tr::tr("Identifier"), "%1:%2, rev %3"_s.arg(vendor, product, attribute(item, "bcdDevice"_s)));
        item.add(Tr::tr("Declared name"), "%1 %2"_s.arg(attribute(item, "manufacturer"_s), attribute(item, "product"_s)).trimmed());
        item.add(Tr::tr("Serial number"), attribute(item, "serial"_s));
        item.add(Tr::tr("USB version"), attribute(item, "version"_s));
        item.add(Tr::tr("Speed"), attribute(item, "speed"_s) + " Mb/s"_s);
        item.add(Tr::tr("Maximum power"), attribute(item, "bMaxPower"_s));
        item.add(Tr::tr("Power management"), attribute(item, "power/control"_s));
        QStringList drivers;
        for (const auto& interface : m_files->list(item.path).filter(QRegularExpression("^%1:"_s.arg(QRegularExpression::escape(name))))) {
            const auto path = item.path + QLatin1Char('/') + interface;
            const auto driver = last(m_files->link(path + "/driver"_s));
            item.add(Tr::tr("Interface %1").arg(interface.section(QLatin1Char('.'), -1)),
                     Tr::tr("class %1, driver %2").arg(m_files->text(path + "/bInterfaceClass"_s), driver.isEmpty() ? "-"_s : driver));
            if (!driver.isEmpty() && !drivers.contains(driver)) {
                drivers.append(driver);
                item.module = last(m_files->link(path + "/driver/module"_s));
            }
        }
        bindDriver(item);
        if (!drivers.isEmpty()) {
            item.driver = drivers.join(", "_s);
            const auto path = item.path + "/%1:1.0/driver/module"_s.arg(name);
            item.module = last(m_files->link(path));
        }
        list.append(item);
    }
}

void HardwareCollector::storage(List& list) const
{
    static const QRegularExpression ignored("^(loop|ram)\\d+$"_s);
    for (const auto& name : m_files->list("/sys/block"_s)) {
        if (ignored.match(name).hasMatch()) {
            continue;
        }
        HardwareComponent item{HardwareCategory::Storage, {}, name, {}, {}, "/sys/block/"_s + name, {}};
        const double size = static_cast<double>(m_files->number(item.path + "/size"_s)) * 512;
        const auto mapped = attribute(item, "dm/name"_s);
        const auto model = attribute(item, "device/model"_s);
        item.name = "%1 (%2)"_s.arg(!mapped.isEmpty() ? mapped : model.isEmpty() ? name : model, text::formatBytes(size));
        // The driver belongs to the controller for NVMe, and to the disk for SCSI.
        for (const auto& suffix : {"/device/driver"_s, "/device/device/driver"_s}) {
            if (const auto driver = m_files->link(item.path + suffix); !driver.isEmpty()) {
                item.driver = last(driver);
                item.module = last(m_files->link(item.path + suffix + "/module"_s));
                break;
            }
        }
        item.add(Tr::tr("Serial number"), attribute(item, "device/serial"_s));
        item.add(Tr::tr("Firmware"), attribute(item, "device/firmware_rev"_s) + attribute(item, "device/rev"_s));
        item.add(Tr::tr("Technology"), attribute(item, "queue/rotational"_s) == "1"_s ? Tr::tr("rotating disk") : Tr::tr("solid state"));
        item.add(Tr::tr("Removable"), attribute(item, "removable"_s) == "1"_s ? Tr::tr("yes") : Tr::tr("no"));
        item.add(Tr::tr("Sectors"), Tr::tr("%1 B logical, %2 B physical").arg(attribute(item, "queue/logical_block_size"_s), attribute(item, "queue/physical_block_size"_s)));
        item.add(Tr::tr("I/O scheduler"), attribute(item, "queue/scheduler"_s));
        item.add(Tr::tr("Hardware queues"), QString::number(m_files->list(item.path + "/mq"_s).size()));
        item.add(Tr::tr("Queue depth"), attribute(item, "queue/nr_requests"_s));
        item.add(Tr::tr("Write cache"), attribute(item, "queue/write_cache"_s));
        item.add("TRIM"_s, m_files->number(item.path + "/queue/discard_max_bytes"_s) > 0 ? Tr::tr("yes") : Tr::tr("no"));
        QStringList partitions;
        for (const auto& child : m_files->list(item.path)) {
            if (child.startsWith(name) && m_files->exists(item.path + QLatin1Char('/') + child + "/partition"_s)) {
                partitions.append("%1 (%2)"_s.arg(child, text::formatBytes(static_cast<double>(m_files->number(item.path + QLatin1Char('/') + child + "/size"_s)) * 512)));
            }
        }
        item.add(Tr::tr("Partitions"), partitions.join(", "_s));
        item.add(Tr::tr("Built on"), m_files->list(item.path + "/slaves"_s).join(", "_s));
        list.append(item);
    }
}

void HardwareCollector::network(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/net"_s)) {
        HardwareComponent item{HardwareCategory::Network, name, "net "_s + name, {}, {}, "/sys/class/net/"_s + name, {}};
        const bool physical = m_files->exists(item.path + "/device"_s);
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.module = last(m_files->link(item.path + "/device/driver/module"_s));
        item.add(Tr::tr("Type"), !physical ? Tr::tr("virtual") : m_files->exists(item.path + "/wireless"_s) ? Tr::tr("wireless") : Tr::tr("wired"));
        item.add(Tr::tr("Address"), attribute(item, "address"_s));
        item.add(Tr::tr("State"), attribute(item, "operstate"_s));
        const int speed = attribute(item, "speed"_s).toInt();
        item.add(Tr::tr("Speed"), speed > 0 ? "%1 Mb/s %2"_s.arg(speed).arg(attribute(item, "duplex"_s)) : QString());
        item.add("MTU"_s, attribute(item, "mtu"_s));
        const auto queues = m_files->list(item.path + "/queues"_s);
        item.add(Tr::tr("Queues"), "%1 RX, %2 TX"_s.arg(queues.filter("rx-"_s).size()).arg(queues.filter("tx-"_s).size()));
        item.add(Tr::tr("Transmit queue length"), attribute(item, "tx_queue_len"_s));
        list.append(item);
    }
}

void HardwareCollector::displays(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/drm"_s)) {
        if (!name.contains(QLatin1Char('-'))) {
            continue;
        }
        HardwareComponent item{HardwareCategory::Display, name.section(QLatin1Char('-'), 1), "drm "_s + name, {}, {}, "/sys/class/drm/"_s + name, {}};
        item.driver = last(m_files->link("/sys/class/drm/%1/device/driver"_s.arg(name.section(QLatin1Char('-'), 0, 0))));
        item.add(Tr::tr("State"), attribute(item, "status"_s));
        item.add(Tr::tr("Preferred mode"), attribute(item, "modes"_s).section(QLatin1Char('\n'), 0, 0));
        // EDID: the manufacturer is three letters of five bits, and descriptor 0xFC the name.
        const auto edid = m_files->read(item.path + "/edid"_s).value_or(QByteArray());
        if (edid.size() >= 128) {
            const auto code = static_cast<unsigned>(static_cast<quint8>(edid[8])) << 8U | static_cast<quint8>(edid[9]);
            const auto letter = [code](unsigned shift) { return QChar(static_cast<char16_t>('A' - 1 + ((code >> shift) & 31U))); };
            item.add(Tr::tr("Manufacturer"), QString(letter(10)) + letter(5) + letter(0));
            item.add(Tr::tr("Year"), QString::number(1990 + static_cast<quint8>(edid[17])));
            item.add(Tr::tr("Size"), "%1 x %2 cm"_s.arg(static_cast<quint8>(edid[21])).arg(static_cast<quint8>(edid[22])));
            for (qsizetype offset = 54; offset + 18 <= 126; offset += 18) {
                if (edid.mid(offset, 4) == QByteArray("\0\0\0\xfc", 4)) {
                    item.add(Tr::tr("Model"), QString::fromLatin1(edid.mid(offset + 5, 13)).trimmed());
                }
            }
        }
        list.append(item);
    }
}

void HardwareCollector::audio(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/sound"_s).filter(QRegularExpression("^card\\d+$"_s))) {
        HardwareComponent item{HardwareCategory::Audio, {}, "alsa "_s + name, {}, {}, "/sys/class/sound/"_s + name, {}};
        item.name = Tr::tr("Sound card %1").arg(attribute(item, "id"_s));
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.module = last(m_files->link(item.path + "/device/driver/module"_s));
        const auto proc = "/proc/asound/"_s + name;
        QStringList codecs;
        for (const auto& codec : m_files->list(proc).filter("codec#"_s)) {
            codecs.append(m_files->text(proc + QLatin1Char('/') + codec).section(QLatin1Char('\n'), 0, 0).section(QLatin1Char(':'), 1).trimmed());
        }
        item.add("Codecs"_s, codecs.join(", "_s));
        item.add("PCM"_s, m_files->list(proc).filter("pcm"_s).join(", "_s));
        list.append(item);
    }
}

void HardwareCollector::input(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/input"_s).filter(QRegularExpression("^input\\d+$"_s))) {
        HardwareComponent item{HardwareCategory::Input, {}, name, {}, {}, "/sys/class/input/"_s + name, {}};
        item.name = attribute(item, "name"_s);
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.module = last(m_files->link(item.path + "/device/driver/module"_s));
        item.add(Tr::tr("Physical location"), attribute(item, "phys"_s));
        item.add(Tr::tr("Identifier"), "%1:%2"_s.arg(attribute(item, "id/vendor"_s), attribute(item, "id/product"_s)));
        item.add(Tr::tr("Event nodes"), m_files->list(item.path).filter(QRegularExpression("^(event|mouse|js)\\d+$"_s)).join(", "_s));
        list.append(item);
    }
    for (const auto& name : m_files->list("/sys/class/video4linux"_s)) {
        HardwareComponent item{HardwareCategory::Camera, {}, "/dev/"_s + name, {}, {}, "/sys/class/video4linux/"_s + name, {}};
        item.name = attribute(item, "name"_s);
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.module = last(m_files->link(item.path + "/device/driver/module"_s));
        list.append(item);
    }
}

void HardwareCollector::power(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/power_supply"_s)) {
        HardwareComponent item{HardwareCategory::Power, name, "power "_s + name, {}, {}, "/sys/class/power_supply/"_s + name, {}};
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.add(Tr::tr("Type"), attribute(item, "type"_s));
        item.add(Tr::tr("State"), attribute(item, "status"_s));
        item.add(Tr::tr("Connected"), attribute(item, "online"_s));
        item.add(Tr::tr("Charge"), attribute(item, "capacity"_s).isEmpty() ? QString() : attribute(item, "capacity"_s) + " %"_s);
        item.add(Tr::tr("Cycles"), attribute(item, "cycle_count"_s));
        for (const auto& [full, design] : {std::pair{"charge_full"_s, "charge_full_design"_s}, {"energy_full"_s, "energy_full_design"_s}}) {
            if (const auto initial = attribute(item, design).toDouble(); initial > 0) {
                item.add(Tr::tr("Battery health"), text::formatPercent(100.0 * attribute(item, full).toDouble() / initial));
            }
        }
        item.add(Tr::tr("Manufacturer"), attribute(item, "manufacturer"_s));
        item.add(Tr::tr("Model"), attribute(item, "model_name"_s));
        item.add(Tr::tr("Chemistry"), attribute(item, "technology"_s));
        list.append(item);
    }
    for (const auto& name : m_files->list("/sys/class/powercap"_s).filter(QRegularExpression("^intel-rapl:\\d+$"_s))) {
        HardwareComponent item{HardwareCategory::Power, {}, name, {}, {}, "/sys/class/powercap/"_s + name, {}};
        item.name = Tr::tr("Power limits %1").arg(attribute(item, "name"_s));
        for (const auto& index : {"0"_s, "1"_s}) {
            const auto limit = attribute(item, "constraint_%1_power_limit_uw"_s.arg(index)).toDouble() / 1e6;
            item.add(attribute(item, "constraint_%1_name"_s.arg(index)), "%1 W"_s.arg(limit));
        }
        list.append(item);
    }
}

void HardwareCollector::sensors(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/hwmon"_s)) {
        HardwareComponent item{HardwareCategory::Sensor, {}, name, {}, {}, "/sys/class/hwmon/"_s + name, {}};
        item.name = attribute(item, "name"_s);
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.module = last(m_files->link(item.path + "/device/driver/module"_s));
        static const QRegularExpression reading("^(temp|fan|in|power|curr)\\d+_(input|average)$"_s);
        for (const auto& file : m_files->list(item.path)) {
            const auto match = reading.match(file);
            if (!match.hasMatch()) {
                continue;
            }
            const auto prefix = file.section(QLatin1Char('_'), 0, 0);
            const auto label = attribute(item, prefix + "_label"_s);
            const auto value = attribute(item, file);
            if (value.isEmpty()) {
                continue;
            }
            const auto kind = match.captured(1);
            const double raw = value.toDouble();
            item.add(label.isEmpty() ? prefix : label, kind == "temp"_s    ? "%1 °C"_s.arg(raw / 1000)
                                                       : kind == "fan"_s   ? "%1 RPM"_s.arg(raw)
                                                       : kind == "in"_s    ? "%1 V"_s.arg(raw / 1000)
                                                       : kind == "power"_s ? "%1 W"_s.arg(raw / 1e6)
                                                                           : "%1 A"_s.arg(raw / 1000));
        }
        list.append(item);
    }
    for (const auto& name : m_files->list("/sys/class/thermal"_s).filter("thermal_zone"_s)) {
        HardwareComponent item{HardwareCategory::Sensor, {}, name, {}, {}, "/sys/class/thermal/"_s + name, {}};
        item.name = Tr::tr("Thermal zone %1").arg(attribute(item, "type"_s));
        item.add(Tr::tr("Temperature"), "%1 °C"_s.arg(attribute(item, "temp"_s).toDouble() / 1000));
        item.add(Tr::tr("Policy"), attribute(item, "policy"_s));
        list.append(item);
    }
}

void HardwareCollector::security(List& list) const
{
    for (const auto& name : m_files->list("/sys/class/tpm"_s)) {
        HardwareComponent item{HardwareCategory::Security, {}, "/dev/"_s + name, {}, {}, "/sys/class/tpm/"_s + name, {}};
        item.name = "TPM %1"_s.arg(attribute(item, "tpm_version_major"_s));
        item.driver = last(m_files->link(item.path + "/device/driver"_s));
        item.add(Tr::tr("Description"), attribute(item, "device/description"_s));
        list.append(item);
    }
    const auto generator = "/sys/class/misc/hw_random"_s;
    if (m_files->exists(generator)) {
        HardwareComponent item{HardwareCategory::Security, Tr::tr("Random number generator"), "/dev/hwrng"_s, {}, {}, generator, {}};
        item.add(Tr::tr("Current source"), attribute(item, "rng_current"_s));
        item.add(Tr::tr("Available sources"), attribute(item, "rng_available"_s));
        list.append(item);
    }
    const auto units = m_files->list("/sys/class/iommu"_s);
    if (!units.isEmpty()) {
        HardwareComponent item{HardwareCategory::Security, "IOMMU"_s, units.join(", "_s), {}, {}, "/sys/class/iommu"_s, {}};
        item.add(Tr::tr("Groups"), QString::number(m_files->list("/sys/kernel/iommu_groups"_s).size()));
        list.append(item);
    }
}

void HardwareCollector::buses(List& list) const
{
    // Small devices soldered on the board. PCI and USB have their own function.
    for (const auto& bus : {"i2c"_s, "spi"_s, "thunderbolt"_s, "mmc"_s, "sdio"_s, "serio"_s, "platform"_s, "acpi"_s, "wmi"_s, "mei"_s, "typec"_s}) {
        const auto directory = "/sys/bus/%1/devices"_s.arg(bus);
        for (const auto& name : m_files->list(directory)) {
            HardwareComponent item{HardwareCategory::Bus, {}, "%1 %2"_s.arg(bus, name), {}, {}, directory + QLatin1Char('/') + name, {}};
            bindDriver(item);
            const auto declared = attribute(item, "name"_s);
            if (item.driver.isEmpty() && (bus == "acpi"_s || bus == "platform"_s || bus == "wmi"_s)) {
                continue; // Hundreds of firmware objects without driver.
            }
            const auto description = attribute(item, "description"_s);
            item.name = !declared.isEmpty() ? declared : !description.isEmpty() ? description : name;
            item.add(Tr::tr("Bus"), bus);
            item.add("ACPI HID"_s, attribute(item, "hid"_s));
            item.add("Modalias"_s, attribute(item, "modalias"_s));
            list.append(item);
        }
    }
}

QString hardwareReport(const QList<HardwareComponent>& components)
{
    QString report = "# "_s + Tr::tr("Hardware inventory") + "\n"_s;
    for (int category = 0; category <= static_cast<int>(HardwareCategory::Other); ++category) {
        bool first = true;
        for (const auto& item : components) {
            if (static_cast<int>(item.category) != category) {
                continue;
            }
            if (std::exchange(first, false)) {
                report += "\n## %1\n"_s.arg(categoryName(item.category));
            }
            report += "\n### %1\n\n- `%2`\n"_s.arg(item.name, item.address);
            if (!item.driver.isEmpty()) {
                report += "- %1: `%2` %3\n"_s.arg(Tr::tr("Driver"), item.driver, item.module);
            }
            for (const auto& property : item.properties) {
                report += "- %1: %2\n"_s.arg(property.name, QString(property.value).replace(QLatin1Char('\n'), "; "_s));
            }
        }
    }
    return report;
}

} // namespace lke
