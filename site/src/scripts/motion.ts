import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { initBibtexCopy, initResearchCatalogue } from './researchFilters';

gsap.registerPlugin(ScrollTrigger, Flip);

let mm: gsap.MatchMedia | null = null;
const cleanups: Array<() => void> = [];

export function cleanupMotionSystem(): void {
  if (mm) {
    mm.revert();
    mm = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
  while (cleanups.length) {
    const fn = cleanups.pop();
    if (fn) fn();
  }
  document.documentElement.classList.remove('has-motion');
}

export function initMotionSystem(): void {
  cleanupMotionSystem();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initBibtexCopy();
  initResearchCatalogue(prefersReduced);
  initCaseChapterSpy();

  if (prefersReduced) {
    return;
  }

  document.documentElement.classList.add('has-motion');
  const isRtl = document.documentElement.dir === 'rtl';

  initGlobalReadingRail(isRtl);
  initPlateSpotlight();

  mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Executive Choreographed Hero & Sovereign Opener Sequence
    const heroTargets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-hero-seq], .band-sovereign h1, .band-sovereign .prose, .band-sovereign .metrics-ledger, .band-sovereign .books-summary-strip, .band-sovereign .opener-actions')
    );
    const uniqueHero = Array.from(new Set(heroTargets));
    if (uniqueHero.length) {
      gsap.from(uniqueHero, {
        y: 22,
        opacity: 0,
        scale: 0.99,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // 2. Hero Scroll-Linked Architectural Depth Parallax (Desktop)
    if (window.innerWidth >= 980) {
      document.querySelectorAll<HTMLElement>('[data-hero-parallax]').forEach((el) => {
        const yShift = parseFloat(el.getAttribute('data-hero-parallax') || '-18');
        const heroBand = el.closest('.faculty-hero') || document.body;
        gsap.to(el, {
          y: yShift,
          ease: 'none',
          scrollTrigger: {
            trigger: heroBand,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        });
      });
    }

    // 3. Scroll-linked Experience Vertical Spine Progress
    document.querySelectorAll<HTMLElement>('[data-gsap="spine-progress"]').forEach((bar) => {
      gsap.fromTo(
        bar,
        { scaleY: 0.05, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: bar.parentElement || bar,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        }
      );
    });

    // 4. Project Detail Reading Bar
    document.querySelectorAll<HTMLElement>('[data-gsap="read-progress"]').forEach((bar) => {
      gsap.fromTo(
        bar,
        { scaleX: 0.05, transformOrigin: isRtl ? 'right center' : 'left center' },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.querySelector('#sec-outcomes')?.parentElement || document.body,
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.25,
          },
        }
      );
    });

    // 5. Homepage Career Trajectory Horizontal Sweep + Milestone Waypoint Pop
    document.querySelectorAll<HTMLElement>('[data-career-rail]').forEach((rail) => {
      const timeline = rail.closest('.career-timeline');
      const pins = timeline ? Array.from(timeline.querySelectorAll<HTMLElement>('.milestone-pin')) : [];
      gsap.fromTo(
        rail,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timeline || rail,
            start: 'top 88%',
            once: true,
          },
        }
      );
      if (pins.length) {
        gsap.from(pins, {
          scale: 0.25,
          opacity: 0,
          duration: 0.46,
          stagger: 0.1,
          ease: 'back.out(2)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: timeline || rail,
            start: 'top 88%',
            once: true,
          },
        });
      }
    });

    // 6. Perceptible Executive Scroll-Choreographed Monograph Reveals
    const batchSelectors = [
      '.section-pad > .container > header',
      '.lens-shell',
      '.program-dossier-card',
      '.finding-plate',
      '.milestone-item',
      '.record-tile',
      '.press-teaser',
      '.metrics-plate',
      '.book-plate',
      '.pathway-card',
      '.channel-plate',
      '.info-plate',
      '.checklist-plate',
      '.map-row',
      '.program-dossier',
      '.spine-row',
      '.thesis-item',
      '.chapter-block',
      '.dispatch-plate',
    ].join(', ');

    const revealCandidates = Array.from(document.querySelectorAll<HTMLElement>(batchSelectors)).filter((el) => {
      if (el.closest('[hidden]') || el.closest('.band-sovereign')) return false;
      const rect = el.getBoundingClientRect();
      return rect.top > window.innerHeight * 0.94;
    });

    if (revealCandidates.length) {
      gsap.set(revealCandidates, { y: 28, scale: 0.985, opacity: 0 });
      ScrollTrigger.batch(revealCandidates, {
        start: 'top 95%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.64,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          });
        },
      });
    }

    // 7. Calm Executive Single-Shot Metric Settle (from 70% -> 100%, zero bounce)
    document.querySelectorAll<HTMLElement>('[data-count-settle]').forEach((el) => {
      const raw = el.textContent?.trim() || '';
      const num = parseFloat(raw);
      if (!Number.isFinite(num) || num <= 0) return;
      const decimals = raw.includes('.') ? (raw.split('.')[1]?.length || 1) : 0;
      const state = { val: num * 0.7 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 94%',
        once: true,
        onEnter: () => {
          gsap.to(state, {
            val: num,
            duration: 0.76,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = decimals > 0 ? state.val.toFixed(decimals) : String(Math.round(state.val));
            },
            onComplete: () => {
              el.textContent = raw;
            },
          });
        },
      });
    });
  });

  ScrollTrigger.refresh();
}

function initGlobalReadingRail(isRtl: boolean) {
  const rail = document.querySelector<HTMLElement>('[data-global-scroll-rail]');
  if (!rail) return;

  rail.style.transformOrigin = isRtl ? 'right center' : 'left center';

  let rafPending = false;
  const update = () => {
    rafPending = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    rail.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const onScroll = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });
}

function initPlateSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  const onMove = (e: PointerEvent) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.monograph-plate');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
    target.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  cleanups.push(() => {
    document.removeEventListener('pointermove', onMove);
  });
}

function initCaseChapterSpy() {
  const nav = document.querySelector<HTMLElement>('[data-chapter-spy]');
  if (!nav || !('IntersectionObserver' in window)) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const sections = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((s): s is HTMLElement => Boolean(s));

  if (!sections.length) return;

  const activate = (id: string) => {
    for (const link of links) {
      link.classList.toggle('is-current', link.getAttribute('href') === `#${id}`);
    }
  };

  activate(sections[0].id);

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activate((entry.target as HTMLElement).id);
      }
    },
    { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
  );

  for (const sec of sections) spy.observe(sec);
  cleanups.push(() => spy.disconnect());
}
