/// @file AuditPage.h
#pragma once

#include "gui/pages/Page.h"

class QTreeWidget;

namespace lke {

/// Global audit: recommendations for every area, to select, apply and keep.
class AuditPage final : public Page
{
    Q_OBJECT

public:
    explicit AuditPage(AppContext& context, QWidget* parent = nullptr);
    void run();
    [[nodiscard]] const QList<Recommendation>& recommendations() const { return m_list; }
    /// Recommendations whose box is checked.
    [[nodiscard]] QList<Recommendation> selected() const;

protected:
    void update(const Sample& sample) override;

private:
    void showList(const QList<Recommendation>& list);
    void showDetails();
    void updateButton();

    QComboBox* m_workload;
    QTreeWidget* m_tree;
    QLabel *m_summary, *m_title, *m_text, *m_manual;
    Table* m_changes;
    QPushButton* m_apply;
    QList<Recommendation> m_list;
    bool m_running{false}, m_wanted{true};
};

} // namespace lke
