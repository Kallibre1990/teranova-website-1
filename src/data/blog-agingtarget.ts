/* AgingTarget editorial cluster. The supplied reduced IR deck is the only
   source. These entries deliberately describe research scope and stage, never
   clinical outcomes or comparative efficacy. */
import type { BlogPost, BlogPostContent } from './blog';
import type { Lang } from '../i18n/ui';

type Copy = { title: string; excerpt: string; heading: string; body: string };
const langs: Lang[] = ['ru', 'en', 'ko', 'zh', 'ja', 'it', 'de', 'fr', 'tr', 'es', 'pt', 'he', 'hi', 'ar'];
const make = (copy: Copy): BlogPostContent => ({
  title: copy.title, excerpt: copy.excerpt, seoTitle: `${copy.title} · Teranova`,
  seoDesc: copy.excerpt, sections: [{ h: copy.heading, p: [copy.body] }],
});
const post = (slug: string, hero: string, copy: Partial<Record<Lang, Copy>>): BlogPost => ({
  slug, category: 'overview', date: '2026-11-01', related: ['agingtarget', 'medical'],
  /* The source deck is in Korean and the research vocabulary is safety-critical.
     The supplied English rendition is retained for locales without an approved
     medical translation, rather than inventing medical claims in a machine
     translation. */
  supplier: 'agingtarget', hero, i18n: Object.fromEntries(langs.map((lang) => [lang, make(copy[lang] ?? copy.en!)])) as Partial<Record<Lang, BlogPostContent>>,
});

export const agingTargetPosts: BlogPost[] = [
  post('agingtarget-research-programs', '/img/suppliers/agingtarget/gallery/ir-2.jpg', {
    ru: { title: 'AgingTarget: две исследовательские программы', excerpt: 'У компании две программы малых молекул для атеросклероза и болезни Альцгеймера.', heading: 'Две программы', body: 'В корпоративной презентации от 5 октября 2026 года AgingTarget указывает две исследовательские программы: атеросклероз, связанный со старением сосудов, и болезнь Альцгеймера. Оба кандидата находятся на этапе до доклинических исследований. Это описание программ, а не вывод об эффективности.' },
    en: { title: 'AgingTarget: two research programs', excerpt: 'The company has two small-molecule programs for atherosclerosis and Alzheimer’s disease.', heading: 'Two programs', body: 'In its company presentation dated 5 October 2026, AgingTarget identifies two research programs: atherosclerosis, associated with vascular ageing, and Alzheimer’s disease. Both candidates are before the preclinical stage. This is a description of the programs, not an efficacy conclusion.' },
    ko: { title: 'AgingTarget: 두 가지 연구 프로그램', excerpt: '회사는 동맥경화증과 알츠하이머병을 위한 두 가지 소분자 프로그램을 보유하고 있습니다.', heading: '두 가지 프로그램', body: '2026년 10월 5일자 회사 발표자료에서 AgingTarget은 혈관 노화와 연관지은 동맥경화증 및 알츠하이머병이라는 두 연구 프로그램을 제시합니다. 두 후보물질은 전임상 이전 단계입니다. 이는 프로그램에 대한 설명이며 효능에 대한 결론이 아닙니다.' },
    ar: { title: 'AgingTarget: برنامجا بحث', excerpt: 'لدى الشركة برنامجان قائمان على جزيئات صغيرة لتصلب الشرايين ومرض الزهايمر.', heading: 'برنامجان', body: 'في عرضها التقديمي للشركة بتاريخ 5 أكتوبر 2026، تحدّد AgingTarget برنامجي بحث: تصلب الشرايين، المرتبط بشيخوخة الأوعية الدموية، ومرض الزهايمر. ويقع كلا المرشَّحين في مرحلة سابقة للمرحلة قبل السريرية. وهذا وصف للبرنامجين، لا استنتاج بشأن الفعالية.' },
  }),
  post('agingtarget-research-stage-and-partnership', '/img/suppliers/agingtarget/gallery/ir-10.jpg', {
    ru: { title: 'AgingTarget: стадия исследований и партнёрства', excerpt: 'Переддоклиническая стадия; сотрудничество: исследования, лицензирование и трансфер технологий.', heading: 'Стадия программ', body: 'По состоянию на 5 октября 2026 года обе программы AgingTarget находятся до доклинических исследований. Среди направлений сотрудничества — инвестиции, совместные исследования, лицензирование и трансфер технологий. Конкретные условия, документация и применимость для рынка обсуждаются по отдельному запросу.' },
    en: { title: 'AgingTarget: research stage and partnership', excerpt: 'A pre-preclinical stage; partnership directions include research, licensing and technology transfer.', heading: 'Stage of the programs', body: 'As of 5 October 2026, both AgingTarget programs are before the preclinical stage. Partnership directions include investment, collaborative research, licensing and technology transfer. Specific terms, documentation and market applicability are discussed for an individual enquiry.' },
    ko: { title: 'AgingTarget: 연구 단계와 파트너십', excerpt: '전임상 이전 단계이며, 공동연구, 라이선싱 및 기술이전이 협력 방향입니다.', heading: '프로그램 단계', body: '2026년 10월 5일 기준 AgingTarget의 두 프로그램은 모두 전임상 이전 단계입니다. 협력 방향에는 투자, 공동연구, 라이선싱 및 기술이전이 있습니다. 구체적인 조건, 문서와 시장 적용 가능성은 개별 문의에서 논의합니다.' },
    ar: { title: 'AgingTarget: مرحلة البحث والشراكة', excerpt: 'مرحلة سابقة للمرحلة قبل السريرية؛ وتشمل اتجاهات الشراكة البحث والترخيص ونقل التكنولوجيا.', heading: 'مرحلة البرنامجين', body: 'اعتباراً من 5 أكتوبر 2026، يقع برنامجا AgingTarget كلاهما في مرحلة سابقة للمرحلة قبل السريرية. وتشمل اتجاهات الشراكة الاستثمار والبحث التعاوني والترخيص ونقل التكنولوجيا. وتُناقَش الشروط المحدَّدة والوثائق وإمكانية التطبيق في السوق في إطار استفسار فردي.' },
  }),
  post('agingtarget-scientific-advisory-group', '/img/suppliers/agingtarget/gallery/ir-17.jpg', {
    ru: { title: 'AgingTarget: команда и научные консультанты', excerpt: 'Руководители команд и научные консультанты AgingTarget и их области экспертизы.', heading: 'Команда и консультанты', body: 'В команде AgingTarget по состоянию на 5 октября 2026 года — CEO/CTO Dr. Kim, руководитель команды синтеза новых препаратов Dr. Chung и научные консультанты. Среди областей их экспертизы — болезнь Альцгеймера, онкология, разработка лекарств, органическая химия, биохимия и молекулярное моделирование.' },
    en: { title: 'AgingTarget: team and scientific advisers', excerpt: 'AgingTarget team leaders and scientific advisers and their fields of expertise.', heading: 'Team and advisers', body: 'As of 5 October 2026, the AgingTarget team includes CEO/CTO Dr. Kim, New Drug Synthesis Team Director Dr. Chung and scientific advisers. Their fields include Alzheimer’s disease, oncology, drug development, organic chemistry, biochemistry and molecular modelling.' },
    ko: { title: 'AgingTarget: 팀과 과학 자문단', excerpt: 'AgingTarget의 팀 책임자와 과학 자문단 및 각 전문 분야입니다.', heading: '팀과 자문단', body: '2026년 10월 5일 기준 AgingTarget 팀에는 CEO/CTO Dr. Kim, 신약 합성팀 책임자 Dr. Chung 및 과학 자문단이 있습니다. 전문 분야에는 알츠하이머병, 종양학, 약물 개발, 유기화학, 생화학 및 분자 모델링이 포함됩니다.' },
    ar: { title: 'AgingTarget: الفريق والمستشارون العلميون', excerpt: 'قادة فريق AgingTarget والمستشارون العلميون ومجالات خبرتهم.', heading: 'الفريق والمستشارون', body: 'يضم فريق AgingTarget اعتباراً من 5 أكتوبر 2026 الرئيس التنفيذي ومدير التقنية Dr. Kim، ومدير فريق تخليق الأدوية الجديدة Dr. Chung، والمستشارين العلميين. وتشمل مجالات خبرتهم مرض الزهايمر، والأورام، وتطوير الأدوية، والكيمياء العضوية، والكيمياء الحيوية، والنمذجة الجزيئية.' },
  }),
];
