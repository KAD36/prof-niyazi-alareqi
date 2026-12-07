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

  mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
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
  });

  ScrollTrigger.refresh();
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
