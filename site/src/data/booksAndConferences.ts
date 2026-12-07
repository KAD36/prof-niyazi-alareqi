export * from './books/types';
import type { AcademicBook, ConferenceHighlight } from './books/types';
import { BOOKS_1 } from './books/books1';
import { BOOKS_2 } from './books/books2';
import { CONFS_1 } from './books/confs1';
import { CONFS_2 } from './books/confs2';

export const ACADEMIC_BOOKS: AcademicBook[] = [...BOOKS_1, ...BOOKS_2];

export const CONFERENCE_HIGHLIGHTS: ConferenceHighlight[] = [...CONFS_1, ...CONFS_2];
