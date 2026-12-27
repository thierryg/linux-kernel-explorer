#include "core/FileSystem.h"

#include "core/Text.h"

#include <QFile>

#include <algorithm>
#include <array>
#include <cerrno>
#include <climits>
#include <cstdlib>
#include <cstring>
#include <dirent.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sysmacros.h>
#include <unistd.h>

namespace lke {
namespace {

/// Owns a file descriptor (RAII).
class Descriptor
{
public:
    explicit Descriptor(int fd) : m_fd(fd) {}
    ~Descriptor()
    {
        if (m_fd >= 0) {
            ::close(m_fd);
        }
    }
    Descriptor(const Descriptor&) = delete;
    Descriptor& operator=(const Descriptor&) = delete;
    [[nodiscard]] int get() const { return m_fd; }

private:
    int m_fd;
};

std::unexpected<Error> systemError(const QString& path, int code)
{
    const auto family = code == ENOENT || code == ESRCH || code == ENODEV ? ErrorCode::NotFound
                        : code == EACCES || code == EPERM                 ? ErrorCode::Denied
                        : code == EINVAL || code == ERANGE ? ErrorCode::InvalidArgument
                                                           : ErrorCode::Io;
    return fail(family, "%1: %2"_s.arg(path, QString::fromLocal8Bit(std::strerror(code))));
}

} // namespace

QString IFileSystem::text(const QString& path) const
{
    const auto content = read(path, 64 * 1024);
    return content ? text::decode(*content).trimmed() : QString();
}

quint64 IFileSystem::number(const QString& path) const
{
    return text::number(text(path));
}

HostFileSystem::HostFileSystem(QString root) : m_root(std::move(root))
{
    if (m_root.isEmpty()) {
        return;
    }
    // canonical() removes the root again, so the root itself must be free of links.
    std::array<char, PATH_MAX> resolved{};
    if (::realpath(QFile::encodeName(m_root).constData(), resolved.data()) != nullptr) {
        m_root = QFile::decodeName(resolved.data());
    }
}

QByteArray HostFileSystem::hostPath(const QString& path) const
{
    return QFile::encodeName(m_root + path);
}

Result<QByteArray> HostFileSystem::read(const QString& path, qint64 limit) const
{
    const Descriptor file(::open(hostPath(path).constData(), O_RDONLY | O_CLOEXEC | O_NONBLOCK | O_NOCTTY));
    if (file.get() < 0) {
        return systemError(path, errno);
    }
    QByteArray content;
    std::array<char, 65536> buffer{};
    while (content.size() < limit) {
        const auto wanted = std::min<qint64>(limit - content.size(), qint64(buffer.size()));
        const auto count = ::read(file.get(), buffer.data(), static_cast<size_t>(wanted));
        if (count > 0) {
            content.append(buffer.data(), count);
        } else if (count == 0 || errno == EAGAIN) {
            break;
        } else if (errno != EINTR) {
            // A process can exit while its files are read: keep what was obtained.
            if (!content.isEmpty()) {
                break;
            }
            return systemError(path, errno);
        }
    }
    return content;
}

Status HostFileSystem::write(const QString& path, const QByteArray& data)
{
    const Descriptor file(::open(hostPath(path).constData(), O_WRONLY | O_TRUNC | O_CLOEXEC | O_NOCTTY));
    if (file.get() < 0) {
        return systemError(path, errno);
    }
    // Most kernel files take the whole value at once. Those of tracefs consume one word
    // per call and report a partial write, exactly as a shell redirection expects.
    qsizetype written = 0;
    do {
        const auto count = ::write(file.get(), data.constData() + written, static_cast<size_t>(data.size() - written));
        if (count < 0) {
            if (errno == EINTR) {
                continue;
            }
            return systemError(path, errno);
        }
        if (count == 0) {
            return fail(ErrorCode::Io, "%1: the kernel accepted only a part of the value."_s.arg(path));
        }
        written += count;
    } while (written < data.size());
    return {};
}

QStringList HostFileSystem::list(const QString& path) const
{
    QStringList names;
    const std::unique_ptr<DIR, int (*)(DIR*)> directory(::opendir(hostPath(path).constData()), &::closedir);
    if (!directory) {
        return names;
    }
    while (const auto* entry = ::readdir(directory.get())) {
        const auto name = QFile::decodeName(entry->d_name);
        if (name != "."_s && name != ".."_s) {
            names.append(name);
        }
    }
    names.sort();
    return names;
}

QString HostFileSystem::link(const QString& path) const
{
    std::array<char, PATH_MAX> target{};
    const auto size = ::readlink(hostPath(path).constData(), target.data(), target.size());
    return size < 0 ? QString() : QFile::decodeName(QByteArray(target.data(), size));
}

QString HostFileSystem::canonical(const QString& path) const
{
    std::array<char, PATH_MAX> resolved{};
    if (::realpath(hostPath(path).constData(), resolved.data()) == nullptr) {
        return {};
    }
    const auto result = QFile::decodeName(resolved.data());
    return result.startsWith(m_root) ? result.mid(m_root.size()) : QString();
}

Result<FileStatus> HostFileSystem::status(const QString& path) const
{
    struct stat info{};
    if (::lstat(hostPath(path).constData(), &info) != 0) {
        return systemError(path, errno);
    }
    FileStatus result;
    using enum FileStatus::Type;
    result.type = S_ISREG(info.st_mode)   ? Regular
                  : S_ISDIR(info.st_mode) ? Directory
                  : S_ISLNK(info.st_mode) ? Link
                  : S_ISCHR(info.st_mode) ? Character
                  : S_ISBLK(info.st_mode) ? Block
                                          : Other;
    result.mode = info.st_mode & 07777U;
    result.uid = info.st_uid;
    result.gid = info.st_gid;
    result.major = major(info.st_rdev);
    result.minor = minor(info.st_rdev);
    result.size = static_cast<quint64>(info.st_size);
    return result;
}

} // namespace lke
