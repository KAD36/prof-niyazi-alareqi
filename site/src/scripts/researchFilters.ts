import { Flip } from 'gsap/Flip';

const VALID_FILTERS = new Set([
  'all',
  'electrolytes',
  'photocatalysis',
  'bioanalytical',
  'polymers',
  'doi',
  'accepted',
]);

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

function updateQueryUrl(filter: string, query?: string): void {
  const url = new URL(window.location.href);
  url.searchParams.delete('filter');

  if (filter && filter !== 'all') {
    url.searchParams.set('pillar', filter);
  } else {
    url.searchParams.delete('pillar');
  }

  if (query !== undefined) {
    const trimmed = query.trim();
    if (trimmed) {
      url.searchParams.set('q', trimmed);
    } else {
      url.searchParams.delete('q');
    }
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(null, '', nextUrl);
}

function applyCopiedFeedback(btn: HTMLButtonElement): void {
  const defaultLabel = btn.getAttribute('data-label-default') || 'BibTeX';
  const copiedLabel = btn.getAttribute('data-label-copied') || 'Copied to clipboard';
  const ariaCopied = btn.getAttribute('data-aria-copied') || copiedLabel;
  const live = btn.closest('.bib-actions')?.querySelector<HTMLElement>('[data-copy-live]');

  if (btn.dataset.copyTimer) {
    window.clearTimeout(Number(btn.dataset.copyTimer));
    delete btn.dataset.copyTimer;
  }

  btn.textContent = copiedLabel;
  btn.classList.add('is-copied');
  if (live) live.textContent = ariaCopied;

  const timerId = window.setTimeout(() => {
    btn.textContent = defaultLabel;
    btn.classList.remove('is-copied');
    if (live) live.textContent = '';
    delete btn.dataset.copyTimer;
  }, 2200);

  btn.dataset.copyTimer = String(timerId);
}

export function initResearchCatalogue(prefersReduced: boolean) {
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

    const setActiveButton = (targetFilter: string) => {
      buttons.forEach((b) => {
        const active = b.getAttribute('data-filter') === targetFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    };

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
        if (show) visibleCount++;
      });

      if (emptyEl) emptyEl.hidden = visibleCount > 0;

      if (state) {
        Flip.from(state, { duration: 0.34, ease: 'power2.out', stagger: 0.008, simple: true });
      }

      if (statusEl) statusEl.textContent = formatShowingStatus(prefix, visibleCount, lang);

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

    const params = new URLSearchParams(window.location.search);
    const rawFilter = (params.get('pillar') ?? params.get('filter') ?? '').trim();
    const matchedBtn =
      rawFilter && VALID_FILTERS.has(rawFilter)
        ? buttons.find((b) => b.getAttribute('data-filter') === rawFilter)
        : undefined;
    const initialQuery = params.get('q');

    let shouldRunInitialFilter = false;
    if (matchedBtn) {
      activeFilter = rawFilter;
      setActiveButton(activeFilter);
      shouldRunInitialFilter = true;
    }

    if (initialQuery !== null && initialQuery.trim() !== '') {
      searchTerm = initialQuery;
      if (searchInput) searchInput.value = initialQuery;
      shouldRunInitialFilter = true;
    }

    if (shouldRunInitialFilter) {
      applyFilters(false, false);
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        setActiveButton(activeFilter);
        updateQueryUrl(activeFilter);
        applyFilters(true, true);
      });
    });

    searchInput?.addEventListener('input', () => {
      searchTerm = searchInput.value;
      updateQueryUrl(activeFilter, searchTerm);
      applyFilters(false, false);
    });

    resetBtn?.addEventListener('click', () => {
      activeFilter = 'all';
      searchTerm = '';
      if (searchInput) searchInput.value = '';
      setActiveButton('all');
      updateQueryUrl('all', '');
      applyFilters(true, true);
    });
  });
}

export function initBibtexCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-bibtex]').forEach((btn) => {
    if (btn.dataset.copyBound === 'true') return;
    btn.dataset.copyBound = 'true';

    btn.addEventListener('click', async () => {
      const bib = btn.getAttribute('data-bibtex') || '';
      let copied = false;

      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(bib);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const area = document.createElement('textarea');
        area.value = bib;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-9999px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        area.setSelectionRange(0, area.value.length);
        try {
          document.execCommand('copy');
        } catch {
          // Proceed with visual & live-region feedback even if execCommand is unavailable
        } finally {
          area.remove();
        }
      }

      applyCopiedFeedback(btn);
    });
  });
}
