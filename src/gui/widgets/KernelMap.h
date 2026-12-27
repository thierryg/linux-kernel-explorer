/// @file KernelMap.h
/// Synthetic map of the kernel: layers as rows, functions as columns.
#pragma once

#include "collect/Subsystems.h"
#include "gui/Monitor.h"

#include <QWidget>

namespace lke {

class KernelMap final : public QWidget
{
    Q_OBJECT

public:
    explicit KernelMap(QWidget* parent = nullptr);

    /// The inspection reads several files, so the caller runs it in another thread.
    void setReports(QList<BrickReport> reports);
    [[nodiscard]] const QList<KernelBrick>& bricks() const { return m_bricks; }
    [[nodiscard]] int current() const { return m_current; }
    void setCurrent(int index);
    [[nodiscard]] QRectF brickRect(int index) const;
    [[nodiscard]] QSize sizeHint() const override { return {1000, 470}; }
    [[nodiscard]] QSize minimumSizeHint() const override { return {620, 440}; }

signals:
    void currentChanged(int index);
    void activated(int index);

protected:
    void paintEvent(QPaintEvent* event) override;
    void mousePressEvent(QMouseEvent* event) override;
    void mouseDoubleClickEvent(QMouseEvent* event) override;
    void mouseMoveEvent(QMouseEvent* event) override;
    void leaveEvent(QEvent* event) override;
    void keyPressEvent(QKeyEvent* event) override;

private:
    [[nodiscard]] int brickAt(const QPointF& point) const;

    QList<KernelBrick> m_bricks;
    QList<BrickReport> m_reports;
    int m_current{0};
    int m_hover{-1};
};

} // namespace lke
