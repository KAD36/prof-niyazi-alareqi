import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = 'D:/Prof-Chemistry-Portfolio/site/src/data';

function extractTopLevelArrayItems(src, exportMarker) {
  const idx = src.indexOf(exportMarker);
  if (idx < 0) throw new Error(`Missing marker: ${exportMarker}`);
  const eqIdx = src.indexOf('=', idx);
  const openIdx = src.indexOf('[', eqIdx);
  let depth = 0;
  let inStr = null;
  let escape = false;
  let items = [];
  let itemStart = -1;
  let closeIdx = -1;

  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (inStr) {
      if (inStr !== '`' && ch === '\\') escape = true;
      else if (inStr === '`' && ch === '\\') escape = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inStr = ch;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      i = nl < 0 ? src.length : nl;
      continue;
    }
    if (ch === '[') {
      depth++;
      continue;
    }
    if (ch === ']') {
      depth--;
      if (depth === 0) {
        closeIdx = i;
        break;
      }
      continue;
    }
    if (depth === 1 && ch === '{' && itemStart < 0) {
      itemStart = i;
      depth = 2;
      continue;
    }
    if (depth >= 2) {
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 1 && itemStart >= 0) {
          items.push(src.slice(itemStart, i + 1));
          itemStart = -1;
        }
      }
    }
  }
  if (closeIdx < 0) throw new Error(`Unclosed array for ${exportMarker}`);
  return { items, start: idx, end: closeIdx + 1 };
}

function packBatches(items, header, varPrefix, typeAnnot, maxBytes = 5600) {
  const batches = [];
  let cur = [];
  const render = (arr, n) => `${header}\nexport const ${varPrefix}${n}: ${typeAnnot} = [\n  ${arr.join(',\n  ')},\n];\n`;

  for (const item of items) {
    const testArr = [...cur, item];
    const testStr = render(testArr, batches.length + 1);
    if (cur.length > 0 && Buffer.byteLength(testStr, 'utf8') > maxBytes) {
      batches.push(cur);
      cur = [item];
    } else {
      cur = testArr;
    }
  }
  if (cur.length) batches.push(cur);
  return batches.map((arr, idx) => ({
    name: `${varPrefix}${idx + 1}`,
    code: render(arr, idx + 1),
  }));
}

// 1. Split publications.ts
if (!fs.existsSync(path.join(DATA_DIR, 'pubs', 'b1.ts'))) {
  const pubPath = path.join(DATA_DIR, 'publications.ts');
  const src = fs.readFileSync(pubPath, 'utf8');
  const { items } = extractTopLevelArrayItems(src, 'export const JOURNAL_ARTICLES');
  if (items.length !== 77) throw new Error(`Expected 77 articles, got ${items.length}`);

  const metaCode = `import type { Locale } from '../site';

export type ResearchPillar = 'electrolytes' | 'photocatalysis' | 'bioanalytical' | 'polymers';
export type PublicationStatus = 'published' | 'accepted';

export interface JournalArticle {
  id: string;
  year: number;
  title: string;
  journal: string;
  citation: string;
  doi?: string;
  doiUrl?: string;
  status: PublicationStatus;
  pillar: ResearchPillar;
  authorsNote?: string;
}

export const PILLAR_LABELS: Record<ResearchPillar, Record<Locale, string>> = {
  electrolytes: { en: 'BIMEVOX Solid Electrolytes', ar: 'إلكتروليتات BIMEVOX الصلبة' },
  photocatalysis: { en: 'Photocatalysis & Nuclear Materials', ar: 'التحفيز الضوئي والمواد النووية' },
  bioanalytical: { en: 'DFT, Bioinorganic & Analytical', ar: 'النمذجة الكمومية والكيمياء التحليلية' },
  polymers: { en: 'Polymers, Corrosion & Remediation', ar: 'البوليمرات والتآكل والمعالجة' },
};

export const PUB_STATUS_LABELS: Record<PublicationStatus, { en: string; ar: string }> = {
  published: { en: 'Published', ar: 'منشور' },
  accepted: { en: 'Accepted for Publication', ar: 'مقبول للنشر' },
};
`;

  const pubsDir = path.join(DATA_DIR, 'pubs');
  fs.mkdirSync(pubsDir, { recursive: true });
  fs.writeFileSync(path.join(pubsDir, 'meta.ts'), metaCode, 'utf8');

  const batches = packBatches(
    items,
    `import type { JournalArticle } from './meta';\n`,
    'PUBS_BATCH_',
    'JournalArticle[]',
    5500
  );

  batches.forEach((b, i) => {
    fs.writeFileSync(path.join(pubsDir, `b${i + 1}.ts`), b.code, 'utf8');
  });

  const imports = batches.map((b, i) => `import { ${b.name} } from './pubs/b${i + 1}';`).join('\n');
  const spread = batches.map((b) => `...${b.name}`).join(', ');
  const bibStart = src.indexOf('export function buildBibtex');
  const bibFn = src.slice(bibStart);

  const barrel = `export * from './pubs/meta';
import type { JournalArticle } from './pubs/meta';
${imports}

export const JOURNAL_ARTICLES: JournalArticle[] = [${spread}];

${bibFn}`;
  fs.writeFileSync(pubPath, barrel, 'utf8');
  console.log('Split publications.ts into', batches.length, 'batches');
}

// 2. Split booksAndConferences.ts
if (!fs.existsSync(path.join(DATA_DIR, 'books', 'books1.ts'))) {
  const p = path.join(DATA_DIR, 'booksAndConferences.ts');
  const src = fs.readFileSync(p, 'utf8');
  const books = extractTopLevelArrayItems(src, 'export const ACADEMIC_BOOKS');
  const confs = extractTopLevelArrayItems(src, 'export const CONFERENCE_HIGHLIGHTS');
  if (books.items.length !== 13) throw new Error(`Expected 13 books, got ${books.items.length}`);

  const dir = path.join(DATA_DIR, 'books');
  fs.mkdirSync(dir, { recursive: true });

  const typesCode = `import type { Locale } from '../site';

export interface AcademicBook {
  id: string;
  year: string;
  title: Record<Locale, string>;
  publisher: Record<Locale, string>;
  isbn?: string;
  editionNote: Record<Locale, string>;
  lang: string;
}

export interface ConferenceHighlight {
  year: string;
  title: Record<Locale, string>;
  venue: Record<Locale, string>;
}
`;
  fs.writeFileSync(path.join(dir, 'types.ts'), typesCode, 'utf8');

  const bookBatches = packBatches(books.items, `import type { AcademicBook } from './types';\n`, 'BOOKS_', 'AcademicBook[]', 5500);
  const confBatches = packBatches(confs.items, `import type { ConferenceHighlight } from './types';\n`, 'CONFS_', 'ConferenceHighlight[]', 5500);

  bookBatches.forEach((b, i) => fs.writeFileSync(path.join(dir, `books${i + 1}.ts`), b.code, 'utf8'));
  confBatches.forEach((c, i) => fs.writeFileSync(path.join(dir, `confs${i + 1}.ts`), c.code, 'utf8'));

  const barrel = `export * from './books/types';
import type { AcademicBook, ConferenceHighlight } from './books/types';
${bookBatches.map((b, i) => `import { ${b.name} } from './books/books${i + 1}';`).join('\n')}
${confBatches.map((c, i) => `import { ${c.name} } from './books/confs${i + 1}';`).join('\n')}

export const ACADEMIC_BOOKS: AcademicBook[] = [${bookBatches.map((b) => `...${b.name}`).join(', ')}];

export const CONFERENCE_HIGHLIGHTS: ConferenceHighlight[] = [${confBatches.map((c) => `...${c.name}`).join(', ')}];
`;
  fs.writeFileSync(p, barrel, 'utf8');
  console.log('Split booksAndConferences.ts:', bookBatches.length, 'book batches,', confBatches.length, 'conf batches');
}

// 3. Split researchLines.ts
{
  const p = path.join(DATA_DIR, 'researchLines.ts');
  const src = fs.readFileSync(p, 'utf8');
  const lines = extractTopLevelArrayItems(src, 'export const RESEARCH_LINES');
  if (lines.items.length !== 4) throw new Error(`Expected 4 research lines, got ${lines.items.length}`);

  const dir = path.join(DATA_DIR, 'lines');
  fs.mkdirSync(dir, { recursive: true });
  const typeEnd = src.indexOf('export const RESEARCH_LINES');
  fs.writeFileSync(path.join(dir, 'types.ts'), src.slice(0, typeEnd).replace("'./site'", "'../site'"), 'utf8');

  const batches = [];
  lines.items.forEach((item, i) => {
    const code = `import type { ResearchLine } from './types';\n\nexport const RESEARCH_LINE_${i + 1}: ResearchLine = ${item};\n`;
    const bytes = Buffer.byteLength(code, 'utf8');
    if (bytes > 5800) {
      const mIdx = item.indexOf('methodology:');
      if (mIdx < 0) throw new Error(`Line ${i + 1} too big (${bytes}B) and missing methodology:`);
      const headObj = item.slice(0, mIdx).trimEnd() + '\n}';
      const extraProps = item.slice(mIdx, item.lastIndexOf('}')).trim().replace(/,$/, '');
      const codeA = `import type { ResearchLine } from './types';\n\nexport const LINE_${i + 1}_HEAD: Omit<ResearchLine, 'methodology' | 'scholarlyImpact' | 'outcomes'> = ${headObj};\n`;
      const codeB = `import type { ResearchLine } from './types';\nimport { LINE_${i + 1}_HEAD } from './line${i + 1}a';\n\nexport const RESEARCH_LINE_${i + 1}: ResearchLine = {\n  ...LINE_${i + 1}_HEAD,\n  ${extraProps},\n};\n`;
      fs.writeFileSync(path.join(dir, `line${i + 1}a.ts`), codeA, 'utf8');
      fs.writeFileSync(path.join(dir, `line${i + 1}.ts`), codeB, 'utf8');
      console.log(`Line ${i + 1} split cleanly:`, Buffer.byteLength(codeA, 'utf8'), Buffer.byteLength(codeB, 'utf8'));
    } else {
      fs.writeFileSync(path.join(dir, `line${i + 1}.ts`), code, 'utf8');
      console.log(`Line ${i + 1} single file:`, bytes);
    }
    batches.push(`RESEARCH_LINE_${i + 1}`);
  });

  const barrel = `export * from './lines/types';
import type { ResearchLine } from './lines/types';
${[1, 2, 3, 4].map((i) => `import { RESEARCH_LINE_${i} } from './lines/line${i}';`).join('\n')}

export const RESEARCH_LINES: ResearchLine[] = [${batches.join(', ')}];
`;
  fs.writeFileSync(p, barrel, 'utf8');
}

// 4. Split experience.ts
{
  const p = path.join(DATA_DIR, 'experience.ts');
  const src = fs.readFileSync(p, 'utf8');
  const dir = path.join(DATA_DIR, 'exp');
  fs.mkdirSync(dir, { recursive: true });

  const idxTimeline = src.indexOf('export const ACADEMIC_TIMELINE');
  const idxTeaching = src.indexOf('export const TEACHING_PORTFOLIO');
  const idxSup = src.indexOf('export interface ThesisRecord');
  const idxSupArr = src.indexOf('export const SUPERVISED_THESES');
  const idxExamArr = src.indexOf('export const EXAMINED_THESES');
  const idxRev = src.indexOf('export const PEER_REVIEW_LEDGER');

  const typesCode = `import type { Locale } from '../site';\n\nexport interface TimelineRole {\n  id: string;\n  period: Record<Locale, string>;\n  role: Record<Locale, string>;\n  institution: Record<Locale, string>;\n  detail: Record<Locale, string>;\n}\n\nexport interface ThesisRecord {\n  degree: 'Ph.D.' | 'M.Sc.';\n  title: string;\n  candidate?: string;\n  institution: Record<Locale, string>;\n  year: string;\n  role: Record<Locale, string>;\n}\n`;
  fs.writeFileSync(path.join(dir, 'types.ts'), typesCode, 'utf8');

  const timelineItems = extractTopLevelArrayItems(src, 'export const ACADEMIC_TIMELINE').items;
  const tlBatches = packBatches(timelineItems, `import type { TimelineRole } from './types';\n`, 'TIMELINE_', 'TimelineRole[]', 5500);
  tlBatches.forEach((b, i) => fs.writeFileSync(path.join(dir, `tl${i + 1}.ts`), b.code, 'utf8'));

  const teachingCode = `import type { Locale } from '../site';\n\n${src.slice(idxTeaching, idxSup)}`;
  fs.writeFileSync(path.join(dir, 'teaching.ts'), teachingCode, 'utf8');

  const supCode = `import type { ThesisRecord } from './types';\n\n${src.slice(idxSupArr, idxExamArr)}`;
  const examCode = `import type { ThesisRecord } from './types';\n\n${src.slice(idxExamArr, idxRev)}`;
  const serviceCode = `import type { Locale } from '../site';\n\n${src.slice(idxRev)}`;
  fs.writeFileSync(path.join(dir, 'sup.ts'), supCode, 'utf8');
  fs.writeFileSync(path.join(dir, 'exam.ts'), examCode, 'utf8');
  fs.writeFileSync(path.join(dir, 'service.ts'), serviceCode, 'utf8');

  const barrel = `export * from './exp/types';
export * from './exp/teaching';
export * from './exp/sup';
export * from './exp/exam';
export * from './exp/service';
import type { TimelineRole } from './exp/types';
${tlBatches.map((b, i) => `import { ${b.name} } from './exp/tl${i + 1}';`).join('\n')}

export const ACADEMIC_TIMELINE: TimelineRole[] = [${tlBatches.map((b) => `...${b.name}`).join(', ')}];
`;
  fs.writeFileSync(p, barrel, 'utf8');
  console.log('Split experience.ts cleanly');
}

// 5. Split site.ts
{
  const p = path.join(DATA_DIR, 'site.ts');
  const src = fs.readFileSync(p, 'utf8');
  const idxMetrics = src.indexOf('export const VERIFIED_METRICS');
  const coreCode = src.slice(0, idxMetrics);
  const uiCode = `import type { Locale } from './siteCore';\n\n${src.slice(idxMetrics)}`;
  fs.writeFileSync(path.join(DATA_DIR, 'siteCore.ts'), coreCode, 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'siteUi.ts'), uiCode, 'utf8');
  fs.writeFileSync(p, `export * from './siteCore';\nexport * from './siteUi';\n`, 'utf8');
  console.log('Split site.ts cleanly');
}
