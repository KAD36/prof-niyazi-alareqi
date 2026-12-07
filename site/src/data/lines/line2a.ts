import type { ResearchLine } from './types';

export const LINE_2_HEAD: Omit<ResearchLine, 'methodology' | 'scholarlyImpact' | 'outcomes'> = {
    slug: 'photocatalysis-nuclear-tracks',
    visualType: 'photocatalysis',
    category: {
      en: 'Visible-Light Photocatalysis & Nuclear Materials',
      ar: 'التحفيز الضوئي ومواد التفاعلات النووية',
    },
    timeframe: { en: '2012 – 2026', ar: '2012 – 2026' },
    statusSummary: {
      en: 'Active Collaboration with JINR Dubna & Taiz / Al-Saeed Labs',
      ar: 'أبحاث نشطة بالشراكة مع مختبر التفاعلات النووية JINR وجامعتي تعز والسعيد',
    },
    title: {
      en: 'Mesoporous Vanadate Photocatalysts, Thin Films & Heavy-Ion Tracks',
      ar: 'الحفازات الضوئية الفاناداتية والأغشية الرقيقة ومسارات الأيونات الثقيلة',
    },
    subtitle: {
      en: 'Band-gap engineering, oxygen-vacancy photocatalysis under visible light, CBD oxide thin films, and swift heavy ion irradiation.',
      ar: 'هندسة فجوة الطاقة والتحفيز الضوئي بالضوء المرئي، والأغشية الرقيقة بالترسيب الكيميائي، وتعزيز الأداء بالأيونات الثقيلة السريعة.',
    },
    summary: {
      en: 'Bridges mesoporous layered perovskite photocatalysts (BiFeVOx.y, BiMnVOx, BiNiVOx, BiCrVOx) for organic dye wastewater remediation with chemical-bath oxide thin films (TiO₂/Al₂O₃/La₂O₃) and swift heavy ion-induced latent tracks in Bi₂VO₅.₅ nanoparticles.',
      ar: 'يربط بين الحفازات المسامية بالضوء المرئي لمعالجة المياه من الأصباغ الصناعية (BiFeVOx.y، BiMnVOx، BiCrVOx) وتصنيع الأغشية الرقيقة (TiO₂/Al₂O₃/La₂O₃) ودراسة المسارات الكامنة بالأيونات الثقيلة السريعة في جسيمات Bi₂VO₅.₅ النانوية.',
    },
    keywords: ['Visible-Light Photocatalysis', 'BiFeVOx.y', 'TiO2/Al2O3 Thin Films', 'Swift Heavy Ions', 'JINR Dubna'],
    context: {
      en: 'Conventional UV-active photocatalysts capture only a small fraction of solar irradiance. By tailoring d-orbital substitution and oxygen vacancies in Aurivillius vanadate frameworks—alongside chemical bath deposition of multi-oxide coatings on ITO and heavy-ion irradiation studies tied to JINR Dubna—this line lowers optical band gaps into the visible spectrum while suppressing electron–hole recombination.',
      ar: 'تعتمد الحفازات التقليدية على الأشعة فوق البنفسجية وحدها؛ ولذلك يركّز هذا المسار على تقليص فجوة النطاق الضوئية إلى الطيف المرئي عبر تطعيم شبكات الفانادات وتوليد فجوات أكسجينية تقلّل إعادة اتحاد الإلكترون–فجوة، بالتوازي مع ترسيب الأغشية الرقيقة متعددة الأكاسيد ومعالجة الأسطح النانوية بالأيونات الثقيلة السريعة.',
    },
};
