import type { StageState } from './renderer';

export function bindCanvasDrag(
  canvas: HTMLCanvasElement,
  st: StageState,
  onDraw: () => void
): void {
  let dragLastX = 0;
  let dragLastY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    st.dragging = true;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging) return;
    const dx = e.clientX - dragLastX;
    const dy = e.clientY - dragLastY;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    st.dragVelX = dx * 0.008;
    st.dragVelY = dy * 0.006;
    st.rotY += st.dragVelX;
    st.rotX = Math.max(-1.0, Math.min(1.0, st.rotX + st.dragVelY));
    onDraw();
  });

  const endDrag = () => {
    st.dragging = false;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
}
