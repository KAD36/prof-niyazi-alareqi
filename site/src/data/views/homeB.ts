import type { Locale } from '../site';

export const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV'] as const;
export const LINE_FORMULAS = ['Bi₄V₂O₁₁₋δ', 'BiFeVOx·y / SHI', 'DFT · Cefepime–HSA', 'HDPE / PANI / γ-Ray'] as const;
export const LINE_DOMAINS = ['cobalt', 'violet', 'teal', 'oxide'] as const;

export const PROGRAM_QUESTIONS: Record<string, { question: Record<Locale, string>; application: Record<Locale, string> }> = {
  'bimevox-solid-electrolytes': {
    question: {
      en: 'How can oxygen vacancies and aliovalent dopants stabilize γ-Bi₄V₂O₁₁ for lower-temperature ion transport?',
      ar: 'كيف تثبّت فجوات الأكسجين والتطعيم متعدد التكافؤ الطور γ-Bi₄V₂O₁₁ لنقل أيوني أعلى في حرارة متوسطة؟',
    },
    application: {
      en: 'IT-SOFC solid electrolytes · AC impedance spectroscopy',
      ar: 'إلكتروليتات خلايا الوقود الصلبة · مطيافية المعاوقة المترددة',
    },
  },
  'photocatalysis-nuclear-tracks': {
    question: {
      en: 'How do mixed-valence vanadates and swift heavy-ion tracks extend photocatalysis into visible light?',
      ar: 'كيف يوسّع التطعيم بالفانادات ومسارات الأيونات الثقيلة نشاط التحفيز الضوئي إلى الطيف المرئي؟',
    },
    application: {
      en: 'Wastewater dye remediation · CBD thin films · JINR irradiation',
      ar: 'معالجة مياه الأصباغ · الأغشية الرقيقة · التشعيع الأيوني في JINR',
    },
  },
  'dft-bioinorganic-analytical': {
    question: {
      en: 'How do frontier molecular orbitals govern antibiotic binding to serum albumin and selective sensing?',
      ar: 'كيف تحكم المدارات الجزيئية الحدودية ارتباط المضادات الحيوية بألبيومين المصل والانتقائية التحليلية؟',
    },
    application: {
      en: 'Drug–protein kinetics · LC-ESI-QTOF/MS · Ion-selective electrodes',
      ar: 'حركية الدواء والبروتين · مطيافية الكتلة · الأقطاب الأيونية الانتقائية',
    },
  },
  'polymers-industrial-remediation': {
    question: {
      en: 'How can γ-stabilization, catalytic pyrolysis, and waste-oil polyols transform industrial polymers?',
      ar: 'كيف يحوّل التثبيت الإشعاعي والتحلل الحراري المحفّز مخلفات البوليمرات والزيوت إلى مواد مستدامة؟',
    },
    application: {
      en: 'γ-sterilized LDPE/PP · Spent-oil PU foams · Corrosion & sorption',
      ar: 'تثبيت البولي إيثيلين · رغوات البولي يوريثان · التآكل والامتزاز',
    },
  },
};

export interface VerifiedFinding {
  id: string;
  year: number;
  domain: 'cobalt' | 'violet' | 'teal';
  domainLabel: Record<Locale, string>;
  title: string;
  journal: string;
  citationMeta: string;
  doi: string;
  finding: Record<Locale, string>;
}

/**
 * Three landmark peer-reviewed findings strictly verified against src/data/pubs/b1.ts, b2.ts, and b5.ts.
 */
export const LANDMARK_FINDINGS: VerifiedFinding[] = [
  {
    id: 'pub-32',
    year: 2014,
    domain: 'cobalt',
    domainLabel: { en: 'Solid-State Ionics', ar: 'الأيونيات الصلبة' },
    title: 'Study of phase stabilization and oxide-ion conductivity in BICUMGVOX solid electrolyte',
    journal: 'Solid State Ionics',
    citationMeta: '261 (2014) 125–130 · Elsevier B.V.',
    doi: '10.1016/j.ssi.2014.02.020',
    finding: {
      en: 'Cu(II)–Mg(II) double substitution stabilizes the disordered γ′-Bi₄V₂O₁₁ polymorph down to intermediate temperatures, lowering activation barriers for bulk oxide-ion conduction.',
      ar: 'يثبّت الاستبدال المزدوج بالنحاس والمغنيسيوم الطور γ′ المضطرب في درجات الحرارة المتوسطة، ما يخفض طاقة التنشيط للتوصيل الأيوني للأكسجين.',
    },
  },
  {
    id: 'pub-61',
    year: 2022,
    domain: 'violet',
    domainLabel: { en: 'Visible-Light Photocatalysis', ar: 'التحفيز الضوئي المرئي' },
    title: 'Mesoporous Nano-Sized BiFeVOx.y Phases for Removal of Organic Dyes from Wastewaters by Visible Light Photocatalytic Degradation',
    journal: 'Nanomaterials',
    citationMeta: '12(8) (2022) 1383, 1–16 · MDPI',
    doi: '10.3390/nano12081383',
    finding: {
      en: 'Mesoporous Fe-substituted Aurivillius nanocatalysts narrow the optical band gap into visible light and suppress charge recombination for rapid wastewater dye mineralization.',
      ar: 'تقلّص الحفازات النانوية المسامية BiFeVOx.y فجوة النطاق الضوئية إلى الطيف المرئي وتحدّ من إعادة اتحاد الشحنات لتسريع تفكيك الأصباغ الصناعية.',
    },
  },
  {
    id: 'pub-69',
    year: 2025,
    domain: 'teal',
    domainLabel: { en: 'DFT & Bioinorganic Chemistry', ar: 'DFT والكيمياء الحيوية' },
    title: 'Binding mechanism, photo-induced cleavage and computational studies of interaction cefepime drug with Human serum albumin',
    journal: 'Journal of Biomolecular Structure and Dynamics',
    citationMeta: '43(9) (2025) 4648–4658 · Taylor & Francis',
    doi: '10.1080/07391102.2024.2304668',
    finding: {
      en: 'Integrates fluorescence quenching, photo-induced cleavage, DFT frontier orbitals, and docking to resolve cefepime’s thermodynamic binding site on human serum albumin.',
      ar: 'يدمج التفلور الطيفي والانشطار الضوئي وحسابات DFT والالتحام الجزيئي لتحديد موقع الارتباط والديناميكا الحرارية لدواء سيفبيم مع ألبيومين المصل البشري.',
    },
  },
];

export interface CareerMilestone {
  year: Record<Locale, string>;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    year: { en: '2000', ar: '2000' },
    title: { en: 'B.Sc. Chemistry at Taiz University', ar: 'بكالوريوس الكيمياء بجامعة تعز' },
    detail: {
      en: 'Graduated in Chemistry/Biology (2000) and served as Demonstrator in Chemistry (2001–2005).',
      ar: 'التخرج في الكيمياء/الأحياء (2000) والعمل معيداً بقسم الكيمياء (2001–2005).',
    },
  },
  {
    year: { en: '2007–2010', ar: '2007–2010' },
    title: { en: 'M.Sc. & Ph.D. at Aligarh Muslim University', ar: 'الماجستير والدكتوراه بجامعة عليجار' },
    detail: {
      en: 'M.Sc. Physical Chemistry & Best Presented Ph.D. Thesis in Materials Chemistry & Physics (AMU, 2010).',
      ar: 'ماجستير الكيمياء الفيزيائية وأفضل أطروحة دكتوراه في كيمياء وفيزياء المواد (2010).',
    },
  },
  {
    year: { en: '2010–2022', ar: '2010–2022' },
    title: { en: 'Teaching, Labs & Full Professorship', ar: 'التدريس والمختبرات والأستاذية' },
    detail: {
      en: 'Taiz University faculty service culminating in Dean of Laboratories & Full Professor of Physical Chemistry (2022).',
      ar: 'التدرج الأكاديمي بجامعة تعز وصولاً لعمادة المعامل وترقية الأستاذية في الكيمياء الفيزيائية (2022).',
    },
  },
  {
    year: { en: '2023–present', ar: '2023–الآن' },
    title: { en: 'Senior Research Scientist, FLNR / JINR Dubna', ar: 'عالم بحثي كبير في JINR دوبنا' },
    detail: {
      en: 'Laboratory of Nuclear Reactions research on swift heavy-ion tracks and irradiated oxide nanomaterials.',
      ar: 'أبحاث مختبر التفاعلات النووية حول المسارات الأيونية السريعة والمواد النانوية الأكسيدية.',
    },
  },
  {
    year: { en: '2026', ar: '2026' },
    title: { en: 'Dean of Al-Saeed Research Center & Publishing', ar: 'عميد مركز السعيد للبحث والنشر' },
    detail: {
      en: 'Leading scientific research strategy and authoring/translating university chemistry monographs.',
      ar: 'قيادة مركز السعيد للبحث العلمي ودار النشر وتأليف وترجمة المؤلفات الكيميائية الجامعية.',
    },
  },
];

export interface RecordMetricTile {
  count: string;
  label: Record<Locale, string>;
  sub: Record<Locale, string>;
  href: string;
}

export function getResearchRecordTiles(prefix: string): RecordMetricTile[] {
  return [
    {
      count: '77',
      label: { en: 'Peer-reviewed articles', ar: 'بحثاً علمياً محكّماً' },
      sub: { en: 'Elsevier, Springer, Taylor & Francis, MDPI', ar: 'منشورة في مجلات دولية وإقليمية مفهرسة' },
      href: `${prefix}/research#articles-catalogue`,
    },
    {
      count: '13',
      label: { en: 'Textbooks, translations & lab manuals', ar: 'كتاباً ودليلاً مخبرياً' },
      sub: { en: 'English & Arabic editions (2012–2026)', ar: 'مؤلفات منهجية وترجمات معتمدة (2012–2026)' },
      href: `${prefix}/books`,
    },
    {
      count: '40',
      label: { en: 'Conference papers', ar: 'ورقة وبحثاً في مؤتمرات' },
      sub: { en: 'India, Belarus, Malaysia, Turkey & Yemen', ar: 'مشاركات دولية وعروض علمية محكّمة' },
      href: `${prefix}/research#conferences`,
    },
    {
      count: '6',
      label: { en: 'Supervised / co-supervised theses', ar: 'رسائل ماجستير ودكتوراه مشرف عليها' },
      sub: { en: 'Alongside 5 examined M.Sc. & Ph.D. theses', ar: 'إلى جانب مناقشة وتحكيم 5 أطروحات جامعية' },
      href: `${prefix}/experience#supervision`,
    },
    {
      count: '19',
      label: { en: 'Refereed journals & conferences', ar: 'مجلة ومؤتمراً في سجل التحكيم' },
      sub: { en: 'Materials Chemistry & Physics, Chem. Eng. J., PCCP', ar: 'تحكيم دوري لدى Elsevier وSpringer وRSC' },
      href: `${prefix}/experience#peer-review`,
    },
    {
      count: '4',
      label: { en: 'Sustained research programs', ar: 'محاور بحثية مستدامة' },
      sub: { en: 'Oxide ionics, photocatalysis, DFT & polymers', ar: 'الأيونيات الصلبة، التحفيز الضوئي، DFT، البوليمرات' },
      href: `${prefix}/projects`,
    },
  ];
}

export function getHomeSectionCopy(locale: Locale) {
  return locale === 'ar'
    ? {
        programsHeading: 'المحاور البحثية الرئيسية',
        programsIntro:
          'أربعة مسارات تجريبية وحاسوبية متكاملة تربط كيمياء الحالة الصلبة والتحفيز الضوئي بالنمذجة الكمومية والكيمياء الصناعية.',
        programLink: 'تفاصيل المحور',
        researchMapLink: 'استكشف خريطة البحث التفاعلية',
        findingsHeading: 'نتائج علمية مختارة',
        findingsIntro:
          'ثلاث أوراق محكّمة توثّق الانتقال من تثبيت البنية البلورية لموصلات الأكسيد إلى التحفيز الضوئي المرئي والارتباط الجزيئي.',
        findingsAll: 'استعراض السجل الكامل (77 بحثاً)',
        readPaperDoi: 'قراءة الورقة العلمية (DOI)',
        careerHeading: 'المسيرة الأكاديمية (2000 ← 2026)',
        careerCta: 'المسيرة الكاملة والتدريس والإشراف',
        recordHeading: 'الحصيلة البحثية الموثّقة',
        recordLead: 'اضغط على أي مؤشر للانتقال مباشرة إلى الفهرس أو السجل الموثّق المقابل.',
        booksHeading: 'الكتب والمؤلفات الجامعية (13)',
        booksText:
          'تضم مؤلفين في الكيمياء الفيزيائية بالإنجليزية بالاشتراك مع جامعة سوخوي التقنية بيلاروسيا (2026) وسبعة كتب وأدلة مخبرية بالعربية، أبرزها ترجمة كتاب الكيمياء الكهربائية لفيليب ريجر.',
        booksCta: 'استعراض الكتب الـ 13',
        metricsHeading: 'المؤشرات القياسية المعتمدة',
        profilesHeading: 'الملفات البحثية وقواعد البيانات',
        contactHeading: 'الإشراف الأكاديمي والتواصل العلمي',
        contactText:
          'لاستفسارات الإشراف على رسائل الماجستير والدكتوراه، والتعاون البحثي في قياسات الحالة الصلبة والتشعيع النووي، ودعوات التحكيم ومناقشة الأطروحات.',
        contactCta: 'بيانات التواصل والإرشادات',
        contactCareerCta: 'المسيرة الأكاديمية والتدريس',
      }
    : {
        programsHeading: 'Core Research Programs',
        programsIntro:
          'Four sustained experimental and computational lines linking solid-state oxide chemistry and visible-light catalysis to quantum modeling and polymer valorization.',
        programLink: 'Inspect program dossier',
        researchMapLink: 'Explore the interactive Research Map',
        findingsHeading: 'Selected findings',
        findingsIntro:
          'Three verified peer-reviewed studies marking progress from doped Aurivillius ion conductors to mesoporous visible-light photocatalysts and serum albumin binding mechanisms.',
        findingsAll: 'Browse complete 77-article bibliography',
        readPaperDoi: 'Read the paper (DOI)',
        careerHeading: 'Academic Journey (2000 → 2026)',
        careerCta: 'Full academic career & teaching portfolio',
        recordHeading: 'Research record',
        recordLead: 'Verified totals from curriculum vitae records—select any figure to open its complete archive.',
        booksHeading: 'Textbooks & Laboratory Manuals (13)',
        booksText:
          'Includes two English Physical Chemistry textbooks published with Sukhoi State Technical University of Gomel (2026) and seven Arabic university volumes—highlighted by an authorized translation of Philip H. Rieger’s Electrochemistry.',
        booksCta: 'Open all 13 editions',
        metricsHeading: 'Verified Citation Metrics',
        profilesHeading: 'External Research Profiles',
        contactHeading: 'Graduate Supervision & Academic Office',
        contactText:
          'Prospective M.Sc. and Ph.D. candidates, visiting collaborators in solid-state characterization or heavy-ion irradiation, and editorial or thesis examination invitations may correspond directly by institutional email.',
        contactCta: 'Contact & Supervision Guide',
        contactCareerCta: 'Academic Career & Teaching',
      };
}
