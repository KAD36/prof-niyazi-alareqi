# Design Decisions — Authentic Senior Academic Folio Edition

## 1. Authoritative University Typography & Restraint
- **Zero Synthetic AI Clichés:** Removed hexagon vector icons, HUD corner viewfinder ticks (`┌ ┐`), concentric radar target rings, repeating uppercase monospace eyebrows (`01`, `02`, `03`, `04`), numbered bordered SaaS cards, redundant `[Published]` pill badges on every paper, and dark promo KPI dashboards.
- **Daylight Paper Palette (`site/src/styles/tokens.css`):** Warm Archival Vellum (`#F8F6F1`), Crisp Folio Sheet (`#FFFFFF`), Recessed Editorial Block (`#EFECE4`), Prussian Cobalt (`#173B6B`), and Cupric Oxide (`#8F351A`) with `2px` architectural radii and `1px / 2px` structural rules.
- **Restrained Slate Sections:** Reserved `#132238` purely for the University Press 13-Books ruled index (`ResearchView#books-press`) and minimal closing footer (`Footer.astro`).

## 2. Authentic Faculty Homepage (`HomeView.astro`)
- **Identity First:** Opens directly with `Prof. Niyazi A. S. Al-Areqi` / `أ.د. نيازي عبد المولى سالم العريقي` as the `<h1>`, faculty rank, JINR Dubna and Al-Saeed appointments, clickable `ORCID` (`0000-0003-0269-4619`) and `Scopus` (`25225132400`) identifiers, rectangular studio portrait (`136px` framed cleanly in `1px solid #121820`), and crisp institutional strip (`Taiz University`, `FLNR / JINR Dubna`, `Al-Saeed University`, `77 Journal Articles · 13 Books · 40 Conf. Papers`).
- **3D Crystallography Schematic (`MolecularStage.astro`):** Drawn directly onto vellum paper with live rotatable crystal coordinates (`Bi₄V₂O₁₁₋δ`, `BiFeVOx·y / TiO₂`, `Bi₂VO₅.₅ (SHI)`, `Cefepime–HSA`), crystallographic orientation triad (`a`, `b`, `c`), and minimal underline system tabs + `Pause` text toggle.
- **Research Programs & Print Spread:** Clean numbered academic ledger (`I–IV`), followed by a two-column scholarly print spread (recent DOI-linked papers on white paper alongside the `#EFECE4` Textbooks & Verified Citations sidebar).

## 3. Quantitative Chemical Figures (`ChemicalVisual.astro`)
High-DPI daylight journal-style plots transitioning cleanly ONLY on experimental stage clicks (zero idle wobbling sine waves):
- **BIMEVOX:** `[Bi₂O₂]²⁺`–`γ-VO₄₋₆` sheet geometry + Nyquist AC impedance semicircle (`Z'` vs `-Z''`) comparing dashed undoped `α-Bi₄V₂O₁₁` reference against substituted BIMEVOX (`R_b+gb` + Warburg electrode tail).
- **Photocatalysis & Heavy-Ion Tracks:** Cylindrical `Bi₂VO₅.₅` SHI track core + Tauc optical bandgap `(αhν)²` vs `hν (eV)` extrapolation.
- **DFT & Bioinorganic:** Cefepime–HSA aromatic coordination ring + frontier `HOMO–LUMO` gap (`ΔE`).
- **Polymers & Pyrolysis:** Crosslinked polyolefin chain + DSC endothermic melt shift curve.
