// R-085 (Антон, 01.12.2026), возврат проверяющего по T-20261201-069:
// check-supplier-brand-order.mjs проверяет только логику сортировки
// (brandSort.ts) на данных — регрессия в самом CatalogGroup (забытый
// .sort, не тот компаратор, разный порядок на одном языке) через неё не
// видна. Этот контроль читает реальный dist — ровно то, что получает
// покупатель, — для всех публичных языков.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { publicLocaleCodes, supplierHiddenLocales } from '../src/i18n/locale-policy.mjs';

const dist = resolve(process.argv[2] ?? 'dist');
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

const CARD_RE = /<a class="scard scard--real" href="[^"]*\/catalog\/([a-z0-9-]+)\/"[\s\S]*?<\/a>/g;
const NAME_RE = /<h3 class="scard__nm"[^>]*>([^<]*)<\/h3>/;

export function pageDistPath(locale) {
  return locale === 'ru' ? 'catalog/cosmetics/index.html' : `${locale}/catalog/cosmetics/index.html`;
}

/** Ordered (slug, brand) pairs as actually rendered in the «Проверенные
    поставщики» grid of the cosmetics catalog page — not the sort logic. */
export function extractBrandOrder(html) {
  const idx = html.indexOf('id="brands"');
  if (idx === -1) return [];
  const tail = html.slice(idx);
  const entries = [];
  for (const m of tail.matchAll(CARD_RE)) {
    const nameMatch = m[0].match(NAME_RE);
    if (nameMatch) entries.push({ slug: m[1], brand: nameMatch[1] });
  }
  return entries;
}

export function expectedOrder(entries) {
  return entries.slice().sort((a, b) => collator.compare(a.brand, b.brand) || a.slug.localeCompare(b.slug));
}

export function matchesExpectedOrder(entries) {
  const expected = expectedOrder(entries);
  return entries.map((e) => e.slug).join(',') === expected.map((e) => e.slug).join(',');
}

/** Self-test fixture: swap two different real cards on one real rendered
    page so the detector is proven against an actual regression, not a
    synthetic one, before it is trusted on the real dist. */
export function swapFirstTwoCards(html) {
  const idx = html.indexOf('id="brands"');
  const tail = html.slice(idx);
  const matches = [...tail.matchAll(CARD_RE)];
  if (matches.length < 2) throw new Error('self-test: fewer than two cards found to swap');
  const [a, b] = matches;
  const swappedTail =
    tail.slice(0, a.index) +
    b[0] +
    tail.slice(a.index + a[0].length, b.index) +
    a[0] +
    tail.slice(b.index + b[0].length);
  return html.slice(0, idx) + swappedTail;
}

async function main() {
  const fail = [];
  const byLocale = {};

  for (const locale of publicLocaleCodes) {
    const path = resolve(dist, pageDistPath(locale));
    if (!existsSync(path)) { fail.push(`${locale}: cosmetics catalog page missing at ${path}`); continue; }
    const entries = extractBrandOrder(readFileSync(path, 'utf8'));
    if (entries.length < 3) { fail.push(`${locale}: fewer than 3 cards found in the rendered #brands grid (${entries.length})`); continue; }
    byLocale[locale] = entries;
    if (!matchesExpectedOrder(entries)) {
      fail.push(`${locale}: rendered catalog order at ${path} does not match the English brand alphabet`);
    }
  }

  // The brand field is not translated — every locale must list the same
  // brands in the same order as the first one checked, minus whatever this
  // locale legitimately has hidden (supplierHiddenLocales, T-20261223-005):
  // comparing raw sequences would wrongly flag ru/ja as "missing" tonever.
  const locales = Object.keys(byLocale);
  const reference = locales[0];
  const visibleOn = (entries, locale) => entries.filter((e) => !(supplierHiddenLocales[e.slug] ?? []).includes(locale));
  for (const locale of locales.slice(1)) {
    const refSeq = visibleOn(byLocale[reference], locale).map((e) => e.slug).join(',');
    const seq = visibleOn(byLocale[locale], reference).map((e) => e.slug).join(',');
    if (seq !== refSeq) fail.push(`${locale}: catalog order at ${pageDistPath(locale)} differs from ${reference}`);
  }

  // Negative control: swap two real cards on one real rendered page and
  // confirm this detector — the one that runs against the real dist above —
  // actually catches it, naming the offending language.
  const controlLocale = locales.includes('ko') ? 'ko' : reference;
  if (!controlLocale) throw new Error('negative control skipped: no cosmetics catalog page available to mutate');
  const controlPath = resolve(dist, pageDistPath(controlLocale));
  const mutatedEntries = extractBrandOrder(swapFirstTwoCards(readFileSync(controlPath, 'utf8')));
  if (matchesExpectedOrder(mutatedEntries)) {
    throw new Error(`negative control failed: swapping two cards on ${controlLocale} (${pageDistPath(controlLocale)}) was not caught`);
  }

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(`supplier catalog render order OK: ${locales.length} locales, ${byLocale[reference].length} cosmetics cards each, checked against real dist.`);
}

await main();
