import { IDENTITY, type Locale } from '../site';

export function getResearchCopy(locale: Locale, articleCount: number) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `Publications & Books — ${IDENTITY.shortName.en}`,
      description:
        'Complete 77 peer-reviewed journal articles with verified DOIs and BibTeX export, 13 university books and manuals, conference papers, and dated CV citation metrics of Prof. Niyazi A. S. Al-Areqi.',
    },
    ar: {
      title: `الأبحاث والكتب المحكّمة — ${IDENTITY.shortName.ar}`,
      description:
        'الأرشيف الكامل لـ 77 بحثاً محكّماً مع روابط DOI وتصدير BibTeX، و13 كتاباً جامعياً ودليلاً مخبرياً، وأوراق المؤتمرات العلمية للأستاذ الدكتور نيازي العريقي.',
    },
  }[locale];

  const copy = isAr
    ? {
        heading: 'الأبحاث المحكّمة والكتب العلمية',
        intro:
          'فهرس شامل لجميع الأبحاث المنشورة والمقبولة للنشر (77 بحثاً) و13 كتاباً ودليلاً مخبرياً و40 ورقة مؤتمرات وفق السيرة الذاتية المعتمدة وقواعد البيانات العلمية.',
        catalogueHeading: 'فهرس المقالات العلمية (2008 – 2026)',
        searchLabel: 'بحث في عنوان البحث أو المؤلف أو المجلة أو DOI',
        searchPlaceholder: 'ابحث عن BiFeVOx أو Solid State Ionics أو 2026 أو DFT...',
        filterAll: 'جميع الأبحاث',
        filterDoi: 'بروابط DOI موثّقة',
        filterAccepted: 'مقبول للنشر',
        showingPrefix: 'يعرض',
        showingInitial: `يعرض ${articleCount} بحثاً`,
        emptyMsg: 'لا توجد أبحاث مطابقة لعامل التصفية أو عبارة البحث الحالية.',
        resetFilter: 'عرض جميع الأبحاث (77)',
        jumpArticles: 'المقالات العلمية (77)',
        jumpBooks: 'الكتب والأدلة (13)',
        jumpConf: 'المؤتمرات العلمية',
        copyBibtex: 'نسخ BibTeX',
        copiedBibtex: 'تم النسخ',
        booksHeading: 'الكتب الأكاديمية والأدلة المخبرية (13 كتاباً)',
        booksLead:
          'كتب منهجية محكّمة وأدلة تجارب معملية وترجمات علمية معتمدة مع روابط مباشرة للمستودعات الأكاديمية.',
        openBook: 'الاطلاع على النسخة',
        confHeading: 'مختارات من أوراق المؤتمرات والندوات العلمية',
        confLead:
          'نماذج مختارة من أصل 40 ورقة مؤتمرات منشورة ضمن 31 مؤتمراً وورشة علمية دولية ومحلية.',
      }
    : {
        heading: 'Publications, Books & Citation Record',
        intro:
          'Complete 77 peer-reviewed journal articles with live DOI links and instant BibTeX export, alongside 13 authored textbooks/manuals and selected conference proceedings.',
        catalogueHeading: 'Peer-Reviewed Journal Articles (2008–2026)',
        searchLabel: 'Search publication title, co-author, journal, year, or DOI',
        searchPlaceholder: 'Filter by title, co-author, BIMEVOX, Solid State Ionics, 2026, DOI...',
        filterAll: 'All Articles',
        filterDoi: 'With Verified DOI',
        filterAccepted: 'Accepted',
        showingPrefix: 'Showing',
        showingInitial: `Showing ${articleCount} articles`,
        emptyMsg: 'No journal entries match the active theme filter or search query.',
        resetFilter: 'Show all 77 articles',
        jumpArticles: 'Journal Articles (77)',
        jumpBooks: 'Books & Manuals (13)',
        jumpConf: 'Conference Papers',
        copyBibtex: 'BibTeX',
        copiedBibtex: 'Copied',
        booksHeading: 'Authored Textbooks & Laboratory Manuals (13 Titles)',
        booksLead:
          'Published chemistry textbooks, bilingual reference translations, and experimental laboratory manuals with direct university repository links.',
        openBook: 'Open repository edition',
        confHeading: 'Selected Conference Proceedings & Leadership',
        confLead:
          'Representative highlights from 40 published proceedings papers across 31 scientific conferences and symposia.',
      };

  return { meta, copy };
}
