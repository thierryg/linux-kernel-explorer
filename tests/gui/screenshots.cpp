/// @file screenshots.cpp
/// Draws the pages with the data of this computer: screenshots DIRECTORY [LANGUAGE] [dark] [PAGE...]
/// Look at the images before publishing them: they can show names of programs and users.
#include "client/DbusClient.h"
#include "gui/Languages.h"
#include "gui/MainWindow.h"
#include "gui/dialogs/AboutDialog.h"
#include "gui/Theme.h"
#include "gui/pages/Page.h"

#include <QApplication>
#include <QDir>
#include <QElapsedTimer>
#include <QStandardPaths>
#include <QTextStream>
#include <QThread>

using namespace lke;

namespace {

void wait(int milliseconds)
{
    QElapsedTimer timer;
    timer.start();
    while (timer.elapsed() < milliseconds) {
        QApplication::processEvents(QEventLoop::AllEvents, 50);
        QThread::msleep(5); // A busy loop would be the bottleneck of the images.
    }
}

} // namespace

int main(int argc, char* argv[])
{
    QStandardPaths::setTestModeEnabled(true);
    QApplication application(argc, argv);
    QApplication::setApplicationName("lke-screenshots"_s);
    QApplication::setApplicationVersion(QStringLiteral(LKE_VERSION));
    auto arguments = QApplication::arguments().mid(1);
    const QDir directory(arguments.isEmpty() ? "."_s : arguments.takeFirst());
    const auto language = arguments.isEmpty() ? "en"_s : arguments.takeFirst();
    const bool dark = arguments.removeAll("dark"_s) > 0;
    Theme::apply(application, dark ? ThemeMode::Dark : ThemeMode::Light);
    Languages::apply(language);
    const auto files = std::make_shared<HostFileSystem>();
    AppContext context(files, std::make_shared<SystemProcessRunner>(), std::make_shared<LinuxTaskControl>(files), std::make_unique<DbusClient>(QDBusConnection::systemBus()));
    context.monitor().start(files, context.runner(), {}, 500);
    MainWindow window(context);
    window.resize(1380, 880);
    window.show();
    wait(5000);
    for (const auto& entry : arguments.isEmpty() ? window.pageIds() : arguments) { // "page", "page:tab" or "page:/path".
        const auto id = entry.section(QLatin1Char(':'), 0, 0);
        window.showPage(id);
        if (auto* page = qobject_cast<Page*>(window.page(id)); page && entry.contains(":/"_s)) {
            page->open(entry.section(QLatin1Char(':'), 1));
        } else if (auto* tabs = window.page(id)->findChild<QTabWidget*>(); tabs && entry.contains(QLatin1Char(':'))) {
            tabs->setCurrentIndex(entry.section(QLatin1Char(':'), 1).toInt());
        }
        wait(2500);
        auto name = entry;
        name.replace(QLatin1Char(':'), QLatin1Char('-')).replace(QLatin1Char('/'), QLatin1Char('_'));
        const auto file = directory.filePath("%1%2%3.png"_s.arg(name, language == "en"_s ? QString() : "-"_s + language, dark ? "-dark"_s : QString()));
        QTextStream(stdout) << file << (window.grab().save(file) ? "\n" : ": failed\n");
    }
    AboutDialog about(&window);
    about.show();
    wait(200);
    (void)about.grab().save(directory.filePath("about%1.png"_s.arg(language == "en"_s ? QString() : "-"_s + language)));
    return EXIT_SUCCESS;
}
