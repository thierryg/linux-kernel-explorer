/// @file AboutDialog.h
#pragma once

#include <QDialog>

namespace lke {

inline constexpr auto kProjectUrl = "https://github.com/thierryg/linux-kernel-explorer";

/// Version, link to the source code and complete text of the MIT license.
class AboutDialog final : public QDialog
{
    Q_OBJECT

public:
    explicit AboutDialog(QWidget* parent = nullptr);
};

} // namespace lke
