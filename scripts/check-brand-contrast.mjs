// Слоган и подписи профилей читаются (T-20261201-132, Антон 01.12.2026).
// Девиз и подзаголовок страниц линий — тот же дефект шаблона, тот же фикс
// (T-20261205-017: KOY FLOW давал 1,35:1, DREAMCOS duft-and-doft 1,65:1).
// Цвет текста — --ds-ink: читаемый оттенок фирменного sky,
// подобранный src/lib/brand-ink.mjs. Проверка:
//   1) для каждой видимой марки --ds-ink-auto даёт ≥ 4.5:1 на белом и на фоне марки;
//   2) в собранной странице профиля и каждой странице линии (dist) --ds-ink-auto
//      реально стоит в style;
//   3) в стилях профиля и страниц линий фирменный sky больше не используется
//      как цвет текста.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { brandInk, worstContrast, MIN_TEXT_CONTRAST } from '../src/lib/brand-ink.mjs';

const dist = resolve(process.argv[2] ?? 'dist');
const bundle = await build({
  stdin: { contents: `export { visibleSuppliers, linePages, supplierBySlug } from './src/data/suppliers';`, resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
});
const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

// Отрицательный контроль: бледный цвет обязан исправляться.
const pale = { sky: '#F6D9DE', deep: '#3A2A2E', bg: '#FFF7F8' };
if (worstContrast(pale.sky, pale.bg) >= MIN_TEXT_CONTRAST) throw new Error('negative control is not pale');
if (worstContrast(brandInk(pale), pale.bg) < MIN_TEXT_CONTRAST) throw new Error('negative control failed: pale sky not fixed');

const fail = [];
let pages = 0;
for (const s of api.visibleSuppliers) {
  const c = s.brandColors;
  const ink = brandInk(c);
  const ratio = worstContrast(ink, c.bg);
  if (ratio < MIN_TEXT_CONTRAST) fail.push(`${s.slug}: ink ${ink} gives ${ratio.toFixed(2)}:1 (< ${MIN_TEXT_CONTRAST})`);
  const page = resolve(dist, `catalog/${s.slug}/index.html`);
  if (existsSync(page)) {
    const html = readFileSync(page, 'utf8');
    if (html.includes('class="sp ') && !html.includes(`--ds-ink-auto:${ink}`)) fail.push(`${s.slug}: --ds-ink-auto:${ink} missing on the built page`);
    pages += 1;
  }
}
const tpl = readFileSync(resolve('src/components/pages/SupplierProfile.astro'), 'utf8');
const textSky = tpl.match(/(?<![-\w])color:\s*var\(--ds-sky\)/g);
if (textSky) fail.push(`SupplierProfile.astro: ${textSky.length} rule(s) still use the raw brand sky as text colour — use var(--ds-ink)`);

// Страницы линий (T-20261205-017): та же марка, та же формула ink, своя
// папка dist (catalog/<supplier>/<line>/index.html), свой шаблон.
let linePagesChecked = 0;
for (const p of api.linePages) {
  const supplier = api.supplierBySlug(p.supplierSlug);
  if (!supplier) continue;
  const ink = brandInk(supplier.brandColors);
  const page = resolve(dist, `catalog/${p.supplierSlug}/${p.slug}/index.html`);
  if (existsSync(page)) {
    const html = readFileSync(page, 'utf8');
    if (html.includes('class="sl ') && !html.includes(`--ds-ink-auto:${ink}`)) fail.push(`${p.supplierSlug}/${p.slug}: --ds-ink-auto:${ink} missing on the built line page`);
    linePagesChecked += 1;
  }
}
const lineTpl = readFileSync(resolve('src/components/pages/SupplierLinePage.astro'), 'utf8');
const lineTextSky = lineTpl.match(/(?<![-\w])color:\s*var\(--ds-sky\)/g);
if (lineTextSky) fail.push(`SupplierLinePage.astro: ${lineTextSky.length} rule(s) still use the raw brand sky as text colour — use var(--ds-ink)`);

if (fail.length) {
  console.error(`✗ brand contrast: ${fail.length} problem(s)\n  ` + fail.join('\n  '));
  process.exit(1);
}
console.log(`brand contrast OK: ${api.visibleSuppliers.length} brands ≥ ${MIN_TEXT_CONTRAST}:1, ${pages} built profile pages + ${linePagesChecked} built line pages carry the readable ink.`);
