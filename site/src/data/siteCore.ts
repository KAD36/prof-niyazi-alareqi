export type Locale = 'en' | 'ar';

export const SITE_ORIGIN =
  import.meta.env.SITE || 'https://prof-niyazi-alareqi.vercel.app';

export const IDENTITY = {
  fullName: {
    en: 'Prof. Niyazi A. S. Al-Areqi',
    ar: 'أ.د. نيازي عبد المولى سالم العريقي',
  },
  shortName: {
    en: 'Prof. Niyazi Al-Areqi',
    ar: 'أ.د. نيازي العريقي',
  },
  academicTitle: {
    en: 'Full Professor of Physical Chemistry (Materials Chemistry & Physics)',
    ar: 'أستاذ الكيمياء الفيزيائية (كيمياء وفيزياء المواد)',
  },
  institutions: {
    en: [
      'Department of Chemistry & Dept. of Industrial Chemistry, Faculty of Applied Science, Taiz University',
      'Senior Research Scientist, Laboratory of Nuclear Reactions, JINR (Dubna, Russia)',
      'Dean, Al-Saeed Center for Scientific Research (SCSR), Al-Saeed University',
    ],
    ar: [
      'قسم الكيمياء وقسم الكيمياء الصناعية — كلية العلوم التطبيقية، جامعة تعز',
      'عالم بحثي كبير — مختبر التفاعلات النووية، المعهد المشترك للبحوث النووية (JINR)، دوبنا — روسيا',
      'عميد مركز السعيد للبحث العلمي (SCSR) — جامعة السعيد',
    ],
  },
  officeAddress: {
    en: 'Department of Chemistry, Faculty of Applied Science, Taiz University, Al-Habeel Region, Taiz, Republic of Yemen',
    ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز، منطقة الحبيل، تعز، الجمهورية اليمنية',
  },
  email: 'niyazi75.alareqi@taiz.edu.ye',
  alsaeedEmail: 'niyazi.alareqi@alsaeeduni.edu.ye',
  secondaryEmail: 'niyazi75.alareqi@gmail.com',
  phone: '+967-738123525',
  portrait: '/images/niyazi-portrait.webp',
  portraitAlt: {
    en: 'Portrait of Prof. Niyazi A. S. Al-Areqi, Full Professor of Physical Chemistry',
    ar: 'صورة شخصية للأستاذ الدكتور نيازي عبد المولى سالم العريقي، أستاذ الكيمياء الفيزيائية',
  },
  location: {
    en: 'Taiz, Yemen · Dubna, Russia (JINR)',
    ar: 'تعز، اليمن · دوبنا، روسيا (JINR)',
  },
  siteNote: {
    en: 'Official academic and research portfolio documenting verified publications, books, graduate supervision, and materials chemistry programs.',
    ar: 'الموقع الأكاديمي والبحثي الموثّق للأبحاث المحكّمة والكتب العلمية والإشراف الأكاديمي وبرامج كيمياء المواد.',
  },
};

export interface VerifiedProfile {
  id: 'scholar' | 'orcid' | 'scopus' | 'wos' | 'researchgate' | 'academia' | 'lens';
  label: Record<Locale, string>;
  handle: string;
  url: string;
}

export const VERIFIED_PROFILES: VerifiedProfile[] = [
  {
    id: 'orcid',
    label: { en: 'ORCID iD', ar: 'معرّف ORCID' },
    handle: '0000-0003-0269-4619',
    url: 'https://orcid.org/0000-0003-0269-4619',
  },
  {
    id: 'scholar',
    label: { en: 'Google Scholar', ar: 'باحث جوجل العلمي' },
    handle: 'user=2gu7PAMAAAAJ',
    url: 'https://scholar.google.com/citations?user=2gu7PAMAAAAJ',
  },
  {
    id: 'scopus',
    label: { en: 'Scopus Author Profile', ar: 'ملف الباحث في Scopus' },
    handle: '25225132400',
    url: 'https://www.scopus.com/authid/detail.uri?authorId=25225132400',
  },
  {
    id: 'wos',
    label: { en: 'Web of Science ResearcherID', ar: 'معرّف Web of Science' },
    handle: 'PVD-6319-2026',
    url: 'https://www.webofscience.com/wos/author/record/PVD-6319-2026',
  },
  {
    id: 'researchgate',
    label: { en: 'ResearchGate', ar: 'ريسرش جيت' },
    handle: 'Niyazi_Al-Areqi',
    url: 'https://www.researchgate.net/profile/Niyazi_Al-Areqi',
  },
  {
    id: 'academia',
    label: { en: 'Academia.edu (Taiz)', ar: 'أكاديميا (جامعة تعز)' },
    handle: 'NASAlAreqi',
    url: 'https://taiz.academia.edu/NASAlAreqi',
  },
  {
    id: 'lens',
    label: { en: 'The Lens Scholarly Record', ar: 'سجل The Lens العلمي' },
    handle: '0000-0003-0269-4619',
    url: 'https://www.lens.org/lens/orcid/0000-0003-0269-4619',
  },
];

/**
 * Verified bibliometric figures explicitly extracted from Section XIV of CV(E)
 * (reported cutoff date: September 2026). Never extrapolated beyond source.
 */
