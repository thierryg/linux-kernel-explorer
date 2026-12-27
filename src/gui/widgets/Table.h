/// @file Table.h
/// One generic table for every list of the interface.
#pragma once

#include "collect/Security.h"

#include <QAbstractTableModel>
#include <QSortFilterProxyModel>
#include <QTableView>
#include <QWidget>

class QLabel;
class QLineEdit;

namespace lke {

struct Cell
{
    Cell(QString value = {}) : text(std::move(value)), sort(text) {}
    Cell(QString value, QVariant key, Tone cellTone = Tone::Neutral, QString help = {}) : text(std::move(value)), sort(std::move(key)), tone(cellTone), toolTip(std::move(help)) {}
    QString text;
    QVariant sort; ///< Value used to sort: the number behind "1.5 GiB".
    Tone tone{Tone::Neutral};
    QString toolTip;
};
struct Row { QString key; QList<Cell> cells; };

[[nodiscard]] Cell bytesCell(quint64 value);
[[nodiscard]] Cell numberCell(double value, int decimals = 0, Tone tone = Tone::Neutral);
[[nodiscard]] QColor toneColor(Tone tone);
[[nodiscard]] QString toneIcon(Tone tone);

class RowsModel final : public QAbstractTableModel
{
    Q_OBJECT

public:
    enum Role { SortRole = Qt::UserRole, KeyRole };
    explicit RowsModel(QStringList headers, QObject* parent = nullptr) : QAbstractTableModel(parent), m_headers(std::move(headers)) {}

    /// Replaces the content. Rows that keep their key keep their selection.
    void setRows(QList<Row> rows);
    [[nodiscard]] const QList<Row>& rows() const { return m_rows; }

    [[nodiscard]] int rowCount(const QModelIndex& parent = {}) const override { return parent.isValid() ? 0 : static_cast<int>(m_rows.size()); }
    [[nodiscard]] int columnCount(const QModelIndex& parent = {}) const override { return parent.isValid() ? 0 : static_cast<int>(m_headers.size()); }
    [[nodiscard]] QVariant data(const QModelIndex& index, int role) const override;
    [[nodiscard]] QVariant headerData(int section, Qt::Orientation orientation, int role) const override;

private:
    QStringList m_headers;
    QList<Row> m_rows;
};

/// Table with a search field, sorting, a counter and a copy shortcut.
class Table final : public QWidget
{
    Q_OBJECT

public:
    explicit Table(const QStringList& headers, QWidget* parent = nullptr, bool searchable = true);

    void setRows(QList<Row> rows);
    [[nodiscard]] QString currentKey() const;
    void select(const QString& key);
    void setSearch(const QString& text);
    void sortBy(int column, Qt::SortOrder order = Qt::DescendingOrder);
    /// The column that takes the remaining width.
    void setWidths(const QList<int>& widths);
    [[nodiscard]] QTableView* view() const { return m_view; }
    [[nodiscard]] int visibleRows() const { return m_proxy->rowCount(); }
    /// Adds a widget on the right of the search field.
    void addTool(QWidget* widget);

signals:
    void currentChanged(const QString& key);
    void activated(const QString& key);

private:
    void updateCount();

    RowsModel* m_model;
    QSortFilterProxyModel* m_proxy;
    QTableView* m_view;
    QWidget* m_tools;
    QLineEdit* m_search;
    QLabel* m_count;
    bool m_updating{false};
};

} // namespace lke
