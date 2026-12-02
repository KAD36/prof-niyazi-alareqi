import type { Locale } from './site';

export interface AcademicBook {
  id: number;
  title: string;
  titleArNote?: string;
  authors: string;
  editionOrScope: Record<Locale, string>;
  publisher: Record<Locale, string>;
  year: string;
  url?: string;
  language: 'EN' | 'AR';
}

export const ACADEMIC_BOOKS: AcademicBook[] = [
  {
    id: 13,
    title: 'Laboratory Experiments Manual in Analytical & Physical Chemistry (Ar)',
    titleArNote: 'دليل التجارب العملية في الكيمياء التحليلية والفيزيائية',
    authors: 'Niyazi A. S. Al-Areqi, Ahlam A. Al-Alas, Sami Al-Naqeeb',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book4.pdf',
    language: 'AR',
  },
  {
    id: 12,
    title: 'Electrochemistry by Philip H. Rieger — 2nd Edition (Arabic Translation)',
    titleArNote: 'الكيمياء الكهربائية (ترجمة الكتاب المرجعي لفيليب إتش. ريجر — الطبعة الثانية)',
    authors: 'Niyazi A. S. Al-Areqi, Amin M. M. N. Al-Barihi (Translators)',
    editionOrScope: { en: '1st Arabic Edition (Translated)', ar: 'الطبعة العربية الأولى (ترجمة)' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book9.pdf',
    language: 'AR',
  },
  {
    id: 11,
    title: 'Fundamentals of Medicinal Chemistry (Ar)',
    titleArNote: 'أساسيات الكيمياء الدوائية',
    authors: 'Niyazi A. S. Al-Areqi, Ahlam A. Al-Alas, Muhammad M. Quradah',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book8.pdf',
    language: 'AR',
  },
  {
    id: 10,
    title: 'Chemical Engineering: Basics & Applications (Ar)',
    titleArNote: 'الهندسة الكيميائية: الأساسيات والتطبيقات',
    authors: 'Niyazi A. S. Al-Areqi, Sameh A. S. Alariqi',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book5.pdf',
    language: 'AR',
  },
  {
    id: 9,
    title: 'Laboratory Experiments Manual in General Chemistry (Ar)',
    titleArNote: 'دليل التجارب العملية في الكيمياء العامة',
    authors: 'Niyazi A. S. Al-Areqi, Ahlam A. Al-Alas, Sami Al-Naqeeb',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book3.pdf',
    language: 'AR',
  },
  {
    id: 8,
    title: 'Materials Chemistry (Ar)',
    titleArNote: 'كيمياء المواد',
    authors: 'Niyazi A. S. Al-Areqi, Sameh A. S. Alariqi',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book2.pdf',
    language: 'AR',
  },
  {
    id: 7,
    title: 'Electrochemistry: Basics & Applications (Ar)',
    titleArNote: 'الكيمياء الكهربائية: الأساسيات والتطبيقات',
    authors: 'Amin M. M. N. Al-Barihi, Niyazi A. S. Al-Areqi',
    editionOrScope: { en: '1st Edition', ar: 'الطبعة الأولى' },
    publisher: { en: 'Al-Saeed Printing & Publishing House, Taiz', ar: 'دار السعيد للطباعة والنشر، تعز' },
    year: '2026',
    url: 'https://alsaeeduni.edu.ye/en/images/pdf/Book1.pdf',
    language: 'AR',
  },
  {
    id: 6,
    title: 'Fundamentals of Physical Chemistry — Part 2',
    authors: 'F. S. H. Al-Kamali, N. A. S. Al-Areqi, A. A. Boika, A. M. M. N. Al-Bureihi',
    editionOrScope: { en: '1st Edition · Textbook Part 2', ar: 'الطبعة الأولى · كتاب منهجي — الجزء الثاني' },
    publisher: { en: 'Sukhoi State Technical University of Gomel (Belarus)', ar: 'جامعة سوخوي الحكومية التقنية — غوميل (بيلاروسيا)' },
    year: '2026',
    url: 'https://elib.gstu.by/handle/220612/44632',
    language: 'EN',
  },
  {
    id: 5,
    title: 'Fundamentals of Physical Chemistry — Part 1',
    authors: 'F. S. H. Al-Kamali, N. A. S. Al-Areqi, A. A. Boika, A. M. M. N. Al-Bureihi',
    editionOrScope: { en: '1st Edition · Textbook Part 1', ar: 'الطبعة الأولى · كتاب منهجي — الجزء الأول' },
    publisher: { en: 'Sukhoi State Technical University of Gomel (Belarus)', ar: 'جامعة سوخوي الحكومية التقنية — غوميل (بيلاروسيا)' },
    year: '2026',
    url: 'https://elib.gstu.by/handle/220612/44627',
    language: 'EN',
  },
  {
    id: 4,
    title: 'Fundamentals of Medicinal Chemistry',
    titleArNote: 'مبادئ الكيمياء الدوائية (معتمد للتدريس الجامعي)',
    authors: 'Niyazi A. S. Al-Areqi, Amin Abirihi / Mufeed K. A. Hassan, Ahlam Al-Alas, Mokhtar Almasani',
    editionOrScope: { en: 'University Textbook (Approved / Under Approval)', ar: 'مقرر جامعي — كلية العلوم التطبيقية، جامعة تعز' },
    publisher: { en: 'Faculty of Applied Science, Taiz University', ar: 'كلية العلوم التطبيقية، جامعة تعز' },
    year: '2022',
    language: 'EN',
  },
  {
    id: 3,
    title: 'Research Methodology for Science Students',
    titleArNote: 'مناهج البحث العلمي لطلبة العلوم',
    authors: 'Niyazi A. S. Al-Areqi, Amin Albirihi',
    editionOrScope: { en: 'Approved University Textbook', ar: 'مقرر جامعي معتمد، جامعة تعز' },
    publisher: { en: 'Faculty of Applied Science, Taiz University', ar: 'كلية العلوم التطبيقية، جامعة تعز' },
    year: '2022',
    language: 'EN',
  },
  {
    id: 2,
    title: 'Laboratory Manual for Solution Chemistry and Chemical Calculations',
    titleArNote: 'الدليل العملي لكيمياء المحاليل والحسابات الكيميائية',
    authors: 'Niyazi A. S. Al-Areqi',
    editionOrScope: { en: 'Approved for BETEP 3rd-Year Science (Sana\'a, Aden, Taiz, Ibb)', ar: 'معتمد لبرنامج BETEP للسنة الثالثة (جامعات صنعاء وعدن وتعز وإب)' },
    publisher: { en: 'Faculty of Education (BETEP Program), Yemen', ar: 'كليات التربية (برنامج BETEP) — اليمن' },
    year: '2014',
    language: 'EN',
  },
  {
    id: 1,
    title: 'Laboratory Manual for Fundamentals of Chemistry',
    titleArNote: 'الدليل العملي لأساسيات الكيمياء',
    authors: 'Hakim Q. N. M. Alarique, Niyazi A. S. Al-Areqi',
    editionOrScope: { en: 'Approved for BETEP 2nd-Year Science & Math (Sana\'a, Aden, Taiz, Ibb)', ar: 'معتمد لبرنامج BETEP للسنة الثانية (جامعات صنعاء وعدن وتعز وإب)' },
    publisher: { en: 'Faculty of Education (BETEP Program), Yemen', ar: 'كليات التربية (برنامج BETEP) — اليمن' },
    year: '2012',
    language: 'EN',
  },
];

export interface ConferenceHighlight {
  year: string;
  event: Record<Locale, string>;
  location: Record<Locale, string>;
  contribution: Record<Locale, string>;
}

/**
 * Curated highlights from the CV's 40 published conference papers across 31 conferences & workshops.
 */
export const CONFERENCE_HIGHLIGHTS: ConferenceHighlight[] = [
  {
    year: '2026',
    event: { en: '4th Student Research & Innovation Conference (4SRIC)', ar: 'المؤتمر الرابع للبحث والابتكار الطلابي (4SRIC)' },
    location: { en: 'Taiz University, Yemen (9–10 May 2026)', ar: 'جامعة تعز، اليمن (9–10 مايو 2026)' },
    contribution: { en: 'General Coordinator of the conference.', ar: 'المنسق العام للمؤتمر.' },
  },
  {
    year: '2023',
    event: { en: '23rd International Scientific & Technical Conference (GSTU)', ar: 'المؤتمر العلمي والتقني الدولي الثالث والعشرون (GSTU)' },
    location: { en: 'Sukhoi State Technical University of Gomel, Belarus', ar: 'جامعة سوخوي الحكومية التقنية، غوميل، بيلاروسيا' },
    contribution: {
      en: 'Secretary-General & Taiz Representative; co-authored 6 analytical/environmental studies (PAHs, POP-BFRs, PFOS, PCNs, industrial waste).',
      ar: 'الأمين العام وممثل جامعة تعز، والمشاركة بـ 6 أبحاث تحليلية وبيئية حول PAHs وPOP-BFRs وPFOS وPCNs.',
    },
  },
  {
    year: '2023',
    event: { en: '3rd International Conference on Engineering & Applied Natural Sciences (ICEANS 2023)', ar: 'المؤتمر الدولي الثالث للهندسة والعلوم الطبيعية التطبيقية (ICEANS)' },
    location: { en: 'Konya, Turkey (14–17 Jan 2023)', ar: 'قونية، تركيا (14–17 يناير 2023)' },
    contribution: {
      en: 'Isomerization, oxidation & hydroxylation of unsaturated hydrocarbons by redox metals with Lewis acids.',
      ar: 'بحث في الأزمرة والأكسدة والهدركسلة للهيدروكربونات غير المشبعة بفلزات الأكسدة والاختزال.',
    },
  },
  {
    year: '2022',
    event: { en: '2nd International Conference of Technology, Science & Engineering (2nd ICTSA)', ar: 'المؤتمر الدولي الثاني للتكنولوجيا والعلوم والهندسة (2nd ICTSA)' },
    location: { en: 'Taiz University, Yemen (17–19 Dec 2022)', ar: 'جامعة تعز، اليمن (17–19 ديسمبر 2022)' },
    contribution: {
      en: 'Secretary-General & Coordinator; presented 9 studies in electrochemistry, photocatalysis, microemulsions & oxide thin films.',
      ar: 'الأمين العام والمنسق، وتقديم 9 أبحاث في الكيمياء الكهربائية والتحفيز الضوئي والأغشية الرقيقة والمستحلبات الدقيقة.',
    },
  },
  {
    year: '2022',
    event: { en: 'XIV International Scientific & Technical Conference — Modern Problems of Mechanical Science', ar: 'المؤتمر العلمي والتقني الدولي الرابع عشر (GSTU)' },
    location: { en: 'Sukhoi State Technical University of Gomel, Belarus', ar: 'جامعة سوخوي الحكومية التقنية، غوميل، بيلاروسيا' },
    contribution: {
      en: 'Secretary-General & Coordinator; presented 10 papers on SCWO wastewater, dioxins, MFCs, microemulsions & TiO₂-Al₂O₃-La₂O₃ films.',
      ar: 'الأمين العام وممثل جامعة تعز، وتقديم 10 أوراق بحثية في معالجة المياه والأغشية الرقيقة والمستحلبات.',
    },
  },
  {
    year: '2022',
    event: { en: 'Conference of Science & Development in Yemen (CSDY)', ar: 'مؤتمر العلوم والتنمية في اليمن (CSDY)' },
    location: { en: 'International Islamic University Malaysia (IIUM), Malaysia', ar: 'الجامعة الإسلامية العالمية بماليزيا (IIUM)' },
    contribution: {
      en: 'Best Paper Prize winner for visible-light BIMNVOX photocatalysis of crystal violet dye.',
      ar: 'فائز بجائزة أفضل بحث عن التحلل الضوئي لصبغة الكريستال البنفسجي بحفازات BIMNVOX.',
    },
  },
  {
    year: '2015',
    event: { en: 'International Conference on Condensed Matter & Applied Physics (ICC 2015)', ar: 'المؤتمر الدولي للمادة المكثفة والفيزياء التطبيقية (ICC)' },
    location: { en: 'Bikaner, India · AIP Conf. Proc. 1728 (2016)', ar: 'بيكانير، الهند · منشور في AIP Conference Proceedings' },
    contribution: {
      en: 'Structural & cyclic voltammetric studies on sol–gel BIPBVOX solid electrolyte (DOI: 10.1063/1.4946095).',
      ar: 'دراسة بنيوية وفولتامترية حلقية لإلكتروليت BIPBVOX المحضّر بالسول–جل.',
    },
  },
  {
    year: '2014',
    event: { en: 'Advances in Nanotechnology & Renewable Energy (NCNRE-14) & 3rd Yemeni Chemistry Conf. (3YCC)', ar: 'مؤتمر النانوتكنولوجي والطاقة المتجددة (نيودلهي) والمؤتمر اليمني الثالث للكيمياء (عدن)' },
    location: { en: 'Jamia Millia Islamia, New Delhi · University of Aden', ar: 'الجامعة الملية الإسلامية بنيودلهي · جامعة عدن' },
    contribution: {
      en: 'Oral presentation on Fe₂O₃ nanorods antibacterial activity & visible-light azo-dye photocatalysis.',
      ar: 'عرض شفوي حول قضبان Fe₂O₃ النانوية وعروض التحفيز الضوئي للأصباغ في عدن.',
    },
  },
  {
    year: '2008 – 2013',
    event: { en: 'Indian Chemistry Symposia Series (ICC Haridwar, CRSI Pune, Mumbai, VIT Vellore, AMU, JNU)', ar: 'سلسلة مؤتمرات الكيمياء والمواد في الهند' },
    location: { en: 'Haridwar, Pune, Mumbai, Vellore, Aligarh & New Delhi', ar: 'هاريدوار، بونا، مومباي، فيلور، عليجار، نيودلهي' },
    contribution: {
      en: '12+ oral and poster presentations on Aurivillius BIMEVOX electrolytes; 2nd Prize at UGC-SAR Mumbai (2009).',
      ar: 'أكثر من 12 مشاركة علمية حول موصلات BIMEVOX؛ الجائزة الثانية في مؤتمر مومباي 2009.',
    },
  },
];
