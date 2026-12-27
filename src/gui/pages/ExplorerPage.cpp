#include "gui/pages/ExplorerPage.h"

#include "gui/Theme.h"

#include <QCheckBox>
#include <QCollator>
#include <QHeaderView>
#include <QLineEdit>
#include <QRandomGenerator>
#include <QScrollBar>
#include <QSplitter>
#include <QTextBlock>
#include <QTabBar>
#include <QTreeWidget>

namespace lke {
namespace {

constexpr int kLoaded = Qt::UserRole + 1;
constexpr int kMaximumChildren = 5000;

} // namespace

ExplorerPage::ExplorerPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Explorer"), tr("Walk through /proc and /sys: each file is explained, and its changes are highlighted."), parent), m_explorer(std::make_shared<PseudoFileExplorer>(context.files())), m_roots(new QTabBar), m_tree(new QTreeWidget), m_address(new QLineEdit), m_search(new QLineEdit),
      m_results(new Table({tr("Result")}, nullptr, false)), m_help(textLabel({})), m_information(mutedLabel({})), m_content(textView()), m_live(new QCheckBox(tr("Follow the changes"))), m_edit(iconButton("tuning"_s, tr("Change this parameter"), tr("Open this parameter")))
{
    auto* random = iconButton("play"_s, tr("Surprise me"), tr("Shows a file that you may not know"));
    actions()->addWidget(random);
    auto* row = new QHBoxLayout;
    m_address->setAccessibleName(tr("Path"));
    m_search->setPlaceholderText(tr("Find a name below the selected directory"));
    m_search->setAccessibleName(tr("Search"));
    m_search->setClearButtonEnabled(true);
    row->addWidget(m_address, 3);
    row->addWidget(m_search, 2);
    body()->addLayout(row);
    m_roots->setObjectName("roots"_s);
    m_roots->setDrawBase(false);
    m_roots->setExpanding(false);
    m_roots->setAccessibleName(tr("Directories"));
    m_tree->setHeaderHidden(true);
    m_tree->setAccessibleName(tr("Directories"));
    for (const auto& [path, help] : {std::pair{"/proc"_s, tr("Processes and state of the kernel")}, {"/sys"_s, tr("Devices, drivers and modules")}}) {
        auto* item = new QTreeWidgetItem(m_tree, {path});
        item->setData(0, Qt::UserRole, path);
        item->setToolTip(0, help);
        m_roots->setTabToolTip(m_roots->addTab(path), help);
        m_lastPaths.append(path);
        item->setChildIndicatorPolicy(QTreeWidgetItem::ShowIndicator);
    }
    auto* card = new Card(tr("What is it?"));
    m_live->setChecked(true);
    card->body()->addWidget(m_help);
    card->body()->addWidget(m_information);
    auto* tools = new QHBoxLayout;
    tools->addWidget(m_live);
    tools->addWidget(m_edit);
    tools->addStretch();
    card->body()->addLayout(tools);
    auto* right = new QWidget;
    auto* column = new QVBoxLayout(right);
    column->setContentsMargins(0, 0, 0, 0);
    column->addWidget(card);
    column->addWidget(m_content, 1);
    auto* lists = new QSplitter(Qt::Vertical);
    lists->addWidget(m_tree);
    lists->addWidget(m_results);
    auto* left = new QWidget;
    auto* leftColumn = new QVBoxLayout(left);
    leftColumn->setContentsMargins(0, 0, 0, 0);
    leftColumn->setSpacing(6);
    leftColumn->addWidget(m_roots);
    leftColumn->addWidget(lists, 1);
    m_results->hide();
    auto* splitter = new QSplitter;
    splitter->addWidget(left);
    splitter->addWidget(right);
    splitter->setSizes({380, 760});
    splitter->setChildrenCollapsible(false);
    body()->addWidget(splitter, 1);

    connect(m_tree, &QTreeWidget::itemExpanded, this, &ExplorerPage::expand);
    connect(m_tree, &QTreeWidget::currentItemChanged, this, [this](QTreeWidgetItem* item) {
        if (item) {
            showPath(item->data(0, Qt::UserRole).toString());
        }
    });
    connect(m_roots, &QTabBar::currentChanged, this, &ExplorerPage::selectRoot);
    connect(m_address, &QLineEdit::returnPressed, this, [this] { open(m_address->text().trimmed()); });
    connect(m_search, &QLineEdit::returnPressed, this, &ExplorerPage::search);
    connect(m_search, &QLineEdit::textChanged, this, [this](const QString& text) { m_results->setVisible(m_results->isVisible() && !text.isEmpty()); });
    connect(m_results, &Table::currentChanged, this, [this](const QString& path) { if (!path.isEmpty()) { open(path); } });
    connect(random, &QToolButton::clicked, this, &ExplorerPage::surprise);
    connect(m_edit, &QToolButton::clicked, this, [this] { emit m_context.pageRequested("tuning"_s, m_path.startsWith("/proc/sys/"_s) ? sysctlKey(m_path) : m_path); });
    selectRoot(0);
}

void ExplorerPage::selectRoot(int index)
{
    for (int i = 0; i < m_tree->topLevelItemCount(); ++i) {
        m_tree->topLevelItem(i)->setHidden(i != index);
    }
    m_tree->topLevelItem(index)->setExpanded(true);
    auto* item = reveal(m_lastPaths[index]); // A process can have disappeared.
    item = item ? item : m_tree->topLevelItem(index);
    m_tree->setCurrentItem(item);
    m_tree->scrollToItem(item);
}

bool ExplorerPage::isDirectory(const QString& path) const
{
    const auto& files = *m_context.files();
    const auto status = files.status(path);
    if (status && status->type == FileStatus::Type::Link) {
        // Links such as /proc/1/root leave these file systems: they are not followed.
        const auto target = files.canonical(path);
        const auto real = files.status(target);
        return (target.startsWith("/proc/"_s) || target.startsWith("/sys/"_s)) && real && real->type == FileStatus::Type::Directory;
    }
    return status && status->type == FileStatus::Type::Directory;
}

void ExplorerPage::expand(QTreeWidgetItem* item)
{
    if (item->data(0, kLoaded).toBool()) {
        return;
    }
    item->setData(0, kLoaded, true);
    const auto directory = item->data(0, Qt::UserRole).toString();
    auto names = m_context.files()->list(directory);
    QCollator order;
    order.setNumericMode(true); // "2" before "10".
    std::ranges::sort(names, [&order](const auto& a, const auto& b) { return order.compare(a, b) < 0; });
    QList<QTreeWidgetItem*> directories, files;
    for (const auto& name : names.mid(0, kMaximumChildren)) {
        const auto path = directory + QLatin1Char('/') + name;
        const auto status = m_context.files()->status(path);
        const bool link = status && status->type == FileStatus::Type::Link;
        const bool isDirectory = this->isDirectory(path);
        auto* child = new QTreeWidgetItem({link ? "%1 → %2"_s.arg(name, m_context.files()->link(path)) : name});
        child->setData(0, Qt::UserRole, path);
        if (isDirectory) {
            child->setIcon(0, Theme::icon("explorer"_s, &Theme::Colors::muted));
            child->setChildIndicatorPolicy(QTreeWidgetItem::ShowIndicator);
        }
        (isDirectory ? directories : files).append(child);
    }
    // The state of the system before the hundreds of processes.
    std::ranges::stable_partition(directories, [](const QTreeWidgetItem* child) { return !child->data(0, Qt::UserRole).toString().section(QLatin1Char('/'), -1).at(0).isDigit(); });
    item->addChildren(directories + files);
}

QTreeWidgetItem* ExplorerPage::reveal(const QString& path)
{
    const auto parts = path.split(QLatin1Char('/'), Qt::SkipEmptyParts);
    QTreeWidgetItem* item = nullptr;
    for (int i = 0; i < m_tree->topLevelItemCount(); ++i) {
        if (m_tree->topLevelItem(i)->text(0) == QLatin1Char('/') + parts.value(0)) {
            item = m_tree->topLevelItem(i);
        }
    }
    auto current = QLatin1Char('/') + parts.value(0);
    for (qsizetype depth = 1; item && depth < parts.size(); ++depth) {
        expand(item);
        item->setExpanded(true);
        current += QLatin1Char('/') + parts[depth];
        QTreeWidgetItem* next = nullptr;
        for (int i = 0; i < item->childCount() && !next; ++i) {
            next = item->child(i)->data(0, Qt::UserRole).toString() == current ? item->child(i) : nullptr;
        }
        item = next;
    }
    return item;
}

void ExplorerPage::open(const QString& argument)
{
    if (argument.isEmpty()) {
        return;
    }
    if (auto* item = reveal(argument)) {
        setNotice({});
        m_lastPaths[argument.startsWith("/sys"_s) ? 1 : 0] = argument;
        m_roots->setCurrentIndex(argument.startsWith("/sys"_s) ? 1 : 0);
        m_tree->setCurrentItem(item);
        m_tree->scrollToItem(item);
    } else {
        // A link in the middle of the path is followed.
        const auto real = m_context.files()->canonical(argument);
        if (!real.isEmpty() && real != argument) {
            open(real);
        } else {
            setNotice(tr("%1 does not exist on this computer.").arg(argument));
        }
    }
}

void ExplorerPage::showPath(const QString& path)
{
    m_path = path;
    m_lastPaths[path.startsWith("/sys"_s) ? 1 : 0] = path;
    m_address->setText(path);
    const auto help = m_explorer->help(path);
    m_help->setText(help.isEmpty() ? tr("No explanation is available for this file.") : help);
    m_previous.clear();
    m_content->clear();
    const auto key = path.startsWith("/proc/sys/"_s) ? sysctlKey(path) : path;
    const bool directory = isDirectory(path);
    m_edit->setVisible(!directory && (path.startsWith("/proc/sys/"_s) || tunablePath(path).has_value()) && !isForbidden(key));
    if (directory) {
        m_information->setText(tr("Directory, %1 entries").arg(m_context.files()->list(path).size()));
        QStringList lines;
        // The files first: /proc starts with hundreds of processes.
        auto names = m_context.files()->list(path);
        std::ranges::stable_partition(names, [](const QString& name) { return !name.at(0).isDigit(); });
        names = names.mid(0, kMaximumChildren);
        const auto summary = [](const QString& text) { return text.section(QLatin1Char('.'), 0, 0); };
        QStringList summaries;
        QHash<QString, int> uses;
        for (const auto& name : std::as_const(names)) {
            summaries.append(summary(m_explorer->help(path + QLatin1Char('/') + name)));
            ++uses[summaries.last()];
        }
        for (qsizetype i = 0; i < names.size(); ++i) {
            // The same general sentence on many lines would hide the useful ones.
            const bool useful = uses[summaries[i]] == 1 && summaries[i] != summary(help);
            lines.append(useful ? names[i].leftJustified(32) + summaries[i] : names[i]);
        }
        m_content->setPlainText(lines.join(QLatin1Char('\n')));
        return;
    }
    read();
}

void ExplorerPage::read()
{
    const auto path = m_path;
    runAsync(this, [explorer = m_explorer, path] { return explorer->read(path); }, [this, path](const Result<PseudoFileContent>& content) {
        if (path != m_path) {
            return;
        }
        if (!content) {
            m_information->setText(content.error().message);
            return;
        }
        const auto access = m_context.files()->status(path);
        m_information->setText(tr("%1 read, mode %2%3").arg(text::formatBytes(static_cast<double>(content->bytes.size())), access ? QString::number(access->mode & 07777, 8) : QString(), content->truncated ? tr(", shortened") : QString()));
        if (content->bytes == m_previous) {
            return;
        }
        const auto old = m_previous.split('\n');
        const bool first = m_previous.isEmpty();
        m_previous = content->bytes;
        const auto scroll = m_content->verticalScrollBar()->value();
        m_content->setPlainText(content->binary ? QString::fromLatin1(content->bytes.left(4096).toHex(' ')) : QString::fromUtf8(content->bytes));
        m_content->verticalScrollBar()->setValue(scroll);
        // The lines that changed since the last reading have another background.
        QList<QTextEdit::ExtraSelection> changes;
        const auto lines = content->bytes.split('\n');
        for (int i = 0; !first && !content->binary && i < std::min<qsizetype>(lines.size(), 2000); ++i) {
            if (i >= old.size() || lines[i] != old[i]) {
                QTextEdit::ExtraSelection change;
                change.cursor = QTextCursor(m_content->document()->findBlockByNumber(i));
                change.format.setBackground(Theme::colors().raised);
                change.format.setProperty(QTextFormat::FullWidthSelection, true);
                changes.append(change);
            }
        }
        m_content->setExtraSelections(changes);
    });
}

void ExplorerPage::update(const Sample&)
{
    constexpr qsizetype kFollowed = 256 * 1024;
    if (m_live->isChecked() && !m_previous.isEmpty() && m_previous.size() < kFollowed) {
        read();
    }
}

void ExplorerPage::search()
{
    const auto text = m_search->text().trimmed();
    if (text.isEmpty()) {
        return;
    }
    const auto directory = isDirectory(m_path) ? m_path : m_path.section(QLatin1Char('/'), 0, -2);
    m_information->setText(tr("Search in %1…").arg(directory));
    runAsync(this, [explorer = m_explorer, directory, text] { return explorer->search(directory, text); }, [this](const QStringList& paths) {
        QList<Row> rows;
        for (const auto& path : paths) {
            rows.append({path, {path}});
        }
        m_results->setRows(rows);
        m_results->show();
        m_information->setText(tr("%1 results").arg(paths.size()));
    });
}

void ExplorerPage::surprise()
{
    static const QStringList places{"/proc/interrupts"_s, "/proc/buddyinfo"_s, "/proc/pressure/cpu"_s, "/proc/self/maps"_s, "/proc/sys/kernel/random/uuid"_s, "/proc/sys/kernel/random/entropy_avail"_s, "/proc/schedstat"_s, "/proc/locks"_s, "/proc/timer_list"_s, "/proc/softirqs"_s, "/proc/sys/kernel/tainted"_s,
                                    "/proc/net/softnet_stat"_s, "/proc/crypto"_s, "/sys/power/state"_s, "/sys/kernel/mm/transparent_hugepage/enabled"_s, "/sys/devices/system/cpu/vulnerabilities/spectre_v2"_s, "/sys/devices/system/clocksource/clocksource0/current_clocksource"_s, "/proc/self/wchan"_s, "/proc/cgroups"_s,
                                    "/sys/kernel/security/lsm"_s, "/proc/zoneinfo"_s, "/proc/self/limits"_s, "/proc/version"_s, "/proc/uptime"_s,
                                    "/sys/class/net"_s, "/sys/class/hwmon"_s, "/sys/class/thermal"_s, "/sys/fs/cgroup/cgroup.controllers"_s, "/sys/kernel/mm/lru_gen/enabled"_s, "/sys/power/mem_sleep"_s, "/sys/devices/system/cpu/smt/active"_s,
                                    "/sys/module/printk/parameters/time"_s, "/sys/kernel/btf"_s, "/sys/kernel/iommu_groups"_s, "/sys/firmware/acpi/platform_profile"_s};
    for (int attempt = 0; attempt < 20; ++attempt) {
        auto path = places[QRandomGenerator::global()->bounded(static_cast<int>(places.size()))];
        path.replace("/proc/self/"_s, "/proc/%1/"_s.arg(QCoreApplication::applicationPid()));
        if (path != m_path && m_context.files()->exists(path)) {
            open(path);
            return;
        }
    }
}

} // namespace lke
