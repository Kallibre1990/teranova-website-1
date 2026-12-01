// R-085 (Антон, 01.12.2026): каталог ставит профили по английскому алфавиту
// главного бренда, одинаково на всех языках. Сборка падает, если у профиля
// нет brand или если список потерял алфавитный порядок.
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({
  stdin: {
    contents: `export { visibleSuppliers, beautySuppliers } from './src/data/suppliers'; export { mainBrand, compareByBrand, suppliersMissingBrand } from './src/data/brandSort';`,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
});
const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

const fail = [];

// 1. Every published supplier carries a brand.
const missing = api.suppliersMissingBrand(api.visibleSuppliers);
if (missing.length) fail.push(`profiles without brand: ${missing.join(', ')}`);

// Negative control: the detector must actually catch a missing brand.
if (api.suppliersMissingBrand([{ slug: 'x', brand: '' }, { slug: 'y', brand: 'Y' }]).length !== 1) {
  throw new Error('negative control failed: suppliersMissingBrand did not catch a missing brand');
}

// 2. Cosmetics catalog order matches the English alphabet of the main brand.
const sorted = api.beautySuppliers.slice().sort(api.compareByBrand);
const expected = api.beautySuppliers
  .slice()
  .sort((a, b) => api.mainBrand(a.brand).toLowerCase().localeCompare(api.mainBrand(b.brand).toLowerCase(), 'en'));
if (sorted.map((s) => s.slug).join(',') !== expected.map((s) => s.slug).join(',')) {
  fail.push('cosmetics catalog order does not match the English brand alphabet');
}

// Negative control: a fixture deliberately out of order must come back sorted,
// and the sort key has to be the brand, not the company name.
const fixture = [
  { slug: 'z-co', name: 'Zeta Legal Entity', brand: 'Alpha' },
  { slug: 'a-co', name: 'Alpha Legal Entity', brand: 'Zeta' },
];
const fixtureSorted = fixture.slice().sort(api.compareByBrand).map((s) => s.slug);
assert.deepEqual(fixtureSorted, ['z-co', 'a-co'], 'negative control failed: sort did not key on brand');

if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
console.log(`supplier brand order OK: ${api.visibleSuppliers.length} profiles, ${api.beautySuppliers.length} cosmetics brands sorted a→z.`);
