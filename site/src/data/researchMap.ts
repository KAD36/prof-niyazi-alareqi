import type { ResearchLine } from './researchLines';
import type { ResearchPillar } from './publications';
import type { Locale } from './site';

export interface ResearchPathway {
  id: 'bimevox' | 'photocatalysis' | 'heavy-ion' | 'dft-bio' | 'polymers';
  roman: string;
  domain: 'cobalt' | 'solar' | 'oxide' | 'violet' | 'teal';
  lineSlug: ResearchLine['slug'];
  pillar: ResearchPillar;
  title: Record<Locale, string>;
  nodes: {
    material: Record<Locale, string>;
    phenomenon: Record<Locale, string>;
    method: Record<Locale, string>;
    mechanism: Record<Locale, string>;
    application: Record<Locale, string>;
  };
  synthesis: Record<Locale, string>;
  instrumentation: Array<Record<Locale, string>>;
  publicationIds: string[];
}

export type ResearchMapStageKey = keyof ResearchPathway['nodes'];

export interface ResearchMapStage {
  key: ResearchMapStageKey;
  label: Record<Locale, string>;
}

export const RESEARCH_MAP_STAGES: ResearchMapStage[] = [
  { key: 'material', label: { en: 'Materials', ar: 'المادة' } },
  { key: 'phenomenon', label: { en: 'Phenomenon', ar: 'الظاهرة' } },
  { key: 'method', label: { en: 'Method', ar: 'المنهجية' } },
  { key: 'mechanism', label: { en: 'Mechanism', ar: 'الآلية' } },
  { key: 'application', label: { en: 'Application', ar: 'التطبيق' } },
];

export const RESEARCH_PATHWAYS: ResearchPathway[] = [
  {
    id: 'bimevox',
    roman: '01',
    domain: 'cobalt',
    lineSlug: 'bimevox-solid-electrolytes',
    pillar: 'electrolytes',
    title: {
      en: 'Aurivillius BIMEVOX Solid Electrolytes',
      ar: 'إلكتروليتات BIMEVOX الأوريفيليوسية الصلبة',
    },
    nodes: {
      material: {
        en: 'Bi₄V₂O₁₁₋δ (BIMEVOX)',
        ar: 'Bi₄V₂O₁₁₋δ (BIMEVOX)',
      },
      phenomenon: {
        en: 'Oxygen vacancies (α ↔ γ)',
        ar: 'فجوات الأكسجين (α ↔ γ)',
      },
      method: {
        en: 'AC Impedance & Sol–Gel XRD',
        ar: 'المعاوقة المترددة وXRD بالسول–جل',
      },
      mechanism: {
        en: 'Oxide-ion transport',
        ar: 'انتقال أيونات الأكسجين',
      },
      application: {
        en: 'IT-SOFCs',
        ar: 'خلايا الوقود الأكسيدية IT-SOFCs',
      },
    },
    synthesis: {
      en: 'Aliovalent single and double substitutions (Cu–Mg, Mn, Ni–Al, Ce, Hf, Cr, Pb, Ni–Nb) stabilize the disordered γ-Bi₄V₂O₁₁₋δ polymorph from above 570 °C down to 300–550 °C, minimizing grain-boundary resistance for intermediate-temperature solid oxide fuel cells.',
      ar: 'يثبّت التطعيم الأحادي والثنائي متعدد التكافؤ (مثل Cu–Mg وMn وNi–Al وCe وHf وCr وPb وNi–Nb) الطور المضطرب γ-Bi₄V₂O₁₁₋δ من فوق 570 م° إلى 300–550 م°، مما يخفض مقاومة حدود الحبيبات في خلايا الوقود الأكسيدية متوسطة الحرارة.',
    },
    instrumentation: [
      { en: 'Ethylene Glycol–Citrate Sol–Gel', ar: 'التخليق بالسول–جل (إيثيلين جليكول–سترات)' },
      { en: 'Microwave-Assisted Calcination', ar: 'التكليس المدعوم بالموجات الدقيقة' },
      { en: 'Powder XRD & FTIR', ar: 'حيود الأشعة السينية XRD وFTIR' },
      { en: 'DSC / DTA & SEM', ar: 'التحليل الحراري DSC/DTA والمجهر الماسح SEM' },
      { en: 'AC Complex Impedance Spectroscopy', ar: 'مطيافية المعاوقة المترددة AC' },
      { en: 'Cyclic Voltammetry', ar: 'الفولتامترية الحلقية' },
    ],
    publicationIds: ['pub-32', 'pub-23', 'pub-67'],
  },
  {
    id: 'photocatalysis',
    roman: '02',
    domain: 'solar',
    lineSlug: 'photocatalysis-nuclear-tracks',
    pillar: 'photocatalysis',
    title: {
      en: 'Visible-Light Vanadate Photocatalysis',
      ar: 'التحفيز الضوئي بالضوء المرئي في الفانادات المسامية',
    },
    nodes: {
      material: {
        en: 'Aurivillius BiFeVOx·y / Cr',
        ar: 'Aurivillius BiFeVOx·y / Cr',
      },
      phenomenon: {
        en: 'Visible-light excitation',
        ar: 'الإثارة بالضوء المرئي',
      },
      method: {
        en: 'UV-Vis Kinetics & BET',
        ar: 'حركية UV-Vis ومساحة السطح BET',
      },
      mechanism: {
        en: 'Photocatalytic dye degradation',
        ar: 'تحلل الأصباغ الضوئي',
      },
      application: {
        en: 'Water remediation',
        ar: 'معالجة المياه الصناعية',
      },
    },
    synthesis: {
      en: 'Mesoporous citrate sol–gel synthesis and transition-metal doping (Fe, Cr, Ni, Mn) shift the optical Tauc band gap into the visible region (~2.1–2.4 eV) while oxygen vacancies suppress electron–hole recombination during industrial dye degradation.',
      ar: 'تُزيح المسامية النانوية بالسول–جل والتطعيم بالمعادن الانتقالية (Fe وCr وNi وMn) فجوة النطاق البصرية نحو الطيف المرئي (~2.1–2.4 eV)، وتعمل فجوات الأكسجين على كبح إعادة اتحاد الشحنات لتسريع تفكيك الأصباغ.',
    },
    instrumentation: [
      { en: 'Mesoporous Citrate Sol–Gel', ar: 'التخليق المسامي بالسول–جل بالسترات' },
      { en: 'Chemical Bath Deposition (CBD / ITO)', ar: 'الترسيب بالحمام الكيميائي (CBD على ITO)' },
      { en: 'UV-Vis & Tauc Band-Gap Analysis', ar: 'مطيافية UV-Vis وتحليل فجوة تاوك' },
      { en: 'FE-SEM, Raman & XRD', ar: 'مجهر FE-SEM وطيف رامان وXRD' },
      { en: 'BET Surface Area & Dye Kinetics', ar: 'مساحة السطح BET وحركية التحلل الضوئي' },
    ],
    publicationIds: ['pub-61', 'pub-70', 'pub-29'],
  },
  {
    id: 'heavy-ion',
    roman: '03',
    domain: 'oxide',
    lineSlug: 'photocatalysis-nuclear-tracks',
    pillar: 'photocatalysis',
    title: {
      en: 'Swift Heavy-Ion Tracks & Nuclear Materials',
      ar: 'مسارات الأيونات الثقيلة السريعة والمواد النووية',
    },
    nodes: {
      material: {
        en: 'Bi₂VO₅.₅ / ODS Steel',
        ar: 'Bi₂VO₅.₅ / فولاذ ODS',
      },
      phenomenon: {
        en: 'Swift heavy-ion irradiation',
        ar: 'التشعيع بالأيونات الثقيلة السريعة',
      },
      method: {
        en: 'JINR Cyclotron & Track Etching',
        ar: 'مسرّع JINR والتخريش الأثري',
      },
      mechanism: {
        en: 'Latent track formation',
        ar: 'تكوّن المسارات الإشعاعية الكامنة',
      },
      application: {
        en: 'Nuclear & radiation materials',
        ar: 'المواد النووية والإشعاعية',
      },
    },
    synthesis: {
      en: 'Investigations with FLNR / JINR (Dubna) resolve cylindrical latent tracks and radiation-induced defect stabilization in Bi₂VO₅.₅ nanostructures dispersed in oxide dispersion-strengthened (ODS) steel matrices alongside nuclear physics-based simulation architectures.',
      ar: 'تبحث الدراسات المشتركة مع مختبر التفاعلات النووية JINR (دوبنا) في المسارات الأسطوانية الكامنة واستقرار العيوب الإشعاعية في جسيمات Bi₂VO₅.₅ النانوية المشتتة داخل سبائك فولاذ ODS، إلى جانب محاكاة الأنظمة النووية.',
    },
    instrumentation: [
      { en: 'FLNR / JINR Heavy-Ion Cyclotron', ar: 'مسرّع الأيونات الثقيلة FLNR / JINR' },
      { en: 'Latent-Track Etching & Defect Profiling', ar: 'التخريش الأثري وتوصيف العيوب الإشعاعية' },
      { en: 'ODS Steel Matrix Characterization', ar: 'توصيف مصفوفات فولاذ ODS' },
      { en: 'XRD, FE-SEM & Optical Spectroscopy', ar: 'حيود XRD وFE-SEM والمطيافية الضوئية' },
      { en: 'Physics-Based Nuclear Simulation', ar: 'المحاكاة الفيزيائية للأنظمة النووية' },
    ],
    publicationIds: ['pub-71', 'pub-73', 'pub-30'],
  },
  {
    id: 'dft-bio',
    roman: '04',
    domain: 'violet',
    lineSlug: 'dft-bioinorganic-analytical',
    pillar: 'bioanalytical',
    title: {
      en: 'DFT Electronic Structure & Pharmaceutical Sensing',
      ar: 'حسابات DFT والكيمياء الحيوية والاستشعار الدوائي',
    },
    nodes: {
      material: {
        en: 'Cefepime–HSA & Analytes',
        ar: 'Cefepime–HSA ومستحضرات دوائية',
      },
      phenomenon: {
        en: 'Frontier donor–acceptor orbitals',
        ar: 'المدارات الحدودية المانحة–المستقبلة',
      },
      method: {
        en: 'DFT + Fluorescence / Voltammetry',
        ar: 'حسابات DFT والتفلور والفولتامترية',
      },
      mechanism: {
        en: 'Binding energetics & sensing',
        ar: 'طاقات الارتباط والاستشعار الانتقائي',
      },
      application: {
        en: 'Pharmaceutical analysis',
        ar: 'التحليل الدوائي والسريري',
      },
    },
    synthesis: {
      en: 'Combines quantum-chemical DFT optimization, HOMO–LUMO reactivity gaps, and molecular docking with fluorescence quenching, photo-induced cleavage on Human Serum Albumin (HSA), LC-ESI-QTOF/MS screening, and ion-selective pharmaceutical electrodes.',
      ar: 'يربط بين التحسين البنيوي بـ DFT وفجوة المدارات HOMO–LUMO والالتحام الجزيئي مع التفلور الطيفي والانشطار الضوئي على ألبيومين المصل البشري (HSA) ومطيافية الكتلة LC-ESI-QTOF/MS والأقطاب الأيونية الانتقائية.',
    },
    instrumentation: [
      { en: 'DFT Quantum Optimization & Docking', ar: 'حسابات DFT الكمومية والالتحام الجزيئي' },
      { en: 'HSA Fluorescence & Photo-Cleavage', ar: 'تفلور بروتين HSA والانشطار الضوئي' },
      { en: 'LC-ESI-QTOF/MS Profiling', ar: 'الكروماتوغرافيا ومطيافية الكتلة LC-ESI-QTOF/MS' },
      { en: 'Ion-Selective Electrodes (Potentiometry)', ar: 'الأقطاب الأيونية الانتقائية (القياس الجهدي)' },
      { en: 'Ion-Pair Spectrophotometry & AAS', ar: 'المطيافية بالازدواج الأيوني وAAS' },
    ],
    publicationIds: ['pub-69', 'pub-68', 'pub-65'],
  },
  {
    id: 'polymers',
    roman: '05',
    domain: 'teal',
    lineSlug: 'polymers-industrial-remediation',
    pillar: 'polymers',
    title: {
      en: 'Polymers, Radiation Stability & Circular Valorization',
      ar: 'البوليمرات والاستقرار الإشعاعي والتثمين الصناعي',
    },
    nodes: {
      material: {
        en: 'HDPE / PANI / Engine Oil Polyol',
        ar: 'HDPE / PANI / بوليول الزيوت المستهلكة',
      },
      phenomenon: {
        en: 'γ-Irradiation & chemical valorization',
        ar: 'تشعيع جاما والتثمين الكيميائي',
      },
      method: {
        en: 'FTIR, TGA & Mechanical Profiling',
        ar: 'تحليل FTIR وTGA والخواص الميكانيكية',
      },
      mechanism: {
        en: 'Structural crosslinking & sorption',
        ar: 'التشابك البنيوي والامتزاز',
      },
      application: {
        en: 'Circular industrial chemistry',
        ar: 'الكيمياء الصناعية الدائرية',
      },
    },
    synthesis: {
      en: 'Transforms industrial wastes and radiation-sensitive polyolefins through synergistic food-contact γ-stabilization, Portland-cement catalyzed HDPE pyrolysis into diesel-grade fuel, spent engine oil polyurethane foams with starch/zeolite fillers, and heavy-metal sorption.',
      ar: 'يعالج المخلفات الصناعية والبوليمرات الحساسة للإشعاع عبر خلائط تثبيت متآزرة لأشعة جاما، والتكسير الحراري المحفّز بالإسمنت لمخلفات HDPE لإنتاج وقود سائل، وتثمين الزيوت المستهلكة في رغوات البولي يوريثان مع النشا والزيوليت.',
    },
    instrumentation: [
      { en: 'γ-Irradiation & DSC / TGA Profiling', ar: 'تشعيع جاما والتحليل الحراري DSC / TGA' },
      { en: 'FTIR & Crystallinity Analysis', ar: 'مطيافية FTIR وتوصيف التبلور' },
      { en: 'Semi-Batch Catalytic Pyrolysis Reactor', ar: 'مفاعل التحلل الحراري المحفّز نصف الدفعي' },
      { en: 'Foam Density & Mechanical Testing', ar: 'اختبارات الكثافة والصلابة الميكانيكية' },
      { en: 'Heavy-Metal Sorption & Corrosion Kinetics', ar: 'حركية الامتزاز وتثبيط التآكل' },
    ],
    publicationIds: ['pub-72', 'pub-44', 'pub-53'],
  },
];

export type LineDomainKey = 'cobalt' | 'solar' | 'violet' | 'teal';

export interface ResearchLineMeta {
  domain: LineDomainKey;
  pillar: ResearchPillar;
  guidingQuestion: Record<Locale, string>;
}

export const RESEARCH_LINE_META: Record<ResearchLine['slug'], ResearchLineMeta> = {
  'bimevox-solid-electrolytes': {
    domain: 'cobalt',
    pillar: 'electrolytes',
    guidingQuestion: {
      en: 'How can aliovalent doping and oxygen-vacancy stoichiometry retain the disordered γ-Bi₄V₂O₁₁ polymorph down to 300–550 °C for durable IT-SOFCs?',
      ar: 'كيف يمكن للتطعيم متعدد التكافؤ وتوازن فجوات الأكسجين تثبيت الطور γ-Bi₄V₂O₁₁ عالي التوصيل بين 300 و550 م° لخلايا الوقود الأكسيدية الصلبة؟',
    },
  },
  'photocatalysis-nuclear-tracks': {
    domain: 'solar',
    pillar: 'photocatalysis',
    guidingQuestion: {
      en: 'How do d-orbital substitution, oxygen vacancies, CBD multi-oxide coatings, and JINR swift heavy-ion tracks extend vanadate photocatalysis into visible light?',
      ar: 'كيف يسهم التطعيم في المدار d وفجوات الأكسجين والأغشية الرقيقة ومسارات الأيونات الثقيلة بـ JINR في مد نشاط الفانادات التحفيزي نحو الطيف المرئي؟',
    },
  },
  'dft-bioinorganic-analytical': {
    domain: 'violet',
    pillar: 'bioanalytical',
    guidingQuestion: {
      en: 'How do DFT frontier orbital descriptors connect drug–carrier pharmacokinetics on Human Serum Albumin with selective electrochemical and LC-MS assays?',
      ar: 'كيف تربط واصفات المدارات الحدودية في DFT حركية ارتباط الأدوية بألبيومين المصل البشري بطرائق التحليل الكهروكيميائي والكروماتوغرافي الانتقائي؟',
    },
  },
  'polymers-industrial-remediation': {
    domain: 'teal',
    pillar: 'polymers',
    guidingQuestion: {
      en: 'How can synergistic stabilizers, Portland-cement catalytic pyrolysis, and spent-oil polyurethane valorization mitigate γ-radiation scission and industrial waste?',
      ar: 'كيف تقي الخلايا المثبتة المتآزرة والتحلل الحراري المحفّز وتثمين الزيوت المستهلكة من تدهور البوليمرات بأشعة جاما وتعيد توظيف المخلفات الصناعية؟',
    },
  },
};
