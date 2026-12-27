#include "gui/Theme.h"

#include <QApplication>
#include <QStandardPaths>

#include <gmock/gmock.h>

int main(int argc, char* argv[])
{
    QStandardPaths::setTestModeEnabled(true); // Private QSettings files.
    QApplication application(argc, argv);
    QApplication::setOrganizationName(QStringLiteral("linux-kernel-explorer-test"));
    QApplication::setApplicationName(QStringLiteral("test-%1").arg(QCoreApplication::applicationPid()));
    QApplication::setQuitOnLastWindowClosed(false);
    lke::Theme::apply(application, lke::ThemeMode::Light);
    testing::InitGoogleMock(&argc, argv);
    return RUN_ALL_TESTS();
}
