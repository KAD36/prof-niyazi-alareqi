import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const portraitPath = path.join(root, 'public', 'images', 'niyazi-portrait.webp');
const outPath = path.join(root, 'public', 'og-card.jpg');

const portraitBuf = await sharp(portraitPath)
  .resize(188, 235, { fit: 'cover', position: 'top' })
  .jpeg({ quality: 92 })
  .toBuffer();

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
  <rect width="800" height="420" fill="#F8F6F1" />
  <rect width="800" height="12" fill="#173B6B" />
  <rect x="34" y="32" width="732" height="356" fill="none" stroke="#D9D3C7" stroke-width="1" />
  <line x1="50" y1="78" x2="520" y2="78" stroke="#121820" stroke-width="1.5" />
  <text x="50" y="64" font-family="monospace" font-size="12" font-weight="600" letter-spacing="1.4" fill="#8F351A">FACULTY MONOGRAPH · PHYSICAL CHEMISTRY</text>
  <text x="50" y="124" font-family="serif" font-size="29" font-weight="700" fill="#11161C">Prof. Niyazi A. S. Al-Areqi</text>
  <text x="50" y="156" font-family="sans-serif" font-size="15" font-weight="600" fill="#173B6B">Full Professor of Physical Chemistry · Taiz Univ.</text>
  <text x="50" y="180" font-family="sans-serif" font-size="13.5" font-weight="500" fill="#2D3640">Senior Research Scientist, FLNR / JINR (Dubna)</text>
  <line x1="50" y1="204" x2="520" y2="204" stroke="#D9D3C7" stroke-width="1" />
  <text x="50" y="232" font-family="sans-serif" font-size="12.5" fill="#2D3640">BIMEVOX Solid Electrolytes · Visible-Light Photocatalysis</text>
  <text x="50" y="256" font-family="sans-serif" font-size="12.5" fill="#2D3640">Swift Heavy-Ion Tracks · DFT &amp; Bioinorganic Analytics</text>
  <rect x="50" y="288" width="470" height="62" fill="#FFFFFF" stroke="#D9D3C7" stroke-width="1" />
  <text x="64" y="314" font-family="monospace" font-size="12.5" font-weight="700" fill="#173B6B">77 Articles · 13 Textbooks · 40 Conf. Papers</text>
  <text x="64" y="336" font-family="monospace" font-size="11" fill="#55616D">ORCID 0000-0003-0269-4619 · Scopus 25225132400</text>
  <rect x="550" y="64" width="196" height="243" fill="#FFFFFF" stroke="#121820" stroke-width="1" />
  <text x="648" y="332" text-anchor="middle" font-family="monospace" font-size="11" font-weight="600" fill="#173B6B">TAIZ · DUBNA · AL-SAEED</text>
  <text x="648" y="350" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#55616D">ENGLISH &amp; ARABIC (RTL)</text>
</svg>`;

const bg = await sharp(Buffer.from(svg)).png().toBuffer();
await sharp(bg)
  .composite([{ input: portraitBuf, left: 554, top: 68 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(outPath);

console.log('Generated OG card:', outPath, fs.statSync(outPath).size, 'bytes');
