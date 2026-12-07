import { IDENTITY, type Locale } from '../site';

export function getExperienceCopy(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `Teaching, Career & Honors — ${IDENTITY.shortName.en}`,
      description:
        'Academic career chronology (2000–2026), undergraduate & M.Sc. courses taught, supervised & examined theses, peer-review ledger across 19 venues, and academic awards of Prof. Niyazi A. S. Al-Areqi.',
    },
    ar: {
      title: `المسيرة والتدريس والتحكيم — ${IDENTITY.shortName.ar}`,
      description:
        'المسيرة الأكاديمية والقيادية (2000–2026)، المقررات التدريسية وتوصيف البرامج، الإشراف على رسائل الماجستير والدكتوراه، سجل التحكيم في 19 مجلة ومؤتمراً، والجوائز العلمية للأستاذ الدكتور نيازي العريقي.',
    },
  }[locale];

  const copy = isAr
    ? {
        heading: 'المسيرة الأكاديمية والتدريس والتحكيم',
        intro:
          'مسيرة ممتدة لأكثر من 25 عاماً بين التدريس الجامعي وإدارة المختبرات والبحث في التفاعلات النووية والإشراف على الدراسات العليا والتحكيم العلمي الدولي.',
        timelineHeading: 'المناصب والترقيات الأكاديمية (2000–2026)',
        teachingHeading: 'الحقيبة التدريسية وتطوير المناهج',
        pgLabel: 'مقررات الدراسات العليا (الماجستير)',
        ugLabel: 'المقررات والمجالات التدريسية الجامعية',
        specsLabel: 'توصيف المقررات المعتمدة (برنامجا ICP وBETEP)',
        supervisionHeading: 'الإشراف على الدراسات العليا ومناقشة الأطروحات',
        supervisedLabel: 'الأطروحات المشرف عليها (6 رسائل دكتوراه وماجستير)',
        examinedLabel: 'الأطروحات المحكّمة خارجياً وداخلياً (5 أطروحات)',
        reviewHeading: 'سجل التحكيم العلمي للمجلات والمؤتمرات (19 مجلة ومؤتمراً)',
        reviewLead:
          'مقالات محكّمة في مجلات Elsevier وSpringer والجمعية الملكية للكيمياء ومؤتمرات أكاديمية وفق السجل الموثّق في السيرة الذاتية.',
        colVenue: 'المجلة أو المؤتمر',
        colPublisher: 'الناشر / الجهة',
        colCount: 'عدد المقالات',
        awardsHeading: 'الجوائز والتكريمات الأكاديمية',
      }
    : {
        heading: 'Academic Career, Teaching & Peer Review',
        intro:
          'Twenty-five years across university instruction, laboratory directorship, nuclear-reaction research at JINR Dubna, graduate thesis supervision, and international peer review.',
        timelineHeading: 'Appointments & Academic Progression (2000–2026)',
        teachingHeading: 'Teaching Portfolio & Curriculum Development',
        pgLabel: 'Postgraduate Courses (M.Sc.)',
        ugLabel: 'Undergraduate Chemistry Disciplines (11 Subjects)',
        specsLabel: 'Formal Course Specifications Authored (ICP & BETEP)',
        supervisionHeading: 'Graduate Supervision & Thesis Examination',
        supervisedLabel: 'Supervised & Co-Supervised Theses (6)',
        examinedLabel: 'External & Internal Theses Examined (5)',
        reviewHeading: 'International Peer Review Ledger (19 Venues)',
        reviewLead:
          'Manuscripts refereed across Elsevier, Springer, Royal Society of Chemistry, and academic proceedings per CV documentation.',
        colVenue: 'Journal / Conference Venue',
        colPublisher: 'Publisher / Host',
        colCount: 'Reviewed',
        awardsHeading: 'Honors & Academic Awards',
      };

  return { meta, copy };
}
