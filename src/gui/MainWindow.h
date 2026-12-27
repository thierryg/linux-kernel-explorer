/// @file MainWindow.h
#pragma once

#include "gui/AppContext.h"

#include <QMainWindow>

class QLabel;
class QListWidget;
class QStackedWidget;
class QToolButton;

namespace lke {

class Page;

/// Navigation and pages. A page is created at its first display, so the start is fast.
class MainWindow final : public QMainWindow
{
    Q_OBJECT

public:
    explicit MainWindow(AppContext& context, QWidget* parent = nullptr);

    /// Identifiers in the order of the navigation: "overview", "audit"...
    [[nodiscard]] QStringList pageIds() const;
    void showPage(const QString& id, const QString& argument = {});
    [[nodiscard]] QString currentPage() const;
    [[nodiscard]] Page* page(const QString& id);
    void present();
    void showMessage(const QString& text);
    void showAbout();

signals:
    void themeChanged();
    void languageChanged();

protected:
    void resizeEvent(QResizeEvent* event) override;
    void closeEvent(QCloseEvent* event) override;

private:
    struct Entry { QString id, title; std::function<Page*()> create; Page* page{nullptr}; };
    [[nodiscard]] QWidget* createSidebar();
    void add(const QString& id, const QString& title, std::function<Page*()> create);

    AppContext& m_context;
    QList<Entry> m_entries;
    QWidget* m_sidebar{nullptr};
    QLabel *m_brand{nullptr}, *m_message{nullptr};
    QToolButton* m_about{nullptr};
    QListWidget* m_navigation{nullptr};
    QStackedWidget* m_stack{nullptr};
};

} // namespace lke
