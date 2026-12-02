# Architecture & Motion Engineering Playbook (Lessons From `D:\Yousef-Portfolio`)

This document explains **how the reference portfolio in `D:\Yousef-Portfolio` was architected, styled, animated, tested, and deployed**, so the next agent saves hours of trial-and-error while delivering an **original visual identity worthy of a Chemistry Professor**.

*(You may inspect `D:\Yousef-Portfolio\site\src\` as read-only engineering inspiration on `D:`, but NEVER copy Yousef's copy, name, CV facts, contacts, or exact branding.)*

---

## 1. Proven Tech Stack & Exact Version Compatibility

Verified working on this machine (`Node v22.14.0`, `npm 11.1.0`):
- **Framework:** `astro@6.4.8` (`output: 'static'`) + `@astrojs/sitemap@3.7.6`
  - **CRITICAL WARNING:** Do **NOT** bump Astro blindly to `7.x` (`7.4.13` fails because it requires `node >= 22.23.4`). Stay on `astro@6.4.8` unless Node on `D:` is explicitly upgraded.
- **Animation Engine:** `gsap@3.15.1` (uses core + `ScrollTrigger` + `Flip`)
- **Typography:** Self-hosted `@fontsource/*` (`5.3.0`) packages imported cleanly in CSS/BaseLayout so the site makes **zero runtime requests to Google Fonts**, renders identically offline in Playwright, and embeds `.woff2` files cleanly as Base64 inside the Playwright `og-card.png` generator.
  - Pair tested cleanly for crisp EN + AR academic hierarchy:
    - Option A (Expressive Studio Editorial): `bricolage-grotesque` + `manrope` (Latin) + `alexandria` + `readex-pro` (Arabic) + `fira-mono` (DOIs/formulas/codes).
    - Option B (Classic Technical Monograph): `ibm-plex-sans` + `ibm-plex-sans-arabic` + `jetbrains-mono` (or pair a scholarly serif display like `@fontsource/fraunces` / `@fontsource/newsreader` for Latin if matching a chemistry journal aesthetic—verify Arabic pairing & contrast!).
- **Browser QA:** `playwright@1.65.1` (`devDependency`).

---

## 2. Clean Codebase Architecture (`src/`)

Replicate this ultra-clean modular pattern in `D:\Prof-Chemistry-Portfolio\site\src\`:

```text
src/
  pages/              # Thin 85-100 byte route wrappers calling views/* (English default)
    index.astro, about.astro, projects/index.astro, projects/[slug].astro, research.astro, experience.astro, contact.astro, 404.astro
  pages/ar/           # Mirrored thin route wrappers passing lang="ar"
  views/              # Full locale-aware page templates (HomeView.astro, ResearchView.astro, ...)
  layouts/            # BaseLayout.astro (lang, dir, canonical, hreflang, OG/Twitter, JSON-LD, ClientRouter, Header, Footer)
  components/         # MolecularStage.astro, SpatialCanvas.astro, ChemicalVisual.astro, StatusPill.astro, Header.astro, Footer.astro
  data/               # Strictly typed bilingual TS modules (site.ts, publications.ts, researchLines.ts, teaching.ts, experience.ts)
  styles/             # tokens.css, global.css, motion.css (zero bloated CSS framework needed!)
  scripts/            # motion.ts (GSAP context + ScrollTrigger + Flip lifecycle cleanly bound to astro:page-load)
```

### Key `astro.config.mjs` Settings
- `output: 'static'`, `trailingSlash: 'ignore'`
- `i18n: { locales: ['en', 'ar'], defaultLocale: 'en', routing: { prefixDefaultLocale: false } }`
- `sitemap({ filter: (page) => !page.endsWith('/404') && !page.endsWith('/404/'), i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } } })`
- **Language Switcher Rule:** Put `data-astro-reload` on the EN ⇄ AR toggle link in `Header.astro` so switching between `dir="ltr"` and `dir="rtl"` forces a full, crisp document direction swap and resets Canvas/GSAP coordinates cleanly without transition glitches.

---

## 3. Visual & Design Strategy — Elevate Beyond Generic Templates

### Visual Identity Rules *(SUPERSEDED BY `VISUAL_REBUILD_DIRECTIVE_V2.md`)*
**CRITICAL OVERRIDE:** Do **NOT** replicate `Yousef-Portfolio`'s dark cyber Hero grid, `2x2` Light/Dark checkerboard cards, `4`-column dark/light strip, or neon teal/cyan glowing dots! Follow **`VISUAL_REBUILD_DIRECTIVE_V2.md`** strictly (**Royal Academy Monograph & Physical Chemistry Atlas**: warm mineral vellum daylight Hero `#F8F6F1` + framed portrait plate + light-mode 3D crystallographic wireframe + sticky interactive research atlas + 13-book monograph archive).

---

## 4. Signature Kinetic Mechanics (Tailored to Daylight Academic Print)

Keep **lightweight GSAP 3 infrastructure** (`gsap.context()`, `ScrollTrigger`, `Flip`, RTL mirror guards, scroll safety net `flushVisibleSections()`), adapted cleanly to a calm scholarly print rhythm (NO glowing dark-space cyber webs!):

### A. Calm Daylight 3D Crystallographic Line-Art Canvas (`MolecularStage.astro`)
- Render a serene **light-mode interactive 3D wireframe lattice / crystal orbit** in Deep Prussian Cobalt (`#173B6B`) and graphite (`#2D3640`) vectors directly over warm alabaster (`#F8F6F1`), pairing cleanly beside Prof. Niyazi's framed portrait without stealing spotlight or turning the Hero into a sci-fi terminal.
- Include drag-to-rotate, keyboard track focus, `IntersectionObserver` pause, and crisp static projection under `prefers-reduced-motion: reduce`.

### B. Full-Bleed Ambient Cyber Grids REMOVED
- **Do NOT render distorted wireframes behind Hero text (`SpatialCanvas.astro` removed).** Clean negative space + crisp hairline horizontal rules carry archival clarity.

### C. GSAP 3 Choreography (`src/scripts/motion.ts`)
Wrap everything inside `gsap.context(...)` cleanly torn down on `astro:before-swap` via `cleanupMotionSystem()` and re-bound on `astro:page-load`:
1. **Whole-Word Hero Mask Unmask:** Wrap Hero display words in `<span class="word-mask"><span class="word-inner">...</span></span>` and animate `yPercent: 115 -> 0`, `rotateZ: isRtl ? -2 : 2 -> 0`, `duration: 0.78`, `stagger: 0.065`, `ease: 'expo.out'`, `clearProps: 'transform,opacity'`.
   - **ARABIC TYPOGRAPHY RULE:** NEVER split Arabic text letter-by-letter! Only wrap whole whitespace-separated words so Arabic script joining/ligatures stay 100% intact. Include `.hero-kinetic-in` CSS keyframe fallback so initial Hero paint never flashes blank before hydration.
2. **RTL-Aware Opposing 3D Split Slides:** `[data-gsap="split-slide-start"]` & `split-slide-end` (`x: isRtl ? slideOffset : -slideOffset`, `slideOffset = isMobile ? 38 : 72`, `rotateY: ±5deg`, `ScrollTrigger` `start: 'top 95%'`, `once: true`).
   - **CRITICAL ANTI-STALL SAFETY NET:** Implement a `flushVisibleSections()` check on scroll-bottom / load that clears any element whose bounding box is near viewport back to `opacity: 1; transform: none`, guaranteeing **zero elements get stuck at `opacity: 0`** during fast scrolling!
3. **Aperture Clip Expansion & Cascade Grids:** `[data-gsap="aperture-open"]` (`clipPath: 'inset(7% 4% round 22px)' -> 'inset(0% round 0px)'`) for dark monograph chapters; `[data-gsap="cascade-grid"]` staggering `[data-cascade-item]` (`0.075s`).
4. **Scrubbed Academic Timeline Spine:** `[data-gsap="spine-progress"]` (`scaleY: 0.06 -> 1`, `scrub: true`).
5. **Interactive `GSAP Flip` Research Filter:** On the Publications & Research Methodology views, animate DOM reflow smoothly with `Flip.getState(items)` -> toggle `.is-hidden` -> `Flip.from(state, { duration: 0.45, ease: 'expo.out', stagger: 0.025, fade: true })`.
6. **Precision Pointer Polish (Fine-Pointer Only):** Radial cursor spotlight `[data-tilt-card]::before` tracking `--spot-x` / `--spot-y` and subtle magnetic button pull `[data-magnetic]`, gated strictly behind `window.matchMedia('(hover: hover) and (pointer: fine)').matches`.
7. **Astro `<ClientRouter />` View Transitions:** Add named `transition:name` pairs between Research Index cards and Research Detail headings (`vtKineticOut` 200ms / `vtKineticIn` 300ms).

---

## 5. Quality, OG Image & Verification Automation (`.tools/`)

1. **Automated OG Card Generator (`.tools/make-og.mjs`):**
   - Load the project's `@fontsource/*/*.woff2` files as Base64 data URIs inside an offline HTML/CSS `1200x630` template and screenshot cleanly via local Playwright into `site/public/og-card.png`. Open the image via `read_file` to verify crisp typography, zero clipping, and balanced academic presentation!
2. **Full Static Verification Suite (`.tools/verify-site.mjs` pattern):**
   - Start a local Node `http.createServer` serving `site/dist/` on `127.0.0.1:0` (faster and far less flaky than daemonizing `astro preview`).
   - Test every EN & AR route across `1440x900`, `1024x768`, `768x1024`, `390x844`, `360x800`:
     - HTTP `200` on all pages & `/_astro/*` bundles, `404` on invalid route
     - `consoleErrors.length === 0`, `pageErrors.length === 0`, `failedRequests.length === 0`
     - `document.documentElement.scrollWidth <= window.innerWidth` (`0` horizontal overflow)
     - After scrolling full page, **zero content elements stuck at `opacity === '0'`**
     - Arabic pages confirm `lang === 'ar'` and `dir === 'rtl'`; English pages confirm `lang === 'en'` and `dir === 'ltr'`
     - Test interactive journeys (nav menu mobile toggle, `MolecularStage` tab switching, Publications `Flip` filtering, BibTeX copy button, `prefers-reduced-motion: reduce`)
     - Visually inspect captured screenshots directly!

---

## 6. Hard-Won GitHub & Vercel Deployment Lessons

1. **Best Deployment Path (Zero Binary Corruption):**
   - Always push the finalized clean `site/` (with updated production `site` URL in `astro.config.mjs`, `Allow: /` in `robots.txt`, and regenerated `og-card.png`) to the user's **GitHub repository**, then **connect that GitHub repo in Vercel** OR run `vercel deploy --prod`.
   - **WARNING ABOUT `vercel-plugin_vercel` MCP `upload_file`:** Do **NOT** pass binary `.png` images directly as raw UTF-8 strings or giant single JSON blobs into `upload_file`—we hit stream truncation/corruption on `og-card.png` (`27400` bytes corrupted past byte `9529`!). GitHub-linked deploy or `vercel deploy --prod` transfers raw binary bytes cleanly.
2. **Post-Deploy Live Production Audit Checklist:**
   - Test unauthenticated HTTP `200` across ALL EN & AR routes, `/favicon.svg`, `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`, and every `/_astro/*` CSS/JS asset.
   - Verify `/og-card.png` returns `200` with `image/png`, `1200x630`, and exact local SHA1 match!
   - Confirm `/nonexistent-test-404` returns `404`.
   - Verify `ssoProtection` / Deployment Protection does NOT block public academic visitors with a Vercel login wall!

---

## 7. Mandatory Originality & Visual Self-Critique Gate

1. **Zero Visual Cloning From `D:\Yousef-Portfolio`:**
   Use `src/scripts/motion.ts` CSS/GSAP safety ideas only — **NEVER** imitate Yousef's Hero layout, `SpatialCanvas`, `2x2` checkerboard cards, `ConceptualVisual` dark wave plots, or cyber-obsidian palette. Follow **`VISUAL_REBUILD_DIRECTIVE_V2.md`** strictly.
2. **Preserve `src/data/` 100% Intact:**
   Keep all verified CV, ORCID, CrossRef, book PDF, and portrait records untouched while completely rebuilding presentation views, components, and tokens.
3. **Mandatory Two-Pass Visual Verification:**
   - Capture desktop (`1440px`) and mobile (`390px`) PNGs across EN & AR via Playwright.
   - Open the screenshots yourself via `read_file` and compare explicitly against Yousef's layout: confirm **0%** structural cloning, **0%** AI-slop glow cards, and genuine Royal Academy academic stature.
