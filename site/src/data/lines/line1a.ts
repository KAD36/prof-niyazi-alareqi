import type { ResearchLine } from './types';

export const LINE_1_HEAD: Omit<ResearchLine, 'methodology' | 'scholarlyImpact' | 'outcomes'> = {
    slug: 'bimevox-solid-electrolytes',
    visualType: 'aurivillius',
    category: {
      en: 'Solid-State Ionics & Materials Physics',
      ar: 'كيمياء الحالة الصلبة والأيونيات الصلبة',
    },
    timeframe: { en: '2008 – 2023', ar: '2008 – 2023' },
    statusSummary: {
      en: 'Core Ph.D. & Sustained International Program · Elsevier / Springer / T&F',
      ar: 'المحور التأسيسي للدكتوراه والأبحاث المحكّمة · Elsevier / Springer',
    },
    title: {
      en: 'Aurivillius BIMEVOX Oxide-Ion Conductors for IT-SOFCs',
      ar: 'موصلات الأكسيد الأوريفيليوسية BIMEVOX لخلايا الوقود الصلبة',
    },
    subtitle: {
      en: 'Phase stabilization, aliovalent doping, and AC impedance spectroscopy of layered Bi₄V₂O₁₁₋δ ceramic electrolytes.',
      ar: 'تثبيت الأطوار البلورية، والتطعيم متعدد التكافؤ، ومطيافية المعاوقة المترددة لإلكتروليتات Bi₄V₂O₁₁₋δ الطبقية.',
    },
    summary: {
      en: 'Investigates structural polymorphism (α ↔ β ↔ γ) and oxygen-vacancy mobility across single- and double-substituted bismuth vanadates (Ce, Hf, Cr, Mn, Ca, Ba, Sn, Ag, Co–Ni, Cu–Mg, Ni–Al, Pb, Bi, Ni–Nb) for intermediate-temperature solid oxide fuel cells.',
      ar: 'دراسة التحولات الطورية (α ↔ β ↔ γ) وحركية فجوات الأكسجين في فانادات البزموث المطعّمة أحادياً وثنائياً بعناصر انتقالية وأرضية قلوية (Ce, Hf, Cr, Mn, Ca, Ba, Sn, Ag, Co–Ni, Cu–Mg, Pb, Ni–Nb) لتطبيقات خلايا الوقود الأكسيدية متوسطة الحرارة.',
    },
    keywords: ['Bi4V2O11-δ', 'BIMEVOX', 'IT-SOFCs', 'AC Impedance', 'Sol-Gel & Microwave Synthesis'],
    context: {
      en: 'Pure bismuth vanadate (Bi₄V₂O₁₁) achieves high oxide-ion conductivity only in its high-temperature γ-polymorph above 570 °C. Retaining this disordered γ-phase near 300–550 °C is critical for durable intermediate-temperature solid oxide fuel cells (IT-SOFCs). Beginning with doctoral research at Aligarh Muslim University (best-presented Ph.D. thesis, 2010) and continuing through international collaborations, this research line systematically mapped dopant ionic radii, oxygen vacancy stoichiometry, and calcination routes.',
      ar: 'تُظهر مركبات فانادات البزموث النقية (Bi₄V₂O₁₁) توصيلاً أيونياً مرتفعاً للأكسجين في الطور المرتفع الحرارة γ فقط (فوق 570 م°). لذا يُعد تثبيت هذا الطور في درجات الحرارة المتوسطة (300–550 م°) ركيزةً لتطوير خلايا الوقود الأكسيدية الصلبة (IT-SOFCs). انطلق هذا المحور من أبحاث الدكتوراه بجامعة عليجار الإسلامية (أفضل أطروحة دكتوراه 2010) وتواصل عبر شراكات بحثية متخصصة لرسم خريطة استقرار الأطوار وتأثير أنصاف الأقطار الأيونية وفجوات الأكسجين.',
    },
};
