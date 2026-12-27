#include "gui/widgets/Chart.h"

#include "core/Text.h"
#include "gui/Theme.h"

#include <QMouseEvent>
#include <QPainter>
#include <QPainterPath>
#include <QToolTip>

#include <algorithm>
#include <cmath>

namespace lke {
namespace {

constexpr int kSeriesLimit = 4;
constexpr int kRowHeight = 24;

/// Next 1, 2 or 5 times a power of ten.
double roundUp(double value)
{
    if (value <= 0) {
        return 1;
    }
    const double power = std::pow(10.0, std::floor(std::log10(value)));
    for (const double step : {1.0, 2.0, 5.0, 10.0}) {
        if (value <= step * power) {
            return step * power;
        }
    }
    return value;
}

} // namespace

Chart::Chart(const QString& title, const QStringList& series, Formatter formatter, double maximum, QWidget* parent)
    : QWidget(parent), m_title(title), m_series(series.mid(0, kSeriesLimit)), m_format(std::move(formatter)), m_maximum(maximum)
{
    setMouseTracking(true);
    setAccessibleName(title);
    setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Preferred);
}

void Chart::append(const QDateTime& time, const QList<double>& values)
{
    m_times.append(time);
    m_values.append(values);
    if (m_times.size() > kCapacity) {
        m_times.removeFirst();
        m_values.removeFirst();
    }
    // A screen reader gets the last values instead of the drawing.
    QStringList texts;
    for (int i = 0; i < m_series.size(); ++i) {
        texts.append("%1 %2"_s.arg(m_series[i], m_format(values.value(i))));
    }
    setAccessibleDescription(texts.join(", "_s));
    update();
}

void Chart::setPoints(QList<QDateTime> times, QList<QList<double>> values)
{
    m_times = std::move(times);
    m_values = std::move(values);
    m_hover = -1;
    update();
}

QRectF Chart::plot() const
{
    const int line = fontMetrics().height();
    const double axis = fontMetrics().horizontalAdvance("0000.0 MiB/s"_s) + 6.0;
    return {axis, line + 14.0, width() - axis - 8.0, height() - 2.0 * line - 40.0};
}

double Chart::top() const
{
    if (m_maximum > 0) {
        return m_maximum;
    }
    double highest = 0;
    for (const auto& values : m_values) {
        for (const double value : values) {
            highest = std::max(highest, value);
        }
    }
    return roundUp(highest);
}

void Chart::paintEvent(QPaintEvent*)
{
    const auto& colors = Theme::colors();
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing);
    auto bold = font();
    bold.setBold(true);
    painter.setFont(bold);
    painter.setPen(colors.text);
    const int line = fontMetrics().height();
    painter.drawText(QRect(0, 0, width(), line + 4), Qt::AlignLeft | Qt::AlignVCenter, m_title);
    painter.setFont(font());

    const auto area = plot();
    const double highest = top();
    for (int i = 0; i <= 2; ++i) {
        const double y = area.bottom() - area.height() * i / 2;
        painter.setPen(QPen(colors.border, 1));
        painter.drawLine(QPointF(area.left(), y), QPointF(area.right(), y));
        painter.setPen(colors.muted);
        painter.drawText(QRectF(0, y - line, area.left() - 6, 2.0 * line), Qt::AlignRight | Qt::AlignVCenter, m_format(highest * i / 2));
    }
    if (m_times.size() < 2) {
        painter.drawText(area, Qt::AlignCenter, tr("Waiting for data"));
        return;
    }
    const auto first = m_times.first().toMSecsSinceEpoch(), last = std::max(first + 1, m_times.last().toMSecsSinceEpoch());
    const auto x = [&](qsizetype i) { return area.left() + area.width() * static_cast<double>(m_times[i].toMSecsSinceEpoch() - first) / static_cast<double>(last - first); };
    const auto y = [&](double value) { return area.bottom() - area.height() * std::clamp(value / highest, 0.0, 1.0); };
    for (int s = 0; s < m_series.size(); ++s) {
        QPainterPath path;
        bool drawing = false;
        for (qsizetype i = 0; i < m_times.size(); ++i) {
            const double value = m_values[i].value(s);
            if (value < 0) { // Unknown: the line is interrupted.
                drawing = false;
                continue;
            }
            drawing ? path.lineTo(x(i), y(value)) : path.moveTo(x(i), y(value));
            drawing = true;
        }
        painter.setPen(QPen(colors.series[s], 2, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
        painter.setBrush(Qt::NoBrush);
        painter.drawPath(path);
    }

    const auto shown = m_hover >= 0 && m_hover < m_times.size() ? m_hover : m_times.size() - 1;
    if (m_hover >= 0) {
        painter.setPen(QPen(colors.muted, 1));
        painter.drawLine(QPointF(x(shown), area.top()), QPointF(x(shown), area.bottom()));
        for (int s = 0; s < m_series.size(); ++s) {
            if (const double value = m_values[shown].value(s); value >= 0) {
                painter.setPen(QPen(colors.surface, 2));
                painter.setBrush(colors.series[s]);
                painter.drawEllipse(QPointF(x(shown), y(value)), 5, 5);
            }
        }
    }
    // Times, then the legend with the values.
    const auto format = m_times.first().secsTo(m_times.last()) > 86400 ? "ddd hh:mm"_s : "hh:mm:ss"_s;
    painter.setPen(colors.muted);
    const QRectF axis(area.left(), area.bottom() + 3, area.width(), line);
    painter.drawText(axis, Qt::AlignLeft, m_times.first().toLocalTime().toString(format));
    painter.drawText(axis, Qt::AlignRight, m_times.last().toLocalTime().toString(format));
    double left = area.left();
    const double legend = area.bottom() + line + 10;
    for (int s = 0; s < m_series.size(); ++s) {
        const double value = m_values[shown].value(s);
        const auto label = "%1  %2"_s.arg(m_series[s], value < 0 ? "-"_s : m_format(value));
        painter.setPen(Qt::NoPen);
        painter.setBrush(colors.series[s]);
        painter.drawRoundedRect(QRectF(left, legend + line / 2.0 - 1.5, 12, 3), 1.5, 1.5);
        painter.setPen(colors.text);
        painter.drawText(QPointF(left + 17, legend + fontMetrics().ascent()), label);
        left += 33 + fontMetrics().horizontalAdvance(label);
    }
}

void Chart::mouseMoveEvent(QMouseEvent* event)
{
    const auto area = plot();
    if (m_times.size() < 2) {
        return;
    }
    const double ratio = std::clamp((event->position().x() - area.left()) / area.width(), 0.0, 1.0);
    const auto first = m_times.first().toMSecsSinceEpoch(), last = m_times.last().toMSecsSinceEpoch();
    const auto wanted = QDateTime::fromMSecsSinceEpoch(first + static_cast<qint64>(ratio * static_cast<double>(last - first)));
    m_hover = static_cast<int>(std::min<qsizetype>(std::ranges::lower_bound(m_times, wanted) - m_times.begin(), m_times.size() - 1));
    QStringList lines{m_times[m_hover].toLocalTime().toString("ddd hh:mm:ss"_s)};
    for (int s = 0; s < m_series.size(); ++s) {
        const double value = m_values[m_hover].value(s);
        lines.append("%1: %2"_s.arg(m_series[s], value < 0 ? "-"_s : m_format(value)));
    }
    QToolTip::showText(event->globalPosition().toPoint(), lines.join(QLatin1Char('\n')), this);
    update();
}

void Chart::leaveEvent(QEvent*)
{
    m_hover = -1;
    update();
}

Bars::Bars(QWidget* parent) : QWidget(parent)
{
    setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Fixed);
}

void Bars::setBars(QList<Bar> bars, double maximum)
{
    const bool resized = bars.size() != m_bars.size();
    m_bars = std::move(bars);
    m_maximum = maximum;
    QStringList texts;
    for (const auto& bar : m_bars) {
        m_maximum = maximum > 0 ? maximum : std::max(m_maximum, bar.value);
        texts.append("%1 %2"_s.arg(bar.name, bar.text));
    }
    setAccessibleDescription(texts.join(", "_s));
    if (resized) {
        updateGeometry();
    }
    update();
}

QSize Bars::sizeHint() const
{
    return {320, static_cast<int>(std::max<qsizetype>(1, m_bars.size())) * kRowHeight};
}

void Bars::paintEvent(QPaintEvent*)
{
    const auto& colors = Theme::colors();
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing);
    int names = 0, values = 0;
    for (const auto& bar : m_bars) {
        names = std::max(names, fontMetrics().horizontalAdvance(bar.name));
        values = std::max(values, fontMetrics().horizontalAdvance(bar.text));
    }
    names = std::min(names, width() / 2);
    const double left = names + 10.0, space = std::max(10.0, width() - left - values - 10);
    for (int i = 0; i < m_bars.size(); ++i) {
        const auto& bar = m_bars[i];
        const QRectF row(0, i * kRowHeight, width(), kRowHeight);
        painter.setPen(colors.muted);
        painter.drawText(QRectF(0, row.top(), names, kRowHeight), Qt::AlignLeft | Qt::AlignVCenter, fontMetrics().elidedText(bar.name, Qt::ElideRight, names));
        painter.setPen(Qt::NoPen);
        painter.setBrush(colors.raised);
        painter.drawRoundedRect(QRectF(left, row.center().y() - 5, space, 10), 4, 4);
        painter.setBrush(colors.series[0]);
        const double length = m_maximum > 0 ? space * std::clamp(bar.value / m_maximum, 0.0, 1.0) : 0;
        if (length >= 1) {
            painter.drawRoundedRect(QRectF(left, row.center().y() - 5, std::max(4.0, length), 10), 4, 4);
        }
        painter.setPen(colors.text);
        painter.drawText(QRectF(left + space + 8, row.top(), values + 2, kRowHeight), Qt::AlignRight | Qt::AlignVCenter, bar.text);
    }
}

} // namespace lke
