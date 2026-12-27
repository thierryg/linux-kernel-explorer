/// @file Fixtures.h
/// A fake system tree in a temporary directory, and mocks of the ports.
#pragma once

#include "core/FileSystem.h"
#include "core/ProcessRunner.h"
#include "core/Text.h"
#include "helper/Requests.h"

#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QTemporaryDir>

#include <gmock/gmock.h>

/// Readable failures of Qt strings.
inline void PrintTo(const QString& text, std::ostream* stream) { *stream << '"' << text.toStdString() << '"'; }

namespace lke::test {

/// The real adapter on a private root: links, directories and errors behave as in reality.
class FakeSystem
{
public:
    FakeSystem() : files(std::make_shared<HostFileSystem>(root())) {}
    [[nodiscard]] QString root() const { return m_directory.path(); }
    [[nodiscard]] QString at(const QString& path) const { return root() + path; }
    FakeSystem& add(const QString& path, const QByteArray& content)
    {
        QDir().mkpath(QFileInfo(at(path)).path());
        QFile file(at(path));
        EXPECT_TRUE(file.open(QIODevice::WriteOnly)) << path.toStdString();
        file.write(content);
        return *this;
    }
    FakeSystem& link(const QString& path, const QString& target)
    {
        QDir().mkpath(QFileInfo(at(path)).path());
        EXPECT_TRUE(QFile::link(target, at(path)));
        return *this;
    }
    FakeSystem& directory(const QString& path)
    {
        QDir().mkpath(at(path));
        return *this;
    }
    [[nodiscard]] QByteArray content(const QString& path) const
    {
        QFile file(at(path));
        return file.open(QIODevice::ReadOnly) ? file.readAll().trimmed() : QByteArray("missing");
    }

private:
    QTemporaryDir m_directory;

public:
    std::shared_ptr<HostFileSystem> files;
};

class MockRunner : public IProcessRunner
{
public:
    MOCK_METHOD(Result<ProcessOutput>, run, (const QString&, const QStringList&, int), (override));
    MOCK_METHOD(QString, locate, (const QString&), (const, override));
};

class MockTaskControl : public ITaskControl
{
public:
    MOCK_METHOD(Status, apply, (const TaskSettings&), (override));
};

class MockAuthorizer : public IAuthorizer
{
public:
    MOCK_METHOD(void, authorize, (const Caller&, Permission, Callback), (override));
};

} // namespace lke::test
