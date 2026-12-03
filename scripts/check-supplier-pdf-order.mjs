// T-20261202-053: brandFromSite() already synced the brand TEXT
// (check-supplier-pdf-brand-sync.mjs), but nothing proved the PDF
// generation ORDER. This check extracts the real targets.sort(...) line
// from the generator source (not a second hand-written copy) and runs it
// against real site data plus a multi-brand fixture.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const GEN_PATH = 'scripts/gen-supplier-pdfs.mjs';

function extractSortLine(src) {
  const line = src.split('\n').find((l) => l.trim().startsWith('targets.sort('));
  if (!line) throw new Error('targets.sort(...) not found in generator source — brand-order sort was removed');
  return line.trim();
}

function extractSupplierIds(src) {
  const lines = src.split('\n');
  const idx = lines.findIndex((l) => l.startsWith('const SUPPLIERS = ['));
  if (idx === -1) throw new Error('SUPPLIERS array not found in generator source');
  let depth = 0, end = -1;
  for (let i = idx; i < lines.length; i++) {
    for (const ch of lines[i]) { if (ch === '[') depth++; if (ch === ']') depth--; }
    if (depth === 0 && i > idx) { end = i; break; }
  }
  if (end === -1) throw new Error('SUPPLIERS array is not closed');
  const text = lines.slice(idx, end + 1).join('\n');
  return [...text.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
}

/** Runs the real extracted sort line against supplied fixtures — not a
    second hand-written copy of the sort call. */
function runSort(sortLine, targets, siteSupplier, compareByBrand) {
  const fn = new Function('targets', 'siteSupplier', 'compareByBrand', `
    const siteAPI = { compareByBrand };
    ${sortLine}
    return targets;
  `);
  return fn(targets, siteSupplier, compareByBrand);
}

async function loadCompareByBrand() {
  const bundle = await build({
    stdin: { contents: `export { compareByBrand } from './src/data/brandSort';`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
  return api.compareByBrand;
}

async function siteSuppliersBySlug() {
  const bundle = await build({
    stdin: { contents: `export { suppliers } from './src/data/suppliers';`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
  const out = {};
  for (const s of api.suppliers) out[s.slug] = s;
  return out;
}

async function main() {
  const genSrc = readFileSync(GEN_PATH, 'utf8');
  const sortLine = extractSortLine(genSrc);
  const compareByBrand = await loadCompareByBrand();

  // 1. Real data: the generator's own sort line, run against real site
  //    suppliers, must land PDFs in the exact same brand order the site uses.
  const site = await siteSuppliersBySlug();
  const ids = extractSupplierIds(genSrc);
  const siteSupplier = (cfg) => site[cfg.id];
  const realTargets = ids.map((id) => ({ id }));
  const sortedIds = runSort(sortLine, realTargets.slice(), siteSupplier, compareByBrand).map((c) => c.id);
  const expectedIds = ids.slice().sort((a, b) => compareByBrand(site[a], site[b]));
  assert.deepEqual(sortedIds, expectedIds,
    'generator sort line does not reproduce the site brand order on real data');

  // Negative control: SUPPLIERS' literal insertion order must NOT already be
  // brand-sorted — otherwise removing targets.sort(...) would slip past
  // assertion 1 by accident.
  assert.notDeepEqual(ids, expectedIds,
    'negative control failed: SUPPLIERS insertion order already matches brand order — this check could not prove removing targets.sort(...) would be caught');

  // 2. Fixture: brand order, including the multi-brand "A · B" main-brand
  //    rule, must win over company-name order.
  const fixtureSite = {
    z: { brand: 'Alpha', name: 'Zeta Legal Entity', slug: 'z' },
    a: { brand: 'Zeta', name: 'Alpha Legal Entity', slug: 'a' },
    multi: { brand: 'Beta · Omega', name: 'Multi Co', slug: 'multi' },
    single: { brand: 'Charlie', name: 'Single Co', slug: 'single' },
  };
  const fixtureSiteSupplier = (cfg) => fixtureSite[cfg.id];
  const fixtureTargets = [{ id: 'z' }, { id: 'a' }, { id: 'multi' }, { id: 'single' }];
  const fixtureSorted = runSort(sortLine, fixtureTargets.slice(), fixtureSiteSupplier, compareByBrand).map((c) => c.id);
  assert.deepEqual(fixtureSorted, ['z', 'multi', 'single', 'a'],
    'negative control failed: generator sort did not key on brand (incl. multi-brand "A · B" main-brand rule) the way the site does');

  const byNameInstead = fixtureTargets.slice()
    .sort((x, y) => fixtureSite[x.id].name.localeCompare(fixtureSite[y.id].name))
    .map((c) => c.id);
  assert.notDeepEqual(fixtureSorted, byNameInstead,
    'fixture is degenerate: brand order and name order coincide, cannot prove the generator keys on brand');

  console.log(`supplier PDF generation order OK: ${sortedIds.length} PDF configs sorted by site brand order (incl. multi-brand fixture).`);
}

await main();
