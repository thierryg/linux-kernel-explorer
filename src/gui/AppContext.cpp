#include "gui/AppContext.h"

#include <QPointer>

namespace lke {

AppContext::AppContext(std::shared_ptr<IFileSystem> files, std::shared_ptr<IProcessRunner> runner, std::shared_ptr<ITaskControl> tasks, std::unique_ptr<IPrivilegedClient> client)
    : m_files(std::move(files)), m_runner(std::move(runner)), m_tasks(std::move(tasks)), m_client(std::move(client))
{
}

void AppContext::request(QObject* receiver, const QString& name, const QJsonObject& arguments, IPrivilegedClient::Reply reply)
{
    m_client->execute(name, arguments, [guard = QPointer<QObject>(receiver), reply = std::move(reply)](Result<QJsonValue> result) {
        if (guard) {
            reply(std::move(result));
        }
    });
}

void AppContext::apply(QObject* receiver, const QList<TuningChange>& changes, bool persistent, const QString& reason, std::function<void(Status)> done)
{
    request(receiver, "tuning.apply"_s, {{"changes"_s, toJson(changes)}, {"persistent"_s, persistent}, {"reason"_s, reason}}, [this, done = std::move(done)](const Result<QJsonValue>& result) {
        if (result) {
            emit settingsChanged();
        }
        done(toStatus(result));
    });
}

void AppContext::rollback(QObject* receiver, const QString& id, std::function<void(Status)> done)
{
    request(receiver, "tuning.rollback"_s, {{"id"_s, id}}, [this, done = std::move(done)](const Result<QJsonValue>& result) {
        emit settingsChanged();
        done(toStatus(result));
    });
}

void AppContext::schedule(QObject* receiver, const TaskSettings& settings, std::function<void(Status)> done)
{
    const auto status = m_tasks->apply(settings);
    if (status || status.error().code != ErrorCode::Denied) {
        done(status);
        return;
    }
    request(receiver, "task.schedule"_s, toJson(settings), [done = std::move(done)](const Result<QJsonValue>& result) { done(toStatus(result)); });
}

} // namespace lke
