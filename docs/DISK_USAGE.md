# Workspace Disk & D:-Only Isolation Verification

Verified by `D:\Prof-Chemistry-Portfolio\.tools\verify-d-only.ps1`:

- **Free Space on `D:`:** `38.49 GB` (`41,329,811,456 bytes`)
- **`D:\Prof-Chemistry-Portfolio` Breakdown:**
  - `source`: `3.11 MB`
  - `docs`: `9.37 MB` (includes verified source report + V1 & V2 Playwright screenshot suites)
  - `site`: `142.91 MB` (`node_modules` + Astro build output + source)
  - `.cache`: `997.49 MB` (`playwright`: `742.73 MB`, `npm`: `254.43 MB`, `temp`/`tmp`: `0.33 MB`)
  - `.tools`: `0.02 MB`
  - `.agents`: `0.15 MB`
- **Enforced `.npmrc` Config (`site\.npmrc`):** `cache=D:\Prof-Chemistry-Portfolio\.cache\npm`, `tmp=D:\Prof-Chemistry-Portfolio\.cache\tmp`, `save-exact=true`, `fund=false`, `audit=false`.
- **C: Drive Compliance:** Zero writes, installations, or browser caches placed on `C:`.
