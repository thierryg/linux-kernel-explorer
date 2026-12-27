#include "gui/MainWindow.h"

#include "gui/dialogs/AboutDialog.h"
#include "gui/Theme.h"
#include "gui/pages/AuditPage.h"
#include "gui/pages/BottlenecksPage.h"
#include "gui/pages/DevicesPage.h"
#include "gui/pages/ExplorerPage.h"
#include "gui/pages/HardwarePage.h"
#include "gui/pages/LogPage.h"
#include "gui/pages/MemoryPage.h"
#include "gui/pages/ModulesPage.h"
#include "gui/pages/OverviewPage.h"
#include "gui/pages/PerformancePage.h"
#include "gui/pages/ProcessesPage.h"
#include "gui/pages/SchedulerPage.h"
#include "gui/pages/SecurityPage.h"
#include "gui/pages/SettingsPage.h"
#include "gui/pages/TracingPage.h"
#include "gui/pages/TuningPage.h"

#include <QCloseEvent>
#include <QListWidget>
#include <QSettings>
#include <QShortcut>
#include <QStackedWidget>
#include <QTimer>

namespace lke {

MainWindow::MainWindow(AppContext& context, QWidget* parent) : QMainWindow(parent), m_context(context)
{
    setWindowTitle("Linux Kernel Explorer"_s);
    setMinimumSize(760, 560);
    auto* central = new QWidget;
    central->setObjectName("page"_s);
    auto* columns = new QHBoxLayout(central);
    columns->setContentsMargins(0, 0, 0, 0);
    columns->setSpacing(0);
    columns->addWidget(m_sidebar = createSidebar());
    auto* main = new QVBoxLayout;
    main->setSpacing(0);
    main->addWidget(m_stack = new QStackedWidget, 1);
    m_message = mutedLabel({});
    m_message->setContentsMargins(24, 6, 24, 10);
    m_message->hide();
    main->addWidget(m_message);
    columns->addLayout(main, 1);
    setCentralWidget(central);

    connect(m_navigation, &QListWidget::currentRowChanged, this, [this](int row) {
        if (row >= 0) {
            m_stack->setCurrentWidget(page(m_entries[row].id));
        }
    });
    add("overview"_s, tr("Overview"), [this] { return new OverviewPage(m_context); });
    add("audit"_s, tr("System audit"), [this] { return new AuditPage(m_context); });
    add("bottlenecks"_s, tr("Bottlenecks"), [this] { return new BottlenecksPage(m_context); });
    add("performance"_s, tr("Performance"), [this] { return new PerformancePage(m_context); });
    add("processes"_s, tr("Processes"), [this] { return new ProcessesPage(m_context); });
    add("scheduler"_s, tr("Scheduler"), [this] { return new SchedulerPage(m_context); });
    add("memory"_s, tr("Memory"), [this] { return new MemoryPage(m_context); });
    add("tuning"_s, tr("Tuning"), [this] { return new TuningPage(m_context); });
    add("hardware"_s, tr("Hardware"), [this] { return new HardwarePage(m_context); });
    add("devices"_s, tr("Devices"), [this] { return new DevicesPage(m_context); });
    add("modules"_s, tr("Modules"), [this] { return new ModulesPage(m_context); });
    add("explorer"_s, tr("Explorer"), [this] { return new ExplorerPage(m_context); });
    add("log"_s, tr("Kernel log"), [this] { return new LogPage(m_context); });
    add("tracing"_s, tr("Tracing"), [this] { return new TracingPage(m_context); });
    add("security"_s, tr("Security"), [this] { return new SecurityPage(m_context); });
    add("settings"_s, tr("Settings"), [this] {
        auto* settings = new SettingsPage(m_context);
        connect(settings, &SettingsPage::themeChanged, this, &MainWindow::themeChanged);
        connect(settings, &SettingsPage::languageChanged, this, &MainWindow::languageChanged);
        return settings;
    });
    connect(&context, &AppContext::pageRequested, this, &MainWindow::showPage);
    connect(&context, &AppContext::messageRequested, this, &MainWindow::showMessage);
    connect(new QShortcut(QKeySequence::Quit, this), &QShortcut::activated, this, &QWidget::close);
    m_navigation->setCurrentRow(0);
    if (!restoreGeometry(QSettings().value("geometry"_s).toByteArray())) {
        resize(1380, 880);
    }
}

QWidget* MainWindow::createSidebar()
{
    auto* sidebar = new QFrame;
    sidebar->setObjectName("sidebar"_s);
    auto* layout = new QVBoxLayout(sidebar);
    layout->setContentsMargins(0, 16, 0, 12);
    layout->setSpacing(10);
    m_brand = new QLabel("Linux Kernel Explorer"_s);
    m_brand->setObjectName("cardTitle"_s);
    auto* tux = new QLabel;
    tux->setObjectName("tux"_s);
    tux->setPixmap(QIcon(":/linux-kernel-explorer/icons/linux-kernel-explorer.png"_s).pixmap(32, 32));
    tux->setAccessibleName("Tux"_s);
    auto* brand = new QHBoxLayout;
    brand->setContentsMargins(14, 0, 0, 0);
    brand->setSpacing(8);
    brand->addWidget(tux);
    brand->addWidget(m_brand, 1);
    layout->addLayout(brand);
    m_navigation = new QListWidget;
    m_navigation->setIconSize({20, 20});
    m_navigation->setHorizontalScrollBarPolicy(Qt::ScrollBarAlwaysOff);
    m_navigation->setAccessibleName(tr("Navigation"));
    layout->addWidget(m_navigation, 1);
    m_about = iconButton("about"_s, tr("About"), tr("Version, license and source code"));
    m_about->setObjectName("about"_s);
    connect(m_about, &QToolButton::clicked, this, &MainWindow::showAbout);
    auto* bottom = new QHBoxLayout;
    bottom->setContentsMargins(14, 0, 8, 0);
    bottom->addWidget(m_about, 0, Qt::AlignLeft);
    layout->addLayout(bottom);
    return sidebar;
}

void MainWindow::add(const QString& id, const QString& title, std::function<Page*()> create)
{
    m_entries.append({id, title, std::move(create)});
    auto* item = new QListWidgetItem(Theme::icon(id == "overview"_s ? "dashboard"_s : id), title, m_navigation);
    item->setToolTip(title);
}

QStringList MainWindow::pageIds() const
{
    QStringList ids;
    for (const auto& entry : m_entries) {
        ids.append(entry.id);
    }
    return ids;
}

Page* MainWindow::page(const QString& id)
{
    const auto entry = std::ranges::find(m_entries, id, &Entry::id);
    if (entry == m_entries.end()) {
        return nullptr;
    }
    if (!entry->page) {
        entry->page = entry->create();
        m_stack->addWidget(entry->page);
    }
    return entry->page;
}

void MainWindow::showPage(const QString& id, const QString& argument)
{
    auto* target = page(id);
    if (!target) {
        return;
    }
    m_navigation->setCurrentRow(static_cast<int>(pageIds().indexOf(id)));
    if (!argument.isEmpty()) {
        target->open(argument);
    }
}

QString MainWindow::currentPage() const
{
    return m_entries.value(m_navigation->currentRow()).id;
}

void MainWindow::present()
{
    show();
    setWindowState(windowState() & ~Qt::WindowMinimized);
    raise();
    activateWindow();
}

void MainWindow::showAbout()
{
    AboutDialog(this).exec();
}

void MainWindow::showMessage(const QString& text)
{
    m_message->setText(text);
    m_message->show();
    QTimer::singleShot(8000, m_message, [this, text] {
        if (m_message->text() == text) {
            m_message->hide();
        }
    });
}

void MainWindow::resizeEvent(QResizeEvent* event)
{
    QMainWindow::resizeEvent(event);
    const bool compact = event->size().width() < 1100;
    // The name must fit with the font of the desktop.
    m_sidebar->setFixedWidth(compact ? 60 : std::max(210, m_brand->sizeHint().width() + 68));
    m_brand->setVisible(!compact);
    m_about->setToolButtonStyle(compact ? Qt::ToolButtonIconOnly : Qt::ToolButtonTextBesideIcon);
    for (int i = 0; i < m_navigation->count(); ++i) {
        m_navigation->item(i)->setText(compact ? QString() : m_entries[i].title);
    }
}

void MainWindow::closeEvent(QCloseEvent* event)
{
    QSettings().setValue("geometry"_s, saveGeometry());
    event->accept();
}

} // namespace lke
