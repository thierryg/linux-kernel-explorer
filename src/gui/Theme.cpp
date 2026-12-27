#include "gui/Theme.h"

#include <QApplication>
#include <QGuiApplication>
#include <QHash>
#include <QIconEngine>
#include <QPainter>
#include <QPalette>
#include <QSettings>
#include <QStyleFactory>
#include <QSvgRenderer>

namespace lke {
namespace {

Theme::Colors g_colors;
bool g_dark = false;

Theme::Colors lightColors()
{
    return {QColor(0xf3f5f7), QColor(0xffffff), QColor(0xe9eef1), QColor(0xd3dbe1),
            QColor(0x17212b), QColor(0x586675), QColor(0x0f766e), QColor(0xffffff),
            QColor(0x1f7a45), QColor(0x2563a8), QColor(0x96600a), QColor(0xb3261e),
            {QColor(0x257de0), QColor(0xf47230), QColor(0x00b894), QColor(0xf2a600)}};
}

Theme::Colors darkColors()
{
    return {QColor(0x12171c), QColor(0x1a2127), QColor(0x252e36), QColor(0x36414b),
            QColor(0xe4e9ed), QColor(0x97a6b4), QColor(0x3cc7b6), QColor(0x06201d),
            QColor(0x5fc98a), QColor(0x74b0f0), QColor(0xe5b04f), QColor(0xf2867e),
            {QColor(0x338ced), QColor(0xe76624), QColor(0x00a888), QColor(0xd28e05)}};
}

QString styleSheet(const Theme::Colors& c)
{
    QString sheet = QStringLiteral(R"(
QMainWindow, QDialog, QWizard, QWizardPage, #page, #pageContent { background: @window; }
QToolTip { background: @surface; color: @text; border: 1px solid @border; padding: 4px; }
#sidebar { background: @surface; border: none; border-right: 1px solid @border; }
#sidebar QListWidget { background: transparent; border: none; outline: none; }
#sidebar QListWidget::item { padding: 8px 10px; margin: 1px 8px; border-radius: 6px; }
#sidebar QListWidget::item:hover { background: @raised; }
#sidebar QListWidget::item:selected { background: @raised; color: @accent; }
#card { background: @surface; border: 1px solid @border; border-radius: 8px; }
#cardTitle { font-weight: 600; }
#pageTitle { font-size: 20px; font-weight: 600; }
#muted { color: @muted; }
#mono { font-family: monospace; color: @muted; }
#errorText { color: @error; }
#figure { font-size: 26px; font-weight: 600; }
#figureText { font-size: 18px; font-weight: 600; }
#banner { background: @surface; border: 1px solid @warning; border-radius: 8px; }
#tile { background: @surface; border: 1px solid @border; border-radius: 8px; text-align: left; }
#tile:hover { border-color: @muted; }
QTreeWidget { alternate-background-color: @window; outline: none; }
QTableView { alternate-background-color: @window; outline: none; gridline-color: transparent; }
QTableView::item { padding: 2px 6px; border: none; }
QTableView::item:selected { background: @raised; color: @text; }
QTableCornerButton::section { background: @raised; border: none; }
QTreeWidget::item { padding: 5px 4px; border: none; }
QTreeWidget::item:selected { background: @raised; color: @text; }
QTreeWidget::branch:selected { background: @raised; }
QTreeWidget::branch:has-children:closed { image: url(:/linux-kernel-explorer/icons/tree-closed.svg); }
QTreeWidget::branch:has-children:open { image: url(:/linux-kernel-explorer/icons/tree-open.svg); }
QAbstractScrollArea::corner { background: transparent; border: none; }
QTabWidget::pane { border: none; border-top: 1px solid @border; }
QTabBar { background: transparent; }
QTabBar::tab { background: transparent; border: none; border-bottom: 2px solid transparent;
               padding: 8px 12px; margin-right: 4px; color: @muted; }
QTabBar::tab:selected { color: @text; border-bottom-color: @accent; font-weight: 600; }
QTabBar::tab:hover { color: @text; }
QProgressBar { background: @raised; border: none; border-radius: 3px; max-height: 6px; }
QProgressBar::chunk { background: @accent; border-radius: 3px; }
#chip { background: @raised; border-radius: 9px; padding: 2px 9px; color: @muted; }
QSplitter::handle { background: @border; }
QMenu { background: @surface; border: 1px solid @border; padding: 4px; }
QMenu::item { padding: 6px 24px 6px 10px; border-radius: 4px; }
QMenu::item:selected { background: @raised; }
QMenu::item:disabled { color: @muted; }
QMenu::separator { height: 1px; background: @border; margin: 4px 6px; }
QPushButton { background: @raised; border: 1px solid @border; border-radius: 6px;
              padding: 6px 14px; }
QPushButton:hover { border-color: @muted; }
QPushButton:pressed { background: @border; }
QPushButton:focus, QToolButton:focus { border-color: @accent; }
QPushButton:disabled { color: @muted; background: @window; }
QPushButton[primary="true"] { background: @accent; color: @accentText; border-color: @accent;
                              font-weight: 600; }
QPushButton[primary="true"]:disabled { background: @raised; color: @muted;
                                       border-color: @border; }
QToolButton { background: transparent; border: 1px solid transparent; border-radius: 6px;
              padding: 5px; }
QToolButton:hover { background: @raised; }
QToolButton[popupMode="1"] { padding-right: 24px; }
QToolButton::menu-button { background: transparent; border: none; width: 20px; }
QToolButton::menu-arrow { image: url(:/linux-kernel-explorer/icons/chevron.svg); width: 12px; height: 12px; }
QLineEdit, QComboBox, QSpinBox, QPlainTextEdit, QTextBrowser, QListWidget, QTreeWidget, QTableView {
    background: @surface; border: 1px solid @border; border-radius: 6px;
    selection-background-color: @accent; selection-color: @accentText; }
QLineEdit, QComboBox, QSpinBox { padding: 5px 8px; min-height: 20px; }
QLineEdit:focus, QComboBox:focus, QSpinBox:focus, QPlainTextEdit:focus { border-color: @accent; }
QLineEdit[invalid="true"] { border-color: @error; }
QComboBox::drop-down { border: none; width: 22px; }
QComboBox::down-arrow { image: url(:/linux-kernel-explorer/icons/chevron.svg); width: 12px; height: 12px;
    margin-right: 8px; }
QSpinBox::up-button, QSpinBox::down-button { background: transparent; border: none; width: 20px; }
QSpinBox::up-arrow { image: url(:/linux-kernel-explorer/icons/chevron-up.svg); width: 10px; height: 10px; }
QSpinBox::down-arrow { image: url(:/linux-kernel-explorer/icons/chevron.svg); width: 10px; height: 10px; }
QComboBox QAbstractItemView { background: @surface; border: 1px solid @border;
    selection-background-color: @raised; selection-color: @text; outline: none; }
QHeaderView::section { background: @raised; color: @muted; border: none;
    border-bottom: 1px solid @border; padding: 6px; font-weight: 600; text-align: left; }
QCheckBox::indicator, QTreeView::indicator, QTableView::indicator, QListView::indicator { width: 13px; height: 13px;
    background: @surface; border: 1px solid @muted; border-radius: 3px; }
QCheckBox::indicator:disabled, QTreeView::indicator:disabled { border-color: @border; }
QCheckBox::indicator:checked, QTreeView::indicator:checked, QTableView::indicator:checked, QListView::indicator:checked {
    background: @accent; border-color: @accent; image: url(:/linux-kernel-explorer/icons/@check.svg); }
QCheckBox::indicator:indeterminate, QTreeView::indicator:indeterminate { background: @muted; }
QScrollArea { border: none; background: transparent; }
QScrollBar:vertical { background: transparent; width: 10px; }
QScrollBar::handle:vertical { background: @border; border-radius: 5px; min-height: 30px; }
QScrollBar:horizontal { background: transparent; height: 10px; }
QScrollBar::handle:horizontal { background: @border; border-radius: 5px; min-width: 30px; }
QScrollBar::add-line, QScrollBar::sub-line { width: 0; height: 0; }
)");
    const QList<QPair<QString, QColor>> variables{
        {QStringLiteral("@accentText"), c.accentText},
        {QStringLiteral("@accent"), c.accent},
        {QStringLiteral("@window"), c.window},
        {QStringLiteral("@surface"), c.surface},
        {QStringLiteral("@raised"), c.raised},
        {QStringLiteral("@border"), c.border},
        {QStringLiteral("@text"), c.text},
        {QStringLiteral("@muted"), c.muted},
        {QStringLiteral("@warning"), c.warning},
        {QStringLiteral("@error"), c.error},
    };
    sheet.replace(QStringLiteral("@check"), Theme::isDark() ? QStringLiteral("check-dark") : QStringLiteral("check-light"));
    for (const auto& [name, color] : variables) {
        sheet.replace(name, color.name());
    }
    return sheet;
}

/// Original icons on a 24 x 24 grid, drawn with strokes only.
const QHash<QString, QString>& iconShapes()
{
    static const QHash<QString, QString> shapes{
        {QStringLiteral("dashboard"),
         QStringLiteral("<rect x='3' y='3' width='8' height='8' rx='1.5'/><rect x='13' y='3' width='8' height='5' rx='1.5'/><rect x='13' y='11' width='8' height='10' rx='1.5'/><rect x='3' y='14' width='8' height='7' rx='1.5'/>")},
        {QStringLiteral("performance"),
         QStringLiteral("<path d='M3 17l5-6 4 3 5-8 4 5M3 21h18'/>")},
        {QStringLiteral("audit"),
         QStringLiteral("<path d='M9 4h6v3H9zM7 5.500H5V21h14V5.500h-2M8.500 14l2.500 2.500 4.500-5'/>")},
        {QStringLiteral("bottlenecks"),
         QStringLiteral("<path d='M4 4h16l-6 8v7l-4 2v-9z'/>")},
        {QStringLiteral("processes"),
         QStringLiteral("<path d='M4 6h16M4 12h16M4 18h10'/><circle cx='19' cy='18' r='1.500'/>")},
        {QStringLiteral("scheduler"),
         QStringLiteral("<path d='M3 6h8M8 12h9M13 18h8'/><path d='M3 3v18' stroke-dasharray='2 3'/>")},
        {QStringLiteral("memory"),
         QStringLiteral("<rect x='3' y='7' width='18' height='9' rx='1.500'/><path d='M7 10v3M11 10v3M15 10v3M6 16v3M10 16v3M14 16v3M18 16v3'/>")},
        {QStringLiteral("hardware"),
         QStringLiteral("<rect x='7' y='7' width='10' height='10' rx='1.500'/><path d='M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4'/>")},
        {QStringLiteral("tuning"),
         QStringLiteral("<path d='M6 3v7M6 14v7M12 3v3M12 10v11M18 3v10M18 17v4'/><circle cx='6' cy='12' r='2'/><circle cx='12' cy='8' r='2'/><circle cx='18' cy='15' r='2'/>")},
        {QStringLiteral("explorer"),
         QStringLiteral("<path d='M3 6h6l2 2h10v11H3z'/>")},
        {QStringLiteral("devices"),
         QStringLiteral("<path d='M12 21V6M12 3l-2.400 3h4.800zM12 16l-5-3v-3M12 14l5-3V8'/><circle cx='12' cy='20' r='1.600'/>")},
        {QStringLiteral("log"),
         QStringLiteral("<rect x='3' y='4' width='18' height='16' rx='2'/><path d='M7 9l3 3-3 3M12.500 15H17'/>")},
        {QStringLiteral("modules"),
         QStringLiteral("<path d='M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9'/>")},
        {QStringLiteral("tracing"),
         QStringLiteral("<path d='M3 12h4l3-8 4 16 3-8h4'/>")},
        {QStringLiteral("security"),
         QStringLiteral("<path d='M12 3l8 3v6c0 4.500-3.200 7.700-8 9-4.800-1.300-8-4.500-8-9V6z'/><path d='M8.500 12l2.500 2.500 4.500-5'/>")},
        {QStringLiteral("history"),
         QStringLiteral("<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3.500 2'/>")},
        {QStringLiteral("play"),
         QStringLiteral("<path d='M7 4l12 8-12 8z'/>")},
        {QStringLiteral("settings"),
         QStringLiteral("<path d='M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1'/><circle cx='15' cy='6' r='2'/><circle cx='9' cy='12' r='2'/><circle cx='17' cy='18' r='2'/>")},
        {QStringLiteral("about"),
         QStringLiteral("<circle cx='12' cy='12' r='9'/><path d='M12 11v6M12 7.5v.2'/>")},
        {QStringLiteral("close"),
         QStringLiteral("<path d='M6 6l12 12M18 6L6 18'/>")},
        {QStringLiteral("refresh"),
         QStringLiteral("<path d='M20 5v5h-5M19.5 10a8 8 0 1 0 .5 4'/>")},
        {QStringLiteral("add"),
         QStringLiteral("<path d='M12 5v14M5 12h14'/>")},
        {QStringLiteral("remove"),
         QStringLiteral("<path d='M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13'/>")},
        {QStringLiteral("check"),
         QStringLiteral("<circle cx='12' cy='12' r='9'/><path d='M8 12.500l3 3 5.500-6.500'/>")},
        {QStringLiteral("warning"),
         QStringLiteral("<path d='M12 4L2.800 20h18.400zM12 10v4.500M12 17v.2'/>")},
        {QStringLiteral("scan"),
         QStringLiteral("<circle cx='10.500' cy='10.500' r='6.500'/><path d='M15.500 15.500L21 21'/>")},
        {QStringLiteral("export"),
         QStringLiteral("<path d='M12 4v11M7.5 10.5L12 15l4.5-4.5M4 20h16'/>")},
    };
    return shapes;
}

/// Renders an icon with the current colors each time it is painted.
class ThemeIconEngine final : public QIconEngine
{
public:
    ThemeIconEngine(QString name, QColor Theme::Colors::*color)
        : m_name(std::move(name)), m_color(color)
    {
    }

    void paint(QPainter* painter, const QRect& rect, QIcon::Mode mode, QIcon::State) override
    {
        QColor Theme::Colors::*role = m_color;
        if (mode == QIcon::Selected) {
            role = &Theme::Colors::accent;
        } else if (mode == QIcon::Disabled) {
            role = &Theme::Colors::border;
        }
        const QString svg =
            QStringLiteral("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' "
                           "fill='none' stroke='%1' stroke-width='1.7' stroke-linecap='round' "
                           "stroke-linejoin='round'>%2</svg>")
                .arg((g_colors.*role).name(), iconShapes().value(m_name));
        QSvgRenderer(svg.toUtf8()).render(painter, rect);
    }

    QPixmap pixmap(const QSize& size, QIcon::Mode mode, QIcon::State state) override
    {
        if (size.isEmpty()) {
            return {};
        }
        QPixmap pixmap(size);
        pixmap.fill(Qt::transparent);
        QPainter painter(&pixmap);
        paint(&painter, QRect(QPoint(), size), mode, state);
        return pixmap;
    }

    QIconEngine* clone() const override { return new ThemeIconEngine(*this); }

private:
    QString m_name;
    QColor Theme::Colors::*m_color;
};

} // namespace

void Theme::apply(QApplication& application, ThemeMode mode)
{
    static const bool systemIsDark =
        QGuiApplication::palette().color(QPalette::Window).lightness() < 128;
    g_dark = mode == ThemeMode::Dark || (mode == ThemeMode::System && systemIsDark);
    g_colors = g_dark ? darkColors() : lightColors();

    QPalette palette;
    palette.setColor(QPalette::Window, g_colors.window);
    palette.setColor(QPalette::WindowText, g_colors.text);
    palette.setColor(QPalette::Base, g_colors.surface);
    palette.setColor(QPalette::AlternateBase, g_colors.window);
    palette.setColor(QPalette::Text, g_colors.text);
    palette.setColor(QPalette::PlaceholderText, g_colors.muted);
    palette.setColor(QPalette::Button, g_colors.raised);
    palette.setColor(QPalette::ButtonText, g_colors.text);
    palette.setColor(QPalette::Highlight, g_colors.accent);
    palette.setColor(QPalette::HighlightedText, g_colors.accentText);
    palette.setColor(QPalette::Link, g_colors.info);
    palette.setColor(QPalette::ToolTipBase, g_colors.surface);
    palette.setColor(QPalette::ToolTipText, g_colors.text);
    palette.setColor(QPalette::Mid, g_colors.border);
    palette.setColor(QPalette::Disabled, QPalette::Text, g_colors.muted);
    palette.setColor(QPalette::Disabled, QPalette::ButtonText, g_colors.muted);
    palette.setColor(QPalette::Disabled, QPalette::WindowText, g_colors.muted);
    application.setStyle(QStyleFactory::create(QStringLiteral("Fusion")));
    application.setPalette(palette);
    application.setStyleSheet(styleSheet(g_colors));
}

const Theme::Colors& Theme::colors()
{
    return g_colors;
}

bool Theme::isDark()
{
    return g_dark;
}

ThemeMode Theme::savedMode()
{
    const int value = QSettings().value(QStringLiteral("theme"), 0).toInt();
    return value >= 0 && value <= 2 ? static_cast<ThemeMode>(value) : ThemeMode::System;
}

void Theme::saveMode(ThemeMode mode)
{
    QSettings().setValue(QStringLiteral("theme"), static_cast<int>(mode));
}

QIcon Theme::icon(const QString& name, QColor Colors::*color)
{
    return QIcon(new ThemeIconEngine(name, color));
}

} // namespace lke
