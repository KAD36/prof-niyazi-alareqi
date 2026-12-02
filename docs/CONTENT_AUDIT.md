# Content Audit & Bilingual Chemistry Terminology Plan

**Date:** 2026-12-02  
**Source Documents Audited:** `CV(E)_Niyazi Al-Areqi.pdf` (20 pp.) and `CV(A)_Niyazi Al-Areqi.pdf` (19 pp.)

---

## 1. Content Richness & Structural Diagnosis

The Professor's CV contains extraordinarily substantive evidence spanning **25 years (2001–2026)** across **3 countries/ecosystems** (Yemen — Taiz/Al-Saeed Universities; India — Aligarh Muslim University; Russia — JINR Dubna). However, presenting raw numbered CV lists would overwhelm academic visitors.

### Strategic Distillation Plan
1. **Home Page = Executive Scholarly Monograph (Not a Raw CV Dump):**
   - Hero identity + interactive 3D Chemistry Stage (`MolecularStage.astro`) across **4 real research tracks** grounded in his actual work.
   - Highlighted Research Streams (3–4 curated case studies linking chemistry fundamentals to real published papers).
   - Verified Metrics & Scholarly Signal Strip (`40` Scopus papers / `583` Google Scholar citations / `h-index 14` as of Sept 2026 CV; `13` Academic Books; `97` peer-review evaluations across `19` international & local venues; `4` distinctions) — every number cleanly footnoted to the CV source date.
   - Clear "Prospective Graduate Researchers & International Collaborators" CTA pathway.
2. **Deep-Dive Research Lines (`/projects/[slug]`):**
   - Turn his 4 major domains into true scientific monograph case studies with bespoke interactive molecular/spectroscopic diagrams (`ChemicalVisual.astro`):
     1. **`bimevox-solid-electrolytes`** — *Aurivillius BIMEVOX Oxide-Ion Conductors & IT-SOFC Electrolytes* (2008–2023, core Ph.D. & long-running materials program)
     2. **`photocatalysis-nuclear-tracks`** — *Visible-Light Photocatalysis, Mesoporous Vanadates & Swift Heavy Ion Tracks* (2013–2026, Taiz & JINR Dubna connection)
     3. **`dft-bioinorganic-analytical`** — *DFT Molecular Modeling, Biomolecular Drug Binding & Electroanalytical Chemistry* (2016–2026, *J. Mol. Struct.*, *J. Biomol. Struct. Dyn.*, *Food Sci. Nutr.*)
     4. **`polymers-industrial-remediation`** — *Polymer Waste Pyrolysis, Gamma-Radiation Stabilization & Industrial Catalysis* (2014–2026, sustainable foams, diesel-grade pyrolysis, corrosion inhibition)
3. **Full Filterable Catalogues (`/research`):**
   - **77** numbered journal publication records (all 76/77 CV entries structured cleanly with year, journal, status `Published`/`Accepted`, clickable DOI where verified, research-pillar tag, and one-click **Copy BibTeX** button).
   - **13** Academic Books & Manuals (grouped cleanly with direct links to `elib.gstu.by` and `alsaeeduni.edu.ye/en/images/pdf/Book*.pdf`).
   - **40** Conference Papers / Selected Proceedings highlights (distilled cleanly so workshops/training courses sit in `/experience` or `/about`, avoiding cluttering the research bibliography with Zoom training workshops!).

---

## 2. Privacy & Accuracy Hygiene Decisions

- **Exclude by Default from Public Web Pages:**
  - Date of Birth (`30.06.1975`), Marital Status (`Married — 3 daughters`), and Home Street Address (`Hawdh Al-Ashraf / Al-Kawthar, Taiz`). Keep institutional office address only.
  - Broken URLs (`scholar.google.com/citations? Niyazi...` and `taiz.academia.edu/Niyazi AlAreqi` with spaces) must NOT be rendered as dead anchors; use verified `orcid.org/0000-0003-0269-4619`, `researchgate.net/profile/Niyazi_Al-Areqi`, `taiz.academia.edu/NASAlAreqi`, and seek valid Scholar/Scopus URLs in `OPEN_QUESTIONS.md`.
- **Clean Typos Inherited From Raw CV Without Altering Meaning:**
  - Fix obvious typographical errors in prose/labels when rendering clean metadata (e.g., `"ACHEIVEMENTS"` -> `Achievements`, `"Foundamentals"` -> `Fundamentals`, `"Phemistry"` -> `Chemistry`, `"Plilip H. Rieger"` -> `Philip H. Rieger`, `"Comopsitionally"` -> `Compositionally`, `"4nd Student"` -> `4th Student`, `"Sutdents"` -> `Students`), while preserving exact published journal article titles verbatim where appropriate (and noting DOI verification where available).

---

## 3. Native Scholarly Arabic Chemistry & BiDi Rules

Avoid literal machine-translated Arabic. Use authentic Arabic academic chemistry terminology paired with strict `<bdi dir="ltr">` isolation for formulas, oxidation states, acronyms, and DOIs:

| English Scientific Term | Native Arabic Academic Rendering | BiDi Handling |
|---|---|---|
| Physical Chemistry (Materials Chemistry & Physics) | الكيمياء الفيزيائية (كيمياء وفيزياء المواد) | Pure RTL |
| Aurivillius-type Bismuth Vanadate (`Bi4V2O11-δ` / `BIMEVOX`) | فانادات البزموث ذات البنية الأوريفيليوسية الطبقية (`Bi4V2O11-δ`) | `<bdi dir="ltr" class="chem-formula">` for formulas |
| Solid Oxide Fuel Cells (`IT-SOFCs`) | خلايا الوقود الأكسيدية الصلبة متوسطة الحرارة (`IT-SOFCs`) | `<bdi dir="ltr">` |
| AC Impedance Spectroscopy | مطيافية المعاوقة الكهربائية المترددة (`AC Impedance`) | `<bdi dir="ltr">` |
| Ethylene Glycol–Citrate Sol-Gel Route | التخليق بطريقة المحلول الهلامي (السول–جل) بالإيثيلين جليكول والسترات | Clean RTL |
| Microwave-Assisted Calcination | التكليس المدعوم بالموجات الدقيقة (الميكروويف) | Clean RTL |
| Swift Heavy Ion-Induced Latent Tracks | المسارات الكامنة المستحثة بالأيونات الثقيلة السريعة (`SHI`) | `<bdi dir="ltr">` |
| Density Functional Theory (`DFT`) | حسابات نظرية دالة الكثافة (`DFT`) | `<bdi dir="ltr">` |
| Visible-Light Photocatalytic Degradation | التحلل التحفيزي الضوئي بالضوء المرئي | Clean RTL |
| Laboratory of Nuclear Reactions (`JINR`, Dubna) | مختبر التفاعلات النووية — المعهد المشترك للبحوث النووية (`JINR`)، دوبنا | `<bdi dir="ltr">` |
