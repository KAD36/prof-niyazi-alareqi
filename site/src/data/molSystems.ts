import type { Locale } from './site';

export interface MolSystemSpec {
  id: string;
  shortLabel: Record<Locale, string>;
  formula: string;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  slug: string;
}

export const MOL_SYSTEMS: MolSystemSpec[] = [
  {
    id: 'aurivillius',
    shortLabel: { en: 'BIMEVOX', ar: 'موصلات BIMEVOX' },
    formula: 'Bi₄V₂O₁₁₋δ',
    title: {
      en: 'Aurivillius Layered Perovskite (α → β → γ)',
      ar: 'بنية الأوريفيليوس الطبقية (α → β → γ)',
    },
    caption: {
      en: '[Bi₂O₂]²⁺ fluorite slabs bracketing an oxygen-deficient vanadium oxide layer.',
      ar: 'صفائح [Bi₂O₂]²⁺ تحصر طبقة فجوات الأكسجين البيروفسكيتية الموصلة للأيونات.',
    },
    slug: '/projects/bimevox-solid-electrolytes',
  },
  {
    id: 'photocatalysis',
    shortLabel: { en: 'Photocatalysis', ar: 'التحفيز الضوئي' },
    formula: 'BiFeVOx·y / TiO₂',
    title: {
      en: 'Substituted Vanadate Photocatalyst Lattice',
      ar: 'شبكة حفاز الفانادات المستبدلة تحت الضوء المرئي',
    },
    caption: {
      en: 'Mixed-valence Fe/V octahedral polyhedra narrowing the optical bandgap for dye oxidation.',
      ar: 'متعددات وجوه ثمانية السطوح تقلّص فجوة الطاقة لتحلل الأصباغ بالضوء المرئي.',
    },
    slug: '/projects/photocatalysis-nuclear-tracks',
  },
  {
    id: 'nuclear',
    shortLabel: { en: 'JINR Ion Tracks', ar: 'المسارات الأيونية JINR' },
    formula: 'Bi₂VO₅.₅ (SHI)',
    title: {
      en: 'Swift Heavy-Ion Latent Track Cylinder (JINR Dubna)',
      ar: 'نواة المسار الكامن للأيونات الثقيلة السريعة (JINR)',
    },
    caption: {
      en: 'Cylindrical radial damage zone and ion-induced stabilization in Bi₂VO₅.₅ / ODS steel.',
      ar: 'منطقة الأثر الإشعاعي الأسطوانية وتثبيت الطور في جسيمات Bi₂VO₅.₅ النانوية.',
    },
    slug: '/projects/photocatalysis-nuclear-tracks',
  },
  {
    id: 'dft',
    shortLabel: { en: 'DFT / HSA', ar: 'النمذجة الكمومية DFT' },
    formula: 'Cefepime–HSA',
    title: {
      en: 'Quantum Orbital & Serum Albumin Complex',
      ar: 'المدارات الجزيئية والارتباط مع ألبيومين المصل',
    },
    caption: {
      en: 'Relaxed aromatic ring geometry and HOMO–LUMO frontier donor–acceptor orbitals.',
      ar: 'الهندسة الجزيئية المستقرة ومدارات المانح–المستقبل في الارتباط الدوائي–البروتيني.',
    },
    slug: '/projects/dft-bioinorganic-analytical',
  },
];
