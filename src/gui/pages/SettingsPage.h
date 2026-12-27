/// @file SettingsPage.h
#pragma once

#include "gui/pages/Page.h"

namespace lke {

/// Language, appearance, sampling and information about the program.
class SettingsPage final : public Page
{
    Q_OBJECT

public:
    explicit SettingsPage(AppContext& context, QWidget* parent = nullptr);
    [[nodiscard]] static int savedInterval();
    [[nodiscard]] static QString savedLanguage();

signals:
    void themeChanged();
    void languageChanged();
};

} // namespace lke
