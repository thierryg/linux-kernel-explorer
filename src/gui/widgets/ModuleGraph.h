/// @file ModuleGraph.h
/// Drawing of the dependencies of the kernel modules.
#pragma once

#include "collect/Modules.h"

#include <QGraphicsView>

namespace lke {

class ModuleGraph final : public QGraphicsView
{
    Q_OBJECT

public:
    explicit ModuleGraph(QWidget* parent = nullptr);
    void setLayout(const GraphLayout& layout, const QString& focus);
    [[nodiscard]] int nodeCount() const { return m_nodes; }

signals:
    void moduleRequested(const QString& name);

protected:
    void wheelEvent(QWheelEvent* event) override;
    void mouseDoubleClickEvent(QMouseEvent* event) override;

private:
    QGraphicsScene m_scene;
    int m_nodes{0};
};

} // namespace lke
