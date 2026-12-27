/// @file TracingPage.h
#pragma once

#include "gui/pages/Page.h"

class QLineEdit;
class QListWidget;
class QCheckBox;

namespace lke {

/// eBPF programs with their actions, and control of ftrace.
class TracingPage final : public Page
{
    Q_OBJECT

public:
    explicit TracingPage(AppContext& context, QWidget* parent = nullptr);
    void setInventory(const BpfInventory& inventory);
    void setStatus(const FtraceStatus& status);

private:
    [[nodiscard]] QWidget* createBpf();
    [[nodiscard]] QWidget* createFtrace();
    void loadBpf();
    void loadFtrace();
    void readTrace();

    Table *m_programs, *m_maps;
    FactsView* m_state;
    QComboBox* m_tracer;
    QLineEdit *m_functions, *m_eventSearch;
    QListWidget* m_events;
    QPlainTextEdit* m_trace;
    QWidget* m_controls;
};

} // namespace lke
