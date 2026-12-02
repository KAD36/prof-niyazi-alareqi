# Technical Decision Record — Prof. Niyazi A. S. Al-Areqi Academic Portfolio

**Date:** 2026-12-02  
**Framework:** `astro@6.4.8` (`output: 'static'`)  
**Verified Local Runtime:** `Node v22.14.0`, `npm 11.1.0` (`D:` drive only)

---

## 1. Required Capabilities

- Public bilingual academic portfolio (`EN` default at `/`, `AR` RTL at `/ar`) for a Full Professor of Physical Chemistry.
- Structured academic data layers across `77` journal entries, `13` books/manuals, `40` conference proceedings, `4` research streams, teaching/supervision/peer-review tables, and chronological timeline (`2001`–`2026`).
- Real-time interactive 3D Canvas2D molecular/orbital stage (`MolecularStage.astro`) and interactive chemical/spectroscopic case diagrams (`ChemicalVisual.astro`).
- Client-side GSAP 3 choreography (`ScrollTrigger` + `Flip` bibliography filter + live search + Copy BibTeX) and Astro `<ClientRouter />` View Transitions (`data-astro-reload` on EN ⇄ AR swap).
- Offline-consistent self-hosted typography (`@fontsource` `.woff2`) for both browser rendering and Playwright `og-card.png` (`1200x630`) generation.
- Zero runtime backend, zero user login, zero database, zero client telemetry, zero external font/CDN requests.

---

## 2. Chosen Stack & Exact Verified Versions

| Package | Version | Role |
|---|---|---|
| `astro` | `6.4.8` | Static-first multi-page generator compatible with installed `Node v22.14.0` (avoiding `7.x` which requires `node >= 22.23.4`) |
| `@astrojs/sitemap` | `3.7.6` | Bilingual `en`/`ar` `sitemap-index.xml` generation (excluding `/404`) |
| `gsap` | `3.15.1` | Core + `ScrollTrigger` + `Flip` wrapped in lifecycle-clean `gsap.context()` |
| `@fontsource/fraunces` | `5.3.0` | Scholarly editorial serif display (`EN` headings, journal titles) |
| `@fontsource/ibm-plex-sans` | `5.3.0` | Technical scientific sans (`EN` body, tables, labels) |
| `@fontsource/alexandria` | `5.3.0` | Crisp geometric Arabic display (`AR` headings) |
| `@fontsource/ibm-plex-sans-arabic` | `5.3.0` | Authoritative Arabic academic prose & bibliography (`AR` body) |
| `@fontsource/jetbrains-mono` | `5.3.0` | Chemical formulas, DOIs, BibTeX snippets, tabular counters |
| `playwright` *(dev)* | `1.65.1` | Multi-viewport desktop/tablet/mobile EN+AR visual QA & automated `og-card.png` rendering (`PLAYWRIGHT_BROWSERS_PATH` locked on `D:`) |

---

## 3. Why This Is Sufficient & Rejected Alternatives

- **Why Astro Static (`6.4.8`) Wins Here:**
  - Every page is public academic documentation maintained cleanly via strongly typed bilingual TypeScript modules in `src/data/*.ts`.
  - Ships zero unnecessary React/Next.js framework JS overhead to academic readers while supporting full `<ClientRouter />` transitions, dynamic `[slug]` research lines, and bespoke Canvas2D/GSAP islands.
  - Produces a deterministic static `site/dist/` bundle deployable cleanly via GitHub -> Vercel with zero server runtime surface.
- **Rejected Alternatives:**
  1. *Next.js / React SSR App:* Unnecessary client hydration weight, runtime overhead, and complexity for a public CV/publications site; would only be warranted if user accounts, lab equipment booking, or private student portals were required.
  2. *Plain Hand-Written Multi-Page HTML:* Would require duplicating bilingual `<head>` SEO/hreflang/JSON-LD, header/footer nav, and 77-item publication markup across 14+ HTML files, increasing drift risk.
  3. *Astro `7.x`:* Incompatible with local `Node v22.14.0` (`>= 22.23.4` requirement).

---

## 4. Build, Output, Hosting & Maintenance Model

- **Local Dev / Build Commands (inside `D:\Prof-Chemistry-Portfolio\site`):**
  - `npm run dev` (local preview)
  - `npm run build` -> emits static assets to `D:\Prof-Chemistry-Portfolio\site\dist`
- **Verification Harness (`.tools/`):**
  - `.tools/make-og.mjs`: embeds `@fontsource/*.woff2` as Base64 data URIs into a `1200x630` template to render `site/public/og-card.png`.
  - `.tools/verify-site.mjs`: serves `site/dist/` over local `http.createServer` on `127.0.0.1` and verifies HTTP 200/404, zero console/page errors, zero horizontal overflow across `1440px`/`1024px`/`768px`/`390px`/`360px`, zero stuck `opacity: 0` nodes, RTL/LTR attributes, interactive track/filter/BibTeX actions, and `prefers-reduced-motion: reduce`.
- **Deployment Target (Phase 2 — only after user approves local preview):**
  - Push clean repo (`site/` + docs without `.cache/`, `node_modules/`, `dist/`, or raw private `source/*.pdf`) to the user's new **GitHub** repository and link directly to **Vercel** static hosting (or `vercel deploy --prod`) to guarantee intact binary transfer of `og-card.png` and zero SSO protection blocking public access.
- **Upgrade Trigger:** Only upgrade to an interactive backend/CMS if Prof. Niyazi later requires an authenticated lab portal, form submission database, or non-technical web CMS login.
- **Maintenance Owner:** Site files in `src/data/` (`site.ts`, `researchLines.ts`, `publications.ts`, `books.ts`, `experience.ts`, `teaching.ts`) allow adding new 2026+ papers or DOIs in seconds without touching templates.
