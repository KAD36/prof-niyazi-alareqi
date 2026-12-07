import type { Locale } from '../../data/site';
import type { PlotCtx } from './axis';
import { drawBimevoxPlot } from './bimevox';
import { drawPhotocatalysisPlot } from './photocatalysis';
import { drawDftPlot, drawPolymerPlot } from './dftPolymers';

export function initChemicalVisuals(): void {
  document.querySelectorAll<HTMLElement>('[data-concept-visual]').forEach((root) => {
    if (root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';

    const slug = root.getAttribute('data-slug') || 'bimevox-solid-electrolytes';
    const locale = (root.getAttribute('data-locale') === 'ar' ? 'ar' : 'en') as Locale;
    const baseTitle = root.getAttribute('data-base-title') || '';
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stage-btn]'));
    const detail = root.querySelector<HTMLElement>('[data-stage-detail]');
    const srDesc = root.querySelector<HTMLElement>('[data-chem-sr]');
    const canvas = root.querySelector<HTMLCanvasElement>('[data-concept-canvas]');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeStage = 0;
    let animStage = 0;
    let width = 760;
    let height = 310;
    let dpr = 1;
    let rafId = 0;
    let pointer: { x: number; y: number } | null = null;

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const stacked = width < 560;
      const splitX = Math.round(width * 0.38);
      const splitY = Math.round(height * 0.44);

      const leftX = 0;
      const leftY = 0;
      const leftW = stacked ? width : splitX;
      const leftH = stacked ? splitY : height;
      const leftCx = leftW * 0.5;
      const leftCy = leftH * 0.52;

      const ox = stacked ? 44 : splitX + 48;
      const oy = stacked ? splitY + 42 : 42;
      const aw = Math.max(120, width - ox - 18);
      const ah = Math.max(82, height - oy - 38);

      const plotCtx: PlotCtx = {
        ctx,
        locale,
        width,
        height,
        stacked,
        leftX,
        leftY,
        leftW,
        leftH,
        leftCx,
        leftCy,
        ox,
        oy,
        aw,
        ah,
        animStage,
        pointer,
      };

      if (slug === 'bimevox-solid-electrolytes') drawBimevoxPlot(plotCtx);
      else if (slug === 'photocatalysis-nuclear-tracks') drawPhotocatalysisPlot(plotCtx);
      else if (slug === 'dft-bioinorganic-analytical') drawDftPlot(plotCtx);
      else drawPolymerPlot(plotCtx);
    };

    const animateTransition = () => {
      if (Math.abs(animStage - activeStage) < 0.004 || reduced) {
        animStage = activeStage;
        drawFrame();
        rafId = 0;
        return;
      }
      animStage += (activeStage - animStage) * 0.18;
      drawFrame();
      rafId = requestAnimationFrame(animateTransition);
    };

    const selectStage = (idx: number) => {
      activeStage = idx;
      buttons.forEach((b, j) => {
        const active = j === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const caption = buttons[idx]?.getAttribute('data-caption') || '';
      const label = buttons[idx]?.textContent?.trim() || '';
      if (detail) detail.textContent = caption;
      if (srDesc) srDesc.textContent = `${baseTitle} — ${label}: ${caption}`;
      if (canvas) canvas.setAttribute('aria-label', `${baseTitle} (${label}) — ${caption}`);

      cancelAnimationFrame(rafId);
      rafId = 0;
      if (reduced) {
        animStage = activeStage;
        drawFrame();
      } else {
        rafId = requestAnimationFrame(animateTransition);
      }
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectStage(idx));
      btn.addEventListener('keydown', (e) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
        const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === nextKey || e.key === prevKey) {
          e.preventDefault();
          const nextIdx =
            e.key === nextKey ? (idx + 1) % buttons.length : (idx - 1 + buttons.length) % buttons.length;
          buttons[nextIdx]?.focus();
          selectStage(nextIdx);
        }
      });
    });

    const onPointerMove = (e: PointerEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      drawFrame();
    };

    const onPointerLeave = () => {
      pointer = null;
      drawFrame();
    };

    if (canvas) {
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerleave', onPointerLeave);
    }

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
        rafId = 0;
        if (ro) ro.disconnect();
        if (canvas) {
          canvas.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('pointerleave', onPointerLeave);
        }
      },
      { once: true }
    );
  });
}
