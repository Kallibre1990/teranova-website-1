#!/usr/bin/env node
/* Застраховаться от повтора КОЙ (T-20261205-018/020): часть снимков товара
 * оказалась на боевом мельче 800 px по длинной стороне и такой и оставалась,
 * пока HQ не разобрал каталог вручную. Эта проверка меряет каждый снимок в
 * /img/suppliers/<slug>/products и .../cutout и останавливает сборку, если
 * нашёлся недомерок без явного исключения в данных профиля.
 *
 * Исключение — поле `photoSizeExceptions` в SupplierProfile (src/data/suppliers.ts
 * и профильных модулях): { [sku]: 'причина, почему лучшего источника нет' }.
 * sku — имя файла без расширения, общее для products/ и cutout/.
 *
 * С --base-url=<URL> снимки не читаются с локального диска, а СКАЧИВАЮТСЯ по
 * HTTP с этого адреса (read-back: проверяем то, что реально отдаёт сайт, а не
 * то, что лежит в рабочей копии) — список slug/kind/файл всё равно берётся из
 * public/img/suppliers, потому что это тот же набор файлов, который деплоится
 * без изменений (identical copy, см. docs/IMAGERY.md).
 *
 *   node scripts/check-product-photo-size.mjs                                  # локально, порог 800
 *   node scripts/check-product-photo-size.mjs --threshold=700                  # свой порог
 *   node scripts/check-product-photo-size.mjs --base-url=https://teranovagroup.com   # read-back с боевого сайта
 */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import sharp from 'sharp';

export const DEFAULT_THRESHOLD = 800;
const EXT_RE = /\.(jpe?g|png|webp)$/i;
const KINDS = ['products', 'cutout'];

/* Скачивает снимок по HTTP (read-back) и отдаёт его sharp-метаданные.
 * Ошибка сети или не-200 — тоже недомерок: если снимок не отдаётся, значит
 * он де-факто меньше порога (нет снимка, который можно показать покупателю). */
async function fetchMetadata(url, fetchImpl) {
  const res = await fetchImpl(url);
  if (!res.ok) return { width: 0, height: 0, error: `HTTP ${res.status}` };
  const buffer = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buffer).metadata();
  return { width: meta.width || 0, height: meta.height || 0 };
}

/* Считает все снимки под <suppliersRoot>/<slug>/{products,cutout} и делит их
 * на недомерков без исключения (findings) и пропущенных по исключению
 * (skipped). Чистая функция — без чтения TS-данных и без process.exit, чтобы
 * тесты могли дать свою фикстуру и свой exceptionsBySlug без esbuild.
 *
 * baseUrl — включает read-back: список файлов берётся из локального
 * suppliersRoot (это и есть то, что деплоится без изменений), а сами байты
 * для измерения скачиваются по `${baseUrl}/img/suppliers/<slug>/<kind>/<file>`
 * вместо чтения с диска. */
export async function checkPhotoSizes({ suppliersRoot, threshold = DEFAULT_THRESHOLD, exceptionsBySlug = {}, baseUrl, fetchImpl = fetch }) {
  const findings = [];
  const skipped = [];
  if (!existsSync(suppliersRoot)) return { findings, skipped };
  const slugs = readdirSync(suppliersRoot).filter((e) => statSync(join(suppliersRoot, e)).isDirectory());
  for (const slug of slugs.sort()) {
    const exceptions = exceptionsBySlug[slug] || {};
    for (const kind of KINDS) {
      const dir = join(suppliersRoot, slug, kind);
      if (!existsSync(dir)) continue;
      const files = readdirSync(dir).filter((f) => EXT_RE.test(f)).sort();
      for (const file of files) {
        const sku = basename(file, extname(file));
        const full = join(dir, file);
        const relPath = relative(suppliersRoot, full);
        const meta = baseUrl
          ? await fetchMetadata(`${baseUrl}/img/suppliers/${slug}/${kind}/${file}`, fetchImpl)
          : await sharp(full).metadata();
        const longSide = Math.max(meta.width || 0, meta.height || 0);
        if (!meta.error && longSide >= threshold) continue;
        const rec = { slug, sku, kind, file: relPath, width: meta.width || 0, height: meta.height || 0, longSide, error: meta.error };
        if (exceptions[sku]) skipped.push({ ...rec, reason: exceptions[sku] });
        else findings.push(rec);
      }
    }
  }
  return { findings, skipped };
}

/* Профили лежат в TS (esbuild-бандл в память, тот же приём, что уже
 * используется в check-profile-hedges.mjs), а не в JSON — тянем оттуда
 * только slug и photoSizeExceptions. */
async function loadModule(root, rel) {
  const bundle = await build({
    entryPoints: [resolve(root, rel)], bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
    loader: { '.json': 'json' },
  });
  return import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
}

export async function loadExceptionsBySlug(root) {
  const files = ['suppliers.ts'];
  for (const f of readdirSync(resolve(root, 'src/data')).sort()) {
    if (/^(?:agafar|dongguk|exsolu|hair-scalp|tonever)[\w-]*\.ts$/.test(f)) files.push(f);
  }
  const bySlug = {};
  for (const f of files) {
    const mod = await loadModule(root, `src/data/${f}`);
    for (const val of Object.values(mod)) {
      if (!val || typeof val !== 'object') continue;
      for (const item of Array.isArray(val) ? val : [val]) {
        if (item && typeof item.slug === 'string' && item.photoSizeExceptions) {
          bySlug[item.slug] = { ...(bySlug[item.slug] || {}), ...item.photoSizeExceptions };
        }
      }
    }
  }
  return bySlug;
}

function report(findings, skipped, threshold, baseUrl) {
  for (const s of skipped) console.error(`⚠ исключение ${s.slug}/${s.sku} (${s.kind}, ${s.longSide}px) — ${s.reason}`);
  if (findings.length) {
    for (const f of findings) {
      console.error(f.error
        ? `✗ ${f.file} — не скачан (${f.error})`
        : `✗ ${f.file} — ${f.width}×${f.height}, длинная сторона ${f.longSide} < ${threshold}`);
    }
    console.error(`✗ недомерков: ${findings.length} (порог ${threshold}px${baseUrl ? `, read-back с ${baseUrl}` : ''}). Исключение — photoSizeExceptions в данных профиля (src/data/suppliers.ts и профильные модули).`);
  } else {
    console.error(`✓ все снимки products/cutout ≥ ${threshold}px по длинной стороне${baseUrl ? ` (read-back с ${baseUrl})` : ''} (пропущено по исключению: ${skipped.length})`);
  }
}

/* deps — только для тестов: подменяет корень/фикстуры/исключения, не трогая
 * настоящий public/img/suppliers и не требуя esbuild-бандл suppliers.ts
 * (тот же приём deps-инъекции, что в release-main.mjs/test-release-main.mjs). */
export async function main(argv, deps = {}) {
  const thresholdArg = argv.find((a) => a.startsWith('--threshold='));
  const threshold = thresholdArg ? Number(thresholdArg.slice('--threshold='.length)) : DEFAULT_THRESHOLD;
  if (!Number.isFinite(threshold) || threshold <= 0) { console.error('✗ некорректный --threshold'); return 64; }
  const baseUrlArg = argv.find((a) => a.startsWith('--base-url='));
  const baseUrl = deps.baseUrl ?? (baseUrlArg ? baseUrlArg.slice('--base-url='.length).replace(/\/$/, '') : undefined);
  const root = deps.root || process.cwd();
  const exceptionsBySlug = deps.exceptionsBySlug ?? await loadExceptionsBySlug(root);
  const suppliersRoot = deps.suppliersRoot || join(root, 'public/img/suppliers');
  const { findings, skipped } = await checkPhotoSizes({ suppliersRoot, threshold, exceptionsBySlug, baseUrl, fetchImpl: deps.fetchImpl });
  report(findings, skipped, threshold, baseUrl);
  return findings.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
