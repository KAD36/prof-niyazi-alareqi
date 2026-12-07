import { IDENTITY, type Locale } from '../site';
import type { BookCategory } from '../books/types';

export interface BookCounts {
  total: number;
  textbook: number;
  translation: number;
  manual: number;
  en: number;
  ar: number;
}

export const BOOK_CATEGORY_LABELS: Record<BookCategory, Record<Locale, string>> = {
  textbook: { en: 'Authored Textbook', ar: 'كتاب منهجي' },
  translation: { en: 'Reference Translation', ar: 'ترجمة مرجعية' },
  manual: { en: 'Laboratory Manual', ar: 'دليل مخبري' },
};

export function getBooksCopy(locale: Locale, counts: BookCounts) {
  const isAr = locale === 'ar';
  const prefix = isAr ? '/ar' : '';

  const meta = {
    en: {
      title: `Authored Books, Translations & Manuals — ${IDENTITY.shortName.en}`,
      description:
        'Verified bibliography of 13 authored chemistry textbooks, Philip H. Rieger’s Electrochemistry Arabic translation, and laboratory manuals published with Al-Saeed Printing & Publishing House (2026), Sukhoi State Technical University of Gomel (2026), Taiz University (2022), and the BETEP program (2012–2014).',
    },
    ar: {
      title: `الكتب المنهجية والترجمات والأدلة المخبرية — ${IDENTITY.shortName.ar}`,
      description:
        'فهرس موثّق لـ 13 إصداراً علمياً في الكيمياء: كتب منهجية مؤلفة، والترجمة العربية لمرجع الكيمياء الكهربائية لفيليب إتش. ريجر، وأدلة مخبرية صادرة عن دار السعيد للطباعة والنشر (2026)، وجامعة سوخوي التقنية بغوميل (2026)، وجامعة تعز (2022)، وبرنامج BETEP (2012–2014).',
    },
  }[locale];

  const copy = isAr
    ? {
        eyebrow: 'التأليف والترجمة الأكاديمية والأدلة المخبرية',
        heading: 'الكتب الجامعية والترجمات العلمية والأدلة المخبرية',
        intro: `إصدارات أكاديمية موثقة تشمل الكتب الجامعية المؤلفة، والترجمة العربية الكاملة للمرجع العلمي «الكيمياء الكهربائية» لفيليب إتش. ريجر (الطبعة الثانية)، وأدلة التجارب العملية المعتمدة عبر دار السعيد للطباعة والنشر (تعز) وجامعة سوخوي الحكومية التقنية بغوميل (بيلاروسيا) وجامعة تعز وبرنامج BETEP لإعداد معلمي العلوم (${counts.total} إصداراً موثقاً: ${counts.textbook} كتب منهجية، وترجمة مرجعية واحدة، و${counts.manual} أدلة مخبرية؛ بواقع ${counts.ar} إصدارات عربية و${counts.en} إصدارات إنجليزية).`,
        stats: [
          {
            value: String(counts.total),
            label: 'إصداراً موثقاً',
            detail: `${counts.textbook} كتب منهجية · ترجمة واحدة · ${counts.manual} أدلة مخبرية`,
          },
          {
            value: `${counts.ar} AR · ${counts.en} EN`,
            label: 'لغات الإصدار',
            detail: `${counts.ar} طبعات عربية · ${counts.en} طبعات إنجليزية`,
          },
          {
            value: '4',
            label: 'جهات نشر ومؤسسات',
            detail: 'دار السعيد · غوميل التقنية · تعز · BETEP',
          },
        ],
        filterHeading: 'تصفية الإصدارات حسب الفئة واللغة',
        catGroupAria: 'تصفية الكتب حسب الفئة',
        langGroupAria: 'تصفية الكتب حسب اللغة',
        categories: {
          all: `جميع الكتب (${counts.total})`,
          textbook: `كتب منهجية مؤلفة (${counts.textbook})`,
          translation: `ترجمات علمية (${counts.translation})`,
          manual: `أدلة التجارب المخبرية (${counts.manual})`,
        },
        languages: {
          all: 'كل اللغات',
          EN: `EN (${counts.en})`,
          AR: `AR (${counts.ar})`,
        },
        catLabels: BOOK_CATEGORY_LABELS,
        showingPrefix: 'يعرض',
        showingInitial: `يعرض ${counts.total} إصداراً`,
        openPdf: 'فتح نسخة المستودع العلمي ↗',
        directInquiry: 'طبعة جامعية / قسمية معتمدة · استفسار مباشر',
        inquirySubnote: 'لطلب الاعتماد التدريسي أو النسخ المرجعية عبر مكتب التواصل',
        emptyMsg: 'لا توجد كتب أو أدلة مخبرية مطابقة للفئة واللغة المحددتين حالياً.',
        resetLabel: 'عرض جميع الإصدارات',
        crossNav: {
          heading: 'متابعة استعراض السجل العلمي والأكاديمي',
          articles: {
            title: 'فهرس المقالات العلمية المحكّمة (77 بحثاً)',
            desc: 'تصفح الأرشيف الكامل للمنشورات المحكّمة مع روابط DOI الموثقة وتصدير BibTeX وأوراق المؤتمرات.',
            cta: 'الانتقال إلى سجل الأبحاث',
            href: `${prefix}/research`,
          },
          contact: {
            title: 'الاعتماد التدريسي والتواصل الأكاديمي',
            desc: 'للاستفسار عن النسخ القسمية المعتمدة بجامعة تعز وبرنامج BETEP أو لطلبات التبادل العلمي.',
            cta: 'التواصل مع المكتب الأكاديمي',
            href: `${prefix}/contact`,
          },
        },
      }
    : {
        eyebrow: 'UNIVERSITY PRESS & PEDAGOGICAL MONOGRAPHS',
        heading: 'Books, Reference Translations & Laboratory Manuals',
        intro: `Verified academic monographs encompassing authored chemistry textbooks, the Arabic translation of Philip H. Rieger’s Electrochemistry (2nd Edition), and curriculum-adopted laboratory manuals published across Al-Saeed Printing & Publishing House (Taiz), Sukhoi State Technical University of Gomel (Belarus), Taiz University, and the BETEP chemistry teacher program (${counts.total} verified works: ${counts.textbook} textbooks, ${counts.translation} translation, ${counts.manual} laboratory manuals; ${counts.ar} Arabic editions, ${counts.en} English editions).`,
        stats: [
          {
            value: String(counts.total),
            label: 'Verified Editions',
            detail: `${counts.textbook} textbooks · ${counts.translation} translation · ${counts.manual} lab manuals`,
          },
          {
            value: `${counts.ar} AR · ${counts.en} EN`,
            label: 'Languages',
            detail: `${counts.ar} Arabic · ${counts.en} English editions`,
          },
          {
            value: '4',
            label: 'Institutional Presses',
            detail: 'Al-Saeed · GSTU Gomel · Taiz · BETEP',
          },
        ],
        filterHeading: 'Filter Monographs by Format & Language',
        catGroupAria: 'Filter monographs by format category',
        langGroupAria: 'Filter monographs by edition language',
        categories: {
          all: `All (${counts.total})`,
          textbook: `Authored Textbooks (${counts.textbook})`,
          translation: `Translations (${counts.translation})`,
          manual: `Laboratory Manuals (${counts.manual})`,
        },
        languages: {
          all: 'All Languages',
          EN: `EN (${counts.en})`,
          AR: `AR (${counts.ar})`,
        },
        catLabels: BOOK_CATEGORY_LABELS,
        showingPrefix: 'Showing',
        showingInitial: `Showing ${counts.total} editions`,
        openPdf: 'Open repository PDF / handle ↗',
        directInquiry: 'Institutional / Departmental Edition · Direct inquiry',
        inquirySubnote: 'Request curriculum adoption or archival reference via Academic Office',
        emptyMsg: 'No monographs match the selected format category and language.',
        resetLabel: 'Reset filters',
        crossNav: {
          heading: 'Continue Exploring the Scholarly Record',
          articles: {
            title: 'Peer-Reviewed Journal Articles (77)',
            desc: 'Browse the full 77-paper bibliography with verified DOI links, BibTeX export, and conference highlights.',
            cta: 'View Publications Archive',
            href: `${prefix}/research`,
          },
          contact: {
            title: 'Curriculum Adoption & Academic Inquiries',
            desc: 'Contact the Academic Office regarding departmental copies adopted at Taiz University and BETEP.',
            cta: 'Open Academic Contact',
            href: `${prefix}/contact`,
          },
        },
      };

  return { meta, copy };
}
