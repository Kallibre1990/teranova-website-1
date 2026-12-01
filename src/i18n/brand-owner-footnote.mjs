/* Единая сноска «кому принадлежит бренд» — R-087 (Антон 01.12.2026, T-20261201-078).
   Один раз в конце страницы профиля/PDF, после всего содержания, перед подвалом.
   Plain ESM (не .ts): используется и из Astro-компонентов, и напрямую из
   Node-скрипта генератора PDF (scripts/gen-supplier-pdfs.mjs), без сборки.

   brandField — исходное поле `brand` профиля, возможно составное ("X · Y · Z"
   для компании с несколькими брендами). Сегмент, буквально совпадающий с
   названием компании (например ACFIT · V-SANG BETA-G при name="ACFIT"),
   из сноски убирается — компания не объявляет себя владельцем самой себя.
   Если после этого сегментов не осталось — сноски нет (бренд = компания). */

const AND = {
  ru: ' и ', en: ' and ', ko: ', ', zh: '和', ja: 'と', it: ' e ', de: ' und ',
  fr: ' et ', tr: ' ve ', es: ' y ', pt: ' e ', he: ' ו-', hi: ' और ', ar: ' و ',
};
const SEP = {
  ru: ', ', en: ', ', ko: ', ', zh: '、', ja: '、', it: ', ', de: ', ',
  fr: ', ', tr: ', ', es: ', ', pt: ', ', he: ', ', hi: ', ', ar: '، ',
};

function joinBrands(brands, lang) {
  if (brands.length === 1) return brands[0];
  const sep = SEP[lang] ?? ', ';
  const and = AND[lang] ?? ' and ';
  return brands.slice(0, -1).join(sep) + and + brands[brands.length - 1];
}

/* Шаблоны построены так, чтобы грамматика не зависела от конечного звука
   бренда/компании (не трогаем падежные/частичные окончания переменных слов):
   частицы и согласование везде навешаны на фиксированные служебные слова. */
const TEMPLATES = {
  ru: {
    one: (b, c) => `Бренд ${b} принадлежит компании ${c}.`,
    many: (b, c) => `Бренды ${b} принадлежат компании ${c}.`,
  },
  en: {
    one: (b, c) => `Brand ${b} belongs to ${c}.`,
    many: (b, c) => `Brands ${b} belong to ${c}.`,
  },
  ko: {
    one: (b, c) => `"${b}" 브랜드는 ${c}의 소유입니다.`,
    many: (b, c) => `"${b}" 브랜드는 모두 ${c}의 소유입니다.`,
  },
  zh: {
    one: (b, c) => `品牌 ${b} 归属于 ${c}。`,
    many: (b, c) => `品牌 ${b} 均归属于 ${c}。`,
  },
  ja: {
    one: (b, c) => `ブランド「${b}」は${c}が保有しています。`,
    many: (b, c) => `ブランド「${b}」はいずれも${c}が保有しています。`,
  },
  it: {
    one: (b, c) => `Il marchio ${b} appartiene a ${c}.`,
    many: (b, c) => `I marchi ${b} appartengono a ${c}.`,
  },
  de: {
    one: (b, c) => `Die Marke ${b} gehört zu ${c}.`,
    many: (b, c) => `Die Marken ${b} gehören zu ${c}.`,
  },
  fr: {
    one: (b, c) => `La marque ${b} appartient à ${c}.`,
    many: (b, c) => `Les marques ${b} appartiennent à ${c}.`,
  },
  tr: {
    one: (b, c) => `${b} markası ${c} şirketine aittir.`,
    many: (b, c) => `${b} markaları ${c} şirketine aittir.`,
  },
  es: {
    one: (b, c) => `La marca ${b} pertenece a ${c}.`,
    many: (b, c) => `Las marcas ${b} pertenecen a ${c}.`,
  },
  pt: {
    one: (b, c) => `A marca ${b} pertence a ${c}.`,
    many: (b, c) => `As marcas ${b} pertencem a ${c}.`,
  },
  he: {
    one: (b, c) => `המותג ${b} שייך לחברת ${c}.`,
    many: (b, c) => `המותגים ${b} שייכים לחברת ${c}.`,
  },
  hi: {
    one: (b, c) => `ब्रांड ${b}, ${c} कंपनी का है।`,
    many: (b, c) => `ब्रांड ${b}, सभी ${c} कंपनी के हैं।`,
  },
  ar: {
    one: (b, c) => `العلامة التجارية ${b} مملوكة لشركة ${c}.`,
    many: (b, c) => `العلامات التجارية ${b} مملوكة جميعها لشركة ${c}.`,
  },
};

/** @returns {string | null} готовая сноска или null, если бренд = компания. */
export function brandOwnerFootnote(lang, brandField, companyName) {
  const company = String(companyName ?? '').trim();
  const segments = String(brandField ?? '')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((s) => s !== company);
  if (!segments.length) return null;
  const t = TEMPLATES[lang] ?? TEMPLATES.en;
  const sentence = segments.length === 1
    ? t.one(segments[0], company)
    : t.many(joinBrands(segments, lang), company);
  /* Legal names routinely end in "Inc.", "Ltd.", "Co., Ltd." — avoid a
     doubled closing period ("...AgingTarget Inc..") when the sentence
     template's own final "." lands right after one already in the name. */
  return /[.!?]$/.test(company) ? sentence.replace(/\.$/, '') : sentence;
}
