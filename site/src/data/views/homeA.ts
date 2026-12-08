import { IDENTITY, type Locale } from '../site';

export interface InvestigationPillar {
  id: 'structure' | 'defects' | 'transport' | 'measurement';
  domain: 'cobalt' | 'violet' | 'teal' | 'oxide';
  label: Record<Locale, string>;
  question: Record<Locale, string>;
  explanation: Record<Locale, string>;
  techniques: string[];
}

export const INVESTIGATION_PILLARS: InvestigationPillar[] = [
  {
    id: 'structure',
    domain: 'cobalt',
    label: { en: 'Structure', ar: 'البنية البلورية' },
    question: {
      en: 'How does cation geometry dictate polymorph stability?',
      ar: 'كيف تحدد هندسة الكاتيونات استقرار الأطوار البلورية؟',
    },
    explanation: {
      en: 'Resolves α, β, and γ Aurivillius phase transitions, unit-cell distortion, and cation placement across [Bi₂O₂]²⁺ fluorite slabs.',
      ar: 'تحديد التحولات الطورية (α وβ وγ) في مركبات الأوريفيليوس، وتشوه الخلية البلورية، وتوزع الكاتيونات بين صفائح [Bi₂O₂]²⁺.',
    },
    techniques: ['Powder XRD', 'FTIR & Raman', 'FE-SEM', 'Sol–Gel & Microwave Synthesis'],
  },
  {
    id: 'defects',
    domain: 'violet',
    label: { en: 'Defects', ar: 'العيوب والفجوات' },
    question: {
      en: 'How do vacancies and ion tracks reshape electronic states?',
      ar: 'كيف تعيد فجوات الأكسجين ومسارات الأيونات تشكيل الحالات الإلكترونية؟',
    },
    explanation: {
      en: 'Tunes oxygen-vacancy stoichiometry, swift heavy-ion latent track cores, and d-orbital band-gap narrowing into visible wavelengths.',
      ar: 'ضبط قياس تكافؤ فجوات الأكسجين، ومسارات الأيونات الثقيلة السريعة، وتقليص فجوة النطاق نحو الضوء المرئي.',
    },
    techniques: ['Optical Tauc Band Gap', 'DSC / DTA', 'Swift Heavy-Ion Irradiation (JINR)', 'γ-Radiolysis'],
  },
  {
    id: 'transport',
    domain: 'teal',
    label: { en: 'Transport', ar: 'النقل الأيوني والإلكتروني' },
    question: {
      en: 'What separates bulk migration from grain-boundary resistance?',
      ar: 'ما الذي يفصل الهجرة الحجمية عن مقاومة حدود الحبيبات؟',
    },
    explanation: {
      en: 'Quantifies oxide-ion conductivity, activation energies, charge-carrier separation, and photocatalytic dye-degradation kinetics.',
      ar: 'قياس الموصلية الأيونية للأكسجين، وطاقات التنشيط، وفصل حاملات الشحنة، وحركية التحلل الضوئي للأصباغ.',
    },
    techniques: ['AC Complex Impedance', 'Cyclic Voltammetry', 'Chemical Bath Deposition', 'Kinetic Modeling'],
  },
  {
    id: 'measurement',
    domain: 'oxide',
    label: { en: 'Measurement', ar: 'القياس والتوصيف' },
    question: {
      en: 'How do quantum descriptors map onto clinical & industrial assays?',
      ar: 'كيف ترتبط الواصفات الكمومية بالقياسات الدوائية والصناعية؟',
    },
    explanation: {
      en: 'Bridges DFT frontier orbital energies and serum-albumin docking with validated spectroscopic, chromatographic, and electrochemical assays.',
      ar: 'ربط حسابات DFT والالتحام مع ألبيومين المصل البشري بطرائق التحليل الطيفي والكروماتوغرافي والأقطاب الانتقائية.',
    },
    techniques: ['DFT & Molecular Docking', 'Fluorescence Quenching', 'LC-ESI-QTOF/MS', 'Ion-Selective Electrodes'],
  },
];

export function getHomeHeroData(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `${IDENTITY.shortName.en} — Physical Chemistry, Taiz University & JINR`,
      description:
        'Academic monograph of Prof. Niyazi A. S. Al-Areqi (Full Professor of Physical Chemistry, Taiz University; Senior Research Scientist, FLNR/JINR Dubna): Aurivillius BIMEVOX solid electrolytes, photocatalysis, heavy-ion tracks, DFT, 77 articles, and 13 books.',
    },
    ar: {
      title: `${IDENTITY.shortName.ar} — أستاذ الكيمياء الفيزيائية بجامعة تعز وJINR`,
      description:
        'الصفحة الأكاديمية للأستاذ الدكتور نيازي عبد المولى سالم العريقي: أستاذ الكيمياء الفيزيائية بجامعة تعز وعالم بحثي في مختبر التفاعلات النووية JINR بدوبنا — 77 بحثاً محكّماً و13 كتاباً جامعياً.',
    },
  }[locale];

  const heroCopy = isAr
    ? {
        rank: 'أستاذ الكيمياء الفيزيائية · كيمياء وفيزياء المواد',
        portraitCaption: 'جامعة تعز · جامعة السعيد · مختبر التفاعلات النووية JINR',
        portraitAffiliations: ['جامعة تعز', 'جامعة السعيد', 'مختبر التفاعلات النووية JINR'],
        thesis:
          'دراسة كيفية تحكم الاستبدال الذري وهندسة فجوات الأكسجين في التوصيل الأيوني، والتحفيز الضوئي بالضوء المرئي، والتفاعلية الجزيئية عبر الأكاسيد السيراميكية والمواد النانوية والأنظمة الدوائية.',
        primaryCta: 'استكشاف المحاور البحثية',
        secondaryCta: 'تصفح الأبحاث (77)',
        tertiaryCta: 'بدء تعاون بحثي',
        signatureHeading: 'المنهج البحثي',
        signatureSequence: 'البنية البلورية ← الفجوات والعيوب ← الوظيفة ← التطبيق',
        signatureSubtext:
          'من توصيل أيونات الأكسجين والتحفيز الضوئي بالضوء المرئي إلى التأثيرات الإشعاعية والتحليل الدوائي.',
        trustInstitutions: [
          'جامعة تعز',
          'مختبر التفاعلات النووية FLNR / JINR دوبنا',
          'مركز السعيد للبحث العلمي',
        ],
      }
    : {
        rank: 'Full Professor of Physical Chemistry · Materials Chemistry & Physics',
        portraitCaption: 'Taiz University · Al-Saeed University · FLNR / JINR Dubna',
        portraitAffiliations: ['Taiz University', 'Al-Saeed University', 'FLNR / JINR Dubna'],
        thesis:
          'Investigating how atomic substitution and oxygen-vacancy engineering govern ionic transport, visible-light photocatalysis, and molecular reactivity across ceramic oxides, nanomaterials, and pharmaceutical systems.',
        primaryCta: 'Explore the research',
        secondaryCta: 'Browse publications (77)',
        tertiaryCta: 'Start a collaboration',
        signatureHeading: 'Research signature',
        signatureSequence: 'Structure → Defects → Function → Application',
        signatureSubtext:
          'From oxide-ion transport and visible-light photocatalysis to radiation effects and pharmaceutical analysis.',
        trustInstitutions: [
          'Taiz University',
          'FLNR / JINR Dubna',
          'Al-Saeed Center for Scientific Research',
        ],
      };

  const investigationCopy = isAr
    ? {
        heading: 'منهجية البحث العلمي',
        intro:
          'في الإلكتروليتات السيراميكية والحفازات الضوئية والأسطح المشعّعة ومعقدات الدواء بالبروتين، يتحدد الأداء الكلي عند مستوى البنية الذرية والعيوب الشبكية. يتتبع كل برنامج بحثي أربع محطات مترابطة من التخليق إلى القياس الكمي الدقيق.',
        techniquesLabel: 'الطرائق والأجهزة المرجعية',
      }
    : {
        heading: 'What I investigate',
        intro:
          'Across ceramic electrolytes, visible-light photocatalysts, irradiated oxide matrices, and drug–protein complexes, macroscopic performance is governed at the atomic defect level. Each research program connects crystal synthesis with quantitative physical measurement across four lenses.',
        techniquesLabel: 'Core experimental & computational methods',
      };

  return { meta, heroCopy, investigationCopy };
}
