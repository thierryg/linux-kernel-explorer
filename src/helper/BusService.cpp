#include "helper/BusService.h"

#include <QDBusConnectionInterface>
#include <QDBusError>
#include <QDBusMessage>
#include <QDBusReply>
#include <QJsonDocument>

namespace lke {
namespace {

constexpr qsizetype kMaximumArguments = 1024 * 1024; ///< Protects against an oversized request.

} // namespace

BusService::BusService(RequestDispatcher& dispatcher, int idleMs, QObject* parent) : QObject(parent), m_dispatcher(dispatcher)
{
    m_idle.setInterval(idleMs);
    connect(&m_idle, &QTimer::timeout, this, [this] {
        if (m_pending == 0) { // The user can still be typing a password.
            emit idle();
        }
    });
    m_idle.start();
}

Status BusService::publish(QDBusConnection connection)
{
    if (!connection.registerObject(QLatin1String(bus::kPath), this, QDBusConnection::ExportScriptableSlots) || !connection.registerService(QLatin1String(bus::kService))) {
        return fail(ErrorCode::Unavailable, "Cannot use the D-Bus name %1. Another instance may be running."_s.arg(QLatin1String(bus::kService)), connection.lastError().message());
    }
    return {};
}

QString BusService::Execute(const QString& request, const QString& arguments)
{
    setDelayedReply(true);
    m_idle.start();
    ++m_pending;
    const auto bus = connection();
    const auto call = message();
    const auto reply = [this, bus, call](const Result<QJsonValue>& result) {
        --m_pending;
        m_idle.start();
        if (result) {
            bus.send(call.createReply(QString::fromUtf8(QJsonDocument(QJsonObject{{"result"_s, *result}}).toJson(QJsonDocument::Compact))));
        } else {
            bus.send(call.createErrorReply(bus::errorName(result.error().code), result.error().fullText()));
        }
    };
    const auto document = QJsonDocument::fromJson(arguments.toUtf8());
    if (arguments.size() > kMaximumArguments || !document.isObject()) {
        reply(fail(ErrorCode::InvalidArgument, "The arguments must be a JSON object."_s));
        return {};
    }
    const QDBusReply<uint> uid = bus.interface()->serviceUid(call.service());
    if (!uid.isValid()) {
        reply(fail(ErrorCode::Denied, "The caller cannot be identified."_s)); // It must not look like root.
        return {};
    }
    m_dispatcher.dispatch(request, document.object(), {call.service(), uid.value()}, reply);
    return {};
}

} // namespace lke
