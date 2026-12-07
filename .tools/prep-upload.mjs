import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ALREADY_UPLOADED = new Set([
  '4bcedd71298b0eafab9a8c28c698120b29760738',
  '563895bf9b9e8ce94ba123a1263bffead884d3cd',
  'ea4b22e7c7ec1ed59b3ce17ff7744ba32b2ec1f1',
  'af46b1ef8f528f03474259940fe6af8236541a8f',
  'a83c0f18605bd31d62764547181057fc5fa3cb81',
  '882b50bbe4e2d1bb9ea3f3d00efb7aacdb1206b3',
  '5490b7f0b858b96d91750c532fe507d7fe0fdcda',
  '877bd58f4c3de45dc55ea677f1895a34924277f0',
  '2cdb7c0cd1b1035511a09cd441d1051613447817',
  'e1e80f0358d8292b3682a12801dd1bfe28259bfb',
  'b49c99070c4052c087bf7f9e1a8e9c156e048109',
  '61cdbbaea193b9803f259c3ad168dec39dd63d33',
  '50bd5a10e6d8aae7c428b4b8e12fc7e5d3de901f',
  '6e7ba0b5f627e5632b4be9e57152702b80b8d7e1',
  '848957cac6b17dce101d4f442922317617367c4d',
  'f28b3fadc2997a0ad3c9bac03b23808608b93d37',
  'f48422f5b8140f22676c8cca7cba1686e5c7f6f8',
  '05398faf4fa2ab163900bdfd24b6afdfafcab39e',
  '8572aaff7492bae52dede2be3066a3674fc32275',
  '2b078a0f96eb7382426afc21e79c7a89c8d8ed27',
  '08b32d90c40844e0839e8453045f379b2a788af1',
  '4101233422486b02a081e6c4190299c885f9ca4b',
  '59e6f528cf0948de97edcb5c2121ab5633ee66f0',
  '54b91495ff371ff2b8c1908cf5acecb9f176e08b',
  'cdb5e3f03b2858a6c22356f17ad9104e93a359a0',
  '666ae0d35b7c34bc7d147721d7488075fd505c1b',
  '80267836f1141a16847cdfb5775b3aa5f4a3df04',
  '82089f82233a7173463d568a90e3e51914fd9b3e',
  'f8f56bdf1d8718cb047712da96c8b50b503e622e',
  'e405980e9f253649e720f7ed80e352003440980a',
]);

const root = 'D:/Prof-Chemistry-Portfolio/site';
const all = [];
const todo = [];
let maxNew = 0;

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['node_modules', 'dist', '.astro'].includes(ent.name)) continue;
      walk(p);
    } else {
      if (['.npmrc', 'package-lock.json', 'niyazi-portrait.png', 'og-card.png', 'og-card.jpg'].includes(ent.name)) continue;
      const rel = path.relative(root, p).replace(/\\/g, '/');
      const buf = fs.readFileSync(p);
      const sha = crypto.createHash('sha1').update(buf).digest('hex');
      all.push({ file: rel, sha, size: buf.length });
      if (!ALREADY_UPLOADED.has(sha)) {
        if (buf.length > maxNew) maxNew = buf.length;
        todo.push({ file: rel, sha, size: buf.length, b64: buf.toString('base64') });
      }
    }
  }
}

walk(root);
all.sort((a, b) => a.file.localeCompare(b.file));
todo.sort((a, b) => a.file.localeCompare(b.file));

const outDir = 'D:/Prof-Chemistry-Portfolio/.cache/temp/b64';
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync('D:/Prof-Chemistry-Portfolio/.cache/temp/deploy_all.json', JSON.stringify(all, null, 2));

// Pack todo into group files of 10 items each so reads are fast and compact
for (let g = 0; g < todo.length; g += 10) {
  const slice = todo.slice(g, g + 10);
  const gId = String(Math.floor(g / 10)).padStart(2, '0');
  const lines = slice.map((item) => JSON.stringify(item));
  fs.writeFileSync(path.join(outDir, `g${gId}.jsonl`), lines.join('\n') + '\n');
}

console.log({ totalDeployFiles: all.length, alreadyUploaded: all.length - todo.length, remaining: todo.length, groups: Math.ceil(todo.length / 10), maxNewBytes: maxNew });
