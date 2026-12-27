/// @file TuningPage.h
#pragma once

#include "gui/pages/Page.h"

class QLineEdit;

namespace lke {

/// Configurator of the kernel: parameters with their documentation, attributes of /sys,
/// profiles, pending changes and history.
class TuningPage final : public Page
{
    Q_OBJECT

public:
    explicit TuningPage(AppContext& context, QWidget* parent = nullptr);
    /// A parameter name or a prefix.
    void open(const QString& argument) override;
    /// Adds a change to the list to apply. Returns the reason of a refusal.
    Status stage(const QString& target, const QString& value);
    [[nodiscard]] const QMap<QString, QString>& staged() const { return m_staged; }

protected:
    void refresh() override;

private:
    [[nodiscard]] QWidget* createParameters();
    [[nodiscard]] QWidget* createProfiles();
    [[nodiscard]] QWidget* createHistory();
    void loadParameters();
    void loadHistory();
    void showParameter(const QString& target);
    void showStaged();

    Table *m_parameters, *m_staging, *m_profileChanges, *m_history;
    QComboBox *m_profiles, *m_choice;
    QLineEdit* m_value;
    QLabel *m_name, *m_help, *m_problem;
    FactsView* m_facts;
    QPushButton *m_add, *m_apply;
    QMap<QString, QString> m_values;
    QMap<QString, QString> m_staged;
};

} // namespace lke
