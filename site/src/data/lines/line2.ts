import type { ResearchLine } from './types';
import { LINE_2_HEAD } from './line2a';

export const RESEARCH_LINE_2: ResearchLine = {
  ...LINE_2_HEAD,
  methodology: {
      en: 'Combines mesoporous citrate sol–gel synthesis, Chemical Bath Deposition (CBD) on ITO glass with 500 °C annealing, optical Tauc band-gap analysis, FE-SEM/Raman/XRD characterization, kinetic dye photodegradation under visible irradiation (4-SPPN, Methylene Blue, Crystal Violet), and swift heavy ion (SHI) track investigation in ODS steel matrices.',
      ar: 'يجمع المنهج بين التخليق المسامي بالسول–جل، والترسيب بالحمام الكيميائي (CBD) على شرائح ITO، وقياس فجوة الطاقة البصرية (Tauc)، والتوصيف البنيوي بـ FE-SEM وRaman وXRD، وحركية التحلل الضوئي للأصباغ العضوية، ودراسة المسارات الإشعاعية الكامنة في سبائك ODS.',
    },
    scholarlyImpact: {
      en: 'Recognized with the Best Paper Prize at CSDY 2022 (IIUM, Malaysia), published in Nanomaterials (MDPI), Journal of Molecular Catalysis A, Bulletin of GSTU, Journal of Kufa for Chemical Sciences (2026), and Al-Saeed University Journal of Applied Sciences (2026).',
      ar: 'تُوّج هذا المسار بجائزة أفضل بحث في مؤتمر CSDY 2022 بماليزيا، ونُشر في مجلات Nanomaterials وJournal of Molecular Catalysis A وBulletin of GSTU ومجلة الكوفة للعلوم الكيميائية (2026) ومجلة جامعة السعيد للعلوم التطبيقية (2026).',
    },
    outcomes: [
      {
        label: { en: 'Mesoporous Nano-Sized BiFeVOx.y Photocatalysts', ar: 'حفازات BiFeVOx.y النانوية المسامية' },
        detail: {
          en: 'Visible-light removal of organic dyes from wastewaters — Nanomaterials, 12(8) (2022) 1383.',
          ar: 'إزالة الأصباغ العضوية بالضوء المرئي — مجلة Nanomaterials، المجلد 12 (2022)، 1383.',
        },
        href: 'https://doi.org/10.3390/nano12081383',
      },
      {
        label: { en: 'Perovskite Vanadate Oxygen Vacancies (4-SPPN)', ar: 'دور فجوات الأكسجين في تحفيز صبغة 4-SPPN' },
        detail: {
          en: 'Ni(II)-substituted Bi₂VO₅.₅ catalyst — Journal of Molecular Catalysis A: Chemical, 381 (2014) 1–8.',
          ar: 'منشور في Journal of Molecular Catalysis A: Chemical، المجلد 381 (2014)، ص 1–8.',
        },
        href: 'https://doi.org/10.1016/j.molcata.2013.09.035',
      },
      {
        label: { en: 'BiCrVOx Visible-Light Catalysis (2026)', ar: 'التحفيز الضوئي بمركب BiCrVOx (2026)' },
        detail: {
          en: 'Methylene blue degradation under visible-light irradiation — Al-Saeed Univ. J. Appl. Sci., 9(1) (2026) 19–39.',
          ar: 'تفكيك أزرق الميثيلين بالضوء المرئي — مجلة جامعة السعيد للعلوم التطبيقية، 9(1) (2026).',
        },
        href: 'https://doi.org/10.59325/sjas.v9i1.309',
      },
    ],
};
