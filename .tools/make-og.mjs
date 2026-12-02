import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = 'D:\\Prof-Chemistry-Portfolio';
process.env.PLAYWRIGHT_BROWSERS_PATH = `${ROOT}\\.cache\\playwright`;

const require = createRequire(`${ROOT}\\site\\package.json`);
const { chromium } = require('playwright');

function fontDataUri(relPath) {
  const full = path.join(ROOT, 'site', 'node_modules', '@fontsource', relPath);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:font/woff2;base64,${b64}`;
}

function pngDataUri(absPath) {
  const b64 = fs.readFileSync(absPath).toString('base64');
  return `data:image/png;base64,${b64}`;
}

async function main() {
  const fFraunces = fontDataUri('fraunces/files/fraunces-latin-600-normal.woff2');
  const fPlex = fontDataUri('ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2');
  const fPlexBold = fontDataUri('ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2');
  const fAlex = fontDataUri('alexandria/files/alexandria-arabic-700-normal.woff2');
  const fMono = fontDataUri('jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2');
  const portraitUri = pngDataUri(`${ROOT}\\site\\public\\images\\niyazi-portrait.png`);

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Fraunces'; font-weight: 600; src: url('${fFraunces}') format('woff2'); }
  @font-face { font-family: 'IBM Plex Sans'; font-weight: 400; src: url('${fPlex}') format('woff2'); }
  @font-face { font-family: 'IBM Plex Sans'; font-weight: 600; src: url('${fPlexBold}') format('woff2'); }
  @font-face { font-family: 'Alexandria'; font-weight: 700; src: url('${fAlex}') format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 500; src: url('${fMono}') format('woff2'); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #F8F6F1;
    color: #11161C;
    font-family: 'IBM Plex Sans', sans-serif;
    display: flex;
    align-items: stretch;
  }
  .outer-sheet {
    width: 100%;
    margin: 28px;
    border: 1px solid #D9D3C7;
    border-top: 4px solid #173B6B;
    background: #FFFFFF;
    padding: 44px 56px;
    display: grid;
    grid-template-columns: 1fr 252px;
    gap: 48px;
    align-items: center;
  }
  .left {
    display: grid;
    gap: 14px;
  }
  .dept {
    font-size: 16px;
    font-weight: 600;
    color: #8F351A;
    padding-bottom: 10px;
    border-bottom: 1px solid #D9D3C7;
  }
  h1 {
    font-family: 'Fraunces', serif;
    font-size: 52px;
    line-height: 1.06;
    font-weight: 600;
    color: #11161C;
    letter-spacing: -0.02em;
  }
  .ar-name {
    font-family: 'Alexandria', sans-serif;
    font-size: 29px;
    font-weight: 700;
    color: #173B6B;
    direction: rtl;
    text-align: left;
  }
  .desc {
    font-size: 19px;
    line-height: 1.5;
    color: #2D3640;
    max-width: 660px;
  }
  .stats-line {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    color: #55616D;
    padding-top: 10px;
    border-top: 1px solid #D9D3C7;
  }
  .stats-line strong {
    color: #173B6B;
  }
  .right {
    display: grid;
    gap: 10px;
    justify-items: center;
  }
  .portrait-frame {
    width: 242px;
    height: 300px;
    border: 1px solid #121820;
    border-radius: 2px;
    padding: 6px;
    background: #F8F6F1;
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    background: #FFFFFF;
  }
  .affil {
    font-size: 14px;
    color: #55616D;
    text-align: center;
  }
</style>
</head>
<body>
  <div class="outer-sheet">
    <div class="left">
      <div class="dept">Department of Chemistry · Taiz University · FLNR / JINR Dubna</div>
      <h1>Prof. Niyazi A. S. Al-Areqi</h1>
      <div class="ar-name">أ.د. نيازي عبد المولى سالم العريقي</div>
      <p class="desc">Full Professor of Physical Chemistry — BIMEVOX Solid Electrolytes, Visible-Light Photocatalysis, Swift Heavy-Ion Tracks, and DFT Molecular Modeling</p>
      <div class="stats-line">
        <strong>77</strong> Peer-Reviewed Articles · <strong>13</strong> Books · <strong>40</strong> Conf. Papers · ORCID <strong>0000-0003-0269-4619</strong>
      </div>
    </div>
    <div class="right">
      <div class="portrait-frame">
        <img src="${portraitUri}" alt="" />
      </div>
      <div class="affil">Taiz, Yemen · Dubna, Russia</div>
    </div>
  </div>
</body>
</html>`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${ROOT}\\site\\public\\og-card.png` });
    console.log('Generated clean faculty OG card:', `${ROOT}\\site\\public\\og-card.png`);
  } finally {
    await browser.close();
  }
}

main();
