/// @file AppContext.h
/// Services shared by the pages (Mediator).
#pragma once

#include "core/ProcessRunner.h"
#include "gui/Monitor.h"
#include "helper/Requests.h"

#include <QFutureWatcher>
#include <QtConcurrent>

namespace lke {

/// Runs `work` in a thread pool, then `done` in the thread of the interface. Nothing is
/// called when `receiver` was destroyed meanwhile.
template <typename Work, typename Done> void runAsync(QObject* receiver, Work&& work, Done&& done)
{
    using Value = std::invoke_result_t<Work>;
    auto* watcher = new QFutureWatcher<Value>(receiver);
    QObject::connect(watcher, &QFutureWatcherBase::finished, receiver, [watcher, done = std::forward<Done>(done)]() mutable {
        done(watcher->result());
        watcher->deleteLater();
    });
    watcher->setFuture(QtConcurrent::run(std::forward<Work>(work)));
}

class AppContext final : public QObject
{
    Q_OBJECT

public:
    AppContext(std::shared_ptr<IFileSystem> files, std::shared_ptr<IProcessRunner> runner, std::shared_ptr<ITaskControl> tasks, std::unique_ptr<IPrivilegedClient> client);

    [[nodiscard]] const std::shared_ptr<IFileSystem>& files() const { return m_files; }
    [[nodiscard]] const std::shared_ptr<IProcessRunner>& runner() const { return m_runner; }
    [[nodiscard]] Monitor& monitor() { return m_monitor; }

    /// Sends a request to the privileged helper. `receiver` protects the callback.
    void request(QObject* receiver, const QString& name, const QJsonObject& arguments, IPrivilegedClient::Reply reply);
    /// Applies settings as one transaction, then emits settingsChanged().
    void apply(QObject* receiver, const QList<TuningChange>& changes, bool persistent, const QString& reason, std::function<void(Status)> done);
    void rollback(QObject* receiver, const QString& id, std::function<void(Status)> done);
    /// Tries without privilege first, because the kernel allows many changes to the owner.
    void schedule(QObject* receiver, const TaskSettings& settings, std::function<void(Status)> done);

signals:
    void settingsChanged();
    void pageRequested(const QString& page, const QString& argument);
    void messageRequested(const QString& text);

private:
    std::shared_ptr<IFileSystem> m_files;
    std::shared_ptr<IProcessRunner> m_runner;
    std::shared_ptr<ITaskControl> m_tasks;
    std::unique_ptr<IPrivilegedClient> m_client;
    Monitor m_monitor;
};

} // namespace lke
