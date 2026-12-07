import { IDENTITY, type Locale } from '../site';

export function getContactCopy(locale: Locale) {
  const isAr = locale === 'ar';

  const meta = {
    en: {
      title: `Academic Contact — ${IDENTITY.shortName.en}`,
      description:
        'Institutional office, email addresses, direct phone (+967-738123525), ORCID, Google Scholar, Scopus, and graduate supervision inquiry guide for Prof. Niyazi A. S. Al-Areqi.',
    },
    ar: {
      title: `التواصل الأكاديمي — ${IDENTITY.shortName.ar}`,
      description:
        'بيانات المكتب الجامعي، البريد الإلكتروني، الهاتف المباشر (+967-738123525)، ومعرّفات الباحث العلمية وإرشادات التواصل لطلبة الدراسات العليا والتعاون البحثي مع أ.د. نيازي العريقي.',
    },
  }[locale];

  const copy = isAr
    ? {
        heading: 'التواصل الأكاديمي والمراسلات البحثية',
        intro:
          'قنوات التواصل المباشرة لاستفسارات الإشراف على رسائل الماجستير والدكتوراه، والمشاريع البحثية المشتركة، وتحكيم الأوراق والمجلات العلمية.',
        directHeading: 'القنوات المباشرة والمكتب الجامعي',
        primaryEmailLabel: 'البريد الجامعي الرسمي',
        secondaryEmailLabel: 'البريد الأكاديمي البديل',
        phoneLabel: 'الهاتف المباشر',
        officeLabel: 'مقر المكتب العلمي',
        profilesHeading: 'المعرّفات العلمية الموثّقة',
        inquiryHeading: 'إرشادات المراسلة الأكاديمية',
        inquiryItems: [
          {
            title: 'طلبة الماجستير والدكتوراه المتقدمون للإشراف',
            body: 'يُفضّل إرفاق ملخص الخلفية الأكاديمية وتحديد المسار البحثي المرغوب (موصلات BIMEVOX، التحفيز الضوئي، حسابات DFT، أو الكيمياء التحليلية الكهربائية) مع مقترح مبدئي موجز.',
          },
          {
            title: 'التعاون البحثي الدولي والتحكيم العلمي',
            body: 'نرحب بالتواصل بشأن الشراكات المخبرية وتوصيف المواد الصلبة وأبحاث التشعيع بالأيونات الثقيلة ودعوات التحكيم ومناقشة الأطروحات العلمية.',
          },
          {
            title: 'السجل البحثي والكتب العلمية',
            body: 'تتوافر قائمة الـ 77 بحثاً والـ 13 كتاباً والروابط مباشرة في قسم الأبحاث، ويمكن طلب النسخ الرسمية المحدّثة عبر البريد الإلكتروني.',
          },
        ],
      }
    : {
        heading: 'Academic Contact & Research Inquiries',
        intro:
          'Direct correspondence for graduate thesis supervision (M.Sc. / Ph.D.), collaborative materials & spectroscopy research, journal editorial correspondence, and institutional inquiries.',
        directHeading: 'Direct Channels & Institutional Office',
        primaryEmailLabel: 'Institutional Email',
        secondaryEmailLabel: 'Academic Email',
        phoneLabel: 'Direct Phone / WhatsApp',
        officeLabel: 'Departmental Office',
        profilesHeading: 'Verified Research Identifiers',
        inquiryHeading: 'Correspondence Notes',
        inquiryItems: [
          {
            title: 'Prospective M.Sc. & Ph.D. Researchers',
            body: 'Include your academic background, specific subfield interest (BIMEVOX solid electrolytes, photocatalysis, DFT modeling, or electroanalytical chemistry), and a concise research statement.',
          },
          {
            title: 'International Collaborations & Peer Review',
            body: 'Joint solid-state characterization, heavy-ion irradiation materials studies (JINR), editorial board correspondence, and external thesis examination requests are welcomed via email.',
          },
          {
            title: 'CV & Documentation Requests',
            body: 'The complete 77-article bibliography, 13 books/manuals, and verified metrics are published directly on the Publications page; institutional documentation can be requested by email.',
          },
        ],
      };

  return { meta, copy };
}
