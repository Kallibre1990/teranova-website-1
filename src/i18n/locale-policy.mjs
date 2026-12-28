/** Shared by Astro config, route helpers and offline verification.
 * A locale goes into stagedLocaleCodes while its content, fonts and layout
 * checks are incomplete. Do not publish a locale merely because its UI
 * dictionary exists. he/hi were published by T-20261015-019.
 */
export const localeDefinitions = {
  ru: { name: 'Русский', direction: 'ltr', og: 'ru_RU' },
  en: { name: 'English', direction: 'ltr', og: 'en_US' },
  ko: { name: '한국어', direction: 'ltr', og: 'ko_KR' },
  zh: { name: '中文', direction: 'ltr', og: 'zh_CN' },
  ja: { name: '日本語', direction: 'ltr', og: 'ja_JP' },
  it: { name: 'Italiano', direction: 'ltr', og: 'it_IT' },
  de: { name: 'Deutsch', direction: 'ltr', og: 'de_DE' },
  fr: { name: 'Français', direction: 'ltr', og: 'fr_FR' },
  tr: { name: 'Türkçe', direction: 'ltr', og: 'tr_TR' },
  es: { name: 'Español', direction: 'ltr', og: 'es_ES' },
  pt: { name: 'Português', direction: 'ltr', og: 'pt_BR', htmlLang: 'pt-BR' },
  he: { name: 'עברית', direction: 'rtl', og: 'he_IL' },
  hi: { name: 'हिन्दी', direction: 'ltr', og: 'hi_IN' },
  ar: { name: 'العربية', direction: 'rtl', og: 'ar_AR' },
};

/** T-20261124-067/068: ar was staged while translation (069), PDFs (070) and
 * RTL/hreflang (071) were built out; opened to publicLocaleCodes by 072. */
export const stagedLocaleCodes = [];
export const publicLocaleCodes = Object.keys(localeDefinitions)
  .filter((code) => !stagedLocaleCodes.includes(code));
export const sectionDefaultLocale = 'ru';
export const homeDefaultLocale = 'en';

/** T-20261201-076: the three existing EXSOLU articles now have full he/hi
 * content. This exact allowlist does not open future untranslated articles;
 * linguistic acceptance is still required before release. */
const fullLocaleExsoluArticles = new Set([
  '/blog/exsolu-novamedintl-company-profile',
  '/blog/exsolu-skincare-pdrn-chitosan-ginseng',
  '/blog/exsolu-exosomes-extracellular-vesicles-cosmetics',
]);
/** T-20261223-005 (R-046, Ирина через Codex 2026-12-23): TONEVER снят только
 * с русской и японской версии сайта по её прямому поручению — остальные
 * языки и остальные поставщики не затронуты. Один список управляет профилем,
 * его страницами линий, hreflang/sitemap и карточками каталога, чтобы снятие
 * не разъехалось по файлам. */
export const supplierHiddenLocales = {
  tonever: ['ru', 'ja'],
};

export function pageLocaleCodes(path) {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  if (/^\/blog\/exsolu-/.test(clean) && !fullLocaleExsoluArticles.has(clean)) {
    return publicLocaleCodes.filter(code => code !== 'he' && code !== 'hi');
  }
  /* Статьи снятого поставщика скрываются вместе с профилем: их slug начинается
     со slug поставщика (`/blog/tonever-…`). */
  const supplierSlug = clean.match(/^\/catalog\/([a-z0-9-]+)(?:\/|$)/)?.[1]
    ?? Object.keys(supplierHiddenLocales).find((slug) => clean.startsWith(`/blog/${slug}-`));
  const hidden = supplierSlug && supplierHiddenLocales[supplierSlug];
  if (hidden) return publicLocaleCodes.filter(code => !hidden.includes(code));
  return publicLocaleCodes;
}

/** Sections that follow the home page's English-root exception: the printed
 * fix for T-20261016-054 (medical catalog group was serving Russian at its
 * English-looking root with no /ru/ alternate). Keep this list short — it is
 * an exception to sectionDefaultLocale, not a second convention. */
export const rootEnglishPaths = ['/catalog/medical'];

function cleanPath(path) {
  return '/' + path.replace(/^\/+|\/+$/g, '');
}

export function isRootEnglishPath(path) {
  return rootEnglishPaths.includes(cleanPath(path));
}

export function localizedPath(path, locale) {
  if (!Object.hasOwn(localeDefinitions, locale)) throw new Error(`Unknown locale: ${locale}`);
  const clean = cleanPath(path);
  if (clean === '/') return locale === homeDefaultLocale ? '/' : `/${locale}/`;
  if (rootEnglishPaths.includes(clean)) return locale === homeDefaultLocale ? `${clean}/` : `/${locale}${clean}/`;
  return `${locale === sectionDefaultLocale ? '' : `/${locale}`}${clean}/`;
}

export function logicalPath(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (publicLocaleCodes.includes(segments[0])) segments.shift();
  return segments.length ? `/${segments.join('/')}/` : '/';
}

export function languageAlternates(path, site) {
  const clean = cleanPath(path);
  const codes = pageLocaleCodes(path);
  const preferredXDefault = (clean === '/' || rootEnglishPaths.includes(clean)) ? homeDefaultLocale : sectionDefaultLocale;
  /* T-20261223-005: a hidden supplier locale (supplierHiddenLocales) can be
     the usual x-default (sectionDefaultLocale = ru) — pointing x-default at
     a page that no longer exists. Fall back to a locale this page actually
     has. */
  const xDefaultLocale = codes.includes(preferredXDefault) ? preferredXDefault
    : codes.includes(homeDefaultLocale) ? homeDefaultLocale
    : codes[0];
  return [
    ...codes.map((lang) => ({ lang, url: new URL(localizedPath(path, lang), site).href })),
    { lang: 'x-default', url: new URL(localizedPath(path, xDefaultLocale), site).href },
  ];
}
