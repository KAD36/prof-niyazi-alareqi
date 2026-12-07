# Sovereign Monograph Verification & QA Report (EN + AR)

- **Build Tooling:** `npm run build` (`node scripts/generate-og.mjs && astro build`)
- **Build Outcome:** Passed cleanly (`23 page(s) built in 7.14s`, `dist/sitemap-index.xml` + `og-card.jpg`, `og-projects.jpg`, `og-research.jpg`, `og-books.jpg` generated)
- **End-to-End Browser Verification:** Executed Playwright Chromium across `dist/` via `.tools/verify-site.mjs` (`D:`-only cache isolation).

## 1. HTTP & Asset Verification (`31` Endpoints + 404 Check)
- All `22` bilingual routes (`/`, `/ar`, `/about`, `/ar/about`, `/projects`, `/ar/projects`, all `8` project detail EN/AR pages, `/research`, `/ar/research`, `/books`, `/ar/books`, `/experience`, `/ar/experience`, `/contact`, `/ar/contact`) + `/favicon.svg`, `/robots.txt`, `/sitemap-index.xml`, `/og-card.jpg`, `/og-projects.jpg`, `/og-research.jpg`, `/og-books.jpg`, `/images/niyazi-portrait.webp`: **HTTP `200`**.
- Unmatched route (`/nonexistent-test-404`): **HTTP `404`**.

## 2. Multi-Viewport Matrix (`52` Total Viewport × Route Audits)
- `desktop-1440` (`1440×900`): All `22` routes
- `laptop-1024` (`1024×768`): `8` routes (`/`, `/ar`, `/projects`, `/ar/projects`, `/research`, `/ar/research`, `/books`, `/ar/books`)
- `tablet-768` (`768×1024`): `6` routes (`/`, `/ar`, `/projects`, `/ar/projects`, `/about`, `/ar/about`)
- `mobile-390` (`390×844`): `12` routes (`/`, `/ar`, `/projects`, `/ar/projects`, `/books`, `/ar/books`, `/research`, `/ar/research`, `/experience`, `/ar/experience`, `/contact`, `/ar/contact`)
- `mobile-360` (`360×800`): `4` routes (`/`, `/ar`, `/books`, `/projects/bimevox-solid-electrolytes`)

Every single one of the `52` runs recorded:
- `overflowX`: `0` (zero horizontal scrollbars)
- `clippedHeader`: `[]` (no clipped links or buttons at any width including `360px`)
- `wrappedNavItems`: `[]` (7-link desktop navbar remains single-line down to `980px`+)
- `noBreakRects`: protected surnames (`Al-Areqi` / `العريقي`) remain on `1` client rect (`no line break split`)
- `stuckInvisible`: `[]` (`100%` of scrolled sections settle to `opacity: 1`)
- `imgsBroken`: `0`
- `consoleErrors` / `pageErrors` / `failedRequests`: `0`

## 3. Verified Interactive Workflows & Accessibility
- **Dark Synchrotron `MolecularStage`:** Switched across all `5` models ending on `polymers` (`05/05`), paused & resumed rotation, switched `Explore` -> `Explain` mode (`motionPressed: "true"` auto-stabilized rotation & rendered collision-resolved bilingual callouts).
- **`What I investigate` (`HomeInvestigationBand`):** Selected `defects` pillar (`aria-pressed="true"`, active detail panel synced).
- **Connected `Research Map` (`/projects` & `/ar/projects`):** Switched pathway tabs (`photocatalysis` `aria-selected="true"`, synchronized active row & verified linked publications).
- **`Books, Reference Translations & Lab Manuals` (`/books` & `/ar/books`):** Verified format cross-filters across all `13` editions (`All: 13`, `Textbooks: 8`, `Translations: 1`, `Manuals: 4`).
- **Publications Deep-Link & Filter Engine (`/research` & `/ar/research`):**
  - Pre-filtering via URL `/research?pillar=electrolytes` displayed `35` matching articles.
  - Arabic filter counts: `all (77)`, `electrolytes (35)`, `photocatalysis (13)`, `bioanalytical (12)`, `polymers (17)`, `doi (48)`, `accepted (2)` + empty query reset back to `77`.
  - BibTeX copy updated visible feedback + screen-reader live region (`"Copied to clipboard"`).
  - `BackToTop` became visible on scroll and scrolled smoothly to `scrollY: 0`.
- **Academic Office (`/contact`):** Copy-to-clipboard buttons updated `aria-live` confirmation (`"Copied to clipboard: niyazi75.alareqi@taiz.edu.ye"`).
- **Mobile Drawer (`390px` RTL):** Toggled `aria-expanded` `true -> false` cleanly on `Escape`.
- **Reduced Motion & Print Stylesheet:**
  - `prefers-reduced-motion: reduce`: `hasMotionClass: false`, `motionBtnHidden: true`, `h1Opacity: 1`.
  - `@media print` on `/experience`: `headerDisplay: "none"`, `bodyBg: "rgb(255, 255, 255)"`.
