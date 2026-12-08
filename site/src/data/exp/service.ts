import type { Locale } from '../site';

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
    date: { en: 'Sep 10, 2026', ar: '10 سبتمبر 2026م' },
    title: {
      en: 'Distinguished Commemorative Taiz University Plaque',
      ar: 'درع جامعة تعز التذكاري المتميز',
    },
    scope: {
      en: 'The Ceremony Honoring Outstanding Researchers, Taiz University, September 10, 2026',
      ar: 'حفل تكريم الباحثين المتميزين، جامعة تعز، 10 سبتمبر 2026م',
    },
  },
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
