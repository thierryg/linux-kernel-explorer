#include "gui/widgets/Table.h"

#include "core/Text.h"
#include "gui/Theme.h"

#include <QApplication>
#include <QClipboard>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QLabel>
#include <QLineEdit>
#include <QShortcut>
#include <QVBoxLayout>

namespace lke {

Cell bytesCell(quint64 value)
{
    return {text::formatBytes(static_cast<double>(value)), value};
}

Cell numberCell(double value, int decimals, Tone tone)
{
    return {QString::number(value, 'f', decimals), value, tone};
}

QColor toneColor(Tone tone)
{
    const auto& c = Theme::colors();
    return tone == Tone::Good ? c.success : tone == Tone::Warning ? c.warning : tone == Tone::Bad ? c.error : c.muted;
}

QString toneIcon(Tone tone)
{
    return tone == Tone::Good ? "check"_s : tone == Tone::Neutral ? "about"_s : "warning"_s;
}

void RowsModel::setRows(QList<Row> rows)
{
    // Same keys in the same order: only the values changed, which keeps the scroll position.
    const bool same = rows.size() == m_rows.size() && std::equal(rows.cbegin(), rows.cend(), m_rows.cbegin(), [](const Row& a, const Row& b) { return a.key == b.key; });
    if (same) {
        m_rows = std::move(rows);
        if (!m_rows.isEmpty()) {
            emit dataChanged(index(0, 0), index(rowCount() - 1, columnCount() - 1));
        }
        return;
    }
    emit layoutAboutToBeChanged();
    QHash<QString, int> positions;
    for (int i = 0; i < rows.size(); ++i) {
        positions.insert(rows[i].key, i);
    }
    const auto before = persistentIndexList();
    QModelIndexList after;
    for (const auto& item : before) {
        const int row = positions.value(m_rows.value(item.row()).key, -1);
        after.append(row < 0 ? QModelIndex() : createIndex(row, item.column()));
    }
    m_rows = std::move(rows);
    changePersistentIndexList(before, after);
    emit layoutChanged();
}

QVariant RowsModel::data(const QModelIndex& index, int role) const
{
    if (!index.isValid() || index.row() >= m_rows.size()) {
        return {};
    }
    const auto& row = m_rows[index.row()];
    const auto cell = row.cells.value(index.column());
    switch (role) {
    case Qt::DisplayRole: return cell.text;
    case Qt::ToolTipRole: return cell.toolTip.isEmpty() ? cell.text : cell.toolTip;
    case SortRole: return cell.sort;
    case KeyRole: return row.key;
    case Qt::ForegroundRole: return cell.tone == Tone::Neutral ? QVariant() : toneColor(cell.tone);
    case Qt::TextAlignmentRole: return cell.sort.userType() == QMetaType::QString ? QVariant::fromValue(Qt::AlignLeft | Qt::AlignVCenter) : QVariant::fromValue(Qt::AlignRight | Qt::AlignVCenter);
    default: return {};
    }
}

QVariant RowsModel::headerData(int section, Qt::Orientation orientation, int role) const
{
    return orientation == Qt::Horizontal && role == Qt::DisplayRole ? m_headers.value(section) : QVariant();
}

Table::Table(const QStringList& headers, QWidget* parent, bool searchable)
    : QWidget(parent), m_model(new RowsModel(headers, this)), m_proxy(new QSortFilterProxyModel(this)), m_view(new QTableView), m_tools(new QWidget), m_search(new QLineEdit), m_count(new QLabel)
{
    m_proxy->setSourceModel(m_model);
    m_proxy->setSortRole(RowsModel::SortRole);
    m_proxy->setSortCaseSensitivity(Qt::CaseInsensitive);
    m_proxy->setFilterCaseSensitivity(Qt::CaseInsensitive);
    m_proxy->setFilterKeyColumn(-1);
    m_view->setModel(m_proxy);
    m_view->setSortingEnabled(true);
    m_view->sortByColumn(-1, Qt::AscendingOrder);
    m_view->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_view->setSelectionMode(QAbstractItemView::SingleSelection);
    m_view->setAlternatingRowColors(true);
    m_view->setShowGrid(false);
    m_view->setWordWrap(false);
    m_view->setTextElideMode(Qt::ElideRight);
    m_view->setHorizontalScrollMode(QAbstractItemView::ScrollPerPixel);
    m_view->verticalHeader()->hide();
    m_view->verticalHeader()->setDefaultSectionSize(26);
    m_view->horizontalHeader()->setStretchLastSection(true);
    m_view->horizontalHeader()->setHighlightSections(false);
    m_view->horizontalHeader()->setDefaultAlignment(Qt::AlignLeft | Qt::AlignVCenter);
    m_view->setTabKeyNavigation(false);
    m_search->setPlaceholderText(tr("Search"));
    m_search->setAccessibleName(tr("Search"));
    m_search->setClearButtonEnabled(true);
    m_count->setObjectName("muted"_s);

    auto* tools = new QHBoxLayout(m_tools);
    tools->setContentsMargins(0, 0, 0, 0);
    tools->addWidget(m_search, 1);
    tools->addWidget(m_count);
    m_tools->setVisible(searchable);
    auto* layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->addWidget(m_tools);
    layout->addWidget(m_view, 1);

    connect(m_search, &QLineEdit::textChanged, this, [this](const QString& text) {
        m_proxy->setFilterFixedString(text);
        updateCount();
    });
    connect(m_view->selectionModel(), &QItemSelectionModel::currentRowChanged, this, [this] {
        if (!m_updating) {
            emit currentChanged(currentKey());
        }
    });
    connect(m_view, &QTableView::activated, this, [this] { emit activated(currentKey()); });
    auto* copy = new QShortcut(QKeySequence::Copy, m_view, nullptr, nullptr, Qt::WidgetShortcut);
    connect(copy, &QShortcut::activated, this, [this] {
        QStringList cells;
        for (int column = 0; column < m_proxy->columnCount(); ++column) {
            cells.append(m_proxy->index(m_view->currentIndex().row(), column).data().toString());
        }
        QApplication::clipboard()->setText(cells.join(QLatin1Char('\t')));
    });
}

void Table::setRows(QList<Row> rows)
{
    const auto key = currentKey();
    m_updating = true;
    m_model->setRows(std::move(rows));
    m_updating = false;
    if (currentKey() != key) {
        emit currentChanged(currentKey());
    }
    updateCount();
}

QString Table::currentKey() const
{
    return m_view->currentIndex().data(RowsModel::KeyRole).toString();
}

void Table::select(const QString& key)
{
    for (int row = 0; row < m_proxy->rowCount(); ++row) {
        if (const auto index = m_proxy->index(row, 0); index.data(RowsModel::KeyRole).toString() == key) {
            m_view->setCurrentIndex(index);
            m_view->scrollTo(index, QAbstractItemView::PositionAtCenter);
            return;
        }
    }
}

void Table::setSearch(const QString& text)
{
    m_search->setText(text);
}

void Table::sortBy(int column, Qt::SortOrder order)
{
    m_view->sortByColumn(column, order);
}

void Table::setWidths(const QList<int>& widths)
{
    for (int i = 0; i < widths.size(); ++i) {
        // The headers of some languages are longer than the values.
        auto bold = font();
        bold.setWeight(QFont::DemiBold);
        const auto header = m_model->headerData(i, Qt::Horizontal, Qt::DisplayRole).toString();
        m_view->setColumnWidth(i, std::max(widths[i], QFontMetrics(bold).horizontalAdvance(header) + 26));
    }
}

void Table::addTool(QWidget* widget)
{
    m_tools->show();
    m_tools->layout()->addWidget(widget);
}

void Table::updateCount()
{
    m_count->setText(m_proxy->rowCount() == m_model->rowCount() ? QString::number(m_model->rowCount()) : "%1 / %2"_s.arg(m_proxy->rowCount()).arg(m_model->rowCount()));
}

} // namespace lke
