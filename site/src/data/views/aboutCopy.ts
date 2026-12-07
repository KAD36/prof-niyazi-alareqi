import { IDENTITY, type Locale } from '../site';

export function getAboutCopy(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `Academic Profile — ${IDENTITY.shortName.en}`,
      description:
        'Academic biography, educational qualifications (Taiz Univ. & Aligarh Muslim Univ.), international appointments (JINR Dubna, Al-Saeed Univ., YSMO), laboratory instrumentation, and memberships of Prof. Niyazi A. S. Al-Areqi.',
    },
    ar: {
      title: `السيرة الأكاديمية — ${IDENTITY.shortName.ar}`,
      description:
        'السيرة العلمية، المؤهلات والترقيات الأكاديمية (جامعة تعز وجامعة عليجار الإسلامية)، المناصب البحثية الدولية (JINR دوبنا، جامعة السعيد، YSMO)، والعضويات والهيئات التحريرية للأستاذ الدكتور نيازي العريقي.',
    },
  }[locale];

  const degrees = [
    {
      year: '20 Dec 2022',
      degree: { en: 'Full Professor of Physical Chemistry', ar: 'أستاذ (بروفيسور) في الكيمياء الفيزيائية' },
      inst: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University, Yemen', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    },
    {
      year: 'Apr 2017',
      degree: { en: 'Associate Professor of Physical Chemistry', ar: 'أستاذ مشارك في الكيمياء الفيزيائية' },
      inst: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University, Yemen', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    },
    {
      year: '28 Jun 2010',
      degree: { en: 'Assistant Professor of Physical Chemistry', ar: 'أستاذ مساعد في الكيمياء الفيزيائية' },
      inst: { en: 'Dept. of Chemistry, Faculty of Applied Science, Taiz University, Yemen', ar: 'قسم الكيمياء، كلية العلوم التطبيقية، جامعة تعز' },
    },
    {
      year: '20 May 2010',
      degree: { en: 'Ph.D. in Materials Chemistry & Physics', ar: 'دكتوراه الفلسفة في كيمياء وفيزياء المواد' },
      inst: { en: 'Aligarh Muslim University (AMU), India · Best Presented Ph.D. Thesis (2010)', ar: 'جامعة عليجار الإسلامية (AMU)، الهند · جائزة أفضل أطروحة دكتوراه' },
    },
    {
      year: '27 Aug 2007',
      degree: { en: 'M.Sc. in Physical Chemistry', ar: 'ماجستير العلوم في الكيمياء الفيزيائية' },
      inst: { en: 'Aligarh Muslim University (AMU), India', ar: 'جامعة عليجار الإسلامية (AMU)، الهند' },
    },
    {
      year: '17 Sep 2000',
      degree: { en: 'B.Sc. in Chemistry (Major) / Biology (Minor)', ar: 'بكالوريوس العلوم في الكيمياء (رئيسي) / البيولوجيا (فرعي)' },
      inst: { en: 'Taiz University, Yemen', ar: 'جامعة تعز، الجمهورية اليمنية' },
    },
  ];

  const languages = [
    { name: isAr ? 'العربية' : 'Arabic', level: isAr ? 'اللغة الأم' : 'Native' },
    { name: isAr ? 'الإنجليزية' : 'English', level: isAr ? 'ممتازة (التدريس والبحث والتأليف)' : 'Excellent (Teaching, Research & Authorship)' },
    { name: isAr ? 'الألمانية' : 'German', level: isAr ? 'جيدة (وفق السيرة الذاتية)' : 'Good (per CV record)' },
  ];

  const copy = isAr
    ? {
        heading: 'السيرة الأكاديمية والمناصب العلمية',
        lead:
          'بروفيسور في الكيمياء الفيزيائية وكيمياء وفيزياء المواد بجامعة تعز، وعالم بحثي كبير في مختبر التفاعلات النووية بالمعهد المشترك للبحوث النووية (JINR، دوبنا)، وعميد مركز السعيد للبحث العلمي.',
        degreesHeading: 'الترقيات الأكاديمية والشهادات العلمية',
        profilesHeading: 'المعرّفات البحثية الموثّقة عالمياً',
        toolsHeading: 'المنهجيات التجريبية والأدوات الحاسوبية',
        languagesHeading: 'اللغات',
        membershipsHeading: 'الجمعيات العلمية وهيئات التحرير والمجالس',
      }
    : {
        heading: 'Academic Profile & Institutional Appointments',
        lead:
          'Full Professor of Physical Chemistry at Taiz University, Senior Research Scientist at the Laboratory of Nuclear Reactions (JINR, Dubna), and Dean of the Al-Saeed Center for Scientific Research.',
        degreesHeading: 'Academic Ranks & University Degrees',
        profilesHeading: 'Verified Scholarly Identifiers',
        toolsHeading: 'Experimental & Computational Methodology',
        languagesHeading: 'Languages',
        membershipsHeading: 'Editorial Boards & Scientific Societies',
      };

  return { meta, degrees, languages, copy };
}
