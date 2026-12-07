import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const ROOT = 'D:\\Prof-Chemistry-Portfolio';
const DIST_DIR = `${ROOT}\\site\\dist`;
const SHOTS_DIR = `${ROOT}\\docs\\screenshots-v2`;
process.env.PLAYWRIGHT_BROWSERS_PATH = `${ROOT}\\.cache\\playwright`;

const require = createRequire(`${ROOT}\\site\\package.json`);
const { chromium } = require('playwright');

fs.mkdirSync(SHOTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`;
      } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
        filePath = path.join(filePath, 'index.html');
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        const err404 = path.join(DIST_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        if (fs.existsSync(err404)) fs.createReadStream(err404).pipe(res);
        else res.end('Not Found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const ROUTES = [
  '/',
  '/ar',
  '/about',
  '/ar/about',
  '/projects',
  '/ar/projects',
  '/projects/bimevox-solid-electrolytes',
  '/ar/projects/bimevox-solid-electrolytes',
  '/projects/photocatalysis-nuclear-tracks',
  '/ar/projects/photocatalysis-nuclear-tracks',
  '/projects/dft-bioinorganic-analytical',
  '/ar/projects/dft-bioinorganic-analytical',
  '/projects/polymers-industrial-remediation',
  '/ar/projects/polymers-industrial-remediation',
  '/research',
  '/ar/research',
  '/experience',
  '/ar/experience',
  '/contact',
  '/ar/contact',
];

async function main() {
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch();
  const report = { baseUrl, httpChecks: [], viewports: [], interactions: [], reducedMotion: null };

  try {
    // 1. Verify HTTP endpoints & static assets
    for (const r of [...ROUTES, '/favicon.svg', '/robots.txt', '/sitemap-index.xml', '/og-card.jpg']) {
      const resp = await fetch(`${baseUrl}${r}`);
      report.httpChecks.push({ path: r, status: resp.status });
      if (resp.status !== 200) throw new Error(`Expected 200 for ${r}, got ${resp.status}`);
    }
    const resp404 = await fetch(`${baseUrl}/nonexistent-test-404`);
    report.httpChecks.push({ path: '/nonexistent-test-404', status: resp404.status });
    if (resp404.status !== 404) throw new Error(`Expected 404, got ${resp404.status}`);

    // 2. Multi-viewport audit across EN & AR routes
    const viewportMatrix = [
      { name: 'desktop-1440', width: 1440, height: 900, routes: ROUTES },
      { name: 'laptop-1024', width: 1024, height: 768, routes: ['/', '/ar', '/research', '/ar/research'] },
      { name: 'tablet-768', width: 768, height: 1024, routes: ['/', '/ar', '/about', '/ar/about'] },
      { name: 'mobile-390', width: 390, height: 844, routes: ['/', '/ar', '/research', '/ar/research', '/experience', '/ar/experience', '/contact', '/ar/contact'] },
      { name: 'mobile-360', width: 360, height: 800, routes: ['/', '/ar'] },
    ];

    for (const vp of viewportMatrix) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();

      for (const route of vp.routes) {
        const consoleErrors = [];
        const pageErrors = [];
        const failedRequests = [];
        page.removeAllListeners('console');
        page.removeAllListeners('pageerror');
        page.removeAllListeners('requestfailed');
        page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
        page.on('pageerror', (e) => pageErrors.push(String(e)));
        page.on('requestfailed', (req) => failedRequests.push(`${req.url()}: ${req.failure()?.errorText}`));

        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);

        // Scroll steadily down across 8 checkpoints to trigger all ScrollTrigger animations cleanly
        const docHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        const step = Math.max(680, Math.ceil(docHeight / 8));
        for (let y = 0; y <= docHeight; y += step) {
          await page.evaluate((pos) => window.scrollTo(0, pos), y);
          await page.waitForTimeout(45);
        }
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(180);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(120);

        const metrics = await page.evaluate(() => {
          const isAr = document.documentElement.lang === 'ar';
          const dirOk = isAr ? document.documentElement.dir === 'rtl' : document.documentElement.dir === 'ltr';
          const overflowX = document.documentElement.scrollWidth - window.innerWidth;
          const clippedHeader = [];
          document.querySelectorAll('header a, header button').forEach((ctrl) => {
            const st = window.getComputedStyle(ctrl);
            if (st.display === 'none' || st.visibility === 'hidden') return;
            const r = ctrl.getBoundingClientRect();
            if (r.width === 0) return;
            if (r.right > window.innerWidth + 1 || r.left < -1) {
              clippedHeader.push(`${ctrl.className} [${Math.round(r.left)}..${Math.round(r.right)}] > ${window.innerWidth}`);
            }
          });
          const stuckInvisible = [];
          document.querySelectorAll('main section, main article, main li, main h1, main h2').forEach((el) => {
            const st = window.getComputedStyle(el);
            if (!el.closest('[hidden]') && st.display !== 'none' && parseFloat(st.opacity) < 0.9) {
              stuckInvisible.push(el.tagName + (el.className ? '.' + el.className : '') + ' opacity=' + st.opacity);
            }
          });
          const imgsBroken = Array.from(document.querySelectorAll('img')).filter((img) => !img.complete || img.naturalWidth === 0).length;
          const bodyBg = window.getComputedStyle(document.body).backgroundColor;
          const h1Font = document.querySelector('h1') ? window.getComputedStyle(document.querySelector('h1')).fontFamily : '';
          return {
            lang: document.documentElement.lang,
            dir: document.documentElement.dir,
            dirOk,
            overflowX,
            clippedHeader,
            stuckInvisible,
            imgsBroken,
            bodyBg,
            h1Font,
            h1Text: document.querySelector('h1')?.textContent?.trim() || '',
          };
        });

        // Capture comprehensive V2 visual screenshots for inspection
        const safeName = route === '/' ? 'home-en' : route.replace(/^\/+/, '').replace(/\//g, '-');
        if (
          (vp.name === 'desktop-1440' && ['/', '/ar', '/research', '/ar/research', '/about', '/ar/about', '/experience', '/ar/experience', '/contact', '/projects/bimevox-solid-electrolytes'].includes(route)) ||
          (vp.name === 'mobile-390' && ['/', '/ar', '/research', '/ar/research', '/experience', '/ar/experience'].includes(route))
        ) {
          await page.screenshot({ path: `${SHOTS_DIR}\\${vp.name}_${safeName}.png`, fullPage: false });
          if (route === '/projects/bimevox-solid-electrolytes' && vp.name === 'desktop-1440') {
            await page.locator('[data-chem-visual]').scrollIntoViewIfNeeded();
            await page.waitForTimeout(200);
            await page.screenshot({ path: `${SHOTS_DIR}\\${vp.name}_chem-visual.png`, fullPage: false });
          }
          if (['/', '/ar'].includes(route) && vp.name === 'desktop-1440') {
            await page.screenshot({ path: `${SHOTS_DIR}\\${vp.name}_${safeName}_full.png`, fullPage: true });
          }
        }

        report.viewports.push({
          viewport: vp.name,
          route,
          ...metrics,
          consoleErrors,
          pageErrors,
          failedRequests,
        });

        if (!metrics.dirOk) throw new Error(`Direction mismatch on ${route}`);
        if (metrics.overflowX > 1) throw new Error(`Horizontal overflow ${metrics.overflowX}px on ${vp.name} ${route}`);
        if (metrics.clippedHeader.length) throw new Error(`Header control clipped on ${vp.name} ${route}: ${metrics.clippedHeader.join(', ')}`);
        if (metrics.stuckInvisible.length) throw new Error(`Stuck invisible elements on ${vp.name} ${route}: ${metrics.stuckInvisible.join(', ')}`);
        if (metrics.imgsBroken > 0) throw new Error(`Broken images on ${route}`);
        if (consoleErrors.length || pageErrors.length || failedRequests.length) {
          throw new Error(`Runtime errors on ${route}: ${JSON.stringify({ consoleErrors, pageErrors, failedRequests })}`);
        }
      }
      await context.close();
    }

    // 3. Interactive Journey Checks (EN & AR)
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();

      // Home 3D MolecularStage track switching + Pause toggle
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      await page.click('[data-node-btn="nuclear"]');
      await page.waitForTimeout(250);
      const rawSector = await page.textContent('[data-stage-sector]');
      const normSector = rawSector?.replace(/\s+/g, '') || '';
      const activeTrack = await page.getAttribute('[data-molecular-stage]', 'data-active-track');
      await page.click('[data-stage-motion-btn]');
      const motionPressed = await page.getAttribute('[data-stage-motion-btn]', 'aria-pressed');
      report.interactions.push({ journey: 'molecular-stage', sectorAfter: normSector, activeTrack, motionPressed });
      if (normSector !== '03/04' || activeTrack !== 'nuclear' || motionPressed !== 'true') {
        throw new Error(`MolecularStage assertion failed: ${JSON.stringify({ normSector, activeTrack, motionPressed })}`);
      }

      // Research Flip filter + search + Reset + Copy BibTeX (EN & AR computed visibility check!)
      await page.goto(`${baseUrl}/ar`, { waitUntil: 'networkidle' });
      await page.click('header a[href="/ar/research"]');
      await page.waitForTimeout(500);
      const countVisible = () =>
        page.evaluate(() => Array.from(document.querySelectorAll('.bib-entry')).filter((e) => getComputedStyle(e).display !== 'none').length);

      const expectedAr = [
        ['all', 77, 'يعرض 77 بحثاً'],
        ['electrolytes', 35, 'يعرض 35 بحثاً'],
        ['photocatalysis', 13, 'يعرض 13 بحثاً'],
        ['bioanalytical', 12, 'يعرض 12 بحثاً'],
        ['polymers', 17, 'يعرض 17 بحثاً'],
        ['doi', 48, 'يعرض 48 بحثاً'],
        ['accepted', 2, 'يعرض بحثين'],
      ];
      for (const [filterKey, expectedCount, expectedStatus] of expectedAr) {
        await page.click(`.filter-btn[data-filter="${filterKey}"]`);
        await page.waitForTimeout(420);
        const vis = await countVisible();
        const txt = (await page.textContent('[data-filter-status]'))?.trim();
        if (vis !== expectedCount || txt !== expectedStatus) {
          throw new Error(`AR filter "${filterKey}" failed: visible=${vis} (expected ${expectedCount}), status="${txt}" (expected "${expectedStatus}")`);
        }
        if (filterKey === 'electrolytes') {
          await page.screenshot({ path: `${SHOTS_DIR}\\desktop-1440_ar-research-filtered.png`, fullPage: false });
        }
      }

      // Check empty state & reset button
      await page.click('.filter-btn[data-filter="all"]');
      await page.fill('[data-bib-search]', 'NONEXISTENT_QUERY_XYZ');
      await page.waitForTimeout(150);
      if ((await countVisible()) !== 0) throw new Error('Expected 0 visible entries on non-matching search');
      await page.click('[data-bib-reset]');
      await page.waitForTimeout(420);
      if ((await countVisible()) !== 77) throw new Error('Expected 77 visible entries after reset button');

      // EN search + BibTeX copy
      await page.goto(`${baseUrl}/research`, { waitUntil: 'networkidle' });
      await page.click('.filter-btn[data-filter="electrolytes"]');
      await page.waitForTimeout(420);
      const statusText = await page.textContent('[data-filter-status]');
      const enElecVisible = await countVisible();
      if (enElecVisible !== 35) throw new Error(`EN electrolytes filter failed: visible=${enElecVisible}`);
      await page.fill('[data-bib-search]', 'BIMNVOX');
      await page.waitForTimeout(150);
      const searchStatus = await page.textContent('[data-filter-status]');
      const firstVisibleEntry = page.locator('.bib-entry:not([hidden])').first();
      await firstVisibleEntry.locator('.copy-bib-btn').click();
      await page.waitForTimeout(120);
      const copyLive = await firstVisibleEntry.locator('[data-copy-live]').textContent();
      report.interactions.push({ journey: 'research-catalogue', statusText, enElecVisible, searchStatus, copyLive, arFiltersVerified: 7 });

      // ChemicalVisual stage switching
      await page.goto(`${baseUrl}/projects/bimevox-solid-electrolytes`, { waitUntil: 'networkidle' });
      await page.click('[data-stage-btn="1"]');
      const activeStageDetail = await page.textContent('[data-stage-detail]');
      report.interactions.push({ journey: 'chem-visual-stage', activeStageDetail });
      if (!activeStageDetail || activeStageDetail.length < 10) {
        throw new Error('ChemicalVisual stage detail did not update');
      }

      // Mobile menu drawer open/close
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${baseUrl}/ar`, { waitUntil: 'networkidle' });
      await page.click('[data-menu-toggle]');
      const expanded = await page.getAttribute('[data-menu-toggle]', 'aria-expanded');
      await page.keyboard.press('Escape');
      const expandedAfterEsc = await page.getAttribute('[data-menu-toggle]', 'aria-expanded');
      report.interactions.push({ journey: 'mobile-menu-ar', expanded, expandedAfterEsc });
      if (expanded !== 'true' || expandedAfterEsc !== 'false') {
        throw new Error('Mobile drawer Escape toggle assertion failed');
      }

      await ctx.close();
    }

    // 4. Reduced Motion Compliance Check
    {
      const rmCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await rmCtx.newPage();
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      const rmState = await page.evaluate(() => ({
        hasMotionClass: document.documentElement.classList.contains('has-motion'),
        motionBtnHidden: document.querySelector('[data-stage-motion-btn]')?.hasAttribute('hidden'),
        h1Opacity: window.getComputedStyle(document.querySelector('h1')).opacity,
      }));
      report.reducedMotion = rmState;
      if (rmState.hasMotionClass || !rmState.motionBtnHidden || parseFloat(rmState.h1Opacity) < 0.99) {
        throw new Error(`Reduced motion assertion failed: ${JSON.stringify(rmState)}`);
      }
      await rmCtx.close();
    }

    fs.writeFileSync(`${ROOT}\\docs\\qa-results.json`, JSON.stringify(report, null, 2));
    console.log('ALL V2 QA CHECKS PASSED! Viewports/Routes audited:', report.viewports.length);
  } finally {
    await browser.close();
    server.closeAllConnections?.();
    server.close();
  }
}

main().catch((err) => {
  console.error('QA FAILED:', err);
  process.exit(1);
});
