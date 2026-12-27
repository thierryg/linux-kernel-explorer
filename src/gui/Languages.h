/// @file Languages.h
/// Languages of the interface.
#pragma once

#include <QList>
#include <QString>

namespace lke {

struct Language
{
    QString code; ///< Such as "fr" or "zh_TW".
    QString name; ///< In the language itself.
};

/// Loads the translations. The technical catalogs stay in English.
class Languages
{
public:
    /// English first, because it is the default.
    [[nodiscard]] static const QList<Language>& all();
    /// Replaces the language of the application. An unknown code gives English.
    /// The windows must then be created again.
    static void apply(const QString& code);
    [[nodiscard]] static QString current();
};

} // namespace lke
