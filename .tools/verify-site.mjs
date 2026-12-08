import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const ROOT = 'D:\\Prof-Chemistry-Portfolio';
const DIST_DIR = `${ROOT}\\site\\dist`;
const SHOTS_DIR = `${ROOT}\\docs\\screenshots-v3`;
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
  '/books',
  '/ar/books',
  '/experience',
  '/ar/experience',
  '/contact',
  '/ar/contact',
];

async function main() {
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch();
  const report = {
    baseUrl,
    httpChecks: [],
    viewports: [],
    interactions: [],
    reducedMotion: null,
    printMode: null,
  };

  try {
    // 1. Verify HTTP endpoints & static assets
    const assetChecks = [
      ...ROUTES,
      '/favicon.svg',
      '/robots.txt',
      '/sitemap-index.xml',
      '/og-card.jpg',
      '/og-projects.jpg',
      '/og-research.jpg',
      '/og-books.jpg',
      '/images/niyazi-portrait.webp',
    ];
    for (const r of assetChecks) {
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
      { name: 'laptop-1024', width: 1024, height: 768, routes: ['/', '/ar', '/projects', '/ar/projects', '/research', '/ar/research', '/books', '/ar/books'] },
      { name: 'tablet-768', width: 768, height: 1024, routes: ['/', '/ar', '/projects', '/ar/projects', '/about', '/ar/about'] },
      { name: 'mobile-390', width: 390, height: 844, routes: ['/', '/ar', '/projects', '/ar/projects', '/books', '/ar/books', '/research', '/ar/research', '/experience', '/ar/experience', '/contact', '/ar/contact'] },
      { name: 'mobile-360', width: 360, height: 800, routes: ['/', '/ar', '/books', '/projects/bimevox-solid-electrolytes'] },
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

        await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);

        // Scroll steadily down across 6 checkpoints to settle ScrollTriggers & reveal states
        const docHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        const step = Math.max(720, Math.ceil(docHeight / 6));
        for (let y = 0; y <= docHeight; y += step) {
          await page.evaluate((pos) => window.scrollTo(0, pos), y);
          await page.waitForTimeout(45);
        }
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(420);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(120);

        const metrics = await page.evaluate(() => {
          const isAr = document.documentElement.lang === 'ar';
          const dirOk = isAr ? document.documentElement.dir === 'rtl' : document.documentElement.dir === 'ltr';
          const overflowX = document.documentElement.scrollWidth - window.innerWidth;
          const clippedHeader = [];
          const wrappedNavItems = [];
          document.querySelectorAll('header a, header button').forEach((ctrl) => {
            const st = window.getComputedStyle(ctrl);
            if (st.display === 'none' || st.visibility === 'hidden') return;
            const r = ctrl.getBoundingClientRect();
            if (r.width === 0) return;
            if (r.right > window.innerWidth + 1 || r.left < -1) {
              clippedHeader.push(`${ctrl.className} [${Math.round(r.left)}..${Math.round(r.right)}] > ${window.innerWidth}`);
            }
            if (ctrl.classList.contains('nav-link') && r.height > 44) {
              wrappedNavItems.push(`${ctrl.textContent?.trim()} h=${Math.round(r.height)}`);
            }
          });
          const noBreakRects = Array.from(document.querySelectorAll('h1 .no-break')).map(
            (el) => el.getClientRects().length
          );
          const stuckInvisible = [];
          document.querySelectorAll('main section, main article, main li, main h1, main h2').forEach((el) => {
            const st = window.getComputedStyle(el);
            if (!el.closest('[hidden]') && st.display !== 'none' && parseFloat(st.opacity) < 0.9) {
              stuckInvisible.push(el.tagName + (el.className ? '.' + el.className : '') + ' opacity=' + st.opacity);
            }
          });
          const imgsBroken = Array.from(document.querySelectorAll('img')).filter((img) => !img.complete || img.naturalWidth === 0).length;
          return {
            lang: document.documentElement.lang,
            dir: document.documentElement.dir,
            dirOk,
            overflowX,
            clippedHeader,
            wrappedNavItems,
            noBreakRects,
            stuckInvisible,
            imgsBroken,
            h1Text: document.querySelector('h1')?.textContent?.trim() || '',
          };
        });

        // Capture comprehensive V3 visual inspection suite
        const safeName = route === '/' ? 'home-en' : route.replace(/^\/+/, '').replace(/\//g, '-');
        if (
          (vp.name === 'desktop-1440' && ['/', '/ar', '/projects', '/ar/projects', '/books', '/ar/books', '/research', '/ar/research', '/about', '/ar/about', '/experience', '/ar/experience', '/contact', '/ar/contact', '/projects/bimevox-solid-electrolytes'].includes(route)) ||
          (vp.name === 'laptop-1024' && ['/', '/ar'].includes(route)) ||
          (vp.name === 'mobile-390' && ['/', '/ar', '/books', '/contact', '/research'].includes(route)) ||
          (vp.name === 'mobile-360' && ['/', '/projects/bimevox-solid-electrolytes'].includes(route))
        ) {
          await page.screenshot({ path: `${SHOTS_DIR}\\${vp.name}_${safeName}.png`, fullPage: false });
          if (route === '/projects/bimevox-solid-electrolytes' && vp.name === 'desktop-1440') {
            await page.locator('[data-chem-visual]').scrollIntoViewIfNeeded();
            await page.waitForTimeout(220);
            await page.screenshot({ path: `${SHOTS_DIR}\\${vp.name}_chem-visual.png`, fullPage: false });
          }
          if (['/', '/ar', '/projects', '/books', '/contact', '/ar/contact', '/experience', '/ar/experience'].includes(route) && vp.name === 'desktop-1440') {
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
        if (metrics.wrappedNavItems.length) throw new Error(`Nav item wrapped vertically on ${vp.name} ${route}: ${metrics.wrappedNavItems.join(', ')}`);
        if (metrics.noBreakRects.some((c) => c > 1)) throw new Error(`Protected surname (.no-break) wrapped on ${vp.name} ${route}: ${JSON.stringify(metrics.noBreakRects)}`);
        if (metrics.stuckInvisible.length) throw new Error(`Stuck invisible elements on ${vp.name} ${route}: ${metrics.stuckInvisible.join(', ')}`);
        if (metrics.imgsBroken > 0) throw new Error(`Broken images on ${route}`);
        if (consoleErrors.length || pageErrors.length || failedRequests.length) {
          throw new Error(`Runtime errors on ${route}: ${JSON.stringify({ consoleErrors, pageErrors, failedRequests })}`);
        }
      }
      await context.close();
    }

    // 3. V3 Interactive Journey Checks (EN & AR)
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();

      // 3a. Home 3D MolecularStage: 5 systems + Pause/Resume + Explore/Explain toggle
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      await page.click('[data-node-btn="polymers"]');
      await page.waitForTimeout(240);
      const rawSector = await page.textContent('[data-stage-sector]');
      const normSector = rawSector?.replace(/\s+/g, '') || '';
      const activeTrack = await page.getAttribute('[data-molecular-stage]', 'data-active-track');
      await page.click('[data-stage-motion-btn]');
      const pausedInExplore = await page.getAttribute('[data-stage-motion-btn]', 'aria-pressed');
      await page.click('[data-stage-motion-btn]');
      await page.click('[data-stage-mode-btn="explain"]');
      await page.waitForTimeout(340);
      const stageMode = await page.getAttribute('[data-molecular-stage]', 'data-stage-mode');
      const explainPressed = await page.getAttribute('[data-stage-mode-btn="explain"]', 'aria-pressed');
      const motionPressed = await page.getAttribute('[data-stage-motion-btn]', 'aria-pressed');
      await page.screenshot({ path: `${SHOTS_DIR}\\desktop-1440_home-explain.png`, fullPage: false });
      if (
        normSector !== '05/05' ||
        activeTrack !== 'polymers' ||
        pausedInExplore !== 'true' ||
        stageMode !== 'explain' ||
        explainPressed !== 'true' ||
        motionPressed !== 'true'
      ) {
        throw new Error(`MolecularStage assertion failed: ${JSON.stringify({ normSector, activeTrack, pausedInExplore, stageMode, explainPressed, motionPressed })}`);
      }

      // 3b. HomeInvestigationBand interactive pillars
      await page.click('[data-lens-btn="defects"]');
      await page.waitForTimeout(120);
      const lensPressed = await page.getAttribute('[data-lens-btn="defects"]', 'aria-pressed');
      const lensHidden = await page.locator('#lens-panel-defects').getAttribute('hidden');
      if (lensPressed !== 'true' || lensHidden !== null) {
        throw new Error(`HomeInvestigationBand assertion failed: ${JSON.stringify({ lensPressed, lensHidden })}`);
      }
      report.interactions.push({ journey: 'home-instruments', normSector, activeTrack, stageMode, motionPressed, lensPressed });

      // Capture AR Explain screenshot too
      await page.goto(`${baseUrl}/ar`, { waitUntil: 'networkidle' });
      await page.click('[data-stage-mode-btn="explain"]');
      await page.waitForTimeout(320);
      await page.screenshot({ path: `${SHOTS_DIR}\\desktop-1440_ar-explain.png`, fullPage: false });

      // 3c. ResearchMap interaction on /projects & /ar/projects
      await page.goto(`${baseUrl}/projects`, { waitUntil: 'networkidle' });
      await page.click('[data-map-tab="photocatalysis"]');
      await page.waitForTimeout(150);
      const mapTabSelected = await page.getAttribute('[data-map-tab="photocatalysis"]', 'aria-selected');
      const mapRowActive = await page.locator('[data-map-row="photocatalysis"]').evaluate((el) => el.classList.contains('is-active'));
      if (mapTabSelected !== 'true' || !mapRowActive) {
        throw new Error(`ResearchMap interaction failed: ${JSON.stringify({ mapTabSelected, mapRowActive })}`);
      }
      report.interactions.push({ journey: 'research-map', mapTabSelected, mapRowActive });

      // 3d. Books Showcase filters (/books)
      await page.goto(`${baseUrl}/books`, { waitUntil: 'networkidle' });
      const countBooks = () =>
        page.evaluate(() => Array.from(document.querySelectorAll('.book-plate')).filter((e) => !e.hasAttribute('hidden') && getComputedStyle(e).display !== 'none').length);
      const bookCounts = {};
      for (const [cat, expected] of [['all', 13], ['textbook', 8], ['translation', 1], ['manual', 4], ['all', 13]]) {
        await page.click(`[data-book-cat="${cat}"]`);
        await page.waitForTimeout(140);
        const vis = await countBooks();
        bookCounts[cat] = vis;
        if (vis !== expected) throw new Error(`Books filter "${cat}" failed: visible=${vis}, expected=${expected}`);
      }
      report.interactions.push({ journey: 'books-showcase', bookCounts });

      // 3e. Deep URL pre-filter (/research?pillar=electrolytes -> 35)
      await page.goto(`${baseUrl}/research?pillar=electrolytes`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(260);
      const countVisible = () =>
        page.evaluate(() => Array.from(document.querySelectorAll('.bib-entry')).filter((e) => getComputedStyle(e).display !== 'none').length);
      const preFiltered = await countVisible();
      if (preFiltered !== 35) throw new Error(`URL ?pillar=electrolytes failed: visible=${preFiltered} (expected 35)`);

      // Full AR Research Flip filter + search + reset + BibTeX copy
      await page.goto(`${baseUrl}/ar/research`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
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
      }

      // Empty state + reset + BackToTop check on long /ar/research page
      await page.click('.filter-btn[data-filter="all"]');
      await page.fill('[data-bib-search]', 'NONEXISTENT_QUERY_XYZ');
      await page.waitForTimeout(150);
      if ((await countVisible()) !== 0) throw new Error('Expected 0 visible entries on non-matching search');
      await page.click('[data-bib-reset]');
      await page.waitForTimeout(420);
      if ((await countVisible()) !== 77) throw new Error('Expected 77 visible entries after reset button');

      // BackToTop test
      await page.evaluate(() => window.scrollTo(0, 1200));
      await page.waitForTimeout(260);
      const backBtnVisible = await page.locator('[data-back-to-top]').evaluate((el) => el.classList.contains('is-visible'));
      await page.click('[data-back-to-top]');
      await page.waitForTimeout(950);
      const scrollAfterBack = await page.evaluate(() => window.scrollY);
      if (!backBtnVisible || scrollAfterBack > 40) {
        throw new Error(`BackToTop assertion failed: visible=${backBtnVisible}, scrollAfterBack=${scrollAfterBack}`);
      }

      // BibTeX copy check on EN /research
      await page.goto(`${baseUrl}/research`, { waitUntil: 'networkidle' });
      const firstVisibleEntry = page.locator('.bib-entry').first();
      await firstVisibleEntry.locator('.copy-bib-btn').click();
      await page.waitForTimeout(120);
      const copyLive = await firstVisibleEntry.locator('[data-copy-live]').textContent();
      report.interactions.push({ journey: 'research-catalogue', preFiltered, copyLive, backBtnVisible, scrollAfterBack });

      // 3f. Academic Office Contact Copy test (including Al-Saeed email) & Header/Portrait/Awards checks
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      const enHeaderSub = (await page.textContent('.wordmark-dept'))?.trim() || '';
      if (!enHeaderSub.includes('Al-Saeed University')) throw new Error(`EN header subline missing Al-Saeed University: "${enHeaderSub}"`);
      const enHeaderClear = await page.evaluate(() => {
        const w = document.querySelector('.wordmark')?.getBoundingClientRect();
        const n = document.querySelector('.primary-nav')?.getBoundingClientRect();
        return Boolean(w && n && w.right + 12 < n.left);
      });
      if (!enHeaderClear) throw new Error('EN header wordmark collides with primary nav');
      const enCap = (await page.textContent('.portrait-caption'))?.trim() || '';
      if (!enCap.includes('Al-Saeed University')) throw new Error(`EN portrait caption missing Al-Saeed University: "${enCap}"`);
      await page.goto(`${baseUrl}/ar`, { waitUntil: 'networkidle' });
      const arHeaderSub = (await page.textContent('.wordmark-dept'))?.trim() || '';
      if (!arHeaderSub.includes('جامعة السعيد')) throw new Error(`AR header subline missing جامعة السعيد: "${arHeaderSub}"`);
      const arHeaderClear = await page.evaluate(() => {
        const w = document.querySelector('.wordmark')?.getBoundingClientRect();
        const n = document.querySelector('.primary-nav')?.getBoundingClientRect();
        return Boolean(w && n && n.right + 12 < w.left);
      });
      if (!arHeaderClear) throw new Error('AR header wordmark collides with primary nav');
      const arCap = (await page.textContent('.portrait-caption'))?.trim() || '';
      if (!arCap.includes('جامعة السعيد')) throw new Error(`AR portrait caption missing جامعة السعيد: "${arCap}"`);

      await page.goto(`${baseUrl}/experience`, { waitUntil: 'networkidle' });
      const enAwards = (await page.textContent('.awards-ledger'))?.trim() || '';
      if (!enAwards.includes('Distinguished Commemorative Taiz University Plaque') || !enAwards.includes('September 10, 2026')) {
        throw new Error(`EN awards missing Taiz 2026 plaque: "${enAwards}"`);
      }
      await page.goto(`${baseUrl}/ar/experience`, { waitUntil: 'networkidle' });
      const arAwards = (await page.textContent('.awards-ledger'))?.trim() || '';
      if (!arAwards.includes('درع جامعة تعز التذكاري المتميز') || !arAwards.includes('10 سبتمبر 2026م')) {
        throw new Error(`AR awards missing Taiz 2026 plaque: "${arAwards}"`);
      }

      await page.goto(`${baseUrl}/ar/about`, { waitUntil: 'networkidle' });
      const arLangText = (await page.textContent('.lang-list'))?.trim() || '';
      if (arLangText.includes('وفق السيرة الذاتية')) {
        throw new Error(`AR languages still contains forbidden CV note: "${arLangText}"`);
      }
      await page.goto(`${baseUrl}/about`, { waitUntil: 'networkidle' });
      const enLangText = (await page.textContent('.lang-list'))?.trim() || '';
      if (enLangText.includes('per CV record')) {
        throw new Error(`EN languages still contains forbidden CV note: "${enLangText}"`);
      }

      await page.goto(`${baseUrl}/contact`, { waitUntil: 'networkidle' });
      const colophonTxt = (await page.textContent('.footer-colophon'))?.trim() || '';
      if (!colophonTxt.includes('Future Coders') || !colophonTxt.includes('+966 56 533 0259') || !colophonTxt.includes('futurecodershq@gmail.com')) {
        throw new Error(`Footer colophon missing Future Coders details: "${colophonTxt}"`);
      }
      await page.locator('.copy-btn[data-copy-value="niyazi.alareqi@alsaeeduni.edu.ye"]').click();
      await page.waitForTimeout(120);
      const contactLive = await page.textContent('[data-contact-copy-live]');
      if (!contactLive || !contactLive.includes('niyazi.alareqi@alsaeeduni.edu.ye')) {
        throw new Error(`Al-Saeed email copy live region did not update: "${contactLive}"`);
      }
      report.interactions.push({ journey: 'professor-updates-verified', enCap, arCap, contactLive, colophonTxt });

      // 3g. ChemicalVisual stage switching
      await page.goto(`${baseUrl}/projects/bimevox-solid-electrolytes`, { waitUntil: 'networkidle' });
      await page.click('[data-stage-btn="1"]');
      const activeStageDetail = await page.textContent('[data-stage-detail]');
      if (!activeStageDetail || activeStageDetail.length < 10) {
        throw new Error('ChemicalVisual stage detail did not update');
      }

      // 3h. Mobile drawer test
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${baseUrl}/ar`, { waitUntil: 'networkidle' });
      await page.click('[data-menu-toggle]');
      const expanded = await page.getAttribute('[data-menu-toggle]', 'aria-expanded');
      await page.keyboard.press('Escape');
      const expandedAfterEsc = await page.getAttribute('[data-menu-toggle]', 'aria-expanded');
      if (expanded !== 'true' || expandedAfterEsc !== 'false') {
        throw new Error('Mobile drawer Escape toggle assertion failed');
      }
      report.interactions.push({ journey: 'mobile-menu-ar', expanded, expandedAfterEsc });

      // 3i. @media print check
      await page.setViewportSize({ width: 1200, height: 900 });
      await page.goto(`${baseUrl}/experience`, { waitUntil: 'networkidle' });
      await page.emulateMedia({ media: 'print' });
      const printMetrics = await page.evaluate(() => ({
        headerDisplay: window.getComputedStyle(document.querySelector('header')).display,
        footerDisplay: window.getComputedStyle(document.querySelector('footer')).display,
        colophonDisplay: window.getComputedStyle(document.querySelector('.footer-colophon')).display,
        bodyBg: window.getComputedStyle(document.body).backgroundColor,
      }));
      report.printMode = printMetrics;
      if (printMetrics.headerDisplay !== 'none' || printMetrics.colophonDisplay !== 'none') {
        throw new Error(`Print stylesheet check failed: ${JSON.stringify(printMetrics)}`);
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
    console.log('ALL V3 QA CHECKS PASSED! Viewports/Routes audited:', report.viewports.length);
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
