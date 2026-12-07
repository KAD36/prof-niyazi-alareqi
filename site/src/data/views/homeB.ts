import type { Locale } from '../site';

export const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV'];
export const LINE_FORMULAS = ['Bi₄V₂O₁₁₋δ', 'BiFeVOx·y / SHI', 'DFT · Cefepime–HSA', 'HDPE / PANI / γ-Ray'];

export function getHomeSectionCopy(locale: Locale) {
  return locale === 'ar'
    ? {
        programsHeading: 'المحاور البحثية الرئيسية',
        programLink: 'تفاصيل المحور',
        papersHeading: 'أحدث الأبحاث المنشورة (2023–2026)',
        papersAll: 'استعراض السجل الكامل (77 بحثاً)',
        sidebarBooksHeading: 'الكتب والأدلة الجامعية (13)',
        sidebarBooksText:
          'تضم 13 كتاباً ودليلاً عملياً باللغتين العربية والإنجليزية في الكيمياء الفيزيائية والكيمياء الكهربائية (منها ترجمة كتاب فيليب ريجر) والكيمياء الدوائية والهندسة الكيميائية.',
        sidebarBooksCta: 'قائمة الكتب الـ 13',
        sidebarMetricsHeading: 'المؤشرات القياسية الموثّقة',
        sidebarProfilesHeading: 'قواعد البيانات والملفات البحثية',
        contactHeading: 'الإشراف الأكاديمي والتواصل العلمي',
        contactText:
          'لاستفسارات الإشراف على رسائل الماجستير والدكتوراه، والتعاون البحثي في قياسات الحالة الصلبة والتشعيع النووي، ودعوات التحكيم ومناقشة الأطروحات.',
        contactCta: 'بيانات التواصل والإرشادات',
        careerCta: 'المسيرة الأكاديمية والتدريس',
      }
    : {
        programsHeading: 'Core Research Programs',
        programLink: 'View program',
        papersHeading: 'Recent Peer-Reviewed Publications (2023–2026)',
        papersAll: 'Complete 77-article bibliography',
        sidebarBooksHeading: 'Textbooks & Laboratory Manuals (13)',
        sidebarBooksText:
          'Includes two English Physical Chemistry textbooks published with Sukhoi State Technical University of Gomel (2026) and seven Arabic textbooks & laboratory manuals—highlighted by an authorized translation of Philip H. Rieger’s Electrochemistry.',
        sidebarBooksCta: 'View all 13 editions',
        sidebarMetricsHeading: 'Verified Citation Metrics',
        sidebarProfilesHeading: 'External Research Profiles',
        contactHeading: 'Graduate Supervision & Academic Inquiries',
        contactText:
          'Prospective M.Sc. and Ph.D. candidates, visiting collaborators in solid-state characterization or heavy-ion irradiation, and editorial or thesis examination invitations may correspond directly by institutional email.',
        contactCta: 'Contact & Supervision Guide',
        careerCta: 'Academic Career & Teaching',
      };
}
