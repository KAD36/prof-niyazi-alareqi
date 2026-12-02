# Original Art Direction & Non-Cloned Layout Spec: Archival Physical Chemistry Folio

Design rule #1: **Do NOT look back at `D:\Yousef-Portfolio` for layout or style.** Everything here must feel like an authoritative **University Press Monograph & Physical Chemistry Atlas**—predominantly crisp daylight paper (`#F8F6F1` & `#FFFFFF`), architectural rules, editorial serif/Arabic authority (`Fraunces` + `Alexandria`), genuine quantitative/spectroscopic plots, and calm scholarly poise.

---

## 1. Visual Polarity Inversion (Completely Opposite From `Yousef-Portfolio`)

- **Primary Daylight Surface (`#F8F6F1` Archival Vellum / `#FFFFFF` Folio Sheet):** Drives the Masthead Header, Hero, Research Programs Ledger, Publications Archive, Teaching Matrix, and Academic Profile (~80% of total reading area).
- **Two Restrained Pigments (`src/styles/tokens.css`):**
  - **Prussian Cobalt `#173B6B`** (primary institutional ink, active filter controls, crystal polyhedron wireframe)
  - **Cupric Oxide `#8F351A`** (restrained callouts, ion-vacancy sites, key accents)
- **Single Prussian Press Evening Band (`#132238` / Gold Foil `#E2AE74`):** Reserved exclusively for authored books / landmark monograph highlights (never for mirroring a cyber dark hero).
- **Zero SaaS Card Borders / Rounded Bubble Avatars:** Use **1px architectural hairline rules (`#D9D3C7`) and 2px strong black chapter rules (`#121820`)** instead of rounded rectangle cards with glowing corner shadows.

---

## 2. Completely New Homepage Structure (`HomeView.astro`)

Replace Yousef's Hero + `2x2` checkerboard + KPI bar + dark split + CTA banner with an **Editorial Broadsheet Architecture**:

### Section 1 — Broadsheet Masthead Hero (Daylight `#F8F6F1`, ZERO Dark Wallpaper!)
- Top subtle metadata strip bordered top & bottom (`1px solid #D9D3C7`): *Physical & Materials Chemistry · Faculty of Applied Science, Taiz Univ. · JINR Dubna*.
- **Main Hero Asymmetric Split:**
  - **Editorial Column (Leading ~56%):**
    - Sharp framed rectangular studio portrait (`width: 112px; height: 136px; border-radius: 2px; border: 1px solid #121820`, subtle editorial crop of `/images/niyazi-portrait.png`) aligned next to Name + Full Professor Rank + key institutions — **NO tiny circular headshot bubble**.
    - Oversized authoritative H1 (`Fraunces` / `Alexandria`) cleanly separated across bold editorial scale + tight 2-line research thesis + crisp primary dark ink CTA (`Explore 77 Publications`) + hairline secondary link (`Research Dossiers ->`).
  - **Borderless Daylight 3D Crystal Figure (`MolecularStage.astro`, ~44%):**
    - Drawn **directly onto warm Archival Vellum `#F8F6F1`** with zero dark backdrop box, zero 4 boxed sub-cards hanging beneath it, and zero bulky borders!
    - Render crisp architectural blueprint ticks + light-mode depth-shaded 3D crystal polyhedra & orbital shells (Deep Cobalt spheres `#173B6B`, Burnished Copper oxide sites `#8F351A`, hairline spatial axes, subtle grid coordinate marks `FIG. 1A–1D`).
    - Four hairline index tabs along the bottom hairline (`01 BIMEVOX`, `02 Photocatalysis`, `03 Heavy-Ion Tracks`, `04 DFT Modeling`) + calm Pause button.

### Section 2 — Indexed Research Monograph Ledger (Replaces `2x2` Checkerboard Cards!)
- **Layout:** Clean full-width **Numbered Ruled Table / Ledger (`border-top: 2px solid #121820`)** displaying the 4 Research Lines as dignified scholarly entries separated by `1px` dividers (`01` .. `04`):
  - Columns on desktop: `[Roman Index I–IV + FormulaBi₄V₂O₁₁₋δ] | [Research Program Title & Concise Scientific Scope] | [Timespan & Key Journals/Techniques] | [Open Dossier ->]`
  - Hovering/focusing a row subtly tints the row (`#EFECE4`) and draws a `2px` Copper Oxide rule along the start edge—**zero dark-light alternating card checkerboards!**

### Section 3 — Two-Column Broadsheet Split: Selected Papers + Authored Books Press Band
- **Left `60%` (`#FFFFFF` Paper Sheet with Crisp Border Rule):** *"Selected Peer-Reviewed Publications (2022–2026)"* formatted as a tight tabular journal index (`Year | Title & Authors | Journal & Clickable DOI`).
- **Right `38%` (`#132238` Deep Prussian Bound Dossier Box — Sharp `2px` radius):** *"Scholarly Record & Books Press"*:
  - Presents Prof. Niyazi's `77` Journal Articles, `13` Authored Textbooks/Manuals (highlighting Rieger's Electrochemistry translation & GSTU monographs), `40` Conference Papers, `19` Refereed Venues, and verified citation footprint (`583` Google Scholar / `40` Scopus articles / `815.1` RG — explicitly dated September 2026) beside compact ORCID / Scopus / Google Scholar / WoS buttons.

### Section 4 — Supervision & Inquiry Folio Dispatch (Quiet Architectural Closer)
- Clean horizontal ink-ruled bar inviting graduate thesis supervision (M.Sc./Ph.D.), visiting research collaboration, and journal peer review with direct verified email (`niyazi75.alareqi@taiz.edu.ye`) and link to `/contact` + `/experience`, flowing seamlessly into a disciplined Prussian Slate Colophon Footer (`Footer.astro`).

---

## 3. Rebuilding Inner Pages & Genuine Scientific Plots

1. **`ChemicalVisual.astro` (Research Detail Interactive Scientific Plates):**
   - Style as genuine **Daylight Journal Figures on `#FFFFFF` / `#F8F6F1` Paper** (NOT black dark boxes with dotted neon dots!):
     - *BIMEVOX:* Interactive **Nyquist AC Impedance Semicircle Plot (`Z' vs -Z''`) + α/β/γ Polyhedral Distortion Diagram** switching stages smoothly on Canvas!
     - *Photocatalysis & Nuclear Tracks:* Interactive **Visible-Light Bandgap Excitation & Tauc Plot Curve + Cylindrical Heavy-Ion Latent Track Cross-Section**!
     - *DFT & Bioanalytical:* Interactive **HOMO–LUMO Energy Level Gap Diagram & Cefepime–HSA Binding Coordination Schematic**!
     - *Polymers & Corrosion:* Interactive **DSC/DTA Thermal Stabilization Curve & γ-Irradiation Degradation Barrier**!
2. **`ExperienceView.astro` (Daylight Academic Spine — Zero Neon Rail!):**
   - Left column (`28%`): Bold chronological year markers (`2026`, `2023`, `2022`, `2017`, `2010`, `2007`, `2000`) connected by a sharp `2px` Prussian Cobalt printed vertical axis (scrubbed smoothly on scroll).
   - Right column (`72%`): Appointments, Degrees, `11` UG + `4` PG Course Catalog Table (clean multi-column printed syllabus table!), Thesis Supervision, `19`-Venue Editorial Refereeing Ledger, and `4` Academic Awards.
3. **`ResearchView.astro` (77-Article Scholarly Archive & 13 Books Folio):**
   - Sticky filter toolbar + search + theme tabs powered smoothly by **`GSAP Flip`** over a dense, ultra-legible **white ruled archival table/list** (Year, StatusPill, Title, Authors, Venue, Clickable DOI, One-Click `Copy BibTeX` button). Keep **ONE** `#132238` Deep Prussian Books Press band for the 13 Textbooks & Lab Manuals.
4. **`ProjectsView.astro`, `AboutView.astro`, `ContactView.astro`:**
   - All unified in Daylight Vellum (`#F8F6F1`/`#FFFFFF`), clean typographic tables (`Instrumentation`, `Languages`, `Verified Scholarly IDs`), square framed portrait (`border-radius: 2px`), zero leftover `band--dark` Hero openers!
