# Master Execution Brief — Chemistry Professor Academic Portfolio

**Target Workspace:** `D:\Prof-Chemistry-Portfolio`  
**Website Source:** `D:\Prof-Chemistry-Portfolio\site`  
**Read-Only Architectural Reference (DO NOT COPY PERSONAL DATA):** `D:\Yousef-Portfolio`  
**Mandatory Precedence:** Read this file + [`ARCHITECTURE_AND_MOTION_PLAYBOOK.md`](./ARCHITECTURE_AND_MOTION_PLAYBOOK.md) + [`SKILLS_AND_CHEMISTRY_IDEAS.md`](./SKILLS_AND_CHEMISTRY_IDEAS.md) before writing code.

---

## 0. Non-Negotiable Disk Rule — `D:` Drive Only

The `C:` drive is constrained and must **never** be polluted, inspected, or cleaned.

1. Keep 100% of code, npm packages, caches, temp files, Playwright browser binaries, screenshots, and docs under `D:\Prof-Chemistry-Portfolio`.
2. Never create, extract, download, delete, inspect, or run cleanup commands on `C:`.
3. Never use `npm install -g` or `setx`. Always redirect caches per PowerShell session:

```powershell
$Drive = Get-PSDrive -Name D -ErrorAction SilentlyContinue
if (-not $Drive) { throw 'Drive D: is unavailable. Stop immediately.' }
if ($Drive.Free -lt 5GB) { throw 'Less than 5 GB free on D:. Stop and report.' }

$Root = 'D:\Prof-Chemistry-Portfolio'
$Dirs = @(
  $Root, "$Root\source", "$Root\docs", "$Root\site", "$Root\.tools",
  "$Root\.cache\tmp", "$Root\.cache\npm", "$Root\.cache\playwright",
  "$Root\.cache\home", "$Root\.cache\userprofile",
  "$Root\.cache\appdata", "$Root\.cache\localappdata",
  "$Root\.cache\xdg-config", "$Root\.cache\xdg-data", "$Root\.cache\pip"
)
New-Item -ItemType Directory -Force -Path $Dirs | Out-Null

$env:HOME = "$Root\.cache\home"
$env:USERPROFILE = "$Root\.cache\userprofile"
$env:APPDATA = "$Root\.cache\appdata"
$env:LOCALAPPDATA = "$Root\.cache\localappdata"
$env:TEMP = "$Root\.cache\tmp"
$env:TMP = "$Root\.cache\tmp"
$env:TMPDIR = "$Root\.cache\tmp"
$env:XDG_CACHE_HOME = "$Root\.cache"
$env:XDG_CONFIG_HOME = "$Root\.cache\xdg-config"
$env:XDG_DATA_HOME = "$Root\.cache\xdg-data"
$env:npm_config_cache = "$Root\.cache\npm"
$env:PLAYWRIGHT_BROWSERS_PATH = "$Root\.cache\playwright"
$env:ASTRO_TELEMETRY_DISABLED = '1'
$env:PYTHONDONTWRITEBYTECODE = '1'
```

*(Shortcut note on Chromium binary: `D:\Yousef-Portfolio\.cache\playwright` already holds Chromium binaries on `D:`, or Playwright can install cleanly into `D:\Prof-Chemistry-Portfolio\.cache\playwright` — in either case NEVER install Playwright onto `C:`.)*

---

## 1. Critical First Verification — Professor Name & Facts

- **Name Ambiguity Alert:** In the original Arabic request, the Professor's surname appeared twice with different spellings: **"نيازي"** and **"نياوي"**.
- **Rule:** Before rendering the Hero title, metadata, `package.json` name, or GitHub/Vercel slug, verify the **exact official Arabic and English spelling** from the CV / papers uploaded in `source/` (or ask the user cleanly in 1 line if both files/inputs remain ambiguous).
- **Save uploaded files cleanly in `D:\Prof-Chemistry-Portfolio\source\`** without modifying originals.

---

## 2. Factual Integrity & Anti-Hallucination Policy (`docs/SOURCE_OF_TRUTH.md`)

An academic professor's credibility depends on 100% factual accuracy. **One invented citation, wrong journal, inflated metric, or unverified claim damages reputation.**

Before writing page copy, build `docs/SOURCE_OF_TRUTH.md` with three strict buckets:
- `CONFIRMED_FROM_SOURCE`: Facts directly supported by the Professor's CV, official institutional page, uploaded papers, or user message.
- `NEEDS_USER_CONFIRMATION`: Ambiguous dates, unconfirmed h-index/citation counts, portrait display permission, private vs public phone/email, unpublished manuscript status.
- `NOT_PROVIDED`: Anything absent from `source/` — leave out cleanly or track in `docs/OPEN_QUESTIONS.md`.

### Hard Academic Truth Rules
1. Never invent citation counts, h-index numbers, journal Impact Factors (Q1/IF claims), grant amounts, patent numbers, PhD/MSc supervision totals, testimonials, or collaborator names.
2. Separate manuscript states rigorously: `Published` | `Accepted` | `Under Review` | `Conference Presentation` | `Patent / Registered Work`.
3. Never search Google and blindly attribute another chemist's papers to the Professor. Cross-reference skills (`literature-search-openalex`, `literature-search-europepmc`, `pubmed-database`) may ONLY enrich metadata (exact DOI, volume, pages, co-authors) for publications **explicitly present in the Professor's own documents**.
4. Keep bilingual prose natural: write scholarly Arabic chemistry terminology natively (e.g., الكيمياء التحليلية/العضوية/الفيزيائية/التحفيز/الأطياف بحسب تخصصه الحقيقي) rather than stiff machine translation, and isolate Latin technical tokens, chemical formulas, DOIs, numbers, and years with `dir="ltr"` / `<bdi>` + `tabular-nums`.

---

## 3. Recommended Academic Portfolio Architecture (Tailor to Verified Content)

Use concise route responsibilities so the Home page acts as an executive academic showcase (not a wall of raw CV text):

1. **Home (`/`, `/ar`)** — Authoritative academic identity, interactive 3D Chemistry/Molecular Hero stage + ambient spatial field, verified research pillars/tracks, highlighted flagship papers or lab breakthroughs, scholarly milestones strip, clear pathways for collaborators/students.
2. **About & Academic Profile (`/about`, `/ar/about`)** — Academic biography, educational pedigree (B.Sc./M.Sc./Ph.D./Postdoc — exact institutions & years), research philosophy, editorial & society memberships, core experimental/computational instruments & methods.
3. **Research Lines / Labs (`/projects` or `/research-areas`, + dynamic detail views `[slug]`)** — Deep dives into 2–4 signature research streams or funded projects (problem, chemical methodology/spectroscopy/catalysis/computational modeling, real molecular schematics grounded in verified papers, collaborators, funding, outcomes).
4. **Publications (`/research` or `/publications`, `/ar/...`)** — Searchable / filterable scholarly catalog using smooth **GSAP `Flip`** transitions (filter by research theme, year, or publication type), showing status badge, journal/publisher, clickable DOI link, and one-click **Copy BibTeX / Citation** button.
5. **Teaching, Supervision & Honors (`/experience` or `/teaching`, `/ar/...`)** — Chronological academic career spine with scrubbed progress line, undergraduate/graduate courses taught, supervised M.Sc./Ph.D. theses (verified only), grants, patents, awards.
6. **Academic Contact & Prospective Group (`/contact`, `/ar/contact`)** — Institutional office details, verified academic links (`Google Scholar`, `ORCID`, `Scopus`, `ResearchGate` — **never guess URLs!**), research collaboration & PhD/MSc supervision inquiry guidance, optional downloadable approved CV PDF.
7. **Bilingual `/404.html` + Dynamic `sitemap-index.xml` + `robots.txt` + Custom SVG Favicon + Verified `1200x630` `og-card.png`.**

*Note:* If any category (e.g., Patents or Supervised Theses) has zero verified evidence yet, merge cleanly or withhold empty sections until data arrives—never render dummy "Coming Soon" placeholder cards.

---

## 4. Two-Phase Execution Workflow

### Phase 1 — Local Build, Art Direction & Full Playwright QA
1. **Stage A (Preflight):** Run D:-only environment setup (`§0`), inspect `source/` files, record `docs/DISK_USAGE.md`.
2. **Stage B (Evidence Ledger):** Parse all `source/` PDFs/DOCX/MD, create `docs/SOURCE_OF_TRUTH.md`, `docs/CONTENT_AUDIT.md`, `docs/OPEN_QUESTIONS.md`. Ask the user ONLY for high-impact ambiguities (such as `نيازي` vs `نياوي` spelling if still unclear).
3. **Stage C (Design Thesis & Visual System):** Load `junyi-personal-website` + `frontend-design`. Choose the simplest high-speed stack (**Astro `6.4.8` static + `gsap@3.15.1` + `@astrojs/sitemap@3.7.6` + self-hosted `@fontsource`**, see Playbook), design an **original academic chemistry palette & molecular centerpiece** (NOT copying Yousef's brand identity verbatim!), write `docs/TECHNICAL_DECISION.md`, `docs/DESIGN_DECISIONS.md`, and `docs/MOTION_SYSTEM.md`.
4. **Stage D (Implementation):** Build bilingual `/` and `/ar` routes, interactive Canvas 3D molecular stage, GSAP scroll/Flip choreography, accessible contrast & RTL hygiene, and local `og-card.png` generator.
5. **Stage E (Live Headless QA via Playwright):** Run static HTTP server on built `dist/` (`127.0.0.1`), capture and visually inspect desktop (`1440px`), laptop (`1024px`), tablet (`768px`), and mobile (`390px`, `360px`) screenshots in EN & AR, audit with `accessibility`, `web-design-guidelines`, and `seo`, verify zero console errors, zero horizontal overflow, zero stuck `opacity: 0` sections, exact `prefers-reduced-motion: reduce` behavior, and write `docs/QA_REPORT.md` + `docs/ACCESSIBILITY_REPORT.md`.
6. **Stage F (User Review & Sign-off):** Present local preview (`http://127.0.0.1:4321/` + `/ar`), screenshots, confirmed facts, and open questions list to the user before pushing anywhere.

### Phase 2 — GitHub & Vercel Production Launch (After User Approval)
1. Confirm exact production URL / domain (`https://<approved-slug>.vercel.app`), update `astro.config.mjs` (`site`) + `public/robots.txt` (`Allow: /` + `Sitemap: ...`), rebuild & regenerate `og-card.png` locally.
2. Push clean repo (`git init` + clean `.gitignore` so `.cache/`, `node_modules/`, `dist/`, raw private `source/*.pdf` stay untracked) to the user's new **GitHub repository**.
3. Deploy to **Vercel** (preferably linking the GitHub repository directly inside Vercel OR via `vercel deploy --prod` / verified Vercel MCP steps documented in [`ARCHITECTURE_AND_MOTION_PLAYBOOK.md`](./ARCHITECTURE_AND_MOTION_PLAYBOOK.md)).
4. Verify live unauthenticated `https://<live-domain>` across every EN/AR route, `/_astro/*` asset, `/robots.txt`, `/sitemap-index.xml`, `/og-card.png` exact byte/SHA1/1200x630 integrity, update `docs/PROJECT_HANDOFF.md`, and run `.tools\verify-d-only.ps1`.
