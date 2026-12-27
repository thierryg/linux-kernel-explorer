#include "gui/pages/SecurityPage.h"

namespace lke {

SecurityPage::SecurityPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Security"), tr("Security modules in action, protections, and how the kernel was built and started."), parent), m_modules(new ResponsiveGrid(300)), m_hardening(new FactsView), m_vulnerabilities(new FactsView), m_identity(new FactsView), m_parameters(new FactsView), m_commandLine(textLabel({})),
      m_config(new Table({tr("Option"), tr("Value")}))
{
    auto* tabs = new QTabWidget;
    body()->addWidget(tabs, 1);
    tabs->addTab(scrollable(m_modules), tr("Security modules"));
    auto* protections = new ResponsiveGrid(440);
    auto* hardening = new Card(tr("Hardening"));
    hardening->body()->addWidget(m_hardening);
    hardening->body()->addStretch();
    auto* vulnerabilities = new Card(tr("Vulnerabilities of the processor"));
    vulnerabilities->body()->addWidget(m_vulnerabilities);
    vulnerabilities->body()->addStretch();
    protections->addWidget(hardening);
    protections->addWidget(vulnerabilities);
    tabs->addTab(scrollable(protections), tr("Protections"));
    auto* boot = new QWidget;
    auto* column = new QVBoxLayout(boot);
    auto* identity = new Card(tr("Kernel"));
    identity->body()->addWidget(m_identity);
    column->addWidget(identity);
    auto* line = new Card("/proc/cmdline"_s);
    m_commandLine->setTextInteractionFlags(Qt::TextSelectableByMouse);
    line->body()->addWidget(m_commandLine);
    line->body()->addWidget(m_parameters);
    column->addWidget(line);
    column->addStretch();
    tabs->addTab(scrollable(boot), tr("Kernel and command line"));
    m_config->setWidths({460});
    tabs->addTab(m_config, tr("Build options"));
}

void SecurityPage::refresh()
{
    struct Report { KernelIdentity identity; QList<SecurityModule> modules; QList<Fact> hardening, vulnerabilities; KernelConfig config; };
    runAsync(this, [files = m_context.files(), runner = m_context.runner()] {
        const SecurityCollector collector(files, runner);
        return Report{collector.identity(), collector.modules(), collector.hardening(), collector.vulnerabilities(), collector.config()};
    }, [this](const Report& r) {
        if (!m_loaded) { // The modules cannot change before a reboot.
            m_loaded = true;
            auto modules = r.modules;
            std::ranges::stable_sort(modules, [](const auto& a, const auto& b) { return a.active > b.active; });
            for (const auto& module : modules) {
                auto* card = new Card(module.name, module.description);
                card->body()->addWidget(new Badge(module.active ? "check"_s : "about"_s, module.active ? tr("Active") : tr("Not active"), toneColor(module.active ? Tone::Good : Tone::Neutral)));
                auto* facts = new FactsView;
                facts->setFacts(module.facts);
                card->body()->addWidget(facts);
                card->body()->addStretch();
                m_modules->addWidget(card);
            }
            QList<Row> rows;
            for (auto it = r.config.options().cbegin(); it != r.config.options().cend(); ++it) {
                rows.append({it.key(), {it.key(), it.value()}});
            }
            m_config->setRows(rows);
        }
        m_hardening->setFacts(r.hardening);
        m_vulnerabilities->setFacts(r.vulnerabilities);
        m_commandLine->setText(r.identity.commandLine);
        m_parameters->setFacts(r.identity.parameters);
        m_identity->setFacts({{tr("Release"), r.identity.release, Tone::Neutral, {}},
                              {tr("Distribution"), r.identity.distribution, Tone::Neutral, {}},
                              {tr("Preemption"), r.identity.preemption, Tone::Neutral, {}},
                              {tr("Version"), r.identity.version, Tone::Neutral, {}},
                              {tr("Taint"), r.identity.taints.isEmpty() ? tr("none") : r.identity.taints.join(QLatin1Char('\n')), r.identity.taints.isEmpty() ? Tone::Good : Tone::Warning, tr("The kernel developers do not accept the bug reports of a tainted kernel.")}});
    });
}

} // namespace lke
