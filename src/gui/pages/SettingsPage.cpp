#include "gui/pages/SettingsPage.h"

#include "gui/Languages.h"
#include "gui/Theme.h"

#include <QFormLayout>
#include <QSettings>

namespace lke {

int SettingsPage::savedInterval()
{
    return std::clamp(QSettings().value("interval"_s, 1000).toInt(), 500, 10000);
}

QString SettingsPage::savedLanguage()
{
    return QSettings().value("language"_s, "en"_s).toString();
}

SettingsPage::SettingsPage(AppContext& context, QWidget* parent) : Page(context, tr("Settings"), tr("Preferences of this program. The settings of the kernel are in the Tuning page."), parent)
{
    auto* card = new Card(tr("Preferences"));
    auto* form = new QFormLayout;
    card->body()->addLayout(form);
    auto* language = new CalmComboBox;
    language->setObjectName("language"_s);
    for (const auto& item : Languages::all()) {
        language->addItem(item.name, item.code);
    }
    language->setCurrentIndex(std::max(0, language->findData(Languages::current())));
    auto* theme = new CalmComboBox;
    theme->setObjectName("theme"_s);
    for (const auto& [name, mode] : {std::pair{tr("As the desktop"), ThemeMode::System}, {tr("Light"), ThemeMode::Light}, {tr("Dark"), ThemeMode::Dark}}) {
        theme->addItem(name, static_cast<int>(mode));
    }
    theme->setCurrentIndex(static_cast<int>(Theme::savedMode()));
    auto* interval = new CalmComboBox;
    for (const int value : {500, 1000, 2000, 5000, 10000}) {
        interval->addItem(tr("%1 s").arg(value / 1000.0), value);
    }
    interval->setCurrentIndex(std::max(0, interval->findData(savedInterval())));
    form->addRow(tr("Language"), language);
    form->addRow(tr("Appearance"), theme);
    form->addRow(tr("Sampling"), interval);
    form->addRow(mutedLabel(tr("A short interval gives precise curves, and uses a little more processor time.")));
    body()->addWidget(card);
    auto* about = new Card("Linux Kernel Explorer %1"_s.arg(QCoreApplication::applicationVersion()), tr("Observes, analyzes and tunes the Linux kernel. MIT license."));
    about->body()->addWidget(textLabel(tr("The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.")));
    body()->addWidget(about);
    body()->addStretch();
    connect(language, &QComboBox::currentIndexChanged, this, [this, language] {
        QSettings().setValue("language"_s, language->currentData());
        emit languageChanged();
    });
    connect(theme, &QComboBox::currentIndexChanged, this, [this, theme] {
        Theme::saveMode(static_cast<ThemeMode>(theme->currentData().toInt()));
        emit themeChanged();
    });
    connect(interval, &QComboBox::currentIndexChanged, this, [this, interval] {
        QSettings().setValue("interval"_s, interval->currentData());
        m_context.monitor().setInterval(interval->currentData().toInt());
    });
}

} // namespace lke
