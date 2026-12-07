import type { ResearchLine } from './types';
import { LINE_3_HEAD } from './line3a';

export const RESEARCH_LINE_3: ResearchLine = {
  ...LINE_3_HEAD,
  methodology: {
      en: 'Applies DFT structural optimization and molecular docking for reactivity/binding-affinity mapping, fluorescence quenching & photo-induced cleavage assays on Human Serum Albumin (HSA), LC-ESI-QTOF/MS phytochemical screening, ion-pair spectrophotometry, indirect AAS, and custom potentiometric ion-selective electrodes.',
      ar: 'تعتمد الأبحاث على حسابات DFT والالتحام الجزيئي، ودراسات التفلور والانشطار الضوئي مع بروتين HSA، والفصل الكروماتوغرافي المقترن بمطيافية الكتلة (LC-ESI-QTOF/MS)، والمطيافية الضوئية بالازدواج الأيوني، وبناء أقطاب انتقائية للأيونات لتقدير المضادات الحيوية والمركبات الدوائية.',
    },
    scholarlyImpact: {
      en: 'Published in Journal of Biomolecular Structure and Dynamics (2025), Journal of Molecular Structure (2023), Food Science & Nutrition (Wiley, 2022), and Al-Saeed University Journal of Applied Sciences (2026).',
      ar: 'أبحاث منشورة في Journal of Biomolecular Structure and Dynamics (2025)، وJournal of Molecular Structure (2023)، وFood Science & Nutrition (2022)، ومجلة جامعة السعيد للعلوم التطبيقية (2026).',
    },
    outcomes: [
      {
        label: { en: 'Cefepime – Human Serum Albumin Binding (2025)', ar: 'آلية ارتباط دواء السيفبيم بألبيومين المصل البشري (2025)' },
        detail: {
          en: 'Binding mechanism, photo-induced cleavage & computational studies — J. Biomol. Struct. Dyn., 43(9) (2025).',
          ar: 'دراسة الآلية والانشطار الضوئي والحسابات الحاسوبية — J. Biomol. Struct. Dyn.، المجلد 43(9) (2025).',
        },
        href: 'https://doi.org/10.1080/07391102.2024.2304668',
      },
      {
        label: { en: '1-Phenyl Ethanol DFT & Anticancer Study (2023)', ar: 'حسابات DFT لمشتقات 1-فينيل إيثانول (2023)' },
        detail: {
          en: 'Synthesis, structure characterization & computational anticancer investigation — J. Mol. Struct., 1294 (2023).',
          ar: 'التخليق والتوصيف وحسابات النشاط المضاد للسرطان — Journal of Molecular Structure، 1294 (2023).',
        },
        href: 'https://doi.org/10.1016/j.molstruc.2023.136323',
      },
      {
        label: { en: 'LC-ESI-QTOF/MS Antimicrobial Profiling (2022)', ar: 'توصيف المركبات المضادة للميكروبات بـ LC-ESI-QTOF/MS' },
        detail: {
          en: 'Antimicrobial compounds extracted from vine tea leaves — Food Science & Nutrition, 10 (2022) 422–435.',
          ar: 'منشور في Food Science & Nutrition (دار Wiley)، المجلد 10 (2022)، ص 422–435.',
        },
        href: 'https://doi.org/10.1002/fsn3.2679',
      },
    ],
};
