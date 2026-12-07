import type { StageState } from './renderer';

export function bindCanvasDrag(
  canvas: HTMLCanvasElement,
  st: StageState,
  onDraw: () => void
): () => void {
  let dragLastX = 0;
  let dragLastY = 0;

  const onPointerDown = (e: PointerEvent) => {
    st.dragging = true;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (st.dragging) {
      const dx = e.clientX - dragLastX;
      const dy = e.clientY - dragLastY;
      dragLastX = e.clientX;
      dragLastY = e.clientY;
      const vx = dx * 0.0082;
      const vy = dy * 0.0062;
      st.dragVelX = st.reduced ? 0 : vx;
      st.dragVelY = st.reduced ? 0 : vy;
      st.rotY += vx;
      st.rotX = Math.max(-1.05, Math.min(1.05, st.rotX + vy));
      onDraw();
      return;
    }

    if (!st.reduced && st.mode === 'explore') {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        st.hoverTargetX = Math.max(-1, Math.min(1, nx));
        st.hoverTargetY = Math.max(-1, Math.min(1, ny));
      }
    }
  };

  const endDrag = () => {
    st.dragging = false;
  };

  const onPointerLeave = () => {
    st.dragging = false;
    st.hoverTargetX = 0;
    st.hoverTargetY = 0;
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', onPointerLeave);

  return () => {
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', endDrag);
    canvas.removeEventListener('pointercancel', endDrag);
    canvas.removeEventListener('pointerleave', onPointerLeave);
  };
}
