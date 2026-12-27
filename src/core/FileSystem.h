/// @file FileSystem.h
/// Port to the pseudo file systems of the kernel (/proc, /sys, /dev).
///
/// Every collector receives this interface, so it can run against a mock or a
/// directory of recorded files, and it never opens a path by itself.
#pragma once

#include "core/Result.h"

#include <QByteArray>
#include <QStringList>

#include <memory>

namespace lke {

/// Subset of struct stat used by the collectors.
struct FileStatus
{
    enum class Type { Regular, Directory, Link, Character, Block, Other };
    Type type{Type::Other};
    quint32 mode{0}; ///< Permission bits only.
    quint32 uid{0};
    quint32 gid{0};
    quint32 major{0}; ///< Device number of a device node.
    quint32 minor{0};
    quint64 size{0};
};

class IFileSystem
{
public:
    static constexpr qint64 kDefaultLimit = 16 * 1024 * 1024;

    virtual ~IFileSystem() = default;

    /// Reads at most `limit` bytes. Never blocks on an empty stream.
    [[nodiscard]] virtual Result<QByteArray> read(const QString& path,
                                                  qint64 limit = kDefaultLimit) const = 0;
    /// Replaces the content of an existing file, like a shell redirection.
    /// Never creates a file.
    [[nodiscard]] virtual Status write(const QString& path, const QByteArray& data) = 0;
    /// Sorted names of the entries of a directory. Empty when it cannot be read.
    [[nodiscard]] virtual QStringList list(const QString& path) const = 0;
    /// Target of a symbolic link, or an empty string.
    [[nodiscard]] virtual QString link(const QString& path) const = 0;
    /// Absolute path without links, or an empty string.
    [[nodiscard]] virtual QString canonical(const QString& path) const = 0;
    /// Does not follow symbolic links.
    [[nodiscard]] virtual Result<FileStatus> status(const QString& path) const = 0;

    // Conveniences built on the operations above.
    [[nodiscard]] bool exists(const QString& path) const { return status(path).has_value(); }
    /// Trimmed text of a small attribute, or an empty string when unreadable.
    [[nodiscard]] QString text(const QString& path) const;
    [[nodiscard]] quint64 number(const QString& path) const;
};

/// Real file system, optionally below another root directory (used by the tests).
class HostFileSystem final : public IFileSystem
{
public:
    explicit HostFileSystem(QString root = {});

    [[nodiscard]] Result<QByteArray> read(const QString& path, qint64 limit) const override;
    [[nodiscard]] Status write(const QString& path, const QByteArray& data) override;
    [[nodiscard]] QStringList list(const QString& path) const override;
    [[nodiscard]] QString link(const QString& path) const override;
    [[nodiscard]] QString canonical(const QString& path) const override;
    [[nodiscard]] Result<FileStatus> status(const QString& path) const override;

private:
    [[nodiscard]] QByteArray hostPath(const QString& path) const;

    QString m_root;
};

} // namespace lke
