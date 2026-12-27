#include "gui/pages/LogPage.h"

#include <QLineEdit>
#include <QScrollBar>

#include <fcntl.h>
#include <unistd.h>

namespace lke {
namespace {

constexpr int kMaximumEntries = 20000;

} // namespace

LogPage::LogPage(AppContext& context, QWidget* parent)
    : Page(context, tr("Kernel log"), tr("Messages in real time, as dmesg -w, and messages of the boot."), parent), m_source(new CalmComboBox), m_query(new QLineEdit), m_pause(iconButton("history"_s, tr("Pause"), tr("Stops the scrolling"))),
      m_table(new Table({tr("Time (s)"), tr("Level"), tr("Source"), tr("Recognized"), tr("Message")}, nullptr, false)), m_error(textLabel({})), m_message(textLabel({}))
{
    m_pause->setCheckable(true);
    m_source->setAccessibleName(tr("Source"));
    m_source->addItem(tr("Live"), QString());
    m_query->setAccessibleName(tr("Search"));
    m_query->setPlaceholderText("usb -hub level<=warn source:nvme is:oom /reset.*link/ after:10"_s);
    m_query->setClearButtonEnabled(true);
    m_query->setToolTip(tr("word, \"exact words\", -excluded, /regular expression/, level<=warn, source:usb, is:oom, after:12.5, before:60"));
    auto* row = new QHBoxLayout;
    row->addWidget(m_source);
    row->addWidget(m_query, 1);
    row->addWidget(m_pause);
    body()->addLayout(row);
    auto* chips = new QHBoxLayout;
    for (const auto& [label, query] : {std::pair{tr("Errors"), "level<=err"_s}, {tr("Warnings"), "level<=warn"_s}, {"USB"_s, "source:usb"_s}, {tr("Out of memory"), "is:oom"_s}, {tr("Firmware"), "is:firmware"_s}, {tr("Denied"), "is:denied"_s}, {tr("Everything"), QString()}}) {
        auto* chip = new QPushButton(label);
        connect(chip, &QPushButton::clicked, this, [this, query] { m_query->setText(query); });
        chips->addWidget(chip);
    }
    chips->addStretch();
    body()->addLayout(chips);
    m_error->setObjectName("errorText"_s);
    m_error->hide();
    body()->addWidget(m_error);
    m_table->setWidths({110, 80, 170, 130});
    body()->addWidget(m_table, 1);
    m_message->setTextInteractionFlags(Qt::TextSelectableByMouse);
    body()->addWidget(m_message);

    // The typing is not slowed down by a long log.
    m_delay.setSingleShot(true);
    m_delay.setInterval(200);
    connect(&m_delay, &QTimer::timeout, this, &LogPage::filter);
    connect(m_query, &QLineEdit::textChanged, &m_delay, qOverload<>(&QTimer::start));
    connect(m_source, &QComboBox::currentIndexChanged, this, &LogPage::readBoot);
    connect(m_table, &Table::currentChanged, this, [this](const QString& key) { m_message->setText(key.isEmpty() ? QString() : m_shown.value(key.toInt()).message); });
    connect(m_pause, &QToolButton::toggled, this, [this](bool paused) {
        if (!paused) {
            rebuild();
        }
    });
    runAsync(this, [files = context.files(), runner = context.runner()] { return BootLogReader(files, runner).sources(); }, [this](const QList<BootLogSource>& sources) {
        const QSignalBlocker blocker(m_source);
        for (const auto& source : sources) {
            if (source.available) {
                m_source->addItem(source.title, source.id);
            }
        }
    });
}

LogPage::~LogPage()
{
    m_journal.disconnect(this);
    m_journal.kill();
    m_journal.waitForFinished(1000);
    if (m_kmsg >= 0) {
        ::close(m_kmsg);
    }
}

void LogPage::refresh()
{
    if (m_kmsg < 0 && m_journal.state() == QProcess::NotRunning) {
        startLive();
    }
}

void LogPage::startLive()
{
    m_kmsg = ::open("/dev/kmsg", O_RDONLY | O_NONBLOCK | O_CLOEXEC);
    if (m_kmsg >= 0) {
        const auto read = [this] {
            QList<LogEntry> entries;
            QByteArray buffer(8192, Qt::Uninitialized);
            // EPIPE means that old messages were overwritten: the next read continues.
            for (ssize_t size = 0; (size = ::read(m_kmsg, buffer.data(), static_cast<std::size_t>(buffer.size()))) > 0 || errno == EPIPE;) {
                if (size > 0) {
                    if (auto entry = parse::kmsgRecord(buffer.left(size))) {
                        entries.append(*entry);
                    }
                }
            }
            append(entries);
        };
        m_notifier = new QSocketNotifier(m_kmsg, QSocketNotifier::Read, this);
        connect(m_notifier, &QSocketNotifier::activated, this, read);
        return;
    }
    // Regular users can read the journal when they belong to its group.
    connect(&m_journal, &QProcess::readyReadStandardOutput, this, [this] {
        QList<LogEntry> entries;
        while (m_journal.canReadLine()) {
            if (auto entry = parse::journalLine(m_journal.readLine())) {
                entries.append(*entry);
            }
        }
        append(entries);
    });
    const auto problem = [this] { setNotice(tr("The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.")); };
    connect(&m_journal, &QProcess::errorOccurred, this, problem);
    connect(&m_journal, &QProcess::finished, this, problem);
    m_journal.setStandardInputFile(QProcess::nullDevice());
    m_journal.start("journalctl"_s, {"-k"_s, "-f"_s, "-n"_s, "2000"_s, "-o"_s, "json"_s});
}

void LogPage::open(const QString& argument)
{
    m_query->setText(argument);
}

Row LogPage::row(const LogEntry& entry, int number)
{
    const auto tone = entry.level <= 3 ? Tone::Bad : entry.level == 4 ? Tone::Warning : Tone::Neutral;
    return {QString::number(number), {Cell(QString::number(entry.seconds, 'f', 3), entry.seconds), Cell(levelName(entry.level), entry.level, tone), entry.source, entry.signature == LogSignature::None ? QString() : signatureName(entry.signature), entry.message}};
}

void LogPage::append(const QList<LogEntry>& entries)
{
    if (entries.isEmpty()) {
        return;
    }
    m_live += entries;
    if (m_live.size() > kMaximumEntries) {
        m_live.remove(0, m_live.size() - kMaximumEntries);
    }
    if (m_source->currentIndex() == 0 && !m_pause->isChecked()) {
        rebuild();
    }
}

void LogPage::readBoot()
{
    const auto id = m_source->currentData().toString();
    m_pause->setEnabled(id.isEmpty());
    if (id.isEmpty()) {
        rebuild();
        return;
    }
    runAsync(this, [files = m_context.files(), runner = m_context.runner(), id] { return BootLogReader(files, runner).read(id); }, [this, id](const Result<QList<LogEntry>>& entries) {
        if (id != m_source->currentData().toString()) {
            return;
        }
        setNotice(entries ? QString() : entries.error().message);
        m_boot = entries.value_or(QList<LogEntry>());
        rebuild();
    });
}

void LogPage::filter()
{
    const auto query = LogQuery::compile(m_query->text());
    m_error->setVisible(!query);
    if (!query) {
        m_error->setText(query.error().message);
        return;
    }
    m_filter = *query;
    rebuild();
}

void LogPage::rebuild()
{
    const bool live = m_source->currentIndex() == 0;
    auto* bar = m_table->view()->verticalScrollBar();
    const bool atEnd = bar->value() >= bar->maximum() - 3;
    m_shown.clear();
    QList<Row> rows;
    for (const auto& entry : live ? m_live : m_boot) {
        if (m_filter.matches(entry)) {
            rows.append(row(entry, static_cast<int>(m_shown.size())));
            m_shown.append(entry);
        }
    }
    m_table->setRows(rows);
    if (live && atEnd) {
        m_table->view()->scrollToBottom();
    }
}

} // namespace lke
