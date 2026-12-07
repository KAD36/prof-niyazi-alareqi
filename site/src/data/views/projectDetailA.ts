import type { Locale } from '../site';

export const VIS_A = {
  bimevox: {
    en: {
      title: 'Nyquist AC Impedance & Aurivillius γ-Polymorph Stabilization',
      subtitle: 'Comparison of undoped α-Bi₄V₂O₁₁ and aliovalently substituted γ-BIMEVOX impedance response with perovskite-like [Bi₂O₂]²⁺–VO₆ interlayer geometry.',
      stages: [
        { label: 'Monoclinic α (< 430 °C)', caption: 'Ordered vacancy sublattice shows high grain-boundary impedance semicircle at low temperature.' },
        { label: 'Orthorhombic β (450–550 °C)', caption: 'Partial octahedral distortion contracts complex Z* bulk arc and lowers activation energy.' },
        { label: 'Tetragonal γ-BIMEVOX', caption: 'Aliovalent substitution retains disordered γ-Bi₄V₂O₁₁₋δ conductivity down to 300–550 °C.' },
      ],
    },
    ar: {
      title: 'منحنيات نايكويست للمعاوقة المترددة واستقرار الطور γ في BIMEVOX',
      subtitle: 'مقارنة بين استجابة المعاوقة لإلكتروليت Bi₄V₂O₁₁ غير المطعّم وموصلات γ-BIMEVOX المستقرة حرارياً مع البنية الطبقية [Bi₂O₂]²⁺–VO₆.',
      stages: [
        { label: 'الطور α أحادي الميل', caption: 'انتظام فجوات الأكسجين يعطي قوس معاوقة واسعاً في درجات الحرارة المنخفضة.' },
        { label: 'الطور β المعيني', caption: 'انكماش قوس المعاوقة الكلية مع بدء تشوّه متعددات الوجوه وتزايد التوصيل.' },
        { label: 'الطور γ رباعي الزوايا', caption: 'التطعيم يثبّت الطور عالي التوصيل γ-Bi₄V₂O₁₁₋δ بين 300 و550 م°.' },
      ],
    },
  },
  photocatalysis: {
    en: {
      title: 'Optical Bandgap (Tauc Plot) & Swift Heavy-Ion Latent Tracks (JINR)',
      subtitle: 'Visible-light absorption edge shift coupled with cylindrical latent-track zones in irradiated Bi₂VO₅.₅ nanostructures.',
      stages: [
        { label: 'Ion Track Core', caption: 'Swift heavy-ion irradiation generates nanoscale track zones inside Bi₂VO₅.₅.' },
        { label: 'Tauc Edge Shift', caption: 'Lattice substitution tunes the optical bandgap into visible excitation (~2.1–2.4 eV).' },
        { label: 'Dye Mineralization', caption: 'Suppressed e⁻/h⁺ recombination elevates visible-light photocatalytic efficiency.' },
      ],
    },
    ar: {
      title: 'حساب فجوة الطاقة (Tauc) والمسار الكامن للأيونات الثقيلة (JINR)',
      subtitle: 'إزاحة حافة الامتصاص نحو الطيف المرئي مقرونةً بالمسارات الأسطوانية المستحثة بالأيونات الثقيلة في Bi₂VO₅.₅.',
      stages: [
        { label: 'نواة المسار الأيوني', caption: 'تكوّن مسارات إشعاعية نانوية داخل جسيمات Bi₂VO₅.₅ بتشعيع JINR.' },
        { label: 'إزاحة فجوة تاوك Eg', caption: 'التطعيم يضبط الامتصاص الضوئي عند نحو 2.1–2.4 إلكترون فولت.' },
        { label: 'تحلل الأصباغ الضوئي', caption: 'انخفاض إعادة اتحاد الشحنات يرفع معدل التحلل بالضوء المرئي.' },
      ],
    },
  },
};

export function getDetailLabels(locale: Locale) {
  return locale === 'ar'
    ? {
        researchLines: 'المحاور البحثية',
        domain: 'التخصص العلمي',
        timeframe: 'النطاق الزمني',
        scope: 'النطاق المؤسسي',
        chapters: 'أقسام الدراسة',
        context: 'الإشكالية والمنطلق البحثي',
        method: 'المنهجية التجريبية والحاسوبية',
        impact: 'الأثر والنتائج المحكّمة',
        outcomes: 'أبحاث مختارة وموثّقة بـ DOI',
        nextProgram: 'المحور البحثي التالي',
      }
    : {
        researchLines: 'Research Lines',
        domain: 'Discipline',
        timeframe: 'Active Period',
        scope: 'Institutional Scope',
        chapters: 'Sections',
        context: 'Scientific Background',
        method: 'Experimental & Computational Methods',
        impact: 'Published Output & Findings',
        outcomes: 'Selected Papers & DOIs',
        nextProgram: 'Next Research Program',
      };
}
