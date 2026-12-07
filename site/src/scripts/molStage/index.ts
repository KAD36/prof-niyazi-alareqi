import type { Locale } from '../../data/site';
import { buildCrystalModels } from './models';
import { bindCanvasDrag } from './pointer';
import {
  renderCrystalFrame,
  type StageCalloutMeta,
  type StageMode,
  type StageState,
  type StageSystemMeta,
} from './renderer';

export function initCrystalStages(): void {
  document.querySelectorAll<HTMLElement>('[data-molecular-stage]').forEach((root) => {
    if (root.dataset.bound === 'true') return;
    root.dataset.bound = 'true';

    const locale = (root.getAttribute('data-locale') === 'ar' ? 'ar' : 'en') as Locale;
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-node-btn]'));
    const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stage-mode-btn]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-node-panel]'));
    const explainLists = Array.from(root.querySelectorAll<HTMLElement>('[data-explain-list]'));
    const curEl = root.querySelector<HTMLElement>('[data-sector-cur]');
    const formulaBadge = root.querySelector<HTMLElement>('[data-crystal-formula]');
    const liveEl = root.querySelector<HTMLElement>('[data-molecular-live]');
    const srEl = root.querySelector<HTMLElement>('[data-molecular-sr]');
    const motionBtn = root.querySelector<HTMLButtonElement>('[data-stage-motion-btn]');
    const canvas = root.querySelector<HTMLCanvasElement>('[data-molecular-canvas]');
    const ctx = canvas ? canvas.getContext('2d') : null;

    const trackIds = buttons.map((b) => b.getAttribute('data-node-btn') || 'aurivillius');
    const specs: StageSystemMeta[] = buttons.map((b) => {
      let callouts: StageCalloutMeta[] = [];
      try {
        callouts = JSON.parse(b.getAttribute('data-callouts') || '[]') as StageCalloutMeta[];
      } catch {
        callouts = [];
      }
      return {
        id: b.getAttribute('data-node-btn') || 'aurivillius',
        accent: b.getAttribute('data-accent') || '#173B6B',
        callouts,
      };
    });

    const models = buildCrystalModels();
    const maxNodes = Math.max(...models.map((m) => m.nodes.length));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const st: StageState = {
      width: 460,
      height: 300,
      rotY: models[0].optimalRotY,
      rotX: models[0].optimalRotX,
      dragVelX: 0,
      dragVelY: 0,
      hoverTargetX: 0,
      hoverTargetY: 0,
      hoverX: 0,
      hoverY: 0,
      dragging: false,
      activeIndex: 0,
      mode: 'explore',
      locale,
      userPaused: reduced,
      reduced,
      snapToOptimal: reduced,
      models,
      specs,
      livePos: Array.from({ length: maxNodes }, (_, i) => ({
        ...models[0].nodes[i % models[0].nodes.length],
      })),
    };

    let visible = true;
    let rafId = 0;

    const resizeCanvas = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.width = Math.max(260, Math.floor(rect.width));
      st.height = Math.max(220, Math.floor(rect.height));
      canvas.width = Math.floor(st.width * dpr);
      canvas.height = Math.floor(st.height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => (ctx ? renderCrystalFrame(ctx, st, t) : { settled: true });

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || document.hidden || st.reduced) return;
      const res = draw(now);
      const needsMotion = (st.mode === 'explore' && !st.userPaused) || !res.settled;
      if (needsMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ensureTick = () => {
      if (st.reduced) {
        draw(performance.now());
        return;
      }
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const syncMotionButton = () => {
      if (!motionBtn) return;
      if (st.reduced) {
        motionBtn.hidden = true;
        return;
      }
      const effectivelyPaused = st.userPaused || st.mode === 'explain';
      motionBtn.setAttribute('aria-pressed', String(effectivelyPaused));
      motionBtn.textContent = effectivelyPaused
        ? motionBtn.getAttribute('data-label-resume') || 'Rotate'
        : motionBtn.getAttribute('data-label-pause') || 'Pause';
    };

    const setMode = (nextMode: StageMode) => {
      st.mode = nextMode;
      root.setAttribute('data-stage-mode', nextMode);
      modeButtons.forEach((btn) => {
        const active = btn.getAttribute('data-stage-mode-btn') === nextMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      explainLists.forEach((list) => {
        list.hidden = nextMode !== 'explain';
      });
      if (nextMode === 'explain') {
        st.snapToOptimal = true;
        st.hoverTargetX = 0;
        st.hoverTargetY = 0;
      } else if (!st.reduced) {
        st.userPaused = false;
        st.snapToOptimal = false;
      }
      syncMotionButton();
      if (st.reduced) draw(performance.now());
      else ensureTick();
    };

    const activateTrack = (id: string, triggeredByUser = false) => {
      const idx = trackIds.indexOf(id);
      st.activeIndex = idx >= 0 ? idx : 0;
      const btn = buttons[st.activeIndex];
      const trackId = trackIds[st.activeIndex] || 'aurivillius';
      const accent = btn?.getAttribute('data-accent') || '#173B6B';
      const formula = btn?.getAttribute('data-formula') || '';
      const title = btn?.getAttribute('data-title') || '';
      const caption = btn?.getAttribute('data-caption') || '';
      const sr = btn?.getAttribute('data-sr') || '';

      root.setAttribute('data-active-track', trackId);
      root.style.setProperty('--sys-accent', accent);

      buttons.forEach((b, i) => {
        const active = i === st.activeIndex;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (formulaBadge) formulaBadge.textContent = formula;

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-node-panel') === trackId;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });

      if (curEl) curEl.textContent = `0${st.activeIndex + 1}`;
      if (canvas) {
        canvas.setAttribute('aria-label', `${title} (${formula}) — ${caption}`);
      }
      if (srEl) srEl.textContent = sr;
      if (liveEl) liveEl.textContent = title;

      if (st.mode === 'explain' || st.reduced) {
        st.snapToOptimal = true;
      }
      if (st.reduced) {
        draw(performance.now());
      } else if (triggeredByUser) {
        ensureTick();
      }
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateTrack(btn.getAttribute('data-node-btn') || 'aurivillius', true));
      btn.addEventListener('keydown', (e) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
        const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === nextKey || e.key === prevKey) {
          e.preventDefault();
          const nextIdx =
            e.key === nextKey ? (idx + 1) % buttons.length : (idx - 1 + buttons.length) % buttons.length;
          buttons[nextIdx]?.focus();
          activateTrack(buttons[nextIdx]?.getAttribute('data-node-btn') || 'aurivillius', true);
        }
      });
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-stage-mode-btn') === 'explain' ? 'explain' : 'explore';
        setMode(target);
      });
    });

    const onExternalTrack = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>)?.detail?.id;
      if (id && trackIds.includes(id)) activateTrack(id, true);
    };
    window.addEventListener('niyazi:set-track', onExternalTrack);

    if (motionBtn) {
      if (st.reduced) {
        motionBtn.hidden = true;
      } else {
        motionBtn.addEventListener('click', () => {
          if (st.mode === 'explain') {
            setMode('explore');
            return;
          }
          st.userPaused = !st.userPaused;
          syncMotionButton();
          if (st.userPaused) {
            cancelAnimationFrame(rafId);
            rafId = 0;
            draw(performance.now());
          } else {
            ensureTick();
          }
        });
      }
    }

    const unbindDrag = canvas
      ? bindCanvasDrag(canvas, st, () => {
          draw(performance.now());
          if (!st.reduced) ensureTick();
        })
      : () => {};

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible && !st.reduced && !document.hidden) {
            if ((st.mode === 'explore' && !st.userPaused) || st.snapToOptimal) {
              ensureTick();
            }
          } else {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0.08 }
    );
    io.observe(root);

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (visible && !st.reduced && st.mode === 'explore' && !st.userPaused) {
        ensureTick();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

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
    setMode('explore');
    draw(0);
    if (!st.reduced) ensureTick();

    document.addEventListener(
      'astro:before-swap',
      () => {
        cancelAnimationFrame(rafId);
        rafId = 0;
        io.disconnect();
        if (ro) ro.disconnect();
        unbindDrag();
        window.removeEventListener('niyazi:set-track', onExternalTrack);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      },
      { once: true }
    );
  });
}
