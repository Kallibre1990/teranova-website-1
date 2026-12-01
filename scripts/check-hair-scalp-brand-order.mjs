// R-085 (Антон, 01.12.2026, T-20261201-070): «подборка» «Волосы и кожа
// головы» обещает в своём же комментарии («Порядок и уровни те же, что в
// каталоге») порядок компаний внутри уровня по главному бренду, как в
// каталоге косметики. Этот контроль читает реальный dist и проверяет это
// для всех публичных языков — ровно то, что получает покупатель.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { publicLocaleCodes } from '../src/i18n/locale-policy.mjs';

const dist = resolve(process.argv[2] ?? 'dist');
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
const mainBrand = (brand) => brand.split('·')[0].trim();

const bundle = await build({
  stdin: {
    contents: `export { hairScalp, hairTiers } from './src/data/hair-scalp'; export { supplierBySlug } from './src/data/suppliers';`,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
});
const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

/** Same filter the page itself applies: a removed profile disappears, not a build error. */
const rows = api.hairScalp
  .map((e) => ({ e, s: api.supplierBySlug(e.slug) }))
  .filter((r) => Boolean(r.s));

/** Expected slug sequence: tiers in page order, each tier sorted by main brand. */
export function expectedSlugOrder() {
  const out = [];
  for (const tier of api.hairTiers) {
    const group = rows
      .filter((r) => r.e.tier === tier)
      .slice()
      .sort((a, b) => collator.compare(mainBrand(a.e.brand ?? a.s.brand), mainBrand(b.e.brand ?? b.s.brand)) || a.s.name.localeCompare(b.s.name));
    out.push(...group.map((r) => r.e.slug));
  }
  return out;
}

export function pageDistPath(locale) {
  return locale === 'ru' ? 'catalog/hair-scalp/index.html' : `${locale}/catalog/hair-scalp/index.html`;
}

const SCENE_RE = /company-([a-z0-9-]+)\.webp/g;

/** Ordered company slugs as actually rendered, read off the per-block
    `--scene:url('/img/beauty/scenes/company-<slug>.webp')` style — not off
    the sort logic. */
export function extractSlugOrder(html) {
  return [...html.matchAll(SCENE_RE)].map((m) => m[1]);
}

/** Self-test fixture: swap two real company blocks' scene markers on one
    real rendered page, proving the detector against an actual regression. */
export function swapFirstTwoScenes(html) {
  const matches = [...html.matchAll(SCENE_RE)];
  if (matches.length < 2) throw new Error('self-test: fewer than two company blocks found to swap');
  const [a, b] = matches;
  return html.slice(0, a.index) + `company-${b[1]}.webp` + html.slice(a.index + a[0].length, b.index) + `company-${a[1]}.webp` + html.slice(b.index + b[0].length);
}

async function main() {
  const expected = expectedSlugOrder();
  if (expected.length < 3) throw new Error(`expected hair-scalp order has fewer than 3 slugs (${expected.length}) — fixture too small to prove anything`);
  const expectedJoined = expected.join(',');
  const fail = [];
  let checkedLocales = 0;

  for (const locale of publicLocaleCodes) {
    const path = resolve(dist, pageDistPath(locale));
    if (!existsSync(path)) { fail.push(`${locale}: hair-scalp page missing at ${path}`); continue; }
    const actual = extractSlugOrder(readFileSync(path, 'utf8'));
    checkedLocales += 1;
    if (actual.join(',') !== expectedJoined) {
      fail.push(`${locale}: rendered hair-scalp order at ${path} does not match the per-tier English brand alphabet\n  expected: ${expectedJoined}\n  actual:   ${actual.join(',')}`);
    }
  }

  // Negative control: swap two real blocks on one real rendered page and
  // confirm this detector actually catches it.
  const controlLocale = publicLocaleCodes.includes('ko') ? 'ko' : publicLocaleCodes[0];
  const controlPath = resolve(dist, pageDistPath(controlLocale));
  if (!existsSync(controlPath)) throw new Error(`negative control skipped: ${controlPath} missing`);
  const mutated = extractSlugOrder(swapFirstTwoScenes(readFileSync(controlPath, 'utf8')));
  if (mutated.join(',') === expectedJoined) {
    throw new Error(`negative control failed: swapping two company blocks on ${controlLocale} (${pageDistPath(controlLocale)}) was not caught`);
  }

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(`hair-scalp brand order OK: ${checkedLocales} locales, ${expected.length} companies each, checked against real dist.`);
}

await main();
