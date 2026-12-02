# Visual & Architectural Overhaul Directive V2 — Zero Clone, Zero AI Clichés

**Target Workspace:** `D:\Prof-Chemistry-Portfolio`  
**Status:** Mandatory Override of Visual Layer (`site/src/styles/*`, `site/src/components/*`, `site/src/views/*`)  
**CRITICAL PRESERVATION RULE:** Keep **100% of verified facts and structured data** untouched (`src/data/site.ts`, `src/data/publications.ts`, `src/data/researchLines.ts`, `src/data/booksAndConferences.ts`, `src/data/experience.ts`, `public/images/niyazi-portrait.png`, `docs/SOURCE_OF_TRUTH.md`, all DOIs & book URLs). **Do NOT waste time re-scraping or editing facts.**

---

## 1. Visual Diagnosis From Inspected Screenshots (`docs/screenshots/*.png`)

The user paused execution after reviewing the rendered screenshots because the current design **is an unmistakable structural clone of `D:\Yousef-Portfolio`** with only teal swapped for blue and a few serif/avatar tweaks:

1. **Literal 1:1 Home Layout Clone:**
   - **Band 1 (Hero):** Dark canvas + distorted wireframe grid backdrop (`SpatialCanvas.astro`) -> Left copy (`h1` + 2 pills) -> Right `MolecularStage` (`01/04 Pause 3D` + floating glowing dots + `2x2` selector boxes + left-border bullet preview). Identical to Yousef's Hero except changing `#7AA2FF` to `#35D6C8`.
   - **Band 2 (`Core Chemistry Research Lines`):** Identical Light/Dark/Dark/Light `2x2` checkerboard cards with radial geometric corner watermark.
   - **Band 3 (`Verified Scholarly Footprint`):** Identical 4-column monospace metric bar.
   - **Band 4 (`Selected DOI Papers`):** Identical split dark obsidian block (sticky heading + stacked rows with amber year & cyan DOI).
   - **Band 5 (`Graduate Supervision`) + Footer:** Identical light callout band + 3-column dark footer.
2. **Awkward Hero Avatar Ring (`desktop-1440_home-en.png` & `mobile-390_ar.png`):** Shoving Prof. Niyazi's dignified official suit portrait into a tiny `44px` glowing neon circle beside a monospaced rank tag feels like a SaaS developer badge, whereas his portrait looks deeply authoritative when framed at editorial scale.
3. **Cyberpunk / AI-Slop Dark-Teal Signals Wrong for a Full Professor & JINR Senior Scientist:** Glowing teal spheres on pitch-black grid (`#070D12`), glowing amber dots, rounded `16px` SaaS pill boxes across `/research`, `/experience`, and `/projects/[slug]` (`ChemicalVisual.astro` literally copying Yousef's dark-box sine curve!) look synthetic and developer-oriented rather than prestigious academic scholarship (Max Planck / ETH Zurich / Oxford / Royal Society of Chemistry stature).

---

## 2. New Original Visual Direction: **Royal Academy Monograph & Physical Chemistry Atlas**

**Destroy the dark-cyber Hero, `2x2` checkerboards, neon cyan orbs, and rounded SaaS panels.** Build an **illuminated daylight scholarly monograph** that owes **0%** of its composition or mood to `D:\Yousef-Portfolio`:

### A. Inverted Palette — Archival Mineral Daylight First (Zero Neon Cyan/Black Cyber Theme)
Replace `site/src/styles/tokens.css` completely with crisp scientific print + institutional prestige:
- **Primary Daylight Surfaces:**
  - `--paper-bg`: `#F8F6F1` *(Warm Calcium Vellum / Mineral Archival Paper)*
  - `--paper-white`: `#FFFFFF` *(Pure Scientific Figure & Monograph Ledger Plate)*
  - `--paper-recessed`: `#EFECE4` *(Subtle Laminated Linen Tint — NO dark mud or mint!)*
  - `--rule-light`: `#D9D3C7` *(Crushed Limestone Hairline Rule)*
  - `--rule-strong`: `#121820` *(crisp 2px editorial rule)*
- **Typographic Inks (17:1+ Readability):**
  - `--ink-1`: `#11161C` *(Deep Archival Carbon Ink)*
  - `--ink-2`: `#2D3640` *(Clear Prose Slate)*
  - `--ink-muted`: `#55616D` *(Tabular Metadata & Captions)*
- **Academic Prestige Accents (Max 2 restrained scholarly pigments):**
  - Primary Accent — **Prussian Cobalt Ink:** `#173B6B` (hover `#0F294D`, soft tint `#EAF0F7`) — evokes classical inorganic vanadium/cobalt chemistry & Oxford academic press authority.
  - Secondary Accent — **Burnished Terracotta / Oxide Earth:** `#8F351A` (soft `#F7ECE8`) — subtle index numerals (`01..04`), section markers, active underline.
- **Restrained Single Dark Chapter (Academic Press / Evening Band ONLY — NOT the Hero!):**
  - `--press-bg`: `#132238` *(Deep Prussian Slate — crisp architectural navy slate, ZERO pitch-black `#070D12`, ZERO glowing cyan neon!)*
  - `--press-ink`: `#F6F4EF` | `--press-muted`: `#B7C4D4` | `--press-accent`: `#E2AE74` *(muted champagne gold for year numbers)*.

### B. Typography & Framing Discipline
- **English:** Crisp literary editorial Serif `@fontsource/fraunces` (weight `400–600`, tight display leading `1.04`, optical size) paired with `@fontsource/ibm-plex-sans` (`400–600`) and `JetBrains Mono` strictly for DOIs, formulas, and ISBN/numeric indices.
- **Arabic:** Dignified editorial Arabic **`@fontsource/alexandria`** (`500–700`, `letter-spacing: 0`) paired with **`@fontsource/ibm-plex-sans-arabic`** (`400–600`, `line-height: 1.85`). No weird italic fallbacks.
- **Architectural Sharpening (`border-radius: 2px` to `4px` max, buttons `2px` or `4px` architectural rectangles — NO `16px–20px` rounded bubbly cards or glowing pill buttons!):** Sharp corners + continuous horizontal 1px hairline rules feel unmistakably **human-edited print/institutional** and erase 90% of "AI SaaS generator" vibes instantly!

---

## 3. Complete Page & Component Architecture Rewrite (Zero Structural Overlap With Yousef's Site)

### 1. Header (`Header.astro`): Editorial Institutional Masthead
- Single clean paper masthead on `#F8F6F1` with bottom 1px hairline `#D9D3C7` — **no dark top bar, no glowing hexagon cyber logo!**
- Display clean typographic monogram mark (`Prof. N. Al-Areqi` / `أ.د. نيازي العريقي` with clean thin academic index subscript or subtle chemical symmetry lattice line `2px`), single-row horizontal text navigation with crisp bottom border active indicator, and clean compact `EN | العربية` switcher.

### 2. Home Page (`HomeView.astro`) — Brand New 5-Band Monograph Flow
1. **Band 1 — Illuminated Editorial Portrait & Interactive 3D Crystal Wireframe Hero (on `#F8F6F1` Daylight Vellum — NO Dark Cyber Hero!):**
   - **Leading Column (~56%):** Institutional masthead line (`FULL PROFESSOR OF PHYSICAL CHEMISTRY · TAIZ UNIVERSITY · JINR DUBNA`), commanding display `<h1>` (`Prof. Niyazi A. S. Al-Areqi`), concise scholarly synthesis paragraph, quiet rectangular architectural buttons (`Research Atlas` + `Full Publications`), AND a **compact horizontal typographic hairline strip of his 4 pillars (`01 Solid Electrolytes · 02 Photocatalysis · 03 DFT & Bioanalytics · 04 Polymers`)**.
     - **DELETE** the Hero `2x2` black box switcher grid!
     - **DELETE** the tiny 44px circular avatar bubble beside the name!
     - **DELETE** `SpatialCanvas.astro`'s distorted grid behind everything!
   - **Opposite Column (~44%) — Dignified Editorial Portrait Plate + Light-Mode Interactive 3D Crystallographic Line-Art Canvas:**
     - Centerpiece is **Prof. Niyazi's real portrait photo** presented generously inside an asymmetric **museum monograph frame** (`border: 1px solid #D9D3C7`, crisp `#FFFFFF` passe-partout mat padding, institutional archival caption below with verified affiliations & ORCID), partially overlapped or calmly accompanied behind/beside its corner by a **refined LIGHT-MODE interactive 3D Wireframe Crystal Projection** (*deep cobalt `#173B6B` & warm graphite hairline vectors plotting `Bi₄V₂O₁₁` Aurivillius layers / octahedral lattice vertices in slow serene 3D rotation on clean alabaster `#F8F6F1`* — ZERO black space background, ZERO glowing cyan/orange sci-fi balls, accessible quiet `Pause Rotation` text toggle!).
2. **Band 2 — Interactive Sticky Research Programs Atlas (REPLACES the `2x2` Checkerboard Bento Grid!):**
   - Clean `#FFFFFF` gallery chapter separated by a strong 2px `#121820` top rule.
   - Left sticky column (`01`..`04` vertical numbered ledger tabs with thin hairline borders) paired with an active **Scientific Program Dossier Panel** on the right displaying: full synthesis, core chemical systems (`Bi₄V₂O₁₁₋δ`, `TiO₂/Al₂O₃`, etc.), a clean **daylight architectural SVG figure plate (`FIG. 1.X` styled like an ACS/RSC journal diagram in Cobalt `#173B6B` & Terracotta `#8F351A` on crisp white)**, and link to its deep research dossier!
   - Clicking tabs triggers smooth horizontal/vertical GSAP cross-fade & hairline rule reveal (zero generic card hover bounce or dark slate bento tiles!).
3. **Band 3 — Published Textbooks & Peer-Reviewed Archive (`#132238` Deep Prussian Slate Single Evening Chapter — Replaces Cloned Split Obsidian Papers Block!):**
   - **Feature Prof. Niyazi's remarkable authorship of `13` published textbooks & lab manuals FIRST alongside his `77` peer-reviewed journal papers:**
     - Create an unmistakable **Printed Academic Monographs Grid / Typographic Book Covers** (clean editorial rectangular book cards styled with minimalist typographic spine band, title, publisher *GSTU Gomel* / *Al-Saeed Press*, year, direct PDF / handle links) paired with a crisp **ruled tabular index of 5 featured DOI papers** (with clean tabular DOI monospace links + direct button to `/research`).
4. **Band 4 — Verified Academic Appointments, JINR Dubna & Scholarly Credentials Grid:**
   - Replace Yousef's 4-column metric bar with a **Structured Two-Part Dossier Table**:
     - Left: Key Institutional Chairs (*Senior Research Scientist — JINR Dubna*, *Dean of SCSR — Al-Saeed*, *Director of Laboratories — Taiz Univ.*) & 4 Named Awards.
     - Right: Dated Bibliometric Record (`Google Scholar 583 · h-14 · i10-22`, `Scopus 40 docs · h-13`, `ResearchGate 815.1`, `19 Refereed Journals`) presented as an understated archival statistical ledger inside thin `#D9D3C7` rules (with exact `"per Sept 2026 CV"` verification caption).
5. **Band 5 — Graduate Supervision (`M.Sc. / Ph.D.`), Office Correspondence & Architectural Daylight Footer:**
   - Clean 2-column horizontal rule callout leading cleanly to `/contact`, followed by a quiet, crisp archival footer (`#F8F6F1` paper or understated Deep Slate `#132238` bottom masthead with clean typographic links — matching Oxford/ETH scholarly calm).

---

### 3. Inner Pages Anti-Clone Rewrite (`AboutView`, `ResearchView`, `ProjectDetailView`, `ExperienceView`, `ChemicalVisual`)
1. **`ChemicalVisual.astro` (DELETE Dark-Box Curve Plots!):**
   - Rewrite into crisp **Daylight Publication Figure Plates (`Fig. 1.1` – `Fig. 1.4`)** on `#FFFFFF` framed with thin `#D9D3C7` rule + corner Plate Label (`ACTA PHYS. CHEM. · FIG. 01`), drawing clean coordinate axes, Aurivillius `Bi₂O₂²⁺` / `VO₄` layered perovskite geometry, Nyquist semicircular impedance curves, JINR heavy-ion latent-track cylinders, and Cefepime-HSA binding energy bars in `#173B6B` Cobalt & `#8F351A` Terracotta — interactive hover/stage selection updates tabular annotations without looking like a neon cyberpunk box!
2. **`ProjectDetailView.astro`:** Light mineral vellum header + floating ruled index sidebar (`Methodology` / `Published Evidence` / `Plate Schematic`), zero dark obsidian full-bleed header wrapper!
3. **`ResearchView.astro`:** Delete the dark floating rectangular box card on `/research`; make featured recent 2026 articles editorial inset typographic highlights in Prussian Cobalt border rules above the interactive `GSAP Flip` searchable 77-paper tabular ledger + 13 Book Monograph cards!
4. **`ExperienceView.astro`:** Light museum archival spine (`#173B6B` Cobalt scrubbed vertical rail on `#FFFFFF`/`#F8F6F1` — NO glowing neon green line over black cards!) pairing Teaching Courses matrix cleanly alongside Peer Review 19-journal ledger and thesis supervision!
5. **`AboutView.astro`:** Dignified wide portrait masthead + multi-column narrative biography + clean instrumentation & affiliations ledger without identical pill border boxes.

---

## 4. Verification & Anti-Clone Proof Standard

1. Rebuild `site/dist` cleanly inside `D:\Prof-Chemistry-Portfolio` (`$env:TEMP`, `$env:npm_config_cache`, `$env:PLAYWRIGHT_BROWSERS_PATH` strictly on `D:`).
2. Regenerate `site/public/og-card.png` (`1200x630`) matching the **new Daylight Vellum + Prussian Cobalt Atlas palette** (NOT dark obsidian/teal!).
3. Re-run `.tools/verify-site.mjs` across EN & AR (`1440px`, `1024px`, `768px`, `390px`, `360px`), testing zero overflow, zero `opacity: 0` stalled elements, `preferences-reduced-motion`, GSAP `Flip` filter, interactive crystal canvas & diagram stages, and `0` console errors.
4. **Open ALL new screenshots via `read_file` and verify objectively:**
   - Placed next to `D:\Yousef-Portfolio` screenshots, does it share **zero Hero structure, zero color palette, zero bento checkerboard, zero card styling, zero cyber grid, and zero AI-slop tropes**?
   - Does it immediately command the visual prestige of a **Senior Full Professor & JINR Dubna Materials Chemist**?
   Only when YES -> present final local preview and await user sign-off before GitHub + Vercel!
