import type { Locale } from '../site';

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
