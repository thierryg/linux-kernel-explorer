#include "collect/Modules.h"

#include <QMap>
#include <QRegularExpression>
#include <QSet>

#include <algorithm>
#include <functional>

namespace lke {
namespace parse {

QList<KernelModule> modules(const QByteArray& bytes)
{
    QList<KernelModule> result;
    QHash<QString, qsizetype> index;
    for (const auto& line : text::lines(bytes)) {
        const auto parts = text::words(line); // name size references users state address (taints)
        if (parts.size() < 5) {
            continue;
        }
        KernelModule module;
        module.name = parts[0];
        module.size = text::number(parts[1]);
        module.references = parts[2].toInt(); // "-" without module unloading support.
        if (parts[3] != "-"_s) {
            module.usedBy = parts[3].split(QLatin1Char(','), Qt::SkipEmptyParts);
            module.usedBy.removeAll("[permanent]"_s);
        }
        module.state = parts[4];
        if (parts.last().startsWith(QLatin1Char('('))) {
            module.taints = parts.last().mid(1).chopped(1);
        }
        index.insert(module.name, result.size());
        result.append(module);
    }
    for (qsizetype i = 0; i < result.size(); ++i) {
        for (const auto& user : result[i].usedBy) {
            if (const auto found = index.constFind(user); found != index.constEnd()) {
                result[*found].dependencies.append(result[i].name);
            }
        }
    }
    return result;
}

ModuleDetails modinfo(const QByteArray& bytes)
{
    ModuleDetails result;
    QMap<QString, ModuleParameter> parameters;
    for (const auto& line : text::lines(bytes)) {
        const auto name = line.section(QLatin1Char(':'), 0, 0).trimmed();
        const auto value = line.section(QLatin1Char(':'), 1).trimmed();
        if (name == "filename"_s) {
            result.file = value;
        } else if (name == "version"_s) {
            result.version = value;
        } else if (name == "description"_s) {
            result.description = value;
        } else if (name == "author"_s) {
            result.author += (result.author.isEmpty() ? QString() : "; "_s) + value;
        } else if (name == "license"_s) {
            result.license = value;
        } else if (name == "signer"_s) {
            result.signer = value;
        } else if (name == "srcversion"_s) {
            result.sourceVersion = value;
        } else if (name == "alias"_s) {
            result.aliases.append(value);
        } else if (name == "firmware"_s) {
            result.firmware.append(value);
        } else if (name == "depends"_s) {
            result.dependencies = value.split(QLatin1Char(','), Qt::SkipEmptyParts);
        } else if (name == "parm"_s) {
            // parm:  use_msi:Use MSI interrupts (bool)
            static const QRegularExpression type("\\s*\\(([^()]*)\\)$"_s);
            auto& parameter = parameters[value.section(QLatin1Char(':'), 0, 0)];
            parameter.name = value.section(QLatin1Char(':'), 0, 0);
            parameter.description = value.section(QLatin1Char(':'), 1);
            if (const auto match = type.match(parameter.description); match.hasMatch()) {
                parameter.type = match.captured(1);
                parameter.description.truncate(match.capturedStart());
            }
        }
    }
    result.parameters = parameters.values();
    return result;
}

} // namespace parse

ModuleCollector::ModuleCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner)
    : m_files(std::move(files)), m_runner(std::move(runner))
{
}

QList<KernelModule> ModuleCollector::loaded() const
{
    return parse::modules(m_files->read("/proc/modules"_s).value_or(QByteArray()));
}

ModuleDetails ModuleCollector::details(const QString& name) const
{
    ModuleDetails result;
    if (const auto output = m_runner->run("modinfo"_s, {"--"_s, name}); output && output->exitCode == 0) {
        result = parse::modinfo(output->output);
    }
    const auto directory = "/sys/module/%1/parameters/"_s.arg(name);
    for (const auto& file : m_files->list(directory)) {
        auto parameter = std::ranges::find(result.parameters, file, &ModuleParameter::name);
        if (parameter == result.parameters.end()) {
            result.parameters.append({file, {}, {}, {}, false});
            parameter = result.parameters.end() - 1;
        }
        const auto status = m_files->status(directory + file);
        parameter->writable = status && (status->mode & 0200U) != 0;
        const auto value = m_files->read(directory + file, 4096);
        parameter->value = value ? text::decode(*value) : Tr::tr("(root only)");
    }
    result.configuration = configuration(name);
    return result;
}

QStringList ModuleCollector::configuration(const QString& name) const
{
    QStringList result;
    // modprobe reads these directories, and treats "-" and "_" as the same character.
    const auto normalized = [](QString value) { return value.replace(QLatin1Char('-'), QLatin1Char('_')); };
    for (const auto& directory : {"/etc/modprobe.d/"_s, "/run/modprobe.d/"_s, "/usr/lib/modprobe.d/"_s, "/lib/modprobe.d/"_s}) {
        for (const auto& file : m_files->list(directory)) {
            if (!file.endsWith(".conf"_s)) {
                continue;
            }
            for (const auto& line : text::lines(m_files->read(directory + file).value_or(QByteArray()))) {
                const auto parts = text::words(line);
                if (parts.size() > 1 && !parts[0].startsWith(QLatin1Char('#')) && normalized(parts[1]) == normalized(name)) {
                    const auto entry = "%1: %2"_s.arg(directory + file, line.trimmed());
                    if (!result.contains(entry)) {
                        result.append(entry);
                    }
                }
            }
        }
    }
    return result;
}

GraphLayout layoutModules(const QList<KernelModule>& modules, const QString& focus)
{
    QHash<QString, const KernelModule*> byName;
    for (const auto& module : modules) {
        byName.insert(module.name, &module);
    }
    QSet<QString> kept;
    if (focus.isEmpty()) {
        for (const auto& module : modules) {
            if (!module.dependencies.isEmpty() || !module.usedBy.isEmpty()) {
                kept.insert(module.name); // Isolated modules only add noise.
            }
        }
    } else {
        // Two separate walks: what the module needs, and what needs it.
        const auto walk = [&](QStringList KernelModule::*links) {
            QStringList queue{focus};
            QSet<QString> seen{focus};
            while (!queue.isEmpty()) {
                const auto name = queue.takeFirst();
                if (const auto* module = byName.value(name)) {
                    kept.insert(name);
                    for (const auto& next : module->*links) {
                        if (!seen.contains(next)) {
                            seen.insert(next);
                            queue.append(next);
                        }
                    }
                }
            }
        };
        walk(&KernelModule::dependencies);
        walk(&KernelModule::usedBy);
    }

    // The layer is the longest chain of users above a module. The kernel forbids cycles,
    // but a guard keeps a corrupted input from recursing forever.
    QHash<QString, int> layers;
    QSet<QString> active;
    const std::function<int(const QString&)> layerOf = [&](const QString& name) -> int {
        if (const auto known = layers.constFind(name); known != layers.constEnd()) {
            return *known;
        }
        if (active.contains(name)) {
            return 0;
        }
        active.insert(name);
        int layer = 0;
        for (const auto& user : byName.value(name)->usedBy) {
            if (kept.contains(user)) {
                layer = std::max(layer, layerOf(user) + 1);
            }
        }
        active.remove(name);
        layers.insert(name, layer);
        return layer;
    };

    GraphLayout result;
    QMap<int, QStringList> rows;
    auto names = kept.values();
    names.sort();
    for (const auto& name : names) {
        rows[layerOf(name)].append(name);
        for (const auto& dependency : byName.value(name)->dependencies) {
            if (kept.contains(dependency)) {
                result.edges.append({name, dependency});
            }
        }
    }
    // Barycenter heuristic: order each layer by the mean position of its users.
    QHash<QString, double> position;
    for (auto& row : rows) {
        const auto center = [&](const QString& name) {
            double sum = 0;
            int count = 0;
            for (const auto& user : byName.value(name)->usedBy) {
                if (position.contains(user)) {
                    sum += position.value(user);
                    ++count;
                }
            }
            return count > 0 ? sum / count : 0.5;
        };
        std::ranges::stable_sort(row, {}, center);
        for (qsizetype i = 0; i < row.size(); ++i) {
            position.insert(row[i], (static_cast<double>(i) + 0.5) / static_cast<double>(row.size()));
            result.nodes.append({row[i], layers.value(row[i]), static_cast<int>(i)});
        }
        result.width = std::max(result.width, static_cast<int>(row.size()));
    }
    result.layers = static_cast<int>(rows.size());
    return result;
}

} // namespace lke
