/// @file main.cpp
/// Entry point of the graphical application.
#include "client/DbusClient.h"
#include "gui/Languages.h"
#include "gui/MainWindow.h"
#include "gui/SingleInstance.h"
#include "gui/Theme.h"
#include "gui/pages/PerformancePage.h"
#include "gui/pages/SettingsPage.h"

#include <QApplication>
#include <QCommandLineParser>

#include <unistd.h>

using namespace lke;

int main(int argc, char* argv[])
{
    QApplication application(argc, argv);
    QApplication::setApplicationName("linux-kernel-explorer"_s);
    QApplication::setApplicationDisplayName("Linux Kernel Explorer"_s);
    QApplication::setApplicationVersion(QStringLiteral(LKE_VERSION));
    QApplication::setDesktopFileName("linux-kernel-explorer"_s);

    QCommandLineParser parser;
    parser.setApplicationDescription("Observability, analysis and tuning of the Linux kernel."_s);
    parser.addHelpOption();
    parser.addVersionOption();
    const QCommandLineOption page("page"_s, "Open a page: overview, audit, bottlenecks, performance, processes, scheduler, memory, tuning, hardware, devices, modules, explorer, log, tracing, security or settings."_s, "name"_s);
    parser.addOption(page);
    parser.process(application);

    if (::geteuid() == 0) {
        qWarning("The interface does not need to run as root: the helper asks for a password when necessary.");
    }
    SingleInstance instance("linux-kernel-explorer-%1"_s.arg(::getuid()));
    if (!instance.acquire(true)) {
        return EXIT_SUCCESS;
    }
    Theme::apply(application, Theme::savedMode());
    Languages::apply(SettingsPage::savedLanguage());
    QApplication::setWindowIcon(QIcon(":/linux-kernel-explorer/icons/linux-kernel-explorer.png"_s));

    const auto files = std::make_shared<HostFileSystem>();
    AppContext context(files, std::make_shared<SystemProcessRunner>(), std::make_shared<LinuxTaskControl>(files), makePrivilegedClient());
    std::unique_ptr<MainWindow> window;
    // The texts are chosen when a window is created, so another language needs a new window.
    const std::function<void()> createWindow = [&] {
        window = std::make_unique<MainWindow>(context);
        QObject::connect(window.get(), &MainWindow::themeChanged, &application, [&application] { Theme::apply(application, Theme::savedMode()); });
        QObject::connect(window.get(), &MainWindow::languageChanged, &application, [&] {
            Languages::apply(SettingsPage::savedLanguage());
            QApplication::setQuitOnLastWindowClosed(false);
            createWindow();
            window->showPage("settings"_s);
            window->present();
            QApplication::setQuitOnLastWindowClosed(true);
        }, Qt::QueuedConnection); // The previous window must not be on the stack.
    };
    createWindow();
    context.monitor().start(files, context.runner(), PerformancePage::historyFile(), SettingsPage::savedInterval());
    QObject::connect(&instance, &SingleInstance::activationRequested, &application, [&] { window->present(); });
    if (parser.isSet(page)) {
        window->showPage(parser.value(page));
    }
    window->present();
    return QApplication::exec();
}
