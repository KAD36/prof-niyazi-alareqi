import type { Locale } from './site';

export interface ResearchOutcome {
  label: Record<Locale, string>;
  detail: Record<Locale, string>;
  href?: string;
}

export interface ResearchLine {
  slug: 'bimevox-solid-electrolytes' | 'photocatalysis-nuclear-tracks' | 'dft-bioinorganic-analytical' | 'polymers-industrial-remediation';
  visualType: 'aurivillius' | 'photocatalysis' | 'dft' | 'polymers';
  category: Record<Locale, string>;
  timeframe: Record<Locale, string>;
  statusSummary: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  keywords: string[];
  context: Record<Locale, string>;
  methodology: Record<Locale, string>;
  scholarlyImpact: Record<Locale, string>;
  outcomes: ResearchOutcome[];
}

export const RESEARCH_LINES: ResearchLine[] = [
  {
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
    methodology: {
      en: 'Samples are prepared through solid-state reaction, ethylene glycol–citrate sol–gel synthesis, and microwave-assisted calcination. Structural phases and thermal behavior are resolved via powder XRD, FTIR, DSC/DTA, and SEM, while bulk and grain-boundary conductivity is quantified using AC complex impedance spectroscopy and cyclic voltammetry.',
      ar: 'تُحضّر العينات عبر التفاعلات الصلبة، وطريقة المحلول الهلامي (السول–جل) بالإيثيلين جليكول والسترات، والتكليس المدعوم بالموجات الدقيقة. وتُحدَّد البنية البلورية والتحولات الحرارية عبر حيود الأشعة السينية (XRD) وطيف الأشعة تحت الحمراء (FTIR) والتحليل الحراري (DSC/DTA) والمجهر الإلكتروني الماسح، مع قياس الموصلية الكلية وحدود الحبيبات بمطيافية المعاوقة المترددة (AC Impedance) والفولتامترية الحلقية.',
    },
    scholarlyImpact: {
      en: 'Over 25 peer-reviewed papers published across Solid State Ionics, Journal of Alloys and Compounds, Materials Chemistry and Physics, Journal of the European Ceramic Society, Philosophical Magazine, Physica B, Phase Transitions, and Ionics.',
      ar: 'أكثر من 25 بحثاً محكّماً منشوراً في مجلات دولية مرموقة شملت Solid State Ionics وJournal of Alloys and Compounds وMaterials Chemistry and Physics وJournal of the European Ceramic Society وIonics.',
    },
    outcomes: [
      {
        label: { en: 'Microwave-Assisted Sol–Gel γ-BIMNVOX', ar: 'تأثير التكليس الميكروي على γ-BIMNVOX' },
        detail: {
          en: 'Published in Journal of the European Ceramic Society, 33 (2013) 2111–2117.',
          ar: 'منشور في Journal of the European Ceramic Society، المجلد 33 (2013)، ص 2111–2117.',
        },
        href: 'https://doi.org/10.1016/j.jeurceramsoc.2013.03.016',
      },
      {
        label: { en: 'BICUMGVOX Oxide-Ion Conductivity', ar: 'الموصلية الأيونية في إلكتروليت BICUMGVOX' },
        detail: {
          en: 'Published in Solid State Ionics, 261 (2014) 125–130.',
          ar: 'منشور في مجلة Solid State Ionics، المجلد 261 (2014)، ص 125–130.',
        },
        href: 'https://doi.org/10.1016/j.ssi.2014.02.020',
      },
      {
        label: { en: 'Comprehensive BiMeVOx Review', ar: 'مراجعة علمية شاملة لمركبات BiMeVOx' },
        detail: {
          en: 'Transition from polycrystalline SOFC electrolytes to mesoporous nanocatalysts (Ann. Chem. Sci. Res., 2022).',
          ar: 'الانتقال من الإلكتروليتات متعددة البلورات لخلايا الوقود إلى الحفازات النانوية المسامية (2022).',
        },
        href: 'https://doi.org/10.31031/ACSR.2022.03.000558',
      },
    ],
  },
  {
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
    methodology: {
      en: 'Combines mesoporous citrate sol–gel synthesis, Chemical Bath Deposition (CBD) on ITO glass with 500 °C annealing, optical Tauc band-gap analysis, FE-SEM/Raman/XRD characterization, kinetic dye photodegradation under visible irradiation (4-SPPN, Methylene Blue, Crystal Violet), and swift heavy ion (SHI) track investigation in ODS steel matrices.',
      ar: 'يجمع المنهج بين التخليق المسامي بالسول–جل، والترسيب بالحمام الكيميائي (CBD) على شرائح ITO، وقياس فجوة الطاقة البصرية (Tauc)، والتوصيف البنيوي بـ FE-SEM وRaman وXRD، وحركية التحلل الضوئي للأصباغ العضوية، ودراسة المسارات الإشعاعية الكامنة في سبائك ODS.',
    },
    scholarlyImpact: {
      en: 'Recognized with the Best Paper Prize at CSDY 2022 (IIUM, Malaysia), published in Nanomaterials (MDPI), Journal of Molecular Catalysis A, Bulletin of GSTU, Journal of Kufa for Chemical Sciences (2026), and Al-Saeed University Journal of Applied Sciences (2026).',
      ar: 'تُوّج هذا المسار بجائزة أفضل بحث في مؤتمر CSDY 2022 بماليزيا، ونُشر في مجلات Nanomaterials وJournal of Molecular Catalysis A وBulletin of GSTU ومجلة الكوفة للعلوم الكيميائية (2026) ومجلة جامعة السعيد للعلوم التطبيقية (2026).',
    },
    outcomes: [
      {
        label: { en: 'Mesoporous Nano-Sized BiFeVOx.y Photocatalysts', ar: 'حفازات BiFeVOx.y النانوية المسامية' },
        detail: {
          en: 'Visible-light removal of organic dyes from wastewaters — Nanomaterials, 12(8) (2022) 1383.',
          ar: 'إزالة الأصباغ العضوية بالضوء المرئي — مجلة Nanomaterials، المجلد 12 (2022)، 1383.',
        },
        href: 'https://doi.org/10.3390/nano12081383',
      },
      {
        label: { en: 'Perovskite Vanadate Oxygen Vacancies (4-SPPN)', ar: 'دور فجوات الأكسجين في تحفيز صبغة 4-SPPN' },
        detail: {
          en: 'Ni(II)-substituted Bi₂VO₅.₅ catalyst — Journal of Molecular Catalysis A: Chemical, 381 (2014) 1–8.',
          ar: 'منشور في Journal of Molecular Catalysis A: Chemical، المجلد 381 (2014)، ص 1–8.',
        },
        href: 'https://doi.org/10.1016/j.molcata.2013.09.035',
      },
      {
        label: { en: 'BiCrVOx Visible-Light Catalysis (2026)', ar: 'التحفيز الضوئي بمركب BiCrVOx (2026)' },
        detail: {
          en: 'Methylene blue degradation under visible-light irradiation — Al-Saeed Univ. J. Appl. Sci., 9(1) (2026) 19–39.',
          ar: 'تفكيك أزرق الميثيلين بالضوء المرئي — مجلة جامعة السعيد للعلوم التطبيقية، 9(1) (2026).',
        },
        href: 'https://doi.org/10.59325/sjas.v9i1.309',
      },
    ],
  },
  {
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
    methodology: {
      en: 'Applies DFT structural optimization and molecular docking for reactivity/binding-affinity mapping, fluorescence quenching & photo-induced cleavage assays on Human Serum Albumin (HSA), LC-ESI-QTOF/MS phytochemical screening, ion-pair spectrophotometry, indirect AAS, and custom potentiometric ion-selective electrodes.',
      ar: 'تعتمد الأبحاث على حسابات DFT والالتحام الجزيئي، ودراسات التفلور والانشطار الضوئي مع بروتين HSA، والفصل الكروماتوغرافي المقترن بمطيافية الكتلة (LC-ESI-QTOF/MS)، والمطيافية الضوئية بالازدواج الأيوني، وبناء أقطاب انتقائية للأيونات لتقدير المضادات الحيوية والمركبات الدوائية.',
    },
    scholarlyImpact: {
      en: 'Published in Journal of Biomolecular Structure and Dynamics (2025), Journal of Molecular Structure (2023), Food Science & Nutrition (Wiley, 2022), and Al-Saeed University Journal of Applied Sciences (2026).',
      ar: 'أبحاث منشورة في Journal of Biomolecular Structure and Dynamics (2025)، وJournal of Molecular Structure (2023)، وFood Science & Nutrition (2022)، ومجلة جامعة السعيد للعلوم التطبيقية (2026).',
    },
    outcomes: [
      {
        label: { en: 'Cefepime – Human Serum Albumin Binding (2025)', ar: 'آلية ارتباط دواء السيفبيم بألبيومين المصل البشري (2025)' },
        detail: {
          en: 'Binding mechanism, photo-induced cleavage & computational studies — J. Biomol. Struct. Dyn., 43(9) (2025).',
          ar: 'دراسة الآلية والانشطار الضوئي والحسابات الحاسوبية — J. Biomol. Struct. Dyn.، المجلد 43(9) (2025).',
        },
        href: 'https://doi.org/10.1080/07391102.2024.2304668',
      },
      {
        label: { en: '1-Phenyl Ethanol DFT & Anticancer Study (2023)', ar: 'حسابات DFT لمشتقات 1-فينيل إيثانول (2023)' },
        detail: {
          en: 'Synthesis, structure characterization & computational anticancer investigation — J. Mol. Struct., 1294 (2023).',
          ar: 'التخليق والتوصيف وحسابات النشاط المضاد للسرطان — Journal of Molecular Structure، 1294 (2023).',
        },
        href: 'https://doi.org/10.1016/j.molstruc.2023.136323',
      },
      {
        label: { en: 'LC-ESI-QTOF/MS Antimicrobial Profiling (2022)', ar: 'توصيف المركبات المضادة للميكروبات بـ LC-ESI-QTOF/MS' },
        detail: {
          en: 'Antimicrobial compounds extracted from vine tea leaves — Food Science & Nutrition, 10 (2022) 422–435.',
          ar: 'منشور في Food Science & Nutrition (دار Wiley)، المجلد 10 (2022)، ص 422–435.',
        },
        href: 'https://doi.org/10.1002/fsn3.2679',
      },
    ],
  },
  {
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
    methodology: {
      en: 'Uses synergistic food-contact antioxidant mixtures under γ-irradiation, single-stage semi-batch catalytic pyrolysis with Portland cement, polyol substitution using spent engine oil with starch/zeolite fillers, batch electrochemical hypochlorite generation, and thermodynamic conductivity/viscosity modeling of CTAB/SDS microemulsions.',
      ar: 'يستخدم خلائط مثبتات متآزرة مقاومة لأشعة جاما، ومفاعلات تحلل حراري محفّز بالإسمنت البورتلاندي، واستبدال البوليول بزيوت مستهلكة ومدعمات الزيوليت الطبيعي، وقياس الموصلية واللزوجة الديناميكية للمستحلبات الدقيقة.',
    },
    scholarlyImpact: {
      en: 'Published in International Journal of Industrial Chemistry (Springer, 2017), Abhath Journal of Basic and Applied Sciences (2023), and Al-Saeed University Journal of Applied Sciences (2026), alongside two university textbooks on Chemical Engineering and Materials Chemistry.',
      ar: 'منشور في International Journal of Industrial Chemistry (Springer)، ومجلة أبحاث للعلوم الأساسية والتطبيقية (2023)، ومجلة جامعة السعيد (2026)، بالتوازي مع تأليف كتب جامعية في الهندسة الكيميائية وكيمياء المواد.',
    },
    outcomes: [
      {
        label: { en: 'Spent-Oil Flexible Polyurethane Foams (2026)', ar: 'تثمين الزيوت المستهلكة في رغوات البولي يوريثان (2026)' },
        detail: {
          en: 'Comparative study of starch & natural zeolite filler systems — Al-Saeed Univ. J. Appl. Sci., 9(2) (2026).',
          ar: 'دراسة مقارنة بين النشا والزيوليت الطبيعي — مجلة جامعة السعيد، المجلد 9(2) (2026)، ص 33–51.',
        },
        href: 'https://doi.org/10.59325/sjas.v9i2.330',
      },
      {
        label: { en: 'γ-Sterilized LDPE Stabilization (2017)', ar: 'تثبيت البولي إيثيلين المعقّم بأشعة جاما (2017)' },
        detail: {
          en: 'Synergistic food-contact stabilizer mixtures — Int. J. Ind. Chem., 8(2) (2017) 145–156 (Springer).',
          ar: 'منشور في International Journal of Industrial Chemistry (Springer)، 8(2) (2017).',
        },
        href: 'https://doi.org/10.1007/s40090-017-0117-0',
      },
      {
        label: { en: 'Polychlorinated Naphthalenes Review (2023)', ar: 'دراسة شاملة لمركبات النفثالين متعددة الكلور (2023)' },
        detail: {
          en: 'Comprehensive assessment in materials and industrial products — Abhath J. Basic Appl. Sci., 2(1) (2023).',
          ar: 'مراجعة علمية منشورة في مجلة أبحاث للعلوم الأساسية والتطبيقية، المجلد 2(1) (2023).',
        },
        href: 'https://doi.org/10.59846/ajbas.v2i1.447',
      },
    ],
  },
];
