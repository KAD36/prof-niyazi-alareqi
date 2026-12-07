# Deployment & Handoff Record — Prof. Niyazi A. S. Al-Areqi Portfolio

## Live Production URLs
- **Primary Production URL:** https://prof-niyazi-alareqi.vercel.app
- **Project Alias:** https://prof-niyazi-alareqi-kad36s-projects.vercel.app
- **Branch Alias (`main`):** https://prof-niyazi-alareqi-git-main-kad36s-projects.vercel.app

## Infrastructure & Source Control
- **GitHub Repository:** https://github.com/KAD36/prof-niyazi-alareqi (branch `main`, production app commit `73fdfc2f4280b5dd8b3f8405beb00abd9be0b2a2`)
- **Vercel Team:** `kad36s-projects` (`team_3Wwv2vSiTUpMhf6pknRTVDNj`, account `kad36`)
- **Vercel Project:** `prof-niyazi-alareqi` (`prj_Jgh2oN6eAxqhMkIU4X3Dx0wqBoJ6`)
- **Vercel Deployment ID:** `dpl_2hXV2bYfGdndPNE7v3wa6jp22j9v` (`READY`, `target: production`, region `iad1`, `aliasError: null`)
- **Project Settings:**
  - `rootDirectory`: `site`
  - `framework`: `astro`
  - `nodeVersion`: `22.x`
  - `installCommand`: `npm install --no-audit --no-fund`
  - `buildCommand`: `npm run build` (runs `node scripts/generate-og.mjs && astro build`)
  - `outputDirectory`: `dist`

## Cloud Build & Live Verification Summary (Sovereign Monograph V4)
- **Production Build Output (`npm run build`):** Built `23` static pages (`22` bilingual EN/AR routes + `404.html`), `/robots.txt`, `/sitemap-index.xml`, and `4` generated Open Graph cards (`og-card.jpg`, `og-projects.jpg`, `og-research.jpg`, `og-books.jpg`).
- **Local Playwright QA Matrix (`.tools/verify-site.mjs`):** `52` viewport × route audits (`1440×900`, `1024×768`, `768×1024`, `390×844`, `360×800`) + `31` endpoint/asset checks passed with `0` horizontal overflow, `0` clipped header controls, `0` stuck invisible elements, `0` broken images, and `0` console/page/request errors (see [QA_REPORT.md](./QA_REPORT.md)).
- **HTTP Fetch Verification (`web_fetch_vercel_url`):** Verified HTTP `200 OK` on `/`, `/ar`, `/books`, `/ar/books`, `/projects`, `/contact`, `/robots.txt`, `/sitemap-index.xml`, and `/og-card.jpg`.
- **Live Browser Verification (Chromium via `browser` subagent against `https://prof-niyazi-alareqi.vercel.app`):**
  - `/` (`200 OK`, `0` console/failed-request errors, `/images/niyazi-portrait.webp` rendered cleanly, 5-system Dark Synchrotron `MolecularStage` `01 / 05`, `Explore` -> `Explain` toggle activated 3 structural callouts)
  - `/books` (`200 OK`, 13 catalogued works with category tabs `8 / 1 / 4` and language chips `AR 7 / EN 6`)
  - `/projects` (`200 OK`, interactive `Connected Research Map` pathway switching verified on Pathway 03)
  - `/ar` (`200 OK`, `<html dir="rtl" lang="ar">`, `0` console errors, `0` horizontal overflow at `1280×800` desktop and `390×844` mobile)
- **D:-Only Workspace Isolation (`D:\Prof-Chemistry-Portfolio\.tools\verify-d-only.ps1`):**
  - `D: Free = 34.13 GB` | `source`: `3.11 MB` | `docs`: `26.09 MB` | `site`: `146.04 MB` | `.cache`: `1,002.51 MB` | `.tools`: `0.04 MB` | `.agents`: `0.15 MB`
  - Local `site/.npmrc` stays on disk (`D:` cache/tmp enforcement) and is excluded from GitHub tracking via `.gitignore`.
