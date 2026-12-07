import type { ResearchLine } from './types';

export const LINE_3_HEAD: Omit<ResearchLine, 'methodology' | 'scholarlyImpact' | 'outcomes'> = {
    slug: 'dft-bioinorganic-analytical',
    visualType: 'dft',
    category: {
      en: 'DFT Modeling, Bioinorganic & Pharmaceutical Analytics',
      ar: 'النمذجة الكمومية DFT والكيمياء الحيوية والتحليلية',
    },
    timeframe: { en: '2016 – 2026', ar: '2016 – 2026' },
    statusSummary: {
      en: 'Published in J. Mol. Struct., J. Biomol. Struct. Dyn. & Food Sci. Nutr.',
      ar: 'منشورات حديثة في Elsevier وTaylor & Francis وWiley (2022–2026)',
    },
    title: {
      en: 'DFT Electronic Structure, Protein–Drug Binding & Pharmaceutical Assays',
      ar: 'حسابات DFT والارتباط الدوائي–البروتيني والتحليل الدوائي الدقيق',
    },
    subtitle: {
      en: 'Density functional calculations, human serum albumin binding mechanisms, LC-ESI-QTOF/MS profiling, and ion-selective electrodes.',
      ar: 'حسابات نظرية دالة الكثافة، وآليات ارتباط الأدوية بالألبيومين البشري، وتوصيف المركبات الحيوية بـ LC-ESI-QTOF/MS والأقطاب الانتقائية.',
    },
    summary: {
      en: 'Unites quantum-chemical DFT optimization and molecular docking (1-phenyl ethanol anticancer derivatives, cefepime–HSA photo-induced cleavage, Cu–tRNA evaluation) with chromatographic MS profiling and validated ion-selective / spectrophotometric pharmaceutical assays.',
      ar: 'يدمج النمذجة الكمومية DFT والالتحام الجزيئي (مشتقات 1-فينيل إيثانول وتفاعل السيفبيم مع ألبيومين المصل البشري) مع التحليل الطيفي الكتلي للمركبات المضادة للميكروبات وطرائق التقدير الدوائي بالأقطاب الأيونية الانتقائية.',
    },
    keywords: ['DFT Calculations', 'Human Serum Albumin', 'LC-ESI-QTOF/MS', 'Ion-Selective Electrodes', 'Pharmaceutical Analysis'],
    context: {
      en: 'Understanding therapeutic activity and drug–carrier pharmacokinetics requires connecting quantum electronic descriptors with macroscopic spectroscopic and electrochemical measurements. This line combines DFT frontier molecular orbital analysis and protein-binding thermodynamics with sensitive analytical methods tailored for clinical and pharmaceutical quality control.',
      ar: 'يتطلب فهم النشاط الدوائي وآليات انتقال الجزيئات الحيوية الربط بين الواصفات الإلكترونية الكمومية والقياسات الطيفية والكهروكيميائية المباشرة. يجمع هذا المحور بين النمذجة النظرية وحركية الارتباط البروتيني وتطوير حساسات تحليلية عالية الانتقائية للمستحضرات الصيدلانية.',
    },
};
