#include "gui/widgets/KernelMap.h"

#include "gui/Theme.h"
#include "gui/widgets/Table.h"

#include <QKeyEvent>
#include <QMouseEvent>
#include <QPainter>

namespace lke {
namespace {

constexpr int kRows = 6, kColumns = 6;
constexpr double kHeader = 26, kSide = 108, kGap = 6;

/// Selects the largest font that shows the text on several lines without cutting a word.
/// A word that is too long for the smallest one is shortened.
QString fit(QPainter& painter, QFont font, const QString& text, const QSizeF& space)
{
    const double size = font.pointSizeF();
    for (const double scale : {1.0, 0.92, 0.85, 0.78}) {
        font.setPointSizeF(size * scale);
        painter.setFont(font);
        const auto needed = QFontMetricsF(font).boundingRect(QRectF(0, 0, space.width(), 1000), Qt::TextWordWrap, text);
        if (needed.width() <= space.width() && needed.height() <= space.height()) {
            return text;
        }
    }
    return QFontMetricsF(font).elidedText(text, Qt::ElideRight, space.width());
}

} // namespace

KernelMap::KernelMap(QWidget* parent) : QWidget(parent), m_bricks(kernelMap())
{
    setMouseTracking(true);
    setFocusPolicy(Qt::StrongFocus);
    setAccessibleName(tr("Map of the kernel"));
}

void KernelMap::setReports(QList<BrickReport> reports)
{
    m_reports = std::move(reports);
    update();
}

void KernelMap::setCurrent(int index)
{
    if (index < 0 || index >= m_bricks.size() || index == m_current) {
        return;
    }
    m_current = index;
    setAccessibleDescription("%1, %2"_s.arg(m_bricks[index].title, m_reports.value(index).metric));
    update();
    emit currentChanged(index);
}

QRectF KernelMap::brickRect(int index) const
{
    const auto& brick = m_bricks[index];
    const double cellWidth = (width() - kSide) / kColumns, cellHeight = (height() - kHeader) / kRows;
    return {kSide + static_cast<int>(brick.function) * cellWidth + kGap / 2, kHeader + static_cast<int>(brick.layer) * cellHeight + kGap / 2, cellWidth - kGap, cellHeight - kGap};
}

int KernelMap::brickAt(const QPointF& point) const
{
    for (int i = 0; i < m_bricks.size(); ++i) {
        if (brickRect(i).contains(point)) {
            return i;
        }
    }
    return -1;
}

void KernelMap::paintEvent(QPaintEvent*)
{
    const auto& colors = Theme::colors();
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing);
    const double cellWidth = (width() - kSide) / kColumns, cellHeight = (height() - kHeader) / kRows;
    painter.setPen(colors.muted);
    for (int column = 0; column < kColumns; ++column) {
        painter.drawText(QRectF(kSide + column * cellWidth, 0, cellWidth, kHeader), Qt::AlignCenter, functionName(static_cast<KernelFunction>(column)));
    }
    for (int row = 0; row < kRows; ++row) {
        const double y = kHeader + row * cellHeight;
        painter.setPen(colors.muted);
        const auto name = fit(painter, font(), layerName(static_cast<KernelLayer>(row)), QSizeF(kSide - 8, cellHeight));
        painter.drawText(QRectF(0, y, kSide - 8, cellHeight), Qt::AlignLeft | Qt::AlignVCenter | Qt::TextWordWrap, name);
        painter.setFont(font());
        if (row == 1 || row == 5) { // Limits of the kernel: system calls above, hardware below.
            painter.setPen(QPen(colors.muted, 1, Qt::DashLine));
            painter.drawLine(QPointF(0, y), QPointF(width(), y));
        }
    }
    auto bold = font();
    bold.setWeight(QFont::DemiBold);
    auto small = font();
    small.setPointSizeF(font().pointSizeF() * 0.9);
    for (int i = 0; i < m_bricks.size(); ++i) {
        const auto rect = brickRect(i);
        const auto report = m_reports.value(i);
        const bool selected = i == m_current;
        painter.setPen(QPen(selected ? colors.accent : i == m_hover ? colors.muted : colors.border, selected ? 2 : 1));
        painter.setBrush(colors.surface);
        painter.drawRoundedRect(rect.adjusted(0.5, 0.5, -0.5, -0.5), 6, 6);
        auto content = rect.adjusted(10, 6, -8, -6);
        if (report.tone == Tone::Warning || report.tone == Tone::Bad) { // Icon and color, never the color alone.
            constexpr int kIcon = 15;
            Theme::icon("warning"_s, report.tone == Tone::Bad ? &Theme::Colors::error : &Theme::Colors::warning).paint(&painter, QRectF(content.right() - kIcon, content.top(), kIcon, kIcon).toRect());
            content.setRight(content.right() - kIcon - 2);
        }
        const double middle = content.center().y();
        const auto title = fit(painter, bold, m_bricks[i].title, QSizeF(content.width(), middle - content.top() + 2));
        painter.setPen(colors.text);
        painter.drawText(QRectF(content.left(), content.top(), content.width(), middle - content.top()), Qt::AlignLeft | Qt::AlignVCenter | Qt::TextWordWrap, title);
        painter.setFont(small);
        painter.setPen(colors.muted);
        painter.drawText(QRectF(content.left(), middle, content.width(), content.bottom() - middle), Qt::AlignLeft | Qt::AlignVCenter, QFontMetrics(small).elidedText(report.metric, Qt::ElideRight, static_cast<int>(content.width())));
    }
}

void KernelMap::mousePressEvent(QMouseEvent* event)
{
    setCurrent(brickAt(event->position()));
}

void KernelMap::mouseDoubleClickEvent(QMouseEvent* event)
{
    if (const int index = brickAt(event->position()); index >= 0) {
        emit activated(index);
    }
}

void KernelMap::mouseMoveEvent(QMouseEvent* event)
{
    const int index = brickAt(event->position());
    if (index != m_hover) {
        m_hover = index;
        setCursor(index < 0 ? Qt::ArrowCursor : Qt::PointingHandCursor);
        setToolTip(index < 0 ? QString() : m_bricks[index].description);
        update();
    }
}

void KernelMap::leaveEvent(QEvent*)
{
    m_hover = -1;
    update();
}

void KernelMap::keyPressEvent(QKeyEvent* event)
{
    int row = static_cast<int>(m_bricks[m_current].layer), column = static_cast<int>(m_bricks[m_current].function);
    switch (event->key()) {
    case Qt::Key_Left: --column; break;
    case Qt::Key_Right: ++column; break;
    case Qt::Key_Up: --row; break;
    case Qt::Key_Down: ++row; break;
    case Qt::Key_Return:
    case Qt::Key_Enter: emit activated(m_current); return;
    default: QWidget::keyPressEvent(event); return;
    }
    for (int i = 0; i < m_bricks.size(); ++i) {
        if (static_cast<int>(m_bricks[i].layer) == row && static_cast<int>(m_bricks[i].function) == column) {
            setCurrent(i);
        }
    }
}

} // namespace lke
