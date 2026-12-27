#include "gui/widgets/ModuleGraph.h"

#include "core/Text.h"
#include "gui/Theme.h"

#include <QGraphicsPathItem>
#include <QGraphicsSimpleTextItem>
#include <QMouseEvent>
#include <QWheelEvent>

#include <cmath>

namespace lke {

ModuleGraph::ModuleGraph(QWidget* parent) : QGraphicsView(parent)
{
    setScene(&m_scene);
    setRenderHint(QPainter::Antialiasing);
    setDragMode(ScrollHandDrag);
    setTransformationAnchor(AnchorUnderMouse);
    setFrameShape(NoFrame);
    setAccessibleName(tr("Dependency graph"));
}

void ModuleGraph::setLayout(const GraphLayout& layout, const QString& focus)
{
    constexpr double kWidth = 150, kHeight = 28, kColumn = 168, kLayer = 84;
    const auto& colors = Theme::colors();
    m_scene.clear();
    m_nodes = static_cast<int>(layout.nodes.size());
    QHash<QString, QPointF> places;
    QHash<int, int> sizes;
    for (const auto& node : layout.nodes) {
        ++sizes[node.layer];
    }
    for (const auto& node : layout.nodes) {
        // Each layer is centered.
        const double x = (node.position - (sizes[node.layer] - 1) / 2.0) * kColumn;
        places.insert(node.name, {x, node.layer * kLayer});
    }
    for (const auto& edge : layout.edges) {
        const auto from = places.value(edge.from) + QPointF(0, kHeight / 2), to = places.value(edge.to) - QPointF(0, kHeight / 2);
        QPainterPath path(from);
        const double middle = (from.y() + to.y()) / 2;
        path.cubicTo(from.x(), middle, to.x(), middle, to.x(), to.y());
        path.moveTo(to + QPointF(-4, -7)), path.lineTo(to), path.lineTo(to + QPointF(4, -7));
        const bool strong = edge.from == focus || edge.to == focus;
        m_scene.addPath(path, QPen(strong ? colors.accent : colors.muted, strong ? 2 : 1))->setZValue(strong ? 1 : 0);
    }
    for (const auto& node : layout.nodes) {
        QPainterPath path;
        path.addRoundedRect(QRectF(-kWidth / 2, -kHeight / 2, kWidth, kHeight), 6, 6);
        auto* item = m_scene.addPath(path, QPen(node.name == focus ? colors.accent : colors.border, node.name == focus ? 2 : 1), colors.surface);
        item->setPos(places.value(node.name));
        item->setZValue(2);
        item->setData(0, node.name);
        item->setToolTip(node.name);
        auto* label = new QGraphicsSimpleTextItem(QFontMetrics(font()).elidedText(node.name, Qt::ElideMiddle, static_cast<int>(kWidth) - 12), item);
        label->setBrush(colors.text);
        label->setPos(-label->boundingRect().width() / 2, -label->boundingRect().height() / 2);
    }
    setBackgroundBrush(colors.window);
    setSceneRect(m_scene.itemsBoundingRect().adjusted(-40, -40, 40, 40));
    resetTransform();
    if (places.contains(focus)) {
        centerOn(places.value(focus));
    }
}

void ModuleGraph::wheelEvent(QWheelEvent* event)
{
    const double factor = std::pow(1.0015, event->angleDelta().y());
    const double zoom = transform().m11() * factor;
    if (zoom > 0.1 && zoom < 4) {
        scale(factor, factor);
    }
}

void ModuleGraph::mouseDoubleClickEvent(QMouseEvent* event)
{
    for (auto* item = itemAt(event->pos()); item; item = item->parentItem()) {
        if (const auto name = item->data(0).toString(); !name.isEmpty()) {
            emit moduleRequested(name);
            return;
        }
    }
}

} // namespace lke
