// T-20261129-065: explicit absence of a claim is not an inferred effect.
import type { Lang } from '../i18n/ui';

export const effectNotStated: Record<Lang, string> = {
  ru: 'Эффект отдельно не заявлен в материалах производителя.',
  en: 'No specific effect is stated in the manufacturer’s materials.',
  ko: '제조사 자료에는 구체적인 효과가 별도로 명시되어 있지 않습니다.',
  zh: '制造商资料未单独说明具体功效。',
  ja: 'メーカー資料には具体的な効果が個別に記載されていません。',
  it: 'Nei materiali del produttore non è indicato un effetto specifico.',
  de: 'In den Herstellerunterlagen ist keine konkrete Wirkung angegeben.',
  fr: 'Les documents du fabricant ne précisent aucun effet spécifique.',
  tr: 'Üreticinin materyallerinde belirli bir etki ayrıca belirtilmemiştir.',
  es: 'Los materiales del fabricante no indican un efecto específico.',
  pt: 'Os materiais do fabricante não indicam um efeito específico.',
  he: 'בחומרי היצרן לא מצוינת השפעה מסוימת בנפרד.',
  hi: 'निर्माता की सामग्री में किसी विशिष्ट प्रभाव का अलग से उल्लेख नहीं है।',
  ar: 'لم تُذكر فعالية محددة بشكل منفصل في مواد الشركة المصنّعة.',
};
