export * from './pubs/meta';
import type { JournalArticle } from './pubs/meta';
import { PUBS_BATCH_1 } from './pubs/b1';
import { PUBS_BATCH_2 } from './pubs/b2';
import { PUBS_BATCH_3 } from './pubs/b3';
import { PUBS_BATCH_4 } from './pubs/b4';
import { PUBS_BATCH_5 } from './pubs/b5';
import { PUBS_BATCH_6 } from './pubs/b6';
import { PUBS_BATCH_7 } from './pubs/b7';
import { PUBS_BATCH_8 } from './pubs/b8';

export const JOURNAL_ARTICLES: JournalArticle[] = [...PUBS_BATCH_1, ...PUBS_BATCH_2, ...PUBS_BATCH_3, ...PUBS_BATCH_4, ...PUBS_BATCH_5, ...PUBS_BATCH_6, ...PUBS_BATCH_7, ...PUBS_BATCH_8];

export function buildBibtex(pub: JournalArticle): string {
  const cleanAuthors = pub.authors.replace(/,\s*/g, ' and ');
  const key = `AlAreqi${pub.year}_${pub.cvNum.replace(/[^a-zA-Z0-9]/g, '')}`;
  const lines = [
    `@article{${key},`,
    `  author  = {${cleanAuthors}},`,
    `  title   = {${pub.title}},`,
    `  journal = {${pub.journal}},`,
    `  year    = {${pub.year}},`,
    `  note    = {${pub.citationMeta}},`,
  ];
  if (pub.doi) {
    lines.push(`  doi     = {${pub.doi}},`);
  }
  lines.push('}');
  return lines.join('\n');
}
