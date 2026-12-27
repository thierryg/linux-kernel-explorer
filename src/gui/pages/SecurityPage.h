/// @file SecurityPage.h
#pragma once

#include "gui/pages/Page.h"

namespace lke {

/// Security modules, protections, command line and build options of the kernel.
class SecurityPage final : public Page
{
    Q_OBJECT

public:
    explicit SecurityPage(AppContext& context, QWidget* parent = nullptr);

protected:
    void refresh() override;

private:
    ResponsiveGrid* m_modules;
    FactsView *m_hardening, *m_vulnerabilities, *m_identity, *m_parameters;
    QLabel* m_commandLine;
    Table* m_config;
    bool m_loaded{false};
};

} // namespace lke
