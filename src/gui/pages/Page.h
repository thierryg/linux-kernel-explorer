/// @file Page.h
/// Base of the pages, and widgets that several of them use.
#pragma once

#include "analyze/SystemAudit.h"
#include "gui/AppContext.h"
#include "gui/widgets/Table.h"
#include "gui/widgets/Widgets.h"

#include <QPlainTextEdit>
#include <QTabWidget>

namespace lke {

/// A page works only while it is visible: a hidden page costs nothing.
class Page : public QWidget
{
    Q_OBJECT

public:
    Page(AppContext& context, const QString& title, const QString& description, QWidget* parent = nullptr);

    /// Shows an element: a process, a module, a parameter...
    virtual void open(const QString& argument) { Q_UNUSED(argument) }

protected:
    /// Called at each display of the page.
    virtual void refresh() {}
    /// Called with each sample while the page is visible, and once at each display.
    virtual void update(const Sample& sample) { Q_UNUSED(sample) }
    void showEvent(QShowEvent* event) override;

    [[nodiscard]] QVBoxLayout* body() const { return m_body; }
    /// Line of widgets at the right of the title.
    [[nodiscard]] QHBoxLayout* actions() const { return m_actions; }
    /// Shows an error in the page, without a blocking window. Empty hides it.
    void setNotice(const QString& text);

    AppContext& m_context;

private:
    QVBoxLayout* m_body;
    QHBoxLayout* m_actions;
    QLabel* m_notice;
};

/// Names and values, with an icon for those that need attention.
class FactsView final : public QWidget
{
    Q_OBJECT

public:
    explicit FactsView(QWidget* parent = nullptr);
    void setFacts(const QList<Fact>& facts);

private:
    QGridLayout* m_grid;
    QList<Fact> m_facts;
};

/// Large number with a caption.
class Tile final : public QFrame
{
    Q_OBJECT

public:
    /// A tile with a sentence instead of a number uses a smaller font.
    explicit Tile(const QString& caption, bool sentence = false, QWidget* parent = nullptr);
    void set(const QString& value, const QString& detail = {}, Tone tone = Tone::Neutral);

private:
    QLabel* m_value;
    Badge* m_detail;
};

/// Colored severity of a finding.
[[nodiscard]] Tone severityTone(Severity severity);
[[nodiscard]] QString severityName(Severity severity);

/// Read-only text with a fixed width font.
[[nodiscard]] QPlainTextEdit* textView(QWidget* parent = nullptr);
[[nodiscard]] QWidget* scrollable(QWidget* content);
/// Choice of a workload. The data of each item is its Workload.
[[nodiscard]] QComboBox* workloadBox(QWidget* parent = nullptr);

/// Presents settings (current value, new value, risk), asks for confirmation and whether
/// they must be kept after a reboot, then applies them. `done` runs after a success.
void confirmAndApply(AppContext& context, QWidget* parent, const AuditPlan& plan, const QString& reason, const std::function<void()>& done = {});

} // namespace lke
