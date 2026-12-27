#include "client/DbusClient.h"

#include <QDBusMessage>
#include <QDBusPendingCallWatcher>
#include <QDBusPendingReply>
#include <QJsonDocument>

#include <unistd.h>

namespace lke {

DbusClient::DbusClient(const QDBusConnection& connection, QObject* parent) : QObject(parent), m_connection(connection) {}

void DbusClient::execute(const QString& request, const QJsonObject& arguments, Reply reply)
{
    constexpr int kTimeoutMs = 300000; // The user may have to type a password.
    if (!m_connection.isConnected()) {
        reply(fail(ErrorCode::Unavailable, Tr::tr("The system bus is not available.")));
        return;
    }
    auto message = QDBusMessage::createMethodCall(QLatin1String(bus::kService), QLatin1String(bus::kPath), QLatin1String(bus::kInterface), "Execute"_s);
    message << request << QString::fromUtf8(QJsonDocument(arguments).toJson(QJsonDocument::Compact));
    auto* watcher = new QDBusPendingCallWatcher(m_connection.asyncCall(message, kTimeoutMs), this);
    connect(watcher, &QDBusPendingCallWatcher::finished, this, [watcher, reply = std::move(reply)] {
        watcher->deleteLater();
        const QDBusPendingReply<QString> answer = *watcher;
        if (answer.isError()) {
            const auto code = bus::errorCode(answer.error().name());
            if (code == ErrorCode::Unavailable) {
                reply(fail(code, Tr::tr("The privileged helper is not available. Install the program, or run it as root."), answer.error().message()));
            } else {
                reply(fail(code, answer.error().message()));
            }
            return;
        }
        reply(QJsonDocument::fromJson(answer.value().toUtf8()).object().value("result"_s));
    });
}

std::unique_ptr<IPrivilegedClient> makePrivilegedClient()
{
    if (::geteuid() == 0) {
        return std::make_unique<LocalClient>(HelperServices::system());
    }
    return std::make_unique<DbusClient>(QDBusConnection::systemBus());
}

} // namespace lke
