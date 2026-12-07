import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const portraitPath = path.join(root, 'public', 'images', 'niyazi-portrait.webp');

const portraitBuf = await sharp(portraitPath)
  .resize(188, 235, { fit: 'cover', position: 'top' })
  .jpeg({ quality: 92 })
  .toBuffer();

function renderCardSvg({
  eyebrow,
  title,
  sub1,
  sub2,
  line1,
  line2,
  stats,
  accent,
}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
  <rect width="800" height="420" fill="#F8F6F1" />
  <rect width="800" height="12" fill="${accent}" />
  <rect x="34" y="32" width="732" height="356" fill="none" stroke="#D9D3C7" stroke-width="1" />
  <line x1="50" y1="78" x2="520" y2="78" stroke="#101B29" stroke-width="1.5" />
  <text x="50" y="64" font-family="monospace" font-size="12" font-weight="600" letter-spacing="1.4" fill="#8F351A">${eyebrow}</text>
  <text x="50" y="122" font-family="serif" font-size="28" font-weight="700" fill="#101B29">${title}</text>
  <text x="50" y="154" font-family="sans-serif" font-size="15" font-weight="600" fill="${accent}">${sub1}</text>
  <text x="50" y="178" font-family="sans-serif" font-size="13.5" font-weight="500" fill="#283444">${sub2}</text>
  <line x1="50" y1="204" x2="520" y2="204" stroke="#D9D3C7" stroke-width="1" />
  <text x="50" y="232" font-family="sans-serif" font-size="12.5" fill="#283444">${line1}</text>
  <text x="50" y="256" font-family="sans-serif" font-size="12.5" fill="#283444">${line2}</text>
  <rect x="50" y="288" width="470" height="62" fill="#FFFFFF" stroke="#D9D3C7" stroke-width="1" />
  <text x="64" y="314" font-family="monospace" font-size="12.5" font-weight="700" fill="${accent}">${stats}</text>
  <text x="64" y="336" font-family="monospace" font-size="11" fill="#515E6D">ORCID 0000-0003-0269-4619 · Scopus 25225132400</text>
  <rect x="550" y="64" width="196" height="243" fill="#FFFFFF" stroke="#101B29" stroke-width="1" />
  <text x="648" y="332" text-anchor="middle" font-family="monospace" font-size="11" font-weight="600" fill="${accent}">TAIZ · DUBNA · AL-SAEED</text>
  <text x="648" y="350" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#515E6D">ENGLISH &amp; ARABIC (RTL)</text>
</svg>`;
}

const cards = [
  {
    file: 'og-card.jpg',
    eyebrow: 'FACULTY MONOGRAPH · PHYSICAL CHEMISTRY',
    title: 'Prof. Niyazi A. S. Al-Areqi',
    sub1: 'Full Professor of Physical Chemistry · Taiz Univ.',
    sub2: 'Senior Research Scientist, FLNR / JINR (Dubna)',
    line1: 'Structure → Defects → Function → Application',
    line2: 'BIMEVOX Electrolytes · Photocatalysis · Heavy-Ion Tracks · DFT',
    stats: '77 Articles · 13 Books · 40 Conf. Papers',
    accent: '#173B6B',
  },
  {
    file: 'og-projects.jpg',
    eyebrow: 'RESEARCH PROGRAMS &amp; CONNECTED MAP',
    title: 'Prof. Niyazi A. S. Al-Areqi',
    sub1: 'Four Sustained Chemistry Programs · Five Pathways',
    sub2: 'Materials → Phenomenon → Method → Mechanism → Application',
    line1: 'Aurivillius Bi4V2O11-d · BiFeVOx.y Visible-Light Photocatalysis',
    line2: 'Swift Heavy-Ion Latent Tracks (JINR) · Cefepime-HSA &amp; Polymers',
    stats: '4 Programs · 5 Research Map Chains · Verified DOIs',
    accent: '#51316E',
  },
  {
    file: 'og-research.jpg',
    eyebrow: 'PEER-REVIEWED ARCHIVE &amp; BIBLIOGRAPHY',
    title: 'Prof. Niyazi A. S. Al-Areqi',
    sub1: 'Complete Journal Catalogue (2008 – 2026)',
    sub2: 'Elsevier · Springer · Taylor &amp; Francis · Wiley · MDPI',
    line1: 'Live DOI Records · Instant BibTeX Citation Export',
    line2: 'Google Scholar (583 citations) · Scopus (h-index 13)',
    stats: '77 Journal Articles · 40 Conf. Papers · 19 Refereed Venues',
    accent: '#12585E',
  },
  {
    file: 'og-books.jpg',
    eyebrow: 'TEXTBOOKS, TRANSLATIONS &amp; MANUALS',
    title: 'Prof. Niyazi A. S. Al-Areqi',
    sub1: 'Academic Editions in English &amp; Arabic (2012 – 2026)',
    sub2: 'Al-Saeed Publishing House · GSTU Gomel · Taiz Univ. · BETEP',
    line1: 'Includes Authorized Arabic Translation of Rieger’s Electrochemistry',
    line2: 'Fundamentals of Physical Chemistry (Parts 1 &amp; 2) &amp; Lab Manuals',
    stats: '13 Verified Works · 8 Textbooks · 1 Translation · 4 Lab Manuals',
    accent: '#8F351A',
  },
];

for (const c of cards) {
  const outPath = path.join(root, 'public', c.file);
  const bg = await sharp(Buffer.from(renderCardSvg(c))).png().toBuffer();
  await sharp(bg)
    .composite([{ input: portraitBuf, left: 554, top: 68 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outPath);
  console.log('Generated OG card:', outPath, fs.statSync(outPath).size, 'bytes');
}
