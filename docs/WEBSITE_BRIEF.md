# Website Brief — Prof. Niyazi A. S. Al-Areqi

## Status
- **Date:** 2026-12-02
- **Owner:** Prof. Niyazi A. S. Al-Areqi (represented by project owner)
- **State:** `design` (Stage A & Stage B complete; Stage C architecture/design specs prepared)
- **Facts:** Grounded 100% in `source/CV(E)_Niyazi Al-Areqi.pdf`, `source/CV(A)_Niyazi Al-Areqi.pdf`, and user confirmation of surname spelling ("نيازي").
- **Assumptions:** Public bilingual academic portfolio (`EN` default `/` + `AR` RTL `/ar`), static hosting on Vercel via GitHub after Phase 1 local approval.
- **Missing Decisions:** Portrait display permission, mobile phone & personal Gmail visibility, valid Google Scholar `?user=` URL, minor CV date reconciliations (tracked in `docs/OPEN_QUESTIONS.md`).

## Visitor and Action
- **Primary Visitors:**
  1. International chemistry researchers, journal editors, and conference committees evaluating collaborations, peer review credentials, or visiting fellowships.
  2. Prospective M.Sc. / Ph.D. chemistry students seeking thesis supervision in Physical Chemistry, Solid-State Ionics, Photocatalysis, or Analytical/DFT Chemistry.
  3. Academic leadership & accreditation reviewers inspecting books, curricula, laboratory management, and published outputs.
- **Trigger Situation:** Finding Prof. Niyazi via a published paper/DOI, JINR Dubna collaboration, Al-Saeed/Taiz University listing, or academic referral and wanting an organized, credible view of his research streams and credentials.
- **Desired Change:** Immediate comprehension of his specialized focus (Aurivillius oxide-ion conductors, visible-light photocatalysis, heavy-ion irradiation, DFT/electroanalytics), verified 25-year academic track record, and easy access to publications/books.
- **Primary Action:** Explore Research Lines & Publications (`DOI` links / copy BibTeX) or initiate academic correspondence via `/contact`.
- **Necessary Utility Actions:** EN ⇄ AR RTL language switch (`data-astro-reload`), interactive 3D molecular track switching, publication filtering + search, copy BibTeX.
- **Non-Fit Visitor:** Commercial e-commerce buyers or unrelated software-contract leads.

## Positioning and Offer
- **Promise:** A bilingual scholarly monograph and verified research index representing 25 years of Physical & Materials Chemistry scholarship across Taiz University, Aligarh Muslim University, Al-Saeed University, and JINR Dubna.
- **Offer / Next Step:** Read research line briefs, cite or download published works/textbooks, or write regarding M.Sc./Ph.D. supervision, peer review, or collaborative materials research.
- **Boundaries:** Zero fabricated citation metrics, zero unverified claims, no private personal data (home address, DOB, family details).

## Content and Pages
- **Required Pages (EN `/` + AR `/ar`):**
  1. `/` & `/ar` — Executive Academic Showcase (Hero + 3D `MolecularStage`, Research Lines, Verified Scholarly Footprint, Flagship Publications & Books Signal, Academic Correspondence CTA)
  2. `/about` & `/ar/about` — Academic Biography, Degrees, Promotion Pedigree, Lab & Computational Instrumentation, Memberships, Institutional Leadership
  3. `/projects` & `/ar/projects` + `/projects/[slug]` & `/ar/projects/[slug]` — 4 Signature Chemistry Research Lines with interactive chemical/spectroscopic diagrams (`ChemicalVisual`)
  4. `/research` & `/ar/research` — Filterable & Searchable Publications Archive (`GSAP Flip`, Copy BibTeX) + 13 Academic Books & Textbooks + Selected Conference Highlights
  5. `/experience` & `/ar/experience` — Scrubbed Chronological Academic Spine, Teaching & Curriculum Portfolio, Supervised & Examined Theses, Peer-Review Ledger, Academic Awards
  6. `/contact` & `/ar/contact` — Institutional Affiliations, Email, Verified Academic Profiles, Supervision & Collaboration Inquiry Guide
  7. `/404.html` + `sitemap-index.xml` + `robots.txt` + `/og-card.png` (`1200x630`) + `/favicon.svg`

## Brand and Experience
- **Brand Attributes:** Scholarly, Thermodynamic, Analytical, Luminous, Bilingual-Native.
- **Accessibility Requirements:** WCAG 2.2 AA+ contrast, full keyboard access across canvas track tabs/filters/BibTeX copy, `aria-live` status updates, `<bdi dir="ltr">` isolation for formulas/DOIs, full `prefers-reduced-motion: reduce` support.
