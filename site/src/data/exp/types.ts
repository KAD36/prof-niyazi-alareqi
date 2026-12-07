import type { Locale } from '../site';

export interface TimelineRole {
  id: string;
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  institution: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface ThesisRecord {
  degree: 'Ph.D.' | 'M.Sc.';
  title: string;
  candidate?: string;
  institution: Record<Locale, string>;
  year: string;
  role: Record<Locale, string>;
}
