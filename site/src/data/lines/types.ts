import type { Locale } from '../site';

export interface ResearchOutcome {
  label: Record<Locale, string>;
  detail: Record<Locale, string>;
  href?: string;
}

export interface ResearchLine {
  slug: 'bimevox-solid-electrolytes' | 'photocatalysis-nuclear-tracks' | 'dft-bioinorganic-analytical' | 'polymers-industrial-remediation';
  visualType: 'aurivillius' | 'photocatalysis' | 'dft' | 'polymers';
  category: Record<Locale, string>;
  timeframe: Record<Locale, string>;
  statusSummary: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  keywords: string[];
  context: Record<Locale, string>;
  methodology: Record<Locale, string>;
  scholarlyImpact: Record<Locale, string>;
  outcomes: ResearchOutcome[];
}

