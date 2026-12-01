/* Один ярлычок вместо оговорок (Антон, 01.12.2026; текст выбран им же —
   вариант «Страница подготовлена по материалам компании и с её согласия»).
   Правило: AI_COORDINATION/SPECS/PROFILI_BEZ_OGOVOROK_2026-12-01.md, решение 1.

   Одна строка мелким шрифтом внизу ОСНОВНОЙ страницы марки или компании —
   не на вложенных страницах (каталог, товары, PDF). Общая для всех профилей,
   в данные профилей не вписывается. Заменяет прежнюю сноску consentNote
   из данных профиля, которая на странице больше не выводится. */

const NOTE = {
  ru: 'Страница подготовлена по материалам компании и с её согласия.',
  en: 'This page was prepared from the company’s materials and with its consent.',
  ko: '이 페이지는 해당 기업의 자료를 바탕으로 기업의 동의를 받아 작성되었습니다.',
  zh: '本页面以该企业的资料为依据，经其同意编写。',
  ja: 'このページは、企業の資料をもとに、企業の同意を得て作成しています。',
  it: 'Questa pagina è stata preparata sulla base dei materiali dell’azienda e con il suo consenso.',
  de: 'Diese Seite wurde auf Grundlage der Unterlagen des Unternehmens und mit dessen Zustimmung erstellt.',
  fr: 'Cette page a été préparée à partir des documents de l’entreprise et avec son accord.',
  tr: 'Bu sayfa, şirketin materyallerine dayanılarak ve şirketin onayıyla hazırlanmıştır.',
  es: 'Esta página se ha elaborado a partir de los materiales de la empresa y con su consentimiento.',
  pt: 'Esta página foi preparada com base nos materiais da empresa e com o seu consentimento.',
  he: 'עמוד זה הוכן על בסיס חומרי החברה ובהסכמתה.',
  hi: 'यह पेज कंपनी की सामग्री के आधार पर और उसकी सहमति से तैयार किया गया है।',
  ar: 'أُعدّت هذه الصفحة استناداً إلى مواد الشركة وبموافقتها.',
};

export const PROFILE_SOURCE_NOTE = NOTE;

export function profileSourceNote(lang) {
  return NOTE[lang] ?? NOTE.en;
}
