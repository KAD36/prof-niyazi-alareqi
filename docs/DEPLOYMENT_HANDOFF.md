# Deployment & Handoff Record — Prof. Niyazi A. S. Al-Areqi Portfolio

## Live Production URLs
- **Primary Production URL:** https://prof-niyazi-alareqi.vercel.app
- **Project Alias:** https://prof-niyazi-alareqi-kad36s-projects.vercel.app
- **Branch Alias (`main`):** https://prof-niyazi-alareqi-git-main-kad36s-projects.vercel.app

## Infrastructure & Source Control
- **GitHub Repository:** https://github.com/KAD36/prof-niyazi-alareqi (branch `main`, deployed commit `dd03a27be9f7d86940b1e17f3a02e358a9f47c3b`)
- **Vercel Team:** `kad36s-projects` (`team_3Wwv2vSiTUpMhf6pknRTVDNj`, account `kad36`)
- **Vercel Project:** `prof-niyazi-alareqi` (`prj_Jgh2oN6eAxqhMkIU4X3Dx0wqBoJ6`)
- **Vercel Deployment ID:** `dpl_4dgBJqMR944Hz21Tvjs6EnDJu9n5` (`READY`)
- **Project Settings:**
  - `rootDirectory`: `site`
  - `framework`: `astro`
  - `nodeVersion`: `22.x`
  - `installCommand`: `npm install --no-audit --no-fund`
  - `buildCommand`: `npm run build` (runs `node scripts/generate-og.mjs && astro build`)
  - `outputDirectory`: `dist`

## Cloud Build & Live Verification Summary
- **Vercel Build (`iad1`):** Installed `269` packages, generated `/vercel/path0/site/public/og-card.jpg` (`40,120` bytes via `sharp@0.34.5`), built `21` HTML routes + `/robots.txt` (`22` static targets) and `/sitemap-index.xml`.
- **HTTP Fetch Verification (`web_fetch_vercel_url`):** Verified HTTP `200 OK` on `/`, `/ar`, `/ar/research`, `/robots.txt`, and `/sitemap-index.xml`.
- **Live Browser Verification (Chromium via `browser` subagent):**
  - `/` (`200 OK`, `0` console/page errors, `/images/niyazi-portrait.webp` loaded cleanly with `naturalWidth > 0`, `MolecularStage` switching verified to `02 / 04` and `03 / 04`)
  - `/ar` (`200 OK`, `<html dir="rtl" lang="ar">`, `0` console errors)
  - `/ar/research` (`200 OK`, `77` articles rendered, `التحفيز الضوئي والمواد النووية` filter updated view to `13` articles)
  - `/og-card.jpg` (`200 OK`, `image/jpeg`, `800×420` rendered cleanly)
- **D:-Only Workspace Isolation (`D:\Prof-Chemistry-Portfolio\.tools\verify-d-only.ps1`):**
  - `source`: `3.11 MB` | `docs`: `9.17 MB` | `site`: `142.81 MB` | `.cache`: `999.89 MB` (`temp`: `0.08 MB`) | `.tools`: `0.04 MB` | `.agents`: `0.15 MB`
  - Local `site/.npmrc` stays on disk (`D:` cache/tmp enforcement) and is excluded from GitHub tracking via `.gitignore`.
