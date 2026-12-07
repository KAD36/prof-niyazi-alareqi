import type { Locale } from './site';

export type MolSystemId = 'aurivillius' | 'photocatalysis' | 'nuclear' | 'dft' | 'polymers';

export interface MolCallout {
  id: string;
  anchorIndex: number;
  label: Record<Locale, string>;
  detail: Record<Locale, string>;
  preferSide: 'left' | 'right' | 'top' | 'bottom';
}

export interface MolSystemSpec {
  id: MolSystemId;
  shortLabel: Record<Locale, string>;
  formula: string;
  accent: string;
  question: Record<Locale, string>;
  application: Record<Locale, string>;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  srDescription: Record<Locale, string>;
  slug: string;
  callouts: MolCallout[];
}

export const MOL_SYSTEMS: MolSystemSpec[] = [
  {
    id: 'aurivillius',
    shortLabel: { en: 'BIMEVOX', ar: 'موصلات BIMEVOX' },
    formula: 'Bi₄V₂O₁₁₋δ',
    accent: '#173B6B',
    question: {
      en: 'How can oxygen vacancies improve ion transport?',
      ar: 'كيف تعزز فجوات الأكسجين توصيل أيونات الأكسيد؟',
    },
    application: {
      en: 'Intermediate-temperature IT-SOFCs',
      ar: 'خلايا الوقود الأكسيدية الصلبة IT-SOFCs',
    },
    title: {
      en: 'Aurivillius Layered Perovskite (α → β → γ)',
      ar: 'بنية الأوريفيليوس الطبقية (α → β → γ)',
    },
    caption: {
      en: '[Bi₂O₂]²⁺ fluorite slabs bracketing an oxygen-deficient vanadium oxide layer.',
      ar: 'صفائح \u2066[Bi₂O₂]²⁺\u2069 الفلوريتية تحصر طبقة أكسيد الفاناديوم الغنية بفجوات الأكسجين.',
    },
    srDescription: {
      en: 'Three-dimensional Aurivillius Bi4V2O11-delta structure showing upper and lower [Bi2O2]2+ fluorite slabs enclosing corner-sharing VO6 octahedra and an equatorial V_o•• oxygen vacancy hopping pathway.',
      ar: 'نموذج ثلاثي الأبعاد لبنية الأوريفيليوس Bi4V2O11-delta يوضح صفيحتي [Bi2O2]2+ الفلوريتيتين تحصران متعددات وجوه VO6 ومسار قفز فجوة الأكسجين في الطبقة البيروفسكيتية.',
    },
    slug: '/projects/bimevox-solid-electrolytes',
    callouts: [
      {
        id: 'fluorite-slab',
        anchorIndex: 2,
        label: { en: '[Bi₂O₂]²⁺ Fluorite Slab', ar: 'صفيحة \u2066[Bi₂O₂]²⁺\u2069 الفلوريتية' },
        detail: {
          en: 'Rigid bismuth–oxygen fluorite bilayers stabilizing the layered crystal framework.',
          ar: 'طبقات البزموث–أكسجين الصلبة التي تحفظ استقرار البنية الطبقية.',
        },
        preferSide: 'left',
      },
      {
        id: 'vacancy-plane',
        anchorIndex: 36,
        label: { en: 'Vacancy Hopping (Vₒ••)', ar: 'مسار فجوات الأكسجين \u2066(Vₒ••)\u2069' },
        detail: {
          en: 'Disordered equatorial oxygen vacancies enabling fast O²⁻ ion conduction at 300–550 °C.',
          ar: 'فجوات الأكسجين الاستوائية التي تتيح قفز أيونات الأكسيد بسرعة في درجات الحرارة المتوسطة.',
        },
        preferSide: 'right',
      },
      {
        id: 'vo6-octahedra',
        anchorIndex: 31,
        label: { en: 'VO₆ / VO₄₋δ Octahedra', ar: 'متعددات وجوه VO₆' },
        detail: {
          en: 'Corner-sharing vanadium polyhedra accommodating aliovalent dopant substitution.',
          ar: 'متعددات الوجوه الفاناداتية المتشاركة بالزوايا والمستقبلة للتطعيم الأيوني.',
        },
        preferSide: 'bottom',
      },
    ],
  },
  {
    id: 'photocatalysis',
    shortLabel: { en: 'Photocatalysis', ar: 'التحفيز الضوئي' },
    formula: 'BiFeVOx·y / TiO₂',
    accent: '#945B12',
    question: {
      en: 'How can visible light drive pollutant degradation?',
      ar: 'كيف يحفّز الضوء المرئي تفكك الملوثات العضوية؟',
    },
    application: {
      en: 'Visible-light water remediation',
      ar: 'معالجة المياه بالضوء المرئي',
    },
    title: {
      en: 'Substituted Vanadate Photocatalyst Lattice',
      ar: 'شبكة حفاز الفانادات المستبدلة تحت الضوء المرئي',
    },
    caption: {
      en: 'Mixed-valence Fe/V octahedral polyhedra narrowing the optical bandgap for dye oxidation.',
      ar: 'متعددات وجوه ثمانية السطوح Fe/V تقلّص فجوة الطاقة لتحلل الأصباغ بالضوء المرئي.',
    },
    srDescription: {
      en: 'Visible-light excitation schematic of Fe-substituted BiFeVOx.y octahedra coupled to TiO2, showing incoming solar photons (h nu) and interfacial electron-hole separation.',
      ar: 'مخطط التحفيز الضوئي بالضوء المرئي لشبكة BiFeVOx.y المقترنة مع TiO2 يوضح سقوط الفوتونات المرئية وفصل الإلكترون–فجوة عند السطح البيني.',
    },
    slug: '/projects/photocatalysis-nuclear-tracks',
    callouts: [
      {
        id: 'solar-photon',
        anchorIndex: 17,
        label: { en: 'Visible Photon (hν, ~2.2 eV)', ar: 'فوتون مرئي (hν ~ 2.2 eV)' },
        detail: {
          en: 'Sub-UV visible illumination exciting valence electrons across the narrowed band gap.',
          ar: 'إثارة ضوئية في الطيف المرئي بفضل تقلّص فجوة النطاق البصرية.',
        },
        preferSide: 'left',
      },
      {
        id: 'fe-v-cage',
        anchorIndex: 4,
        label: { en: 'Fe³⁺/V⁵⁺ Octahedral Cage', ar: 'قفص ثماني السطوح \u2066Fe³⁺/V⁵⁺\u2069' },
        detail: {
          en: 'Iron d-states introduce mid-gap levels inside the substituted vanadate lattice.',
          ar: 'إحلال الحديد يولّد مستويات طاقة وسيطة تقلل إعادة اتحاد الشحنات.',
        },
        preferSide: 'bottom',
      },
      {
        id: 'charge-sep',
        anchorIndex: 18,
        label: { en: 'e⁻ / h⁺ Charge Separation', ar: 'فصل الشحنات \u2066(e⁻ / h⁺)\u2069' },
        detail: {
          en: 'Interfacial electron transfer onto TiO₂ sustains reactive oxidative dye mineralization.',
          ar: 'انتقال الإلكترونات نحو TiO₂ يحافظ على توليد الجذور المؤكسدة للملوثات.',
        },
        preferSide: 'right',
      },
    ],
  },
  {
    id: 'nuclear',
    shortLabel: { en: 'JINR Ion Tracks', ar: 'المسارات الأيونية JINR' },
    formula: 'Bi₂VO₅.₅ (SHI)',
    accent: '#51316E',
    question: {
      en: 'What changes when energetic ions cross matter?',
      ar: 'ما التغيرات البنيوية عند عبور الأيونات عالية الطاقة؟',
    },
    application: {
      en: 'Radiation & nuclear materials',
      ar: 'المواد الإشعاعية والنووية',
    },
    title: {
      en: 'Swift Heavy-Ion Latent Track Cylinder (JINR Dubna)',
      ar: 'نواة المسار الكامن للأيونات الثقيلة السريعة (JINR)',
    },
    caption: {
      en: 'Cylindrical radial damage zone and ion-induced stabilization in Bi₂VO₅.₅ / ODS steel.',
      ar: 'منطقة الأثر الإشعاعي الأسطوانية وتثبيت الطور في جسيمات Bi₂VO₅.₅ النانوية.',
    },
    srDescription: {
      en: 'Rectilinear swift heavy ion (SHI) trajectory piercing layered Bi2VO5.5 crystal planes, generating a nanoscale violet cylindrical latent core and a radially displaced atomic lattice halo.',
      ar: 'مسار مستقيم لأيون ثقيل سريع يخترق مستويات Bi2VO5.5 البلورية مولّداً نواة مسار كامن أسطوانية وهالة ذرية مزاحة شعاعياً.',
    },
    slug: '/projects/photocatalysis-nuclear-tracks',
    callouts: [
      {
        id: 'shi-beam',
        anchorIndex: 28,
        label: { en: 'Swift Heavy-Ion Beam (SHI)', ar: 'شعاع الأيون الثقيل السريع' },
        detail: {
          en: 'High-energy MeV/GeV heavy ion depositing intense electronic stopping energy.',
          ar: 'أيون ثقيل عالي الطاقة يودع طاقة إلكترونية مركّزة على طول المسار المستقيم.',
        },
        preferSide: 'left',
      },
      {
        id: 'latent-core',
        anchorIndex: 29,
        label: { en: 'Cylindrical Latent Core', ar: 'نواة المسار الكامن الأسطوانية' },
        detail: {
          en: 'Nanoscale amorphous/defective track cylinder spanning multiple oxide layers.',
          ar: 'أسطوانة مسار نانوية تمتد عبر الطبقات الأكسيدية وتعدّل الخواص الوظيفية.',
        },
        preferSide: 'right',
      },
      {
        id: 'displaced-halo',
        anchorIndex: 26,
        label: { en: 'Displaced Lattice Halo', ar: 'هالة الإزاحة الشبكية' },
        detail: {
          en: 'Radial knock-on atomic displacement shell surrounding the thermal-spike track core.',
          ar: 'نطاق الإزاحة الذرية الشعاعية المحيط بنواة الأثر الإشعاعي.',
        },
        preferSide: 'bottom',
      },
    ],
  },
  {
    id: 'dft',
    shortLabel: { en: 'DFT / HSA', ar: 'النمذجة الكمومية DFT' },
    formula: 'Cefepime–HSA',
    accent: '#12585E',
    question: {
      en: 'How do molecular interactions become measurable evidence?',
      ar: 'كيف تتحول التفاعلات الجزيئية إلى قياس كمي موثق؟',
    },
    application: {
      en: 'Drug binding & pharmaceutical analysis',
      ar: 'الارتباط الدوائي والتحليل الصيدلاني',
    },
    title: {
      en: 'Quantum Orbital & Serum Albumin Complex',
      ar: 'المدارات الجزيئية والارتباط مع ألبيومين المصل',
    },
    caption: {
      en: 'Relaxed aromatic ring geometry and HOMO–LUMO frontier donor–acceptor orbitals.',
      ar: 'الهندسة الجزيئية المستقرة ومدارات المانح–المستقبل في الارتباط الدوائي–البروتيني.',
    },
    srDescription: {
      en: 'Cefepime bicyclic and aminothiazole pharmacophore docked inside a helical Human Serum Albumin binding pocket with dual-lobe HOMO-LUMO frontier orbital contours and hydrogen-bond bridges.',
      ar: 'التحام جزيء السيفبيم داخل جيب حلزوني لألبيومين المصل البشري مع توضيح فصوص مدارات HOMO-LUMO والروابط الهيدروجينية.',
    },
    slug: '/projects/dft-bioinorganic-analytical',
    callouts: [
      {
        id: 'frontier-orbitals',
        anchorIndex: 10,
        label: { en: 'HOMO / LUMO Frontier Lobes', ar: 'فصوص المدارات الأمامية' },
        detail: {
          en: 'DFT-computed donor–acceptor electron density governing drug reactivity.',
          ar: 'كثافة المدارات الأمامية المحسوبة بـ DFT والمحددة لمواقع التفاعل.',
        },
        preferSide: 'top',
      },
      {
        id: 'cefepime-core',
        anchorIndex: 5,
        label: { en: 'Cefepime Pharmacophore', ar: 'جزيء السيفبيم الدوائي' },
        detail: {
          en: 'Optimized β-lactam, dihydrothiazine, and aminothiazole heterocyclic rings.',
          ar: 'الحلقات الدوائية المستقرة لمركب السيفبيم أثناء التآثر البروتيني.',
        },
        preferSide: 'left',
      },
      {
        id: 'hsa-pocket',
        anchorIndex: 19,
        label: { en: 'HSA Helical Pocket', ar: 'جيب الألبيومين الحلزوني' },
        detail: {
          en: 'Human Serum Albumin subdomain pocket stabilizing the complex via H-bonding.',
          ar: 'جيب الارتباط الحلزوني في الألبيومين البشري المثبّت بالروابط الهيدروجينية.',
        },
        preferSide: 'right',
      },
    ],
  },
  {
    id: 'polymers',
    shortLabel: { en: 'Polymers', ar: 'تثمين البوليمرات' },
    formula: 'HDPE / PANI / Polyurethane',
    accent: '#8F351A',
    question: {
      en: 'How can waste polymers become functional materials?',
      ar: 'كيف تتحول مخلفات البوليمرات إلى مواد وظيفية؟',
    },
    application: {
      en: 'Circular industrial & environmental chemistry',
      ar: 'الكيمياء الصناعية الدائرية والبيئية',
    },
    title: {
      en: 'Crosslinked Polymer Network & Functional Sorption',
      ar: 'الشبكة البوليمرية المتشابكة ومواقع الامتزاز الوظيفية',
    },
    caption: {
      en: 'Conjugated PANI/polyolefin chains linked via γ-crosslinking bridges and active sorption nodes.',
      ar: 'سلاسل البوليمر المترابطة بجسور التشابك الإشعاعي ومواقع الامتزاز الفعّالة.',
    },
    srDescription: {
      en: 'Three-dimensional macromolecular network of conjugated PANI and polyolefin chains joined by gamma-radiation crosslink bridges and chelation sorption centers.',
      ar: 'شبكة جزيئية ثلاثية الأبعاد لسلاسل البوليمر المترافقة والمترابطة بجسور التشابك الإشعاعي ومواقع الامتزاز الاستخلابية.',
    },
    slug: '/projects/polymers-industrial-remediation',
    callouts: [
      {
        id: 'polymer-backbone',
        anchorIndex: 4,
        label: { en: 'Conjugated Chain Unit', ar: 'وحدة السلسلة المترافقة' },
        detail: {
          en: 'Repeating polyaniline/polyolefin segments stabilized for thermal and chemical durability.',
          ar: 'وحدات البوليمر المترافقة المعززة للاستقرار الحراري والكيميائي.',
        },
        preferSide: 'top',
      },
      {
        id: 'crosslink-bridge',
        anchorIndex: 22,
        label: { en: 'γ-Crosslink Bridge', ar: 'جسر التشابك الإشعاعي γ' },
        detail: {
          en: 'Controlled radiation-induced covalent cross-ties elevating crystallinity and Tm.',
          ar: 'روابط تساهمية مستحثة بأشعة جاما ترفع التبلور ومقاومة الانصهار.',
        },
        preferSide: 'left',
      },
      {
        id: 'sorption-site',
        anchorIndex: 24,
        label: { en: 'Active Sorption Node', ar: 'موقع الامتزاز النشط' },
        detail: {
          en: 'Functionalized nitrogen/oxygen pocket capturing Cr(VI), Th(IV), or organic pollutants.',
          ar: 'مركز تناسقي نشط لالتقاط الأيونات الثقيلة والملوثات من المحاليل المائية.',
        },
        preferSide: 'bottom',
      },
    ],
  },
];
