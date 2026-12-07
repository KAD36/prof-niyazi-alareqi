import type { Locale } from '../site';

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
