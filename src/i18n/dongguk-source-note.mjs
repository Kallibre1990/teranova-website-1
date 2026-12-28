/* Dongguk-специфичная сноска: центр прислал материалы и проявил интерес к
   сотрудничеству (09.11, 16.11), но согласия на саму страницу (запрошено
   28.12, `sgzone@dumc.or.kr`) пока нет. Поэтому здесь НЕ используется общий
   profileSourceNote() с фразой «и с её согласия» — он остаётся как есть для
   остальных профилей. T-20261227-065, этап А, пункт 1. */

const NOTE = {
  ru: 'Страница подготовлена по материалам, предоставленным центром.',
  en: 'This page was prepared from materials provided by the center.',
  ko: '이 페이지는 센터가 제공한 자료를 바탕으로 작성되었습니다.',
  zh: '本页面以该中心提供的资料为依据编写。',
  ja: 'このページは、センターが提供した資料をもとに作成しています。',
  it: 'Questa pagina è stata preparata sulla base dei materiali forniti dal centro.',
  de: 'Diese Seite wurde auf Grundlage der vom Zentrum bereitgestellten Unterlagen erstellt.',
  fr: 'Cette page a été préparée à partir des documents fournis par le centre.',
  tr: 'Bu sayfa, merkez tarafından sağlanan materyallere dayanılarak hazırlanmıştır.',
  es: 'Esta página se ha elaborado a partir de los materiales facilitados por el centro.',
  pt: 'Esta página foi preparada com base nos materiais fornecidos pelo centro.',
  he: 'עמוד זה הוכן על בסיס חומרים שסופקו על ידי המרכז.',
  hi: 'यह पेज केंद्र द्वारा दी गई सामग्री के आधार पर तैयार किया गया है।',
  ar: 'أُعدّت هذه الصفحة استناداً إلى المواد التي قدّمها المركز.',
};

export function donggukSourceNote(lang) {
  return NOTE[lang] ?? NOTE.en;
}
