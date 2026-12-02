import type { Locale } from './site';

export interface TimelineRole {
  role: Record<Locale, string>;
  organization: Record<Locale, string>;
  location: Record<Locale, string>;
  period: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export const ACADEMIC_TIMELINE: TimelineRole[] = [
  {
    role: {
      en: 'Dean of Al-Saeed Center for Scientific Research (SCSR) & Manager of Al-Saeed Printing & Publishing House (SPPH)',
      ar: 'عميد مركز السعيد للبحث العلمي (SCSR) ومدير دار السعيد للطباعة والنشر (SPPH)',
    },
    organization: { en: 'Al-Saeed University', ar: 'جامعة السعيد' },
    location: { en: 'Taiz, Yemen', ar: 'تعز، اليمن' },
    period: { en: 'Feb & Jun 2026 – Present', ar: 'فبراير ويونيو 2026 – الآن' },
    highlights: {
      en: [
        'Appointed Dean of Al-Saeed Center for Scientific Research (17 Feb 2026) and Manager of Al-Saeed Printing & Publishing House (29 Jun 2026).',
        'Co-authored and published 7 Arabic chemistry textbooks and lab manuals (including Philip H. Rieger’s Electrochemistry translation) in 2026.',
      ],
      ar: [
        'تولّي عمادة مركز السعيد للبحث العلمي (17 فبراير 2026) وإدارة دار السعيد للطباعة والنشر (29 يونيو 2026).',
        'تأليف ونشر 7 كتب وأدلة مختبرية جامعية باللغة العربية عام 2026 (من ضمنها ترجمة كتاب الكيمياء الكهربائية لريجر).',
      ],
    },
  },
  {
    role: {
      en: 'Senior Research Scientist — Laboratory of Nuclear Reactions',
      ar: 'عالم بحثي كبير — مختبر التفاعلات النووية',
    },
    organization: { en: 'Joint Institute for Nuclear Research (JINR)', ar: 'المعهد المشترك للبحوث النووية (JINR)' },
    location: { en: 'Dubna, Moscow Region, Russia', ar: 'دوبنا، منطقة موسكو، روسيا' },
    period: { en: 'Dec 2023 – Present', ar: 'ديسمبر 2023 – الآن' },
    highlights: {
      en: [
        'Senior Research Scientist conducting materials and nuclear-reaction irradiation studies since 19 Dec 2023.',
        'Investigated swift heavy ion-induced latent tracks and photocatalytic enhancement in Aurivillius Bi₂VO₅.₅ nanoparticles in ODS steel (2026).',
      ],
      ar: [
        'العمل عالماً بحثياً كبيراً في مختبر التفاعلات النووية بدوبنا منذ 19 ديسمبر 2023.',
        'إجراء أبحاث المسارات الكامنة المستحثة بالأيونات الثقيلة السريعة وتعزيز التحفيز الضوئي لجسيمات Bi₂VO₅.₅ النانوية.',
      ],
    },
  },
  {
    role: {
      en: 'Full Professor of Physical Chemistry & Dean of Directorate for Laboratories, Workshops, Equipping & Investment',
      ar: 'أستاذ الكيمياء الفيزيائية ورئيس (بدرجة عميد) دائرة المعامل والورش والتجهيزات والاستثمار',
    },
    organization: { en: 'Taiz University', ar: 'جامعة تعز' },
    location: { en: 'Taiz, Yemen', ar: 'تعز، اليمن' },
    period: { en: 'Feb & Dec 2022 – Present', ar: 'فبراير وديسمبر 2022 – الآن' },
    highlights: {
      en: [
        'Promoted to Full Professor of Physical Chemistry on 20 December 2022.',
        'Appointed Dean of Laboratories, Workshops, Equipping & Investment (16 Feb 2022), plus Coordination Manager of the AWB-USF technician training program.',
        'Editorial Manager of Bulletin of Faculty of Applied Science (BFAS) and General Coordinator of ICTSA & 4SRIC conferences.',
      ],
      ar: [
        'الترقية إلى درجة أستاذ (بروفيسور) في الكيمياء الفيزيائية بتاريخ 20 ديسمبر 2022.',
        'تكليف عميداً لدائرة المعامل والورش والتجهيزات والاستثمار (16 فبراير 2022) ومنسقاً لبرنامج AWB-USF لتدريب أمناء وفنيي المختبرات.',
        'مدير تحرير مجلة كلية العلوم التطبيقية (BFAS) والأمين العام والمنسق لمؤتمرات ICTSA و4SRIC.',
      ],
    },
  },
  {
    role: {
      en: 'Consultant of Industrial Affairs & Executive Manager of Japan R&D Laboratory Fund',
      ar: 'مستشار الشؤون الصناعية وضبط الجودة والمدير التنفيذي لمنحة التجهيزات اليابانية',
    },
    organization: {
      en: 'Yemen Standardization, Metrology & Quality Control Org. (YSMO) & Taiz University',
      ar: 'الهيئة اليمنية للمواصفات والمقاييس (YSMO) وجامعة تعز',
    },
    location: { en: 'Yemen', ar: 'اليمن' },
    period: { en: '2021 – Present', ar: '2021 – الآن' },
    highlights: {
      en: [
        'Consultant of Industrial Affairs & Quality Control at YSMO (since 20 Nov 2021).',
        'Executive Manager of the Japan R&D Fund for Equipping and Learning Facilities at Taiz University.',
      ],
      ar: [
        'مستشار الشؤون الصناعية وضبط الجودة لدى الهيئة اليمنية للمواصفات والمقاييس (منذ 20 نوفمبر 2021).',
        'المدير التنفيذي لمنحة الجمعية اليابانية للتجهيزات المعملية والتعليمية بجامعة تعز.',
      ],
    },
  },
  {
    role: {
      en: 'Associate Professor (2017) & Assistant Professor of Physical Chemistry (2010)',
      ar: 'أستاذ مشارك (2017) وأستاذ مساعد في الكيمياء الفيزيائية (2010)',
    },
    organization: {
      en: 'Dept. of Chemistry & Dept. of Industrial Chemistry, Taiz University',
      ar: 'قسم الكيمياء وقسم الكيمياء الصناعية — كلية العلوم التطبيقية، جامعة تعز',
    },
    location: { en: 'Taiz, Yemen', ar: 'تعز، اليمن' },
    period: { en: 'Jun 2010 – Dec 2022', ar: 'يونيو 2010 – ديسمبر 2022' },
    highlights: {
      en: [
        'Assistant Professor (28 Jun 2010) and Associate Professor (Apr 2017); joined Dept. of Industrial Chemistry in Dec 2012.',
        'Authored 5 formal course specifications for World Bank-funded Industrial Chemistry (ICP) and Dutch-funded BETEP programs.',
        'Awarded Golden Distinction Medal for Best Distinguishable Academicians at Taiz University (13 Dec 2012).',
      ],
      ar: [
        'أستاذ مساعد (28 يونيو 2010) ثم أستاذ مشارك (أبريل 2017)، وعضو هيئة تدريس بقسم الكيمياء الصناعية منذ ديسمبر 2012.',
        'إعداد 5 توصيفات لمقررات جامعية لبرنامجي الكيمياء الصناعية (ICP) وإعداد المعلم (BETEP).',
        'حائز على درع التمييز الذهبي لأفضل الباحثين والأكاديميين البارزين بجامعة تعز (13 ديسمبر 2012).',
      ],
    },
  },
  {
    role: {
      en: 'Ph.D. in Materials Chemistry & Physics · M.Sc. in Physical Chemistry',
      ar: 'دكتوراه في كيمياء وفيزياء المواد · ماجستير في الكيمياء الفيزيائية',
    },
    organization: { en: 'Aligarh Muslim University (AMU)', ar: 'جامعة عليجار الإسلامية (AMU)' },
    location: { en: 'Aligarh, India', ar: 'عليجار، الهند' },
    period: { en: '2005 – May 2010', ar: '2005 – مايو 2010' },
    highlights: {
      en: [
        'Earned M.Sc. in Physical Chemistry (27 Aug 2007) and Ph.D. in Materials Chemistry & Physics (20 May 2010).',
        'Ph.D. recognized as Best Presented Ph.D. Thesis for the Faculty of Science, AMU (AMU Gazette, Vol. 47, No. 4, Apr 2010).',
      ],
      ar: [
        'ماجستير العلوم في الكيمياء الفيزيائية (27 أغسطس 2007) ودكتوراه الفلسفة في كيمياء وفيزياء المواد (20 مايو 2010).',
        'جائزة أفضل أطروحة دكتوراه في كلية العلوم بجامعة عليجار الإسلامية لعام 2010.',
      ],
    },
  },
  {
    role: {
      en: 'B.Sc. in Chemistry/Biology (2000) & Demonstrator (2001–2005)',
      ar: 'بكالوريوس كيمياء/أحياء (2000) ومعيد في قسم الكيمياء (2001–2005)',
    },
    organization: { en: 'Taiz University', ar: 'جامعة تعز' },
    location: { en: 'Taiz, Yemen', ar: 'تعز، اليمن' },
    period: { en: '2000 – May 2005', ar: '2000 – مايو 2005' },
    highlights: {
      en: [
        'B.Sc. in Chemistry (Major) / Biology (Minor) awarded on 17 September 2000.',
        'Demonstrator at the Department of Chemistry, Faculty of Science, Taiz University (11 Oct 2001 – 15 May 2005).',
      ],
      ar: [
        'بكالوريوس العلوم في تخصص الكيمياء (رئيسي) والبيولوجيا (فرعي) بتاريخ 17 سبتمبر 2000.',
        'معيد في قسم الكيمياء بكلية العلوم — جامعة تعز (أكتوبر 2001 – مايو 2005).',
      ],
    },
  },
];

export const TEACHING_PORTFOLIO = {
  postgraduate: [
    { en: 'Advanced Physical Chemistry', ar: 'الكيمياء الفيزيائية المتقدمة' },
    { en: 'Statistical Thermodynamics', ar: 'الديناميكا الحرارية الإحصائية' },
    { en: 'Non-equilibrium Thermodynamics', ar: 'الديناميكا الحرارية غير المتزنة' },
    { en: 'Research Methodology', ar: 'مناهج البحث العلمي' },
  ],
  undergraduate: [
    { en: 'Physical Chemistry', ar: 'الكيمياء الفيزيائية' },
    { en: 'Nuclear Chemistry', ar: 'الكيمياء النووية' },
    { en: 'Analytical Chemistry', ar: 'الكيمياء التحليلية' },
    { en: 'Electrochemistry', ar: 'الكيمياء الكهربائية' },
    { en: 'Biophysical & Bioinorganic Chemistry', ar: 'الكيمياء الفيزيائية الحيوية وغير العضوية الحيوية' },
    { en: 'Environmental Chemistry', ar: 'الكيمياء البيئية' },
    { en: 'Electro-analytical Chemistry', ar: 'الكيمياء التحليلية الكهربائية' },
    { en: 'Materials Chemistry & Biomaterials Science', ar: 'كيمياء المواد والمواد الحيوية' },
    { en: 'Chemical Engineering', ar: 'مبادئ الهندسة الكيميائية' },
    { en: 'Industrial Chemistry', ar: 'الكيمياء الصناعية' },
    { en: 'Medicinal Chemistry', ar: 'الكيمياء الدوائية' },
  ],
  courseSpecs: [
    { en: 'General Chemistry II — Industrial Chemistry Program (Year 1)', ar: 'الكيمياء العامة (II) — برنامج الكيمياء الصناعية (السنة الأولى)' },
    { en: 'Introduction to Chemical Engineering — ICP (Year 2)', ar: 'مقدمة في الهندسة الكيميائية — برنامج الكيمياء الصناعية (السنة الثانية)' },
    { en: 'Research Project II — ICP (Year 4)', ar: 'مشروع التخرج (II) — برنامج الكيمياء الصناعية (السنة الرابعة)' },
    { en: 'Fundamentals of Chemistry — BETEP (Year 2 Science & Math)', ar: 'أساسيات الكيمياء — برنامج إعداد المعلم BETEP (السنة الثانية)' },
    { en: 'Solution Chemistry & Chemical Calculations — BETEP (Year 3)', ar: 'كيمياء المحاليل والحسابات الكيميائية — برنامج BETEP (السنة الثالثة)' },
  ],
};

export interface ThesisRecord {
  degree: 'Ph.D.' | 'M.Sc.';
  role: Record<Locale, string>;
  candidate: string;
  institution: Record<Locale, string>;
  title: string;
  awardedDate?: string;
}

export const SUPERVISED_THESES: ThesisRecord[] = [
  {
    degree: 'Ph.D.',
    role: { en: 'Co-supervisor', ar: 'مشرف مشارك' },
    candidate: 'Gamal Al-Maleeh',
    institution: { en: 'Dept. of Chemistry, Faculty of Science, Sana\'a University', ar: 'قسم الكيمياء، كلية العلوم، جامعة صنعاء' },
    title: 'Study on the inhibitive characteristics of clotrimazole (CTM), titanium dioxide (TD) and potassium iodate (PI) in the inhibition of aluminum and zinc corrosion in acidic and alkaline media',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Co-supervisor', ar: 'مشرف مشارك' },
    candidate: 'Afrah Mohammed Ali Al-Faatesh',
    institution: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    title: 'Photocatalytic degradation of organic dyes in aqueous media under visible-light irradiation using Aurivillius-type BIMEVOX catalysts: Development of new efficient photocatalysts for environmental applications',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Supervisor', ar: 'مشرف رئيسي' },
    candidate: 'Afra\'a Abdulwahid Ahmed Aqlan',
    institution: { en: 'Dept. of Chemistry, Faculty of Science, Thamar University', ar: 'قسم الكيمياء، كلية العلوم، جامعة ذمار' },
    title: 'Study on the effect of doping on phase changes and catalytic efficiency of some transition metal oxides as novel catalysts for photodegradation of azo dyes under visible-light irradiation',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Supervisor', ar: 'مشرف رئيسي' },
    candidate: 'Dina Mansour Murshid Al-Qubati',
    institution: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    title: 'Study on the photocatalytic degradation of pollutants and industrial wastewater treatment (xerogel zinc oxide composites)',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Supervisor', ar: 'مشرف رئيسي' },
    candidate: 'Nagwa Mohammed Oqasha',
    institution: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    title: 'Study on the design of water purification / graywater recycling unit for treatment in student hostel at Taiz University',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Supervisor', ar: 'مشرف رئيسي' },
    candidate: 'Sami Yassin Al-Hadhrami',
    institution: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    title: 'Chemical and physical analysis, antioxidant content, and microbiological activities of five Yemeni types of honey compared to Manuka honey',
  },
];

export const EXAMINED_THESES: ThesisRecord[] = [
  {
    degree: 'Ph.D.',
    role: { en: 'External Examiner', ar: 'محكّم ومناقش خارجي' },
    candidate: 'Mohammed Ahmed Hussein Awad',
    institution: { en: 'Chemistry Dept., Faculty of Science, Sana\'a University', ar: 'قسم الكيمياء، كلية العلوم، جامعة صنعاء' },
    title: 'Electrochemical Preparation and Characterization of Some Metallic and Metallic Oxides Nanostructures and Their Biological Studies',
    awardedDate: '12 Feb 2023',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Examiner', ar: 'محكّم ومناقش' },
    candidate: 'Samia Abdul Wase\' Ali',
    institution: { en: 'Dept. of Chemistry, Faculty of Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم، جامعة تعز' },
    title: 'Study of the effects of some inhibitors on the corrosion of metallic equipment using analytical-physical techniques',
    awardedDate: '26 Mar 2021',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'Examiner', ar: 'محكّم ومناقش' },
    candidate: 'Afrah Mohammed Ali Alfaatesh',
    institution: { en: 'Dept. of Chemistry, Faculty of Science, Taiz University', ar: 'قسم الكيمياء، كلية العلوم، جامعة تعز' },
    title: 'Photocatalytic degradation of organic dyes in aqueous media under visible-light irradiation using Aurivillius-type BIMEVOX catalysts',
    awardedDate: '20 Nov 2019',
  },
  {
    degree: 'Ph.D.',
    role: { en: 'Examiner', ar: 'محكّم ومناقش' },
    candidate: 'Adela Al-Khorasani',
    institution: { en: 'Dept. of Chemistry, Faculty of Science, Sana\'a University', ar: 'قسم الكيمياء، كلية العلوم، جامعة صنعاء' },
    title: 'Effect of pre-heating and irradiation on thermal and photocatalytic degradation of some drugs',
    awardedDate: '15 Nov 2017',
  },
  {
    degree: 'M.Sc.',
    role: { en: 'External Examiner', ar: 'محكّم ومناقش خارجي' },
    candidate: 'Zeead Saeed Mohsen Ahmed',
    institution: { en: 'Dept. of Chemistry, University of Aden', ar: 'قسم الكيمياء، جامعة عدن' },
    title: 'Jordanian clays (kaolin and bentonite) and Yemeni kaolin as catalysts in the de-tert-butylation of some phenol derivatives',
    awardedDate: '01 Jan 2015',
  },
];

export const PEER_REVIEW_LEDGER: Array<{ venue: string; publisher: string; count: number }> = [
  { venue: 'Materials Chemistry and Physics', publisher: 'Elsevier B.V.', count: 16 },
  { venue: 'Chemical Engineering Journal', publisher: 'Elsevier B.V.', count: 16 },
  { venue: 'Journal of Hazardous Materials', publisher: 'Elsevier B.V.', count: 14 },
  { venue: 'Materials Science and Engineering C', publisher: 'Elsevier B.V.', count: 10 },
  { venue: 'Materials Letters', publisher: 'Elsevier B.V.', count: 6 },
  { venue: 'Journal of Solution Chemistry', publisher: 'Springer', count: 5 },
  { venue: 'Physical Chemistry Chemical Physics', publisher: 'Royal Society of Chemistry', count: 4 },
  { venue: 'International Conference ICTSA-2021', publisher: 'Taiz University', count: 4 },
  { venue: 'Bulletin of the Faculty of Applied Science', publisher: 'Taiz University', count: 3 },
  { venue: '2nd International Conference ICTSA-2022', publisher: 'Taiz University', count: 3 },
  { venue: 'Journal of Materials Science', publisher: 'Springer', count: 2 },
  { venue: 'Solid State Ionics', publisher: 'Elsevier B.V.', count: 2 },
  { venue: 'International Nano Letters', publisher: 'Springer', count: 2 },
  { venue: '1st International Conference ICoFAST 2021', publisher: 'Conference Proceedings', count: 2 },
  { venue: 'RSC Advances', publisher: 'Royal Society of Chemistry', count: 1 },
  { venue: 'Ionics', publisher: 'Springer', count: 1 },
  { venue: 'Arabian Journal of Chemistry', publisher: 'Elsevier B.V.', count: 1 },
  { venue: 'Food Science International', publisher: 'Elsevier B.V.', count: 1 },
  { venue: 'Taiz University Research Journal', publisher: 'Taiz University', count: 1 },
];

export const AWARDS: Array<{ date: Record<Locale, string>; title: Record<Locale, string>; scope: Record<Locale, string> }> = [
  {
    date: { en: 'Mar 2022', ar: 'مارس 2022' },
    title: { en: 'Best Paper Prize — Conference of Science & Development in Yemen (CSDY)', ar: 'الجائزة الأولى لأفضل بحث — مؤتمر العلوم والتنمية في اليمن (CSDY)' },
    scope: { en: 'International Islamic University Malaysia (IIUM), Malaysia (16–17 Mar 2022)', ar: 'الجامعة الإسلامية العالمية بماليزيا (IIUM)، ماليزيا' },
  },
  {
    date: { en: 'Dec 2012', ar: 'ديسمبر 2012' },
    title: { en: 'Golden Distinction Medal for Best Distinguishable Academicians', ar: 'درع التمييز الذهبي لأفضل الباحثين والأكاديميين البارزين' },
    scope: { en: 'Taiz University Researcher (TUR) Honoring Ceremony, Vice-Rectorate for Higher Studies & Research', ar: 'حفل تكريم باحثي جامعة تعز (13 ديسمبر 2012)' },
  },
  {
    date: { en: 'Apr 2010', ar: 'أبريل 2010' },
    title: { en: 'Best Presented Ph.D. Thesis — Faculty of Science', ar: 'جائزة أفضل أطروحة دكتوراه — كلية العلوم' },
    scope: { en: 'Aligarh Muslim University (AMU Gazette, Vol. 47, No. 4, April 2010), India', ar: 'جامعة عليجار الإسلامية، الهند (AMU Gazette)' },
  },
  {
    date: { en: 'Feb 2009', ar: 'فبراير 2009' },
    title: { en: 'Second Prize — UGC-SAR National Conference on Chemistry of Materials', ar: 'الجائزة الثانية لأفضل البحوث — المؤتمر الوطني لكيمياء المواد' },
    scope: { en: 'Department of Chemistry, University of Mumbai, India (20–21 Feb 2009)', ar: 'قسم الكيمياء، جامعة مومباي، الهند (20–21 فبراير 2009)' },
  },
];

export const MEMBERSHIPS: Array<{ role: Record<Locale, string>; org: Record<Locale, string>; since: string }> = [
  { role: { en: 'Member', ar: 'عضو' }, org: { en: 'American Chemical Society (ACS), USA', ar: 'الجمعية الكيميائية الأمريكية (ACS)' }, since: '2007 / 2017' },
  { role: { en: 'Member', ar: 'عضو' }, org: { en: 'Indian Society of Chemists, India', ar: 'الجمعية الهندية للكيميائيين' }, since: '2007 / 2017' },
  { role: { en: 'Member', ar: 'عضو' }, org: { en: 'Yemen Chemical Society, Yemen', ar: 'الجمعية الكيميائية اليمنية' }, since: '2010' },
  { role: { en: 'Advisory Committee Member', ar: 'عضو اللجنة الاستشارية' }, org: { en: 'International Union of Advanced Materials (IUAM)', ar: 'الاتحاد الدولي للمواد المتقدمة (IUAM)' }, since: '2011 / 2013' },
  { role: { en: 'Editorial Board Member', ar: 'عضو هيئة تحرير' }, org: { en: 'Bulletin of Sukhoi State Technical University of Gomel (GSTU), Belarus', ar: 'مجلة جامعة سوخوي الحكومية التقنية لجومل (بيلاروسيا)' }, since: '2022' },
  { role: { en: 'Editorial Board Member', ar: 'عضو هيئة تحرير' }, org: { en: 'Journal of Materials Sciences and Applications (AASCIT)', ar: 'مجلة علوم وتطبيقات المواد (AASCIT)' }, since: '2014' },
  { role: { en: 'Editorial Manager', ar: 'مدير تحرير' }, org: { en: 'Bulletin of Faculty of Applied Science (BFAS), Taiz University', ar: 'مجلة كلية العلوم التطبيقية المحكّمة، جامعة تعز' }, since: '2020' },
  { role: { en: 'Board Member', ar: 'عضو مجلس القسم' }, org: { en: 'Chemistry Department Board, Faculty of Applied Science, Taiz University', ar: 'مجلس قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' }, since: '2010' },
  { role: { en: 'Trustee Board Member', ar: 'عضو مجلس الأمناء' }, org: { en: 'Center of International Humanitarian Law & Human Rights (CIHLHR), Taiz', ar: 'مركز القانون الدولي الإنساني وحقوق الإنسان، تعز' }, since: '2019' },
  { role: { en: 'Head of Faculty Sub-Union', ar: 'رئيس الهيئة النقابية لأعضاء هيئة التدريس' }, org: { en: 'Faculty of Applied Science, Taiz University', ar: 'كلية العلوم التطبيقية، جامعة تعز' }, since: '2012' },
];
