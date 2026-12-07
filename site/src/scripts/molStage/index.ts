import { buildCrystalModels } from './models';
import { bindCanvasDrag } from './pointer';
import { renderCrystalFrame, type StageState } from './renderer';

const TRACK_IDS = ['aurivillius', 'photocatalysis', 'nuclear', 'dft'];

export function initCrystalStages(): void {
  document.querySelectorAll<HTMLElement>('[data-molecular-stage]').forEach((root) => {
    if (root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';

    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-node-btn]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-node-panel]'));
    const curEl = root.querySelector<HTMLElement>('[data-sector-cur]');
    const formulaBadge = root.querySelector<HTMLElement>('[data-crystal-formula]');
    const liveEl = root.querySelector<HTMLElement>('[data-molecular-live]');
    const motionBtn = root.querySelector<HTMLButtonElement>('[data-stage-motion-btn]');
    const canvas = root.querySelector<HTMLCanvasElement>('[data-molecular-canvas]');
    const ctx = canvas ? canvas.getContext('2d') : null;

    const models = buildCrystalModels();
    const maxNodes = Math.max(...models.map((m) => m.nodes.length));
    const st: StageState = {
      width: 460,
      height: 276,
      rotY: 0.52,
      rotX: 0.34,
      dragVelX: 0,
      dragVelY: 0,
      dragging: false,
      activeIndex: 0,
      userPaused: false,
      reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      models,
      livePos: Array.from({ length: maxNodes }, (_, i) => ({ ...models[0].nodes[i % models[0].nodes.length] })),
    };

    let visible = true;
    let rafId = 0;

    const resizeCanvas = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.width = Math.max(260, Math.floor(rect.width));
      st.height = Math.max(210, Math.floor(rect.height));
      canvas.width = Math.floor(st.width * dpr);
      canvas.height = Math.floor(st.height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      if (ctx) renderCrystalFrame(ctx, st, t);
    };

    const tick = (now: number) => {
      if (!visible || document.hidden || st.userPaused || st.reduced) return;
      draw(now);
      rafId = requestAnimationFrame(tick);
    };

    const activateTrack = (id: string, triggeredByUser = false) => {
      const idx = TRACK_IDS.indexOf(id);
      st.activeIndex = idx >= 0 ? idx : 0;
      root.setAttribute('data-active-track', TRACK_IDS[st.activeIndex]);

      buttons.forEach((btn, i) => {
        const active = i === st.activeIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (active && formulaBadge) formulaBadge.textContent = btn.getAttribute('data-formula') || '';
      });

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-node-panel') === TRACK_IDS[st.activeIndex];
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });

      if (curEl) curEl.textContent = `0${st.activeIndex + 1}`;
      if (liveEl) {
        liveEl.textContent =
          root.querySelector(`[data-node-panel="${TRACK_IDS[st.activeIndex]}"] .caption-title`)?.textContent || '';
      }
      if (st.reduced || st.userPaused || triggeredByUser) draw(performance.now());
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateTrack(btn.getAttribute('data-node-btn') || 'aurivillius', true));
      btn.addEventListener('keydown', (e) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
        const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === nextKey || e.key === prevKey) {
          e.preventDefault();
          const nextIdx = e.key === nextKey ? (idx + 1) % buttons.length : (idx - 1 + buttons.length) % buttons.length;
          buttons[nextIdx]?.focus();
          activateTrack(buttons[nextIdx]?.getAttribute('data-node-btn') || 'aurivillius', true);
        }
      });
    });

    const onExternalTrack = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>)?.detail?.id;
      if (id && TRACK_IDS.includes(id)) activateTrack(id, true);
    };
    window.addEventListener('niyazi:set-track', onExternalTrack);

    if (motionBtn) {
      if (st.reduced) motionBtn.hidden = true;
      else {
        motionBtn.addEventListener('click', () => {
          st.userPaused = !st.userPaused;
          motionBtn.setAttribute('aria-pressed', String(st.userPaused));
          motionBtn.textContent = st.userPaused
            ? motionBtn.getAttribute('data-label-resume') || 'Rotate'
            : motionBtn.getAttribute('data-label-pause') || 'Pause';
          if (st.userPaused) {
            cancelAnimationFrame(rafId);
            draw(performance.now());
          } else if (visible && !document.hidden) {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(tick);
          }
        });
      }
    }

    if (canvas && !st.reduced) {
      bindCanvasDrag(canvas, st, () => draw(performance.now()));
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible && !st.userPaused && !st.reduced && !document.hidden) {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(tick);
          } else {
            cancelAnimationFrame(rafId);
          }
        }
      },
      { threshold: 0.08 }
    );
    io.observe(root);

    const ro =
      typeof ResizeObserver !== 'undefined' && canvas?.parentElement
        ? new ResizeObserver(() => {
            resizeCanvas();
            draw(performance.now());
          })
        : null;
    if (ro && canvas?.parentElement) ro.observe(canvas.parentElement);

    resizeCanvas();
    activateTrack('aurivillius', false);
    draw(0);
    if (!st.reduced) rafId = requestAnimationFrame(tick);

    document.addEventListener(
      'astro:before-swap',
      () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        if (ro) ro.disconnect();
        window.removeEventListener('niyazi:set-track', onExternalTrack);
      },
      { once: true }
    );
  });
}
