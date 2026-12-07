import { IDENTITY, type Locale } from '../site';

export function getHomeHeroData(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `${IDENTITY.shortName.en} — Physical Chemistry, Taiz University & JINR`,
      description:
        'Academic webpage of Prof. Niyazi A. S. Al-Areqi (Full Professor of Physical Chemistry, Taiz University; Senior Research Scientist, FLNR/JINR Dubna): Aurivillius BIMEVOX solid electrolytes, photocatalysis, heavy-ion tracks, DFT, 77 articles, and 13 books.',
    },
    ar: {
      title: `${IDENTITY.shortName.ar} — أستاذ الكيمياء الفيزيائية بجامعة تعز وJINR`,
      description:
        'الصفحة الأكاديمية للأستاذ الدكتور نيازي عبد المولى سالم العريقي: أستاذ الكيمياء الفيزيائية بجامعة تعز وعالم بحثي في مختبر التفاعلات النووية JINR بدوبنا — 77 بحثاً محكّماً و13 كتاباً جامعياً.',
    },
  }[locale];

  const heroCopy = isAr
    ? {
        subtitle:
          'أستاذ الكيمياء الفيزيائية (كيمياء وفيزياء المواد) · جامعة تعز — باحث في مختبر التفاعلات النووية (JINR، دوبنا) — عميد مركز السعيد للبحث العلمي',
        bio:
          'تتركز أبحاثي منذ أكثر من خمسة وعشرين عاماً على تخليق موصلات الأكسيد الطبقية BIMEVOX وتثبيت أطوارها البلورية لخلايا الوقود الصلبة متوسطة الحرارة (IT-SOFCs)، وتحفيز الفانادات تحت الضوء المرئي، ودراسة المسارات الإشعاعية بالأيونات الثقيلة السريعة في JINR، والنمذجة الكمومية DFT للتفاعلات الدوائية–البروتينية والتحاليل الطيفية.',
        primaryCta: 'الأبحاث المنشورة (77)',
        secondaryCta: 'المحاور البحثية',
      }
    : {
        subtitle:
          'Full Professor of Physical Chemistry (Materials Chemistry & Physics) · Taiz University — Senior Research Scientist, FLNR / JINR (Dubna, Russia) — Dean, Al-Saeed Center for Scientific Research',
        bio:
          'For over twenty-five years my laboratory and international collaborations have focused on aliovalent phase stabilization and AC impedance of Aurivillius BIMEVOX oxide-ion conductors for IT-SOFCs, visible-light vanadate photocatalysis, swift heavy-ion latent tracks at JINR Dubna, DFT drug–albumin binding models, and electroanalytical pharmaceutical assays.',
        primaryCta: 'Publications (77)',
        secondaryCta: 'Research Programs',
      };

  const factsRow = isAr
    ? [
        { label: 'جامعة تعز', value: 'أستاذ الكيمياء الفيزيائية (2022) وعميد دائرة المعامل' },
        { label: 'JINR دوبنا', value: 'عالم بحثي كبير في مختبر التفاعلات النووية (منذ 2023)' },
        { label: 'جامعة السعيد', value: 'عميد مركز البحث العلمي ومدير دار النشر (2026)' },
        { label: 'الإنتاج العلمي', value: '77 بحثاً محكّماً · 13 كتاباً ودليلاً · 40 ورقة مؤتمرات' },
      ]
    : [
        { label: 'Taiz University', value: 'Full Professor (2022) & Dean of Laboratories' },
        { label: 'FLNR / JINR Dubna', value: 'Senior Research Scientist (Nuclear Reactions, 2023–)' },
        { label: 'Al-Saeed University', value: 'Dean of Scientific Research & Publishing House (2026–)' },
        { label: 'Scholarly Output', value: '77 Journal Articles · 13 Books · 40 Conf. Papers' },
      ];

  return { meta, heroCopy, factsRow };
}
