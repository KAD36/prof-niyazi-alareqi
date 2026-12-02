# Skills Map & Chemistry Academic Showcase Ideas

---

## 1. Local Skills Already Installed in `D:\Prof-Chemistry-Portfolio\.agents\skills\`

No internet installation is needed for core portfolio work—these 7 skills are already in `.agents/skills/`:

1. **`prof-chemistry-skill-router`** — Custom router for this workspace; consult first to pick 1 (at most 2) skills per task.
2. **`junyi-personal-website`** — Positioning, scholarly audience journeys (PhD applicants, journal reviewers, collaborators), technical stack decisions, pre-deploy audit.
3. **`frontend-design`** — Visual direction, precision typography, bespoke color tokens, non-generic layouts, custom SVG/Canvas UI craft.
4. **`playwright`** — Multi-viewport Chromium automation, responsive visual screenshots, interaction & RTL testing.
5. **`web-design-guidelines`** — Post-render UX/UI critique against visual hierarchy, spacing, alignment, and polish standards.
6. **`accessibility`** — WCAG AA/AAA contrast audits, keyboard navigation, ARIA states on 3D canvas tabs/filters, bidi `<bdi dir="ltr">` isolation, `prefers-reduced-motion: reduce`.
7. **`seo`** — Canonical URLs, `hreflang="en|ar|x-default"`, `Person` / `ProfilePage` / `ScholarlyArticle` JSON-LD schemas, Open Graph `1200x630` previews, sitemaps, `robots.txt`.

---

## 2. Global Antigravity Chemistry & Scientific Skills (Use Selectively & Strictly Grounded)

Depending on what files the Professor uploads into `source/`, Antigravity's built-in chemistry & literature plugins can amplify accuracy and visual craft **without inventing a single claim**:

| Scenario | Recommended Global Skill | Strict Guardrail |
|---|---|---|
| **Incomplete citations in CV** (missing DOI, volume, issue, page numbers, exact title/co-author spelling for papers he listed) | `literature-search-openalex`, `literature-search-europepmc`, `pubmed-database` | Look up **only** exact titles/DOIs supplied by the Professor. Verify institutional affiliation & co-authors before adding metadata. |
| **Molecular structures tied to his real research** (e.g., catalysts, ligands, MOFs, organic scaffolds, polymers, drugs he synthesized/studied) | `pubchem-database`, `chembl-database`, `rdkit-general`, `pdb-database` | Can generate ultra-clean ACS-1996 SVG chemical structures or 3D coordinates rendered neatly beside his real research summaries—always caption with compound/paper attribution! |
| **Interactive 3D biomolecular viewer check** (only if his research centers on protein-ligand binding / `.pdb` / `.mmcif` structures) | `biomolecular-structure-viewer` | Use real experimental PDB IDs/structures from his publications only. |
| **Production Vercel Launch (Phase 2)** | `vercel-cli`, `deployments-cicd` | Only after user confirms local preview + GitHub repo creation. |

*(Never load or run `react-best-practices` on an Astro static codebase.)*

---

## 3. High-Impact Features That Make a Chemistry Professor's Portfolio Truly Stand Out ("يرفع الراس")

Adopt **only** the modules backed by verified evidence from `source/`:

1. **Interactive 3D Molecular & Orbital Hero Stage (`MolecularStage.astro`)**:
   - Borderless real-time 3D Canvas2D structure that morphs smoothly between the Professor's real chemistry subfields (e.g., *Catalytic Site / Coordination Geometry*, *Aromatic Resonance Lattice*, *Crystal Symmetry Cell*, *Spectroscopic Waveform*) with tactile pointer drag, hover tooltips/labels, keyboard controls, and calm static fallback under `prefers-reduced-motion`.
2. **Living Research Taxonomy + `GSAP Flip` Publications Archive**:
   - Instant client-side filtering by **Research Area / Year / Article Type / Indexing** with smooth `Flip` geometry transitions.
   - Each citation row features crisp status badge, **DOI external pill**, optional PDF/preprint link (if open-access or supplied), and a one-click **Copy BibTeX** button (`aria-live` localized feedback in EN & AR!).
3. **Research Line Deep-Dive Pages (Case Studies Instead of Dry Bullet Lists)**:
   - Dedicate clean editorial pages (`/projects/<research-slug>`) to his 2–3 flagship research programs: *Scientific Question*, *Synthetic / Analytical / Computational Strategy*, *Key Molecules or Apparatus Diagrams* (generated accurately from `rdkit-general` or bespoke technical SVG schematics), *Published Outcomes & Grant/Student Impact*.
4. **"Join Our Research Group" Clear Academic Pathway**:
   - Prospective PhD/MSc students and visiting researchers often visit a Professor's site first. Provide a crisp bilingual callout explaining what backgrounds fit his lab, key research topics, and how to email an academic inquiry cleanly.
5. **Chronological Academic Spine (`ExperienceView`)**:
   - Vertical scrubbed GSAP timeline connecting Education (Ph.D./Postdoc), Faculty Ranks (Assistant -> Associate -> Full Professor), Visiting Professorships, Grants, Patents, Editorial Boards, and Academic Awards.
6. **True Bilingual Precision Chemistry Arabic (`/ar`)**:
   - Many Arabic academic sites suffer from awkward translated English headings. Write native scholarly Arabic terminology paired with exact English chemical names/formulas/DOIs cleanly isolated via `dir="ltr"` `<bdi>` blocks so equations, IUPAC names, oxidation states, and reaction yields never scramble right-to-left!
