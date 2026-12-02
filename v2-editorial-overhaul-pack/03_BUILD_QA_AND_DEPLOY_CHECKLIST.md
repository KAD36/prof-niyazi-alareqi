# Build Completion, Calm Press Motion & Playwright Verification Checklist

---

## 1. Calm University-Press Motion (`src/scripts/motion.ts` & `src/styles/motion.css`)

Differentiate the tactile animation feel completely from `Yousef-Portfolio`:
- **REMOVE completely:** `[data-tilt-card]` cursor radial glow lighting, bouncy `rotateZ ±2deg` hero shakes, aggressive `rotateY ±5deg` lateral flights, and dark `clipPath` portal openings.
- **USE INSTEAD (Calm Architectural Press Craft):**
  1. **Ink Rule Draw (`[data-motion="rule-draw"]`):** Clean `scaleX: 0 -> 1` (`transformOrigin: isRtl ? 'right' : 'left'`, `duration: 0.7`, `ease: 'power3.out'`) along section divider hairlines on scroll.
  2. **Clean Editorial Baseline Rise:** Hero display name words unmask cleanly vertically (`yPercent: 105 -> 0`, ZERO `rotateZ` wobble, ZERO splitting Arabic letters inside ligatures!).
  3. **Scrubbed Chronological Ink Rail (`ExperienceView`):** Clean `1px–2px` Cobalt indicator traveling smoothly down the academic year column (`2000–2026`).
  4. **Interactive `GSAP Flip` Filtering (`ResearchView`):** Smooth geometry transition across the 77-publication ledger + instant BibTeX copy confirmation (`aria-live`).
  5. **Strict Safety Net:** Keep `flushVisibleSections()` so fast scrolling never stalls any section at `opacity: 0`, and respect `prefers-reduced-motion: reduce` cleanly everywhere.

---

## 2. Clean Build & Refactor Integrity Check

1. Fix ALL remaining broken references from the paused mid-refactor (`HomeView.astro`, `AboutView.astro`, `ExperienceView.astro`, `ProjectsView.astro`, `ProjectDetailView.astro`, `ResearchView.astro`, `ContactView.astro`, `Footer.astro`):
   - Remove the stale import `SpatialCanvas` from `HomeView.astro`.
   - Remove every orphaned `band--dark`, `band--light`, `hero-canvas-band`, `grid-12`, `fact-band--dark` class left over from Pass 1 and replace with the clean `global.css` / `tokens.css` Vellum & Prussian system.
   - Run `npx astro check` (if installed) and `npm run build` inside `D:\Prof-Chemistry-Portfolio\site` with all `D:` env redirects active (`temp`, `npm_config_cache`, `PLAYWRIGHT_BROWSERS_PATH` pointing ONLY to `D:`).

---

## 3. Mandatory Playwright Verification & Visual Inspection Gate

Start a static Node server on `127.0.0.1` serving `D:\Prof-Chemistry-Portfolio\site\dist` and verify ALL routes (`/`, `/ar`, `/projects`, `/ar/projects`, all 4 research-line `[slug]` pages EN/AR, `/research`, `/ar/research`, `/experience`, `/ar/experience`, `/about`, `/ar/about`, `/contact`, `/ar/contact`):
1. `0` console errors, `0` pageErrors, `0` HTTP `>= 400` responses, `0` elements stuck at `opacity: 0`.
2. `0` horizontal overflow at `360px`, `390px`, `768px`, `1024px`, `1440px` in EN & AR.
3. Verify WCAG contrast (`>= 4.5:1` / `>= 7:1` body, no invisible ink on `#F8F6F1` or `#132238`), Arabic ligatures intact (`letter-spacing: 0`), `<bdi dir="ltr">` chemical subscripts readable (`Bi₄V₂O₁₁₋δ`), `Fraunces` + `Alexandria` + `IBM Plex Sans Arabic` webfonts computed!
4. Capture fresh screenshots in `D:\Prof-Chemistry-Portfolio\docs\screenshots-v2\` across Desktop (`1440px`) + Mobile (`390px`) EN & AR (Hero, Full Home, Research Ledger, Experience Spine, ChemicalVisual Plots, About, Contact) **AND open/inspect those PNG images via `read_file`!**
5. Regenerate `public/og-card.png` (`1200x630`) matching the new Daylight Archival Vellum + Prussian Cobalt identity (no dark teal Yousef look!) and inspect it via `read_file`.
6. Run `.tools\verify-d-only.ps1` and present the fresh local preview (`http://127.0.0.1:4321/`) to the user BEFORE any GitHub push or Vercel deployment.
