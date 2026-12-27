#include "gui/dialogs/AboutDialog.h"

#include "core/Text.h"
#include "gui/widgets/Widgets.h"

#include <QApplication>
#include <QDialogButtonBox>
#include <QFile>
#include <QPlainTextEdit>

namespace lke {

AboutDialog::AboutDialog(QWidget* parent) : QDialog(parent)
{
    setWindowTitle(tr("About Linux Kernel Explorer"));
    resize(600, 540);
    auto* layout = new QVBoxLayout(this);
    layout->setSpacing(10);
    auto* header = new QHBoxLayout;
    header->setSpacing(14);
    auto* icon = new QLabel;
    icon->setPixmap(QIcon(":/linux-kernel-explorer/icons/linux-kernel-explorer.png"_s).pixmap(88, 88));
    header->addWidget(icon, 0, Qt::AlignTop);
    auto* texts = new QVBoxLayout;
    auto* name = textLabel("Linux Kernel Explorer"_s);
    name->setObjectName("pageTitle"_s);
    texts->addWidget(name);
    texts->addWidget(mutedLabel(tr("Version %1").arg(QStringLiteral(LKE_VERSION))));
    header->addLayout(texts, 1);
    layout->addLayout(header);
    layout->addWidget(textLabel(tr("Observes, analyzes and tunes the Linux kernel.")));
    auto* link = new QLabel("<a href=\"%1\">%1</a>"_s.arg(QLatin1String(kProjectUrl)));
    link->setObjectName("projectLink"_s);
    link->setAccessibleName(tr("Source code on GitHub"));
    link->setTextInteractionFlags(Qt::TextBrowserInteraction);
    link->setOpenExternalLinks(true);
    layout->addWidget(link);
    layout->addWidget(mutedLabel(tr("Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.")));
    layout->addWidget(textLabel(tr("MIT license")));
    auto* license = new QPlainTextEdit;
    license->setObjectName("license"_s);
    license->setAccessibleName(tr("MIT license"));
    license->setReadOnly(true);
    if (QFile file(":/linux-kernel-explorer/LICENSE"_s); file.open(QIODevice::ReadOnly)) {
        license->setPlainText(QString::fromUtf8(file.readAll()));
    }
    layout->addWidget(license, 1);
    auto* buttons = new QDialogButtonBox(QDialogButtonBox::Close);
    connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject);
    layout->addWidget(buttons);
}

} // namespace lke
