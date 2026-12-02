# Audit: Visual Cloning Evidence & Current Broken Refactor State

Inspecting `docs/screenshots/*.png` alongside `site/src/*` confirms BOTH why the previous output felt identical to `Yousef-Portfolio` and why the workspace is currently mid-refactor:

---

## 1. Visual Cloning Evidenced in `docs/screenshots/*.png`

Although color tokens shifted from sapphire `#7AA2FF` to teal `#35D6C8`, **Pass 1 reproduced `Yousef-Portfolio`'s entire page anatomy**:
- **Dark Cyber Hero Shell (`desktop-1440_home-en.png` / `desktop-1440_ar.png`):** Full-bleed dark `#070D12` background lattice + top navbar + rounded circular avatar beside H1 + stacked CTA buttons on one side + floating 3D dots above a `2x2` track-selector box + left-accented readout strip on the opposite side.
- **Alternating `2x2` Checkerboard Band (`desktop-1440_home-en_full.png` Band 2):** Four alternating light/dark/dark/light rounded cards with faint circular vector watermarks in the top-right corner—identical layout to `Yousef-Portfolio`'s project cards.
- **4-Column Pale Stats Strip (`Band 3`) -> Dark Split Sticky-Heading Ledger (`Band 4`) -> Light Closing Banner (`Band 5`) -> 3-Column Dark Footer:** Same exact vertical sequence and component spacing as `Yousef-Portfolio`.
- **Glowing Neon Dark Spine (`desktop-1440_experience.png`) & Dark Boxed Visual (`desktop-1440_chem-visual.png`):** Direct visual mirror of `Yousef-Portfolio/ExperienceView` and `ConceptualVisual`.

---

## 2. Current Torn State in `site/src/` (Stopped Mid-Conversion)

Half of `site/src/` was already converted toward a **Royal Academy Archival Vellum (`#F8F6F1` + `#173B6B`)** system before stopping, leaving **incompatible classes and broken imports** across the views:

| File | Current State | Action Needed |
|---|---|---|
| `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro` | Converted to `#f8f6f1` Vellum, `#173b6b` Cobalt, `#8f351a` Oxide, `#132238` Prussian Slate, `Fraunces` + `Alexandria` + `IBM Plex Sans`. | Keep this palette direction! Refine spacing & remove residual Yousef motion spotlight classes (`motion.css`). |
| `src/components/Header.astro` | Rewritten into a sharp editorial `.masthead-bar` (Clean monogram + hairline nav + language switch). | Finish pairing CSS inside `global.css` + check mobile `390px` fit. |
| `src/components/SpatialCanvas.astro` | **DELETED**, yet `HomeView.astro` line 3 STILL tries `import SpatialCanvas from '../components/SpatialCanvas.astro'`! | Remove import & rebuild `HomeView.astro` from scratch with the new original Archival Monograph layout. |
| `src/views/HomeView.astro`, `AboutView.astro`, `ExperienceView.astro`, `ProjectsView.astro`, `ProjectDetailView.astro`, `ResearchView.astro` | Still use deleted Pass-1 classes (`band--dark`, `band--light`, `band--first`, `hero-canvas-band`, `grid-12`, `fact-band--dark`). | Rebuild ALL views cleanly around the unified non-cloned Archival Monograph architecture below (`02_ORIGINAL_ACADEMY_DESIGN_AND_LAYOUT_SPEC.md`). |
| `src/components/MolecularStage.astro` | Half-updated CSS tokens, STILL wraps the 3D crystal canvas inside a bordered `.crystal-plate` header + 4 boxed sub-cards + preview panel. | Open `.crystal-plate` up on flat architectural vellum (`#F8F6F1`) without rounded SaaS chrome; keep interactive depth-sorted shaded 3D crystallography + drag/morph controls. |
| `src/scripts/motion.ts` & `src/styles/motion.css` | Still shares Yousef's `rotateZ ±2deg`, `rotateY ±5deg` split-slides, `aperture-open`, and card spotlight hover mechanics. | Replace with calm Print Press choreography (editorial clip reveals, SVG/hairline rule draws, GSAP Flip catalog filtering, zero glowing card spotlights). |

---

## 3. Data Assets to Preserve 100% Untouched

Do **NOT** regenerate or alter verified CV facts:
- `src/data/site.ts`, `src/data/publications.ts` (77 articles), `src/data/booksAndConferences.ts` (13 books + 40 proceedings), `src/data/researchLines.ts` (4 programs), `src/data/experience.ts`, `public/images/niyazi-portrait.png`, `docs/SOURCE_OF_TRUTH.md`.
