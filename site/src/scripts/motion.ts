import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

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
    // Functional chronological spine scroll progress on Experience page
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

    // Functional reading progress indicator on Research Program detail pages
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

function formatShowingStatus(prefix: string, count: number, lang: string): string {
  if (lang === 'ar') {
    if (count === 0) return 'لا توجد أبحاث مطابقة';
    if (count === 1) return 'يعرض بحثاً واحداً';
    if (count === 2) return 'يعرض بحثين';
    if (count <= 10) return `${prefix} ${count} أبحاث`;
    return `${prefix} ${count} بحثاً`;
  }
  return `${prefix} ${count} ${count === 1 ? 'article' : 'articles'}`;
}

function initResearchCatalogue(prefersReduced: boolean) {
  document.querySelectorAll<HTMLElement>('[data-research-catalogue]').forEach((root) => {
    if (root.dataset.flipBound === 'true') return;
    root.dataset.flipBound = 'true';

    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('.filter-btn'));
    const searchInput = root.querySelector<HTMLInputElement>('[data-bib-search]');
    const resetBtn = root.querySelector<HTMLButtonElement>('[data-bib-reset]');
    const entries = Array.from(root.querySelectorAll<HTMLElement>('.bib-entry'));
    const statusEl = root.querySelector<HTMLElement>('[data-filter-status]');
    const emptyEl = root.querySelector<HTMLElement>('[data-bib-empty]');
    const prefix = root.getAttribute('data-showing-prefix') || 'Showing';
    const lang = document.documentElement.lang || 'en';

    let activeFilter = 'all';
    let searchTerm = '';

    const applyFilters = (animateFlip: boolean, scrollIntoResults = false) => {
      const q = searchTerm.trim().toLowerCase();
      const subsetToFlip = animateFlip && !prefersReduced && entries.length <= 80 ? entries : null;
      const state = subsetToFlip ? Flip.getState(subsetToFlip) : null;

      let visibleCount = 0;
      entries.forEach((entry) => {
        const pillar = entry.getAttribute('data-pillar') || '';
        const status = entry.getAttribute('data-status') || '';
        const hasDoi = entry.getAttribute('data-has-doi') === 'true';
        const hay = (entry.getAttribute('data-search') || '').toLowerCase();

        const catMatch =
          activeFilter === 'all' ||
          pillar === activeFilter ||
          status === activeFilter ||
          (activeFilter === 'doi' && hasDoi);

        const textMatch = !q || hay.includes(q);
        const show = catMatch && textMatch;
        entry.hidden = !show;
        if (show) {
          visibleCount++;
        }
      });

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }

      if (state) {
        Flip.from(state, {
          duration: 0.34,
          ease: 'power2.out',
          stagger: 0.008,
          simple: true,
        });
      }

      if (statusEl) {
        statusEl.textContent = formatShowingStatus(prefix, visibleCount, lang);
      }

      if (scrollIntoResults) {
        const headerH = 76;
        const rect = root.getBoundingClientRect();
        if (rect.top < headerH) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + rect.top - headerH - 12),
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyFilters(true, true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value;
        applyFilters(false, false);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchTerm = '';
        if (searchInput) searchInput.value = '';
        buttons.forEach((b) => {
          const active = b.getAttribute('data-filter') === 'all';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyFilters(true, true);
      });
    }
  });
}

function initBibtexCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-bibtex]').forEach((btn) => {
    if (btn.dataset.copyBound === 'true') return;
    btn.dataset.copyBound = 'true';

    btn.addEventListener('click', async () => {
      const bib = btn.getAttribute('data-bibtex') || '';
      const defaultLabel = btn.getAttribute('data-label-default') || 'BibTeX';
      const copiedLabel = btn.getAttribute('data-label-copied') || 'Copied';
      const live = btn.closest('.bib-actions')?.querySelector<HTMLElement>('[data-copy-live]');

      try {
        await navigator.clipboard.writeText(bib);
        btn.textContent = copiedLabel;
        btn.classList.add('is-copied');
        if (live) live.textContent = copiedLabel;
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
          btn.classList.remove('is-copied');
          if (live) live.textContent = '';
        }, 2000);
      } catch {
        const area = document.createElement('textarea');
        area.value = bib;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        btn.textContent = copiedLabel;
        if (live) live.textContent = copiedLabel;
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
          if (live) live.textContent = '';
        }, 2000);
      }
    });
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
