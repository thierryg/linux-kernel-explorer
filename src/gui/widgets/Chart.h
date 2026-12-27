/// @file Chart.h
/// Small charts painted without an external library.
#pragma once

#include <QDateTime>
#include <QWidget>

#include <functional>

namespace lke {

/// Lines over time, on one axis. Up to four series, whose colors never change.
class Chart final : public QWidget
{
    Q_OBJECT

public:
    using Formatter = std::function<QString(double)>;

    /// `maximum` fixes the axis, 100 for a percentage. 0 follows the data.
    Chart(const QString& title, const QStringList& series, Formatter formatter, double maximum = 0, QWidget* parent = nullptr);

    void append(const QDateTime& time, const QList<double>& values);
    /// Replaces the content, for example with a period of the history.
    void setPoints(QList<QDateTime> times, QList<QList<double>> values);
    [[nodiscard]] qsizetype count() const { return m_times.size(); }
    [[nodiscard]] QSize sizeHint() const override { return {360, 170}; }
    [[nodiscard]] QSize minimumSizeHint() const override { return {200, 150}; }

protected:
    void paintEvent(QPaintEvent* event) override;
    void mouseMoveEvent(QMouseEvent* event) override;
    void leaveEvent(QEvent* event) override;

private:
    static constexpr int kCapacity = 600;
    [[nodiscard]] QRectF plot() const;
    [[nodiscard]] double top() const;

    QString m_title;
    QStringList m_series;
    Formatter m_format;
    double m_maximum;
    QList<QDateTime> m_times;
    QList<QList<double>> m_values; ///< One list for each time.
    int m_hover{-1};
};

/// Horizontal bars: name, bar and value.
class Bars final : public QWidget
{
    Q_OBJECT

public:
    struct Bar { QString name; double value{0}; QString text; };
    explicit Bars(QWidget* parent = nullptr);
    /// `maximum` 0 uses the largest value.
    void setBars(QList<Bar> bars, double maximum = 0);
    [[nodiscard]] QSize sizeHint() const override;
    [[nodiscard]] QSize minimumSizeHint() const override { return {180, sizeHint().height()}; }

protected:
    void paintEvent(QPaintEvent* event) override;

private:
    QList<Bar> m_bars;
    double m_maximum{0};
};

} // namespace lke
