/// @file LogPage.h
#pragma once

#include "collect/KernelLog.h"
#include "gui/pages/Page.h"

#include <QProcess>
#include <QSocketNotifier>

class QLineEdit;

namespace lke {

/// Kernel messages in real time and messages of the boot, with an advanced search.
class LogPage final : public Page
{
    Q_OBJECT

public:
    explicit LogPage(AppContext& context, QWidget* parent = nullptr);
    ~LogPage() override;
    void open(const QString& argument) override; ///< A query.
    /// Adds messages of the live source.
    void append(const QList<LogEntry>& entries);
    [[nodiscard]] int visibleEntries() const { return m_table->visibleRows(); }

protected:
    void refresh() override;

private:
    void startLive();
    void readBoot();
    void filter();
    void rebuild();
    [[nodiscard]] static Row row(const LogEntry& entry, int number);

    QComboBox* m_source;
    QLineEdit* m_query;
    QToolButton* m_pause;
    Table* m_table;
    QLabel *m_error, *m_message;
    LogQuery m_filter;
    QList<LogEntry> m_live, m_boot;
    QList<LogEntry> m_shown;
    QProcess m_journal;
    int m_kmsg{-1};
    QSocketNotifier* m_notifier{nullptr};
    QTimer m_delay;
};

} // namespace lke
