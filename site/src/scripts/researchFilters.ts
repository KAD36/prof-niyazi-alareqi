import { Flip } from 'gsap/Flip';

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

    searchInput?.addEventListener('input', () => {
      searchTerm = searchInput.value;
      applyFilters(false, false);
    });

    resetBtn?.addEventListener('click', () => {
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
  });
}

export function initBibtexCopy() {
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
