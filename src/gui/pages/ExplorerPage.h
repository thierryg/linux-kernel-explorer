/// @file ExplorerPage.h
#pragma once

#include "collect/PseudoFiles.h"
#include "gui/pages/Page.h"

class QCheckBox;
class QLineEdit;
class QTabBar;
class QTreeWidget;
class QTreeWidgetItem;

namespace lke {

/// Browser of /proc and /sys that explains what it shows.
class ExplorerPage final : public Page
{
    Q_OBJECT

public:
    explicit ExplorerPage(AppContext& context, QWidget* parent = nullptr);
    void open(const QString& argument) override;
    [[nodiscard]] QString currentPath() const { return m_path; }

protected:
    void update(const Sample& sample) override;

private:
    /// Shows one of the two trees: /proc has hundreds of entries, and would hide /sys.
    void selectRoot(int index);
    /// Directory, or link to a directory of the same file systems: /sys/class only contains links.
    [[nodiscard]] bool isDirectory(const QString& path) const;
    void expand(QTreeWidgetItem* item);
    QTreeWidgetItem* reveal(const QString& path);
    void showPath(const QString& path);
    void read();
    void search();
    /// Opens something surprising: a good way to learn.
    void surprise();

    std::shared_ptr<PseudoFileExplorer> m_explorer;
    QTabBar* m_roots;
    QTreeWidget* m_tree;
    QLineEdit *m_address, *m_search;
    Table* m_results;
    QLabel *m_help, *m_information;
    QPlainTextEdit* m_content;
    QCheckBox* m_live;
    QToolButton* m_edit;
    QString m_path;
    QStringList m_lastPaths; ///< Last selection of each tree.
    QByteArray m_previous;
};

} // namespace lke
