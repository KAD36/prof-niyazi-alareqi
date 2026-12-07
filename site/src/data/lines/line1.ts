import type { ResearchLine } from './types';
import { LINE_1_HEAD } from './line1a';

export const RESEARCH_LINE_1: ResearchLine = {
  ...LINE_1_HEAD,
  methodology: {
      en: 'Samples are prepared through solid-state reaction, ethylene glycol–citrate sol–gel synthesis, and microwave-assisted calcination. Structural phases and thermal behavior are resolved via powder XRD, FTIR, DSC/DTA, and SEM, while bulk and grain-boundary conductivity is quantified using AC complex impedance spectroscopy and cyclic voltammetry.',
      ar: 'تُحضّر العينات عبر التفاعلات الصلبة، وطريقة المحلول الهلامي (السول–جل) بالإيثيلين جليكول والسترات، والتكليس المدعوم بالموجات الدقيقة. وتُحدَّد البنية البلورية والتحولات الحرارية عبر حيود الأشعة السينية (XRD) وطيف الأشعة تحت الحمراء (FTIR) والتحليل الحراري (DSC/DTA) والمجهر الإلكتروني الماسح، مع قياس الموصلية الكلية وحدود الحبيبات بمطيافية المعاوقة المترددة (AC Impedance) والفولتامترية الحلقية.',
    },
    scholarlyImpact: {
      en: 'Over 25 peer-reviewed papers published across Solid State Ionics, Journal of Alloys and Compounds, Materials Chemistry and Physics, Journal of the European Ceramic Society, Philosophical Magazine, Physica B, Phase Transitions, and Ionics.',
      ar: 'أكثر من 25 بحثاً محكّماً منشوراً في مجلات دولية مرموقة شملت Solid State Ionics وJournal of Alloys and Compounds وMaterials Chemistry and Physics وJournal of the European Ceramic Society وIonics.',
    },
    outcomes: [
      {
        label: { en: 'Microwave-Assisted Sol–Gel γ-BIMNVOX', ar: 'تأثير التكليس الميكروي على γ-BIMNVOX' },
        detail: {
          en: 'Published in Journal of the European Ceramic Society, 33 (2013) 2111–2117.',
          ar: 'منشور في Journal of the European Ceramic Society، المجلد 33 (2013)، ص 2111–2117.',
        },
        href: 'https://doi.org/10.1016/j.jeurceramsoc.2013.03.016',
      },
      {
        label: { en: 'BICUMGVOX Oxide-Ion Conductivity', ar: 'الموصلية الأيونية في إلكتروليت BICUMGVOX' },
        detail: {
          en: 'Published in Solid State Ionics, 261 (2014) 125–130.',
          ar: 'منشور في مجلة Solid State Ionics، المجلد 261 (2014)، ص 125–130.',
        },
        href: 'https://doi.org/10.1016/j.ssi.2014.02.020',
      },
      {
        label: { en: 'Comprehensive BiMeVOx Review', ar: 'مراجعة علمية شاملة لمركبات BiMeVOx' },
        detail: {
          en: 'Transition from polycrystalline SOFC electrolytes to mesoporous nanocatalysts (Ann. Chem. Sci. Res., 2022).',
          ar: 'الانتقال من الإلكتروليتات متعددة البلورات لخلايا الوقود إلى الحفازات النانوية المسامية (2022).',
        },
        href: 'https://doi.org/10.31031/ACSR.2022.03.000558',
      },
    ],
};
