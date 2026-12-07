import type { ResearchLine } from './types';
import { LINE_4_HEAD } from './line4a';

export const RESEARCH_LINE_4: ResearchLine = {
  ...LINE_4_HEAD,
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
};
