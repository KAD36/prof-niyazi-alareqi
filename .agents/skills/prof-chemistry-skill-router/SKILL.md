---
name: prof-chemistry-skill-router
description: Routes substantive tasks for the Chemistry Professor academic portfolio website to the smallest suitable installed skill set. Use when planning, organizing evidence, designing visual/molecular UI, writing scholarly bilingual copy, debugging, testing with Playwright, auditing WCAG/SEO, or preparing GitHub and Vercel deployment.
---

# Chemistry Professor Portfolio Skill Router

## Purpose

Select the minimal set of relevant skills for each stage instead of loading every skill simultaneously. Never invent facts or assume unverified academic claims.

## Local Portfolio Skills (Already Installed in `.agents/skills/`)

| Task | Select | Avoid Overloading |
|---|---|---|
| Academic positioning, page structure, audience conversion paths (PhD applicants, collaborators, journals), technical stack evaluation | `junyi-personal-website` | Small isolated copy/CSS fixes |
| Visual identity, precision academic typography, color tokens, bespoke layouts, molecular 3D Canvas / SVG visuals | `frontend-design` | Pure fact verification |
| Live Chromium checks across mobile/tablet/desktop viewports, RTL checks, interactive filters, reduced-motion, screenshots | `playwright` | Text-only edits |
| Post-render UX/UI visual discipline critique | `web-design-guidelines` | Unrendered code drafts |
| Contrast ratios, focus indicators, semantic landmarks, screen reader labels, bidi/RTL isolation, `prefers-reduced-motion` | `accessibility` | Static content drafting |
| Canonical URLs, `hreflang`, ScholarlyArticle/Person JSON-LD, Open Graph tags, `sitemap.xml`, `robots.txt` | `seo` | Styling changes only |

## Optional Global Chemistry & Deployment Skills (Invoke Only When Needed)

If globally installed in Antigravity, use strictly under factual guardrails:

| Use Case | Candidate Skill | Mandatory Guardrail |
|---|---|---|
| Verify missing DOI, year, journal volume/pages, or abstract for papers **already listed by the Professor in `source/`** | `literature-search-openalex`, `literature-search-europepmc`, `pubmed-database` | **Never** import random same-name authors' papers. Confirm author affiliation/co-authors match. |
| Generate verified 2D/3D molecular SVG/Canvas geometry for **specific compounds/ligands the Professor actually studied** | `pubchem-database`, `chembl-database`, `rdkit-general`, `pdb-database` | Label visuals accurately (compound name + source paper) or explicitly mark decorative Hero orbitals as schematic geometry. |
| Final production push & Vercel setup after user confirms | `vercel-cli`, `deployments-cicd` | Never deploy before local Playwright QA passes and user explicitly creates/selects GitHub/Vercel target. |

## Strict Rules

1. **Fact Integrity:** Every publication, DOI, impact claim, grant, patent, award, student supervision count, and title must come from `source/` or explicit user confirmation in `docs/SOURCE_OF_TRUTH.md`.
2. **Disk Integrity:** Keep 100% of packages, caches, Playwright binaries, builds, and screenshots inside `D:\Prof-Chemistry-Portfolio\`. Never write to or inspect `C:`.
3. **Architecture Match:** If choosing Astro static-first (`astro@6.4.8` verified with local `Node v22.14.0`), do **not** apply React-only skills.
