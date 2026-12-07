import type { ResearchLine } from './types';

export const LINE_4_HEAD: Omit<ResearchLine, 'methodology' | 'scholarlyImpact' | 'outcomes'> = {
    slug: 'polymers-industrial-remediation',
    visualType: 'polymers',
    category: {
      en: 'Industrial Chemistry, Polymers & Environmental Remediation',
      ar: 'الكيمياء الصناعية والبوليمرات والمعالجة البيئية',
    },
    timeframe: { en: '2014 – 2026', ar: '2014 – 2026' },
    statusSummary: {
      en: 'Springer / Al-Saeed J. Appl. Sci. / YSMO Industrial Advisory Alignment',
      ar: 'أبحاث تطبيقية منشورة وموائمة مع استشارات المواصفات وضبط الجودة',
    },
    title: {
      en: 'Polymer Valorization, Radiation Stabilization & Corrosion Chemistry',
      ar: 'تثمين البوليمرات والاستقرار الإشعاعي وكيمياء التآكل والمعالجة البيئية',
    },
    subtitle: {
      en: 'Catalytic waste-plastic pyrolysis, spent-oil polyurethane foams, γ-sterilized polyolefins, heavy-metal sorption, and electrochemical engineering.',
      ar: 'التحلل الحراري المحفّز للنفايات البلاستيكية، ورغوات البولي يوريثان المستدامة، وتثبيت البوليمرات المعقّمة بأشعة جاما، وتثبيط التآكل.',
    },
    summary: {
      en: 'Applies physical and industrial chemistry to resource circularity: stabilizing γ-irradiated LDPE/PP, catalytic conversion of plastic waste to liquid fuel, bio-based/spent-oil polyurethane foams, Al/Zn corrosion inhibitors, Cr(VI)/Th(IV) resin sorption, and surfactant microemulsions.',
      ar: 'توظيف الكيمياء الفيزيائية والصناعية في الاستدامة: تثبيت البولي إيثيلين والبولي بروبيلين ضد أشعة جاما، وتحويل النفايات البلاستيكية لوقود، وإنتاج رغوات مستدامة بالزيوليت والنشا، وتثبيط تآكل المعادن، وامتزاز العناصر الثقيلة.',
    },
    keywords: ['γ-Radiation Stabilization', 'Polyurethane Valorization', 'Catalytic Pyrolysis', 'Corrosion Inhibition', 'Microemulsions'],
    context: {
      en: 'Industrial polymers sterilized by γ-radiation suffer oxidative chain scission, while plastic and spent-oil wastes demand economically viable chemical valorization routes. Alongside teaching Industrial Chemistry and serving as Consultant of Industrial Affairs at YSMO, this program addresses polymer durability, green foam synthesis, wastewater sorption, and corrosion protection.',
      ar: 'تتعرض البوليمرات الطبية والغذائية المعقّمة بأشعة جاما لتغيرات تبلور وأكسدة؛ وفي المقابل تتطلب مخلفات البلاستيك والزيوت المستهلكة مسارات تثمين كيميائي منخفضة التكلفة. يعالج هذا المحور هذه التحديات بالتكامل مع الخبرة التدريسية في الكيمياء الصناعية والاستشارات في المواصفات وضبط الجودة.',
    },
};
