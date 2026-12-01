// R-085/086 (Антон, 01.12.2026, T-20261201-070): gen-supplier-pdfs.mjs несёт
// собственную копию поля `brand` (историческая причина — PDF собирается без
// Astro/Vite, см. комментарий D-404 у brandFromSite()). Эта копия уже один
// раз молча разошлась с src/data/suppliers.ts для пяти поставщиков (acfit
// потерял главный бренд ACFIT целиком, skinroom показывал описание вместо
// названия). brandFromSite() должна перетирать `cfg.brand` версией сайта —
// этот контроль выполняет ровно тот код генератора (без запуска Chrome) и
// сверяет результат с реальными данными сайта, с отрицательным контролем.
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import Module from 'node:module';

const GEN_PATH = 'scripts/gen-supplier-pdfs.mjs';

/** Pull the `SUPPLIERS = [...]` array literal and the `brandFromSite`
    function straight out of the real generator source by brace-matching —
    not a second hand-written copy of either. */
function extractPureDataParts(src) {
  const lines = src.split('\n');

  const supStart = lines.findIndex((l) => l.startsWith('const SUPPLIERS = ['));
  if (supStart === -1) throw new Error('SUPPLIERS array not found in generator source');
  let depth = 0, supEnd = -1;
  for (let i = supStart; i < lines.length; i++) {
    for (const ch of lines[i]) { if (ch === '[') depth++; if (ch === ']') depth--; }
    if (depth === 0 && i > supStart) { supEnd = i; break; }
  }
  if (supEnd === -1) throw new Error('SUPPLIERS array is not closed');

  const fnStart = lines.findIndex((l) => l.includes('function brandFromSite'));
  if (fnStart === -1) throw new Error('brandFromSite() not found in generator source');
  let bdepth = 0, fnEnd = -1, started = false;
  for (let i = fnStart; i < lines.length; i++) {
    for (const ch of lines[i]) { if (ch === '{') { bdepth++; started = true; } if (ch === '}') bdepth--; }
    if (started && bdepth === 0) { fnEnd = i; break; }
  }
  if (fnEnd === -1) throw new Error('brandFromSite() is not closed');

  return {
    suppliersText: lines.slice(supStart, supEnd + 1).join('\n'),
    brandFromSiteText: lines.slice(fnStart, fnEnd + 1).join('\n'),
  };
}

/** Runs the generator's own override loop (same three lines as the
    generator's `for (const cfg of targets)` head) against the extracted
    parts, with `applyOverride` toggled so the negative control can prove
    this detector actually fires without it. */
function resolvedBrands({ suppliersText, brandFromSiteText }, applyOverride) {
  const code = `
    const fs = require('fs');
    const path = require('path');
    const ROOT = ${JSON.stringify(process.cwd())};
    ${brandFromSiteText}
    const SITE_BRAND = brandFromSite();
    ${suppliersText}
    for (const cfg of SUPPLIERS) {
      const site = SITE_BRAND[cfg.id];
      if (site && ${applyOverride}) { if (site.brand) cfg.brand = site.brand; }
    }
    module.exports = SUPPLIERS.map((s) => ({ id: s.id, brand: s.brand }));
  `;
  const m = new Module('virtual-gen-supplier-pdfs');
  m._compile(code, 'virtual-gen-supplier-pdfs.js');
  return m.exports;
}

async function siteBrands() {
  const bundle = await build({
    stdin: { contents: `export { suppliers } from './src/data/suppliers';`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
  const out = {};
  for (const s of api.suppliers) out[s.slug] = s.brand;
  return out;
}

async function main() {
  const genSrc = readFileSync(GEN_PATH, 'utf8');
  const parts = extractPureDataParts(genSrc);
  const site = await siteBrands();

  // 1. With the generator's real override applied, every PDF config whose id
  //    matches a site slug must carry the exact same brand as the website.
  const live = resolvedBrands(parts, true);
  const fail = [];
  for (const { id, brand } of live) {
    if (id in site && site[id] !== brand) {
      fail.push(`${id}: PDF brand ${JSON.stringify(brand)} != site brand ${JSON.stringify(site[id])}`);
    }
    if (!brand || !brand.trim()) fail.push(`${id}: resolved to an empty brand`);
  }
  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }

  // Negative control: re-run with the override disabled. At least one of the
  // 52 hardcoded literals must now disagree with the site, proving this
  // detector would have caught the five it already found (T-20261201-070)
  // if `brandFromSite()` had never been wired to override `cfg.brand`.
  const withoutOverride = resolvedBrands(parts, false);
  const wouldHaveDrifted = withoutOverride.some(({ id, brand }) => id in site && site[id] !== brand);
  if (!wouldHaveDrifted) {
    throw new Error('negative control failed: disabling the site-brand override produced no drift — the hardcoded SUPPLIERS literals in the generator must have been edited to copy the site, defeating the point of the sync');
  }

  console.log(`supplier PDF brand sync OK: ${live.length} PDF configs match src/data/suppliers.ts.`);
}

await main();
