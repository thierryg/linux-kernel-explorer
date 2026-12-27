/// @file Modules.h
/// Loadable kernel modules: parameters, load options and dependency graph.
#pragma once

#include "core/FileSystem.h"
#include "core/ProcessRunner.h"
#include "core/Text.h"

namespace lke {

struct ModuleParameter { QString name, value, description, type; bool writable{false}; };

struct KernelModule
{
    QString name, state, taints;
    quint64 size{0};
    int references{0};
    QStringList usedBy; ///< Modules that depend on this one.
    QStringList dependencies; ///< Modules that this one needs, among the loaded ones.
};

struct ModuleDetails
{
    QString file, version, description, author, license, signer, sourceVersion;
    QStringList aliases, firmware, dependencies;
    QList<ModuleParameter> parameters;
    QStringList configuration; ///< Matching lines of modprobe.d, with their file.
};

namespace parse {
[[nodiscard]] QList<KernelModule> modules(const QByteArray& bytes);
[[nodiscard]] ModuleDetails modinfo(const QByteArray& bytes);
} // namespace parse

class ModuleCollector
{
public:
    ModuleCollector(std::shared_ptr<const IFileSystem> files, std::shared_ptr<IProcessRunner> runner);

    [[nodiscard]] QList<KernelModule> loaded() const;
    [[nodiscard]] ModuleDetails details(const QString& name) const;

private:
    [[nodiscard]] QStringList configuration(const QString& name) const;

    std::shared_ptr<const IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
};

/// Layered drawing of a dependency graph (Sugiyama method without dummy nodes).
struct GraphLayout
{
    struct Node { QString name; int layer{0}, position{0}; };
    struct Edge { QString from, to; }; ///< `from` depends on `to`.
    QList<Node> nodes;
    QList<Edge> edges;
    int layers{0}, width{0};
};

/// Places the modules so that dependencies always point downwards. With a `focus`, only
/// the modules that it needs or that need it are kept.
[[nodiscard]] GraphLayout layoutModules(const QList<KernelModule>& modules, const QString& focus = {});

} // namespace lke
