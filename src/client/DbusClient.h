/// @file DbusClient.h
/// Client of the privileged helper.
#pragma once

#include "helper/Requests.h"

#include <QDBusConnection>
#include <QObject>

namespace lke {

class DbusClient final : public QObject, public IPrivilegedClient
{
    Q_OBJECT

public:
    explicit DbusClient(const QDBusConnection& connection, QObject* parent = nullptr);
    void execute(const QString& request, const QJsonObject& arguments, Reply reply) override;

private:
    QDBusConnection m_connection;
};

/// Local execution as root, and D-Bus otherwise.
[[nodiscard]] std::unique_ptr<IPrivilegedClient> makePrivilegedClient();

} // namespace lke
