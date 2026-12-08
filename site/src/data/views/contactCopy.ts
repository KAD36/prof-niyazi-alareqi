import { IDENTITY, type Locale } from '../site';

export type PathwayDomain = 'cobalt' | 'teal' | 'oxide';

export interface ContactPathwayPoint {
  label: string;
  text: string;
}

export interface ContactPathway {
  id: 'students' | 'collaborators' | 'editors';
  domain: PathwayDomain;
  title: string;
  subtitle: string;
  points: ContactPathwayPoint[];
}

export interface ContactChecklistItem {
  number: string;
  label: string;
  text: string;
}

export function getContactCopy(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `Academic Contact — ${IDENTITY.shortName.en}`,
      description:
        'Academic office correspondence across Taiz University (Dept. of Chemistry), FLNR/JINR (Dubna), and Al-Saeed Center for Scientific Research, with direct email, phone (+967-738123525), ORCID, Google Scholar, and Scopus.',
    },
    ar: {
      title: `مكتب التواصل الأكاديمي — ${IDENTITY.shortName.ar}`,
      description:
        'مكتب التواصل والإشراف الأكاديمي عبر جامعة تعز ومختبر التفاعلات النووية (JINR دوبنا) ومركز السعيد للبحث العلمي، مع البريد الجامعي والهاتف المباشر (+967-738123525) والمعرّفات البحثية الموثّقة.',
    },
  }[locale];

  const copy = isAr
    ? {
        eyebrow: 'المراسلات العلمية والإشراف الأكاديمي',
        heading: 'مكتب التواصل والإشراف الأكاديمي',
        intro:
          'قنوات التواصل الأكاديمي والعلمي المباشر عبر قسم الكيمياء بجامعة تعز، ومختبر فليروف للتفاعلات النووية بالمعهد المشترك للبحوث النووية (FLNR/JINR، دوبنا)، ومركز السعيد للبحث العلمي.',
        directHeading: 'قنوات التواصل المباشرة',
        directLead:
          'للاستفسارات الجامعية والإشراف البحثي والتعاون المختبري، يُرجى استخدام البريد الجامعي الرسمي أو التواصل الهاتفي المباشر.',
        primaryEmailLabel: 'البريد الجامعي (جامعة تعز)',
        primaryEmailCta: 'مراسلة بريد جامعة تعز',
        alsaeedEmailLabel: 'البريد الجامعي (جامعة السعيد)',
        alsaeedEmailCta: 'مراسلة بريد جامعة السعيد',
        secondaryEmailLabel: 'البريد الأكاديمي الشخصي',
        secondaryEmailCta: 'مراسلة البريد الشخصي',
        phoneLabel: 'الهاتف المباشر وواتساب',
        callCta: 'اتصال مباشر',
        whatsappCta: 'مراسلة عبر واتساب',
        copyLabel: 'نسخ',
        copiedLabel: 'تم النسخ إلى الحافظة',
        officeLabel: 'مقر المكتب العلمي والانتماءات المؤسسية',
        officeAddrLabel: 'عنوان المكتب الجامعي',
        affiliationsLabel: 'الانتماءات المؤسسية الحالية',
        profilesHeading: 'المعرّفات العلمية الموثّقة',
        pathwaysHeading: 'مسارات التواصل الأكاديمي والبحثي',
        pathwaysLead:
          'توضح اللوحات التالية نطاقات الإشراف والشراكات المخبرية والمهام التحريرية لتوجيه مراسلتك إلى المسار الأنسب.',
        pathways: [
          {
            id: 'students',
            domain: 'cobalt',
            title: 'طالبو الدراسات العليا — الماجستير والدكتوراه',
            subtitle: 'الإشراف البحثي وتوجيه الرسائل العلمية',
            points: [
              {
                label: 'المسارات البحثية المتاحة',
                text: 'موصلات BIMEVOX الصلبة، التحفيز الضوئي بالفانادات تحت الضوء المرئي، نمذجة DFT لتآثر الدواء مع البروتين والتحليل الكهروكيميائي، وتثمين البوليمرات وكيمياء التآكل.',
              },
              {
                label: 'الخلفية العلمية المطلوبة',
                text: 'درجة البكالوريوس أو الماجستير في الكيمياء أو الكيمياء الصناعية أو فيزياء المواد مع أساس متين في المختبرات الفيزيائية والتحليلية.',
              },
              {
                label: 'ما يُحضّر في رسالة التقديم',
                text: 'السيرة الذاتية، وملخص السجل الأكاديمي، وفقرة موجزة واحدة توضّح الاهتمام البحثي والمسار المرغوب.',
              },
              {
                label: 'الأسئلة البحثية النشطة',
                text: 'تثبيت الطور γ-Bi₄V₂O₁₁₋δ دون 550 °م، وضبط فجوة النطاق الضوئي المرئي، والاستشعار الدوائي الانتقائي، والتحويل الدائري للبوليمرات.',
              },
            ],
          },
          {
            id: 'collaborators',
            domain: 'teal',
            title: 'التعاون البحثي والمختبري الدولي',
            subtitle: 'جامعة تعز · مختبر FLNR/JINR دوبنا · مركز السعيد',
            points: [
              {
                label: 'توصيف الحالة الصلبة والحيود والمعاوقة',
                text: 'التخليق السيراميكي بالسول–جل والميكروويف، وحيود الأشعة السينية للمساحيق XRD، والتحليل الحراري DSC/DTA، ومطيافية المعاوقة الكهربائية المترددة (AC).',
              },
              {
                label: 'التحفيز الضوئي بالضوء المرئي',
                text: 'محفزات أوريفيليوس النانوية متوسطة المسامية، والأغشية الرقيقة للأكاسيد بالترسيب الكيميائي، وحركية تفكيك الأصباغ في المياه العادمة.',
              },
              {
                label: 'التشعيع بالأيونات الثقيلة (JINR)',
                text: 'تكوّن المسارات الكامنة بالأيونات الثقيلة السريعة في Bi₂VO₅.₅ ومصفوفات الفولاذ المقواة بالأكاسيد في مختبر FLNR/JINR بدوبنا.',
              },
              {
                label: 'حسابات DFT والارتباط الدوائي والتحليل الكهربائي',
                text: 'واصفات المدارات الحدودية، وإخماد الفلورة مع ألبيومين المصل البشري (HSA)، وتقنية LC-ESI-QTOF/MS، والأقطاب الانتقائية للأيونات.',
              },
            ],
          },
          {
            id: 'editors',
            domain: 'oxide',
            title: 'هيئات التحرير والتحكيم العلمي ومناقشة الأطروحات',
            subtitle: 'التحكيم العلمي ومناقشة الرسائل والمجلات المحكّمة',
            points: [
              {
                label: 'تحكيم الأبحاث العلمية',
                text: 'مجلات الموصلية الأيونية الصلبة، وكيمياء وفيزياء المواد، والهندسة الكيميائية، والتحفيز البيئي، وثبات البوليمرات (19 مجلة ومؤتمراً محكّماً).',
              },
              {
                label: 'مناقشة وتحكيم الأطروحات',
                text: 'التحكيم والمناقشة الخارجية والداخلية لرسائل الماجستير والدكتوراه في أقسام الكيمياء بالجامعات الوطنية والإقليمية.',
              },
              {
                label: 'المراسلات التحريرية والمؤسسية',
                text: 'مدير تحرير مجلة كلية العلوم التطبيقية (BFAS)، وعميد مركز السعيد للبحث العلمي ودار السعيد للنشر، وأعمال مؤتمرات GSTU.',
              },
            ],
          },
        ] satisfies ContactPathway[],
        checklistHeading: 'ما يُفضّل تضمينه في رسالتك الأولى',
        checklistLead:
          'يساعد تضمين هذه العناصر الخمسة على تقييم نطاق الإشراف أو التحليل المخبري المشترك أو التحكيم العلمي بسرعة ودقة.',
        checklistCta: 'إرسال رسالة إلى البريد الجامعي',
        checklistItems: [
          {
            number: '01',
            label: 'الخلفية الأكاديمية',
            text: 'المؤسسة العلمية الحالية، والدرجة الأكاديمية، والتخصص الدقيق.',
          },
          {
            number: '02',
            label: 'المسار البحثي',
            text: 'أيٌّ من البرامج البحثية الأربعة في الكيمياء يرتبط باستفسارك.',
          },
          {
            number: '03',
            label: 'السؤال أو الغرض المحدد',
            text: 'نطاق الإشراف الأكاديمي، أو التوصيف المخبري المشترك، أو التحكيم العلمي، أو مناقشة أطروحة.',
          },
          {
            number: '04',
            label: 'البحث أو المادة ذات الصلة',
            text: 'معرّف DOI أو الورقة البحثية المحددة من الأرشيف أو النظام المادي قيد الدراسة.',
          },
          {
            number: '05',
            label: 'صيغة التعاون المقترحة',
            text: 'إشراف على رسالة جامعية، أو تحليل مخبري مشترك، أو مشاركة في التأليف، أو تكليف تحريري.',
          },
        ] satisfies ContactChecklistItem[],
      }
    : {
        eyebrow: 'Academic Correspondence & Supervision',
        heading: 'Open to focused academic conversations',
        intro:
          'Direct academic correspondence across the Department of Chemistry at Taiz University, the Flerov Laboratory of Nuclear Reactions (FLNR/JINR, Dubna), and the Al-Saeed Center for Scientific Research.',
        directHeading: 'Direct Academic Channels',
        directLead:
          'Institutional email is preferred for supervision inquiries, laboratory partnerships, and editorial correspondence; direct phone and WhatsApp remain available for urgent coordination.',
        primaryEmailLabel: 'Institutional Email (Taiz University)',
        primaryEmailCta: 'Email Taiz Office',
        alsaeedEmailLabel: 'Institutional Email (Al-Saeed University)',
        alsaeedEmailCta: 'Email Al-Saeed Office',
        secondaryEmailLabel: 'Personal Academic Email',
        secondaryEmailCta: 'Email Personal Desk',
        phoneLabel: 'Direct Phone & WhatsApp',
        callCta: 'Call Directly',
        whatsappCta: 'Message on WhatsApp',
        copyLabel: 'Copy',
        copiedLabel: 'Copied to clipboard',
        officeLabel: 'Departmental Office & Affiliations',
        officeAddrLabel: 'Departmental Address',
        affiliationsLabel: 'Institutional Appointments',
        profilesHeading: 'Verified Research Identifiers',
        pathwaysHeading: 'Academic Inquiry Pathways',
        pathwaysLead:
          'Review the inquiry track closest to your academic role so your message reaches the relevant research or editorial context.',
        pathways: [
          {
            id: 'students',
            domain: 'cobalt',
            title: 'For Prospective Students (M.Sc. / Ph.D.)',
            subtitle: 'Graduate thesis supervision & mentorship',
            points: [
              {
                label: 'Research tracks available',
                text: 'BIMEVOX solid electrolytes, visible-light vanadate photocatalysis, DFT drug–protein modeling & electroanalysis, polymer valorization & corrosion chemistry.',
              },
              {
                label: 'Prerequisite background',
                text: 'B.Sc. or M.Sc. in Chemistry, Industrial Chemistry, or Materials Physics with solid physical/analytical lab foundations.',
              },
              {
                label: 'What to prepare in your email',
                text: 'Curriculum vitae, academic transcript summary, and a brief 1-paragraph statement of research interest.',
              },
              {
                label: 'Active research questions',
                text: 'Stabilizing γ-Bi₄V₂O₁₁₋δ below 550 °C, visible-light band-gap tuning, selective pharmaceutical sensing, and circular polymer conversion.',
              },
            ],
          },
          {
            id: 'collaborators',
            domain: 'teal',
            title: 'For Research Collaborators',
            subtitle: 'Taiz University · FLNR/JINR Dubna · SCSR',
            points: [
              {
                label: 'Solid-state & XRD/impedance characterization',
                text: 'Sol–gel and microwave ceramic synthesis, powder XRD, DSC/DTA thermal analysis, and AC complex impedance spectroscopy.',
              },
              {
                label: 'Visible-light photocatalysis',
                text: 'Mesoporous Aurivillius nanocatalysts, chemical bath oxide thin films, and wastewater dye degradation kinetics.',
              },
              {
                label: 'Heavy-ion irradiation (JINR)',
                text: 'Swift heavy-ion latent track formation in Bi₂VO₅.₅ and oxide-dispersion-strengthened steel matrices at FLNR/JINR Dubna.',
              },
              {
                label: 'DFT, binding & electroanalysis',
                text: 'Frontier orbital descriptors, Human Serum Albumin fluorescence quenching, LC-ESI-QTOF/MS, and potentiometric ion-selective electrodes.',
              },
            ],
          },
          {
            id: 'editors',
            domain: 'oxide',
            title: 'For Editors, Referees & Examiners',
            subtitle: 'Peer review, thesis juries & editorial offices',
            points: [
              {
                label: 'Manuscript peer review',
                text: 'Solid State Ionics, Materials Chemistry & Physics, Chemical Engineering, Environmental Catalysis, and Polymer Stabilization (19 venues refereed).',
              },
              {
                label: 'Postgraduate thesis examination',
                text: 'External and internal M.Sc. and Ph.D. examination across national and regional chemistry faculties.',
              },
              {
                label: 'Editorial & institutional correspondence',
                text: 'Editorial Manager of Bulletin of Faculty of Applied Science (BFAS), Dean of SCSR & Al-Saeed Press, and GSTU conference proceedings.',
              },
            ],
          },
        ] satisfies ContactPathway[],
        checklistHeading: 'A useful first message includes',
        checklistLead:
          'Providing these five points upfront allows prompt review of graduate supervision capacity, characterization scope, or referee availability.',
        checklistCta: 'Email Taiz Office',
        checklistItems: [
          {
            number: '01',
            label: 'Academic background',
            text: 'Current institution, degree level, and specialization.',
          },
          {
            number: '02',
            label: 'Research area',
            text: 'Which of the four chemistry research programs aligns with your inquiry.',
          },
          {
            number: '03',
            label: 'Specific question',
            text: 'Supervision scope, joint characterization, peer review, or thesis examination.',
          },
          {
            number: '04',
            label: 'Relevant paper or material',
            text: 'Specific DOI/paper from the archive or material system under study.',
          },
          {
            number: '05',
            label: 'Proposed mode of collaboration',
            text: 'Thesis supervision, shared laboratory analysis, co-authorship, or editorial request.',
          },
        ] satisfies ContactChecklistItem[],
      };

  return { meta, copy };
}
