/// @file main.cpp
/// Entry point of the privileged helper. D-Bus starts it on demand, and it exits when idle.
#include "helper/BusService.h"
#include "helper/PolkitAuthorizer.h"

#include <QCommandLineParser>
#include <QCoreApplication>
#include <QTextStream>

#include <sys/stat.h>
#include <unistd.h>

using namespace lke;

namespace {

int reportError(const Error& error)
{
    QTextStream(stderr) << "lke-helperd: " << error.fullText() << Qt::endl;
    return EXIT_FAILURE;
}

} // namespace

int main(int argc, char* argv[])
{
    ::umask(0022); // sysctl.d and tmpfiles.d must stay readable.
    QCoreApplication application(argc, argv);
    QCoreApplication::setApplicationName("lke-helperd"_s);
    QCoreApplication::setApplicationVersion(QStringLiteral(LKE_VERSION));
    QCommandLineParser parser;
    parser.setApplicationDescription("Privileged operations of Linux Kernel Explorer."_s);
    parser.addHelpOption();
    parser.addVersionOption();
    const QCommandLineOption session("session-bus"_s, "Use the session bus and accept only the current user (for tests)."_s);
    const QCommandLineOption revert("revert-all"_s, "Undo every recorded change, then exit (used by the uninstallation)."_s);
    const QCommandLineOption idle("idle"_s, "Seconds without request before the end."_s, "seconds"_s, "60"_s);
    parser.addOptions({session, revert, idle});
    parser.process(application);

    const bool privateBus = parser.isSet(session);
    if (::geteuid() != 0 && !privateBus) {
        return reportError({ErrorCode::Denied, "The helper must run as root. D-Bus starts it when it is needed."_s});
    }
    auto services = HelperServices::system();
    if (parser.isSet(revert)) {
        const auto status = services.tuning->rollbackAll();
        return status ? EXIT_SUCCESS : reportError(status.error());
    }
    const auto connection = privateBus ? QDBusConnection::sessionBus() : QDBusConnection::systemBus();
    std::unique_ptr<IAuthorizer> authorizer;
    if (privateBus) {
        authorizer = std::make_unique<SameUserAuthorizer>();
    } else {
        authorizer = std::make_unique<PolkitAuthorizer>(connection);
    }
    RequestDispatcher dispatcher(std::move(services), *authorizer);
    BusService service(dispatcher, qMax(5, parser.value(idle).toInt()) * 1000);
    QObject::connect(&service, &BusService::idle, &application, &QCoreApplication::quit);
    if (const auto status = service.publish(connection); !status) {
        return reportError(status.error());
    }
    return QCoreApplication::exec();
}
