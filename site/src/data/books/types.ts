import type { Locale } from '../site';

export type BookCategory = 'textbook' | 'translation' | 'manual';

export interface AcademicBook {
  id: number;
  title: string;
  titleArNote?: string;
  authors: string;
  editionOrScope: Record<Locale, string>;
  publisher: Record<Locale, string>;
  year: string;
  url?: string;
  language: 'EN' | 'AR';
  category?: BookCategory;
}

export interface ConferenceHighlight {
  year: string;
  event: Record<Locale, string>;
  location: Record<Locale, string>;
  contribution: Record<Locale, string>;
}
