/// @file PseudoFiles.h
/// Safe exploration of /proc and /sys, with an explanation of each file.
#pragma once

#include "core/FileSystem.h"

namespace lke {

struct PseudoFileContent
{
    QByteArray bytes;
    bool truncated{false};
    bool binary{false};
};

class PseudoFileExplorer
{
public:
    explicit PseudoFileExplorer(std::shared_ptr<const IFileSystem> files);

    /// Explanation of a file or of a directory. Never empty below /proc and /sys.
    [[nodiscard]] QString help(const QString& path) const;
    /// Reads a file, except those that block, consume events or expose the whole memory.
    [[nodiscard]] Result<PseudoFileContent> read(const QString& path) const;
    /// Reason why a file is never opened, or an empty string.
    [[nodiscard]] static QString refusal(const QString& path);
    /// Paths that contain `text`, below a directory. Links are not followed.
    [[nodiscard]] QStringList search(const QString& directory, const QString& text, int limit = 500) const;

private:
    struct Entry { QString pattern, help; };
    std::shared_ptr<const IFileSystem> m_files;
    QList<Entry> m_entries;
};

} // namespace lke
