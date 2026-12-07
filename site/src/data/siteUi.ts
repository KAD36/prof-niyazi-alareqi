import type { Locale } from './siteCore';

export const VERIFIED_METRICS = {
  cutoff: {
    en: 'CV Bibliometric Record (as of September 2026)',
    ar: 'السجل القياسي في السيرة الذاتية (حتى سبتمبر 2026)',
  },
  items: [
    {
      id: 'scholar',
      source: { en: 'Google Scholar (since 2009)', ar: 'جوجل سكولار (منذ 2009)' },
      primaryValue: '583',
      primaryLabel: { en: 'Citations', ar: 'استشهاداً' },
      detail: { en: 'h-index: 14 · i10-index: 22', ar: 'h-index: 14 · i10-index: 22' },
    },
    {
      id: 'scopus',
      source: { en: 'Scopus Indexed Output', ar: 'قاعدة Scopus' },
      primaryValue: '40',
      primaryLabel: { en: 'Indexed Articles', ar: 'بحثاً مفهرساً' },
      detail: { en: '464 Citations · h-index: 13', ar: '464 استشهاداً · h-index: 13' },
    },
    {
      id: 'researchgate',
      source: { en: 'ResearchGate Profile', ar: 'منصة ResearchGate' },
      primaryValue: '815.1',
      primaryLabel: { en: 'Research Interest Score', ar: 'مؤشر الاهتمام البحثي' },
      detail: { en: '572 Citations · h-index: 14', ar: '572 استشهاداً · h-index: 14' },
    },
    {
      id: 'books-reviews',
      source: { en: 'Books & Peer Review', ar: 'التأليف والتحكيم العلمي' },
      primaryValue: '13',
      primaryLabel: { en: 'Books & Lab Manuals', ar: 'كتاباً ودليلاً مخبرياً' },
      detail: {
        en: '19 journals/conferences refereed · 40 conference papers',
        ar: 'تحكيم في 19 مجلة ومؤتمراً · 40 ورقة مؤتمرات',
      },
    },
  ],
};

export interface NavItem {
  key: 'home' | 'projects' | 'research' | 'books' | 'experience' | 'about' | 'contact';
  label: Record<Locale, string>;
  href: Record<Locale, string>;
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: { en: 'Overview', ar: 'الرئيسية' }, href: { en: '/', ar: '/ar' } },
  {
    key: 'projects',
    label: { en: 'Research Lines', ar: 'المحاور' },
    href: { en: '/projects', ar: '/ar/projects' },
  },
  {
    key: 'research',
    label: { en: 'Publications', ar: 'الأبحاث' },
    href: { en: '/research', ar: '/ar/research' },
  },
  {
    key: 'books',
    label: { en: 'Books', ar: 'الكتب' },
    href: { en: '/books', ar: '/ar/books' },
  },
  {
    key: 'experience',
    label: { en: 'Career', ar: 'المسيرة' },
    href: { en: '/experience', ar: '/ar/experience' },
  },
  {
    key: 'about',
    label: { en: 'Profile', ar: 'السيرة' },
    href: { en: '/about', ar: '/ar/about' },
  },
  {
    key: 'contact',
    label: { en: 'Contact', ar: 'التواصل' },
    href: { en: '/contact', ar: '/ar/contact' },
  },
];

export const UI_STRINGS = {
  skipToContent: { en: 'Skip to main content', ar: 'انتقل إلى المحتوى الرئيسي' },
  primaryNavAria: { en: 'Primary Navigation', ar: 'القائمة الرئيسية' },
  menuToggle: { en: 'Menu', ar: 'القائمة' },
  languageLabel: { en: 'العربية', ar: 'English' },
  languageSwitchAria: {
    en: 'Switch website language to Arabic',
    ar: 'التبديل إلى النسخة الإنجليزية',
  },
  breadcrumbAria: { en: 'Breadcrumb', ar: 'مسار التنقل' },
};

export function getCanonicalPath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = path.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getLocaleSwitchPath(currentPath: string, currentLocale: Locale): string {
  const norm = getCanonicalPath(currentPath);
  if (currentLocale === 'en') {
    return norm === '/' ? '/ar' : `/ar${norm}`;
  }
  const stripped = norm.replace(/^\/ar(?=\/|$)/, '');
  return stripped || '/';
}
