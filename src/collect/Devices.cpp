#include "collect/Devices.h"

#include <QRegularExpression>

#include <algorithm>
#include <grp.h>
#include <optional>
#include <pwd.h>

namespace lke {
namespace {

QString lastComponent(const QString& path)
{
    return path.section(QLatin1Char('/'), -1);
}

/// Answers the questions of the rules about one device and its parents.
class DeviceContext
{
public:
    DeviceContext(const IFileSystem& files, const DeviceNode& device) : m_files(files), m_device(device)
    {
        // Parents are the directories with a "uevent" file, up to /sys/devices.
        auto path = device.systemPath;
        while (path.startsWith("/sys/devices/"_s)) {
            if (files.exists(path + "/uevent"_s)) {
                m_chain.append(path);
            }
            path = path.section(QLatin1Char('/'), 0, -2);
        }
    }

    enum class Answer { No, Yes, Unknown };

    [[nodiscard]] Answer matches(const UdevRule& rule) const
    {
        auto answer = Answer::Yes;
        QList<UdevRule::Token> parentConditions;
        for (const auto& token : rule.conditions) {
            if (token.key == "KERNELS"_s || token.key == "SUBSYSTEMS"_s || token.key == "DRIVERS"_s || token.key == "ATTRS"_s) {
                parentConditions.append(token);
                continue;
            }
            const auto value = own(token);
            if (!value) {
                answer = Answer::Unknown;
            } else if (!compare(token, *value)) {
                return Answer::No;
            }
        }
        // All these conditions must be satisfied by the same parent.
        if (!parentConditions.isEmpty() && std::ranges::none_of(m_chain, [&](const auto& path) {
                return std::ranges::all_of(parentConditions, [&](const auto& token) { return compare(token, parent(token, path)); });
            })) {
            return Answer::No;
        }
        return answer;
    }

private:
    static bool compare(const UdevRule::Token& token, const QString& value)
    {
        return text::globMatch(token.value, value) == (token.operation == "=="_s);
    }

    [[nodiscard]] QString attribute(const QString& directory, const QString& name) const
    {
        return m_files.text(directory + QLatin1Char('/') + name);
    }

    /// Value of a condition on the device itself, or nothing when only udev knows it.
    [[nodiscard]] std::optional<QString> own(const UdevRule::Token& token) const
    {
        if (token.key == "KERNEL"_s) {
            return lastComponent(m_device.systemPath);
        }
        if (token.key == "SUBSYSTEM"_s) {
            return m_device.subsystem;
        }
        if (token.key == "DRIVER"_s) {
            return lastComponent(m_files.link(m_device.systemPath + "/driver"_s));
        }
        if (token.key == "ACTION"_s) {
            return "add"_s; // The rules are evaluated as when the device appears.
        }
        if (token.key == "DEVPATH"_s) {
            return m_device.systemPath.mid(4);
        }
        if (token.key == "ENV"_s) {
            return m_device.properties.value(token.attribute);
        }
        if (token.key == "ATTR"_s) {
            return attribute(m_device.systemPath, token.attribute);
        }
        return std::nullopt; // PROGRAM, RESULT, TEST, IMPORT, TAG, SYSCTL...
    }

    [[nodiscard]] QString parent(const UdevRule::Token& token, const QString& path) const
    {
        if (token.key == "KERNELS"_s) {
            return lastComponent(path);
        }
        if (token.key == "SUBSYSTEMS"_s) {
            return lastComponent(m_files.link(path + "/subsystem"_s));
        }
        if (token.key == "DRIVERS"_s) {
            return lastComponent(m_files.link(path + "/driver"_s));
        }
        return attribute(path, token.attribute);
    }

    const IFileSystem& m_files;
    const DeviceNode& m_device;
    QStringList m_chain;
};

} // namespace

namespace parse {

QList<UdevRule> udevRules(const QString& file, const QByteArray& bytes)
{
    static const QRegularExpression pattern(
        "([A-Z_]+)(?:\\{([^}]*)\\})?\\s*(==|!=|\\+=|-=|:=|=)\\s*[ei]?\"((?:[^\"\\\\]|\\\\.)*)\""_s);
    QList<UdevRule> result;
    const auto content = text::lines(bytes);
    for (qsizetype i = 0; i < content.size(); ++i) {
        UdevRule rule;
        rule.file = file;
        rule.line = static_cast<int>(i) + 1;
        QString line = content[i];
        if (line.trimmed().startsWith(QLatin1Char('#'))) {
            continue;
        }
        while (line.endsWith(QLatin1Char('\\')) && i + 1 < content.size()) {
            line.chop(1);
            line += content[++i];
        }
        rule.source = line.trimmed();
        for (auto match = pattern.globalMatch(line); match.hasNext();) {
            const auto item = match.next();
            const UdevRule::Token token{item.captured(1), item.captured(2), item.captured(3), item.captured(4)};
            if (token.key == "LABEL"_s) {
                rule.label = token.value;
            } else if (token.key == "GOTO"_s) {
                rule.jump = token.value;
            } else if (token.operation == "=="_s || token.operation == "!="_s) {
                rule.conditions.append(token);
            } else if (token.key == "IMPORT"_s || token.key == "PROGRAM"_s) {
                // Written as assignments, but a failure stops the rule like a condition.
                rule.conditions.append(token);
                rule.actions.append(token);
            } else {
                rule.actions.append(token);
            }
        }
        if (!rule.conditions.isEmpty() || !rule.actions.isEmpty() || !rule.label.isEmpty() || !rule.jump.isEmpty()) {
            result.append(rule);
        }
    }
    return result;
}

void udevDatabase(const QByteArray& bytes, DeviceNode& device)
{
    for (const auto& line : text::lines(bytes)) {
        if (line.startsWith("E:"_s)) {
            device.properties.insert(line.mid(2).section(QLatin1Char('='), 0, 0), line.section(QLatin1Char('='), 1));
        } else if (line.startsWith("S:"_s)) {
            device.links.append("/dev/"_s + line.mid(2));
        }
    }
}

QHash<QString, QString> majorNumbers(const QByteArray& bytes)
{
    QHash<QString, QString> result;
    auto prefix = "char "_s;
    for (const auto& line : text::lines(bytes)) {
        if (line.startsWith("Block"_s)) {
            prefix = "block "_s;
            continue;
        }
        const auto parts = text::words(line);
        if (parts.size() == 2 && parts[0][0].isDigit()) {
            result.insert(prefix + parts[0], parts[1]);
        }
    }
    return result;
}

} // namespace parse

void DeviceCollector::walk(const QString& directory, QList<DeviceNode>& result) const
{
    // Mount points of other file systems, which contain no hardware device.
    static const QStringList excluded{"/dev/pts"_s, "/dev/shm"_s, "/dev/mqueue"_s, "/dev/hugepages"_s, "/dev/fd"_s};
    for (const auto& name : m_files->list(directory)) {
        const auto path = directory + QLatin1Char('/') + name;
        const auto status = m_files->status(path);
        if (!status || excluded.contains(path)) {
            continue;
        }
        using enum FileStatus::Type;
        if (status->type == Directory) {
            walk(path, result);
        } else if (status->type == Character || status->type == Block) {
            DeviceNode node;
            node.path = path;
            node.block = status->type == Block;
            node.major = status->major;
            node.minor = status->minor;
            node.mode = status->mode;
            const auto* account = ::getpwuid(status->uid);
            const auto* group = ::getgrgid(status->gid);
            node.owner = account ? QString::fromLocal8Bit(account->pw_name) : QString::number(status->uid);
            node.group = group ? QString::fromLocal8Bit(group->gr_name) : QString::number(status->gid);
            describe(node);
            result.append(node);
        }
    }
}

void DeviceCollector::describe(DeviceNode& device) const
{
    const auto number = "%1:%2"_s.arg(device.major).arg(device.minor);
    device.systemPath = m_files->canonical("/sys/dev/%1/%2"_s.arg(device.block ? "block"_s : "char"_s, number));
    if (!device.systemPath.isEmpty()) {
        device.subsystem = lastComponent(m_files->link(device.systemPath + "/subsystem"_s));
        // The driver is bound to the device or to the closest of its parents.
        auto path = device.systemPath;
        while (path.startsWith("/sys/devices/"_s)) {
            if (const auto driver = m_files->link(path + "/driver"_s); !driver.isEmpty()) {
                device.driver = lastComponent(driver);
                device.module = lastComponent(m_files->link(path + "/driver/module"_s));
                break;
            }
            path = path.section(QLatin1Char('/'), 0, -2);
        }
    }
    parse::udevDatabase(m_files->read("/run/udev/data/%1%2"_s.arg(device.block ? QLatin1Char('b') : QLatin1Char('c')).arg(number))
                            .value_or(QByteArray()),
                        device);
}

QList<DeviceNode> DeviceCollector::devices() const
{
    QList<DeviceNode> result;
    walk("/dev"_s, result);
    const auto majors = parse::majorNumbers(m_files->read("/proc/devices"_s).value_or(QByteArray()));
    for (auto& device : result) {
        if (device.driver.isEmpty()) {
            // Virtual devices have no bus driver: the owner of the major number is shown.
            device.driver = majors.value("%1 %2"_s.arg(device.block ? "block"_s : "char"_s).arg(device.major));
        }
    }
    return result;
}

QList<UdevRule> DeviceCollector::rules() const
{
    QMap<QString, QString> files; // Name to path: sorted by name, and later entries win.
    for (const auto& directory : {"/lib/udev/rules.d/"_s, "/usr/lib/udev/rules.d/"_s, "/usr/local/lib/udev/rules.d/"_s,
                                  "/run/udev/rules.d/"_s, "/etc/udev/rules.d/"_s}) {
        for (const auto& name : m_files->list(directory)) {
            if (name.endsWith(".rules"_s)) {
                files.insert(name, directory + name);
            }
        }
    }
    QList<UdevRule> result;
    for (const auto& path : std::as_const(files)) {
        result += parse::udevRules(path, m_files->read(path).value_or(QByteArray()));
    }
    return result;
}

QList<UdevMatch> DeviceCollector::matches(const DeviceNode& device, const QList<UdevRule>& rules) const
{
    QList<UdevMatch> result;
    if (device.systemPath.isEmpty()) {
        return result;
    }
    const DeviceContext context(*m_files, device);
    QString target, file;
    for (const auto& rule : rules) {
        if (rule.file != file) {
            target.clear(); // A jump never leaves its file.
            file = rule.file;
        }
        if (!target.isEmpty()) {
            if (rule.label != target) {
                continue;
            }
            target.clear();
        }
        const auto answer = context.matches(rule);
        if (answer == DeviceContext::Answer::No) {
            continue;
        }
        if (!rule.jump.isEmpty() && answer == DeviceContext::Answer::Yes) {
            target = rule.jump;
        }
        if (!rule.actions.isEmpty()) {
            result.append({rule, answer == DeviceContext::Answer::Yes});
        }
    }
    return result;
}

} // namespace lke
