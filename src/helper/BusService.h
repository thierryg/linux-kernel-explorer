/// @file BusService.h
/// D-Bus adapter of the request dispatcher.
#pragma once

#include "helper/Requests.h"

#include <QDBusConnection>
#include <QDBusContext>
#include <QObject>
#include <QTimer>

namespace lke {

class BusService final : public QObject, protected QDBusContext
{
    Q_OBJECT
    Q_CLASSINFO("D-Bus Interface", "io.github.thierryg.LinuxKernelExplorer1")

public:
    /// The helper asks to exit after `idleMs` without request: nothing stays as root.
    BusService(RequestDispatcher& dispatcher, int idleMs, QObject* parent = nullptr);
    [[nodiscard]] Status publish(QDBusConnection connection);

signals:
    Q_SCRIPTABLE void idle();

public slots:
    /// Runs a request with JSON arguments. The reply is {"result": value}.
    Q_SCRIPTABLE QString Execute(const QString& request, const QString& arguments);

private:
    RequestDispatcher& m_dispatcher;
    QTimer m_idle;
    int m_pending{0};
};

} // namespace lke
