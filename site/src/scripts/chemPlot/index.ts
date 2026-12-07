import { drawBimevoxPlot } from './bimevox';
import { drawPhotocatalysisPlot } from './photocatalysis';
import { drawDftPlot, drawPolymerPlot } from './dftPolymers';

export function initChemicalVisuals(): void {
  document.querySelectorAll<HTMLElement>('[data-concept-visual]').forEach((root) => {
    if (root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';

    const slug = root.getAttribute('data-slug') || 'bimevox-solid-electrolytes';
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stage-btn]'));
    const detail = root.querySelector<HTMLElement>('[data-stage-detail]');
    const canvas = root.querySelector<HTMLCanvasElement>('[data-concept-canvas]');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeStage = 0;
    let animStage = 0;
    let width = 760;
    let height = 280;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(230, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const splitX = width * 0.4;
      const plotCtx = {
        ctx,
        leftCx: width * 0.2,
        leftCy: height * 0.5,
        ox: splitX + 24,
        oy: 24,
        aw: width - (splitX + 24) - 28,
        ah: height - 48,
        animStage,
      };

      ctx.strokeStyle = '#E5E0D5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(splitX, 18);
      ctx.lineTo(splitX, height - 18);
      ctx.stroke();

      if (slug === 'bimevox-solid-electrolytes') drawBimevoxPlot(plotCtx);
      else if (slug === 'photocatalysis-nuclear-tracks') drawPhotocatalysisPlot(plotCtx);
      else if (slug === 'dft-bioinorganic-analytical') drawDftPlot(plotCtx);
      else drawPolymerPlot(plotCtx);
    };

    const animateTransition = () => {
      if (Math.abs(animStage - activeStage) < 0.005 || reduced) {
        animStage = activeStage;
        drawFrame();
        rafId = 0;
        return;
      }
      animStage += (activeStage - animStage) * 0.18;
      drawFrame();
      rafId = requestAnimationFrame(animateTransition);
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        activeStage = idx;
        buttons.forEach((b, j) => {
          const active = j === idx;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        if (detail) detail.textContent = btn.getAttribute('data-caption') || '';
        cancelAnimationFrame(rafId);
        if (reduced) {
          animStage = activeStage;
          drawFrame();
        } else {
          rafId = requestAnimationFrame(animateTransition);
        }
      });
    });

    const ro =
      typeof ResizeObserver !== 'undefined' && canvas?.parentElement
        ? new ResizeObserver(() => {
            resize();
            drawFrame();
          })
        : null;
    if (ro && canvas?.parentElement) ro.observe(canvas.parentElement);

    resize();
    drawFrame();

    document.addEventListener(
      'astro:before-swap',
      () => {
        cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
      },
      { once: true }
    );
  });
}
