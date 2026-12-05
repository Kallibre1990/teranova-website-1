// Тесты scripts/check-product-photo-size.mjs: см. «Проверка до запуска» карточки
// T-20261205-126 — фикстуры создаём во временной директории, настоящий
// public/img/suppliers не трогаем.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { checkPhotoSizes, main, DEFAULT_THRESHOLD } from './check-product-photo-size.mjs';

const tmp = mkdtempSync(join(tmpdir(), 'photo-size-test-'));

async function makeImage(path, side) {
  await sharp({ create: { width: side, height: side, channels: 3, background: { r: 200, g: 200, b: 200 } } })
    .jpeg()
    .toFile(path);
}

async function fixtureTree() {
  const suppliersRoot = join(tmp, 'suppliers');
  mkdirSync(join(suppliersRoot, 'acme', 'products'), { recursive: true });
  mkdirSync(join(suppliersRoot, 'acme', 'cutout'), { recursive: true });
  await makeImage(join(suppliersRoot, 'acme', 'products', 'small-sku.jpg'), 440);
  await makeImage(join(suppliersRoot, 'acme', 'products', 'big-sku.jpg'), 800);
  await makeImage(join(suppliersRoot, 'acme', 'products', 'excepted-sku.jpg'), 300);
  await makeImage(join(suppliersRoot, 'acme', 'cutout', 'small-sku.webp'), 440);
  return suppliersRoot;
}

async function run() {
  const suppliersRoot = await fixtureTree();

  // 1. 440px попадает в список, 800px и больше — не попадает.
  {
    const { findings } = await checkPhotoSizes({ suppliersRoot, threshold: DEFAULT_THRESHOLD });
    const bySku = Object.fromEntries(findings.map((f) => [`${f.sku}:${f.kind}`, f]));
    assert.ok(bySku['small-sku:products'], '440px products должен попасть в список');
    assert.ok(bySku['small-sku:cutout'], '440px cutout должен попасть в список');
    assert.equal(bySku['big-sku:products'], undefined, '800px не должен попасть в список');
  }

  // 2. Порог меняется параметром, по умолчанию 800.
  {
    assert.equal(DEFAULT_THRESHOLD, 800);
    const { findings: atDefault } = await checkPhotoSizes({ suppliersRoot });
    assert.ok(atDefault.some((f) => f.sku === 'small-sku' && f.kind === 'products'));
    const { findings: atLow } = await checkPhotoSizes({ suppliersRoot, threshold: 400 });
    assert.equal(atLow.some((f) => f.sku === 'small-sku' && f.kind === 'products'), false, 'при пороге 400 440px не должен считаться недомерком');
  }

  // 3. Профиль с явным исключением пропускается и отмечается в отчёте.
  {
    const exceptionsBySlug = { acme: { 'excepted-sku': 'нет источника крупнее 300px (тест)' } };
    const { findings, skipped } = await checkPhotoSizes({ suppliersRoot, exceptionsBySlug });
    assert.equal(findings.some((f) => f.sku === 'excepted-sku'), false, 'исключённый SKU не должен быть среди недомерков');
    const skip = skipped.find((s) => s.sku === 'excepted-sku');
    assert.ok(skip, 'исключённый SKU должен быть отмечен в skipped');
    assert.equal(skip.reason, 'нет источника крупнее 300px (тест)');
    // small-sku без исключения остаётся недомерком даже при непустом exceptionsBySlug.
    assert.ok(findings.some((f) => f.sku === 'small-sku' && f.kind === 'products'));
  }

  // 4. Код возврата: ненулевой при недомерках, нулевой при их отсутствии.
  // main() принимает deps — настоящий suppliers.ts (esbuild) в тесте не грузим.
  {
    const withUndersized = await main([], { suppliersRoot, exceptionsBySlug: {} });
    assert.equal(withUndersized, 1, 'есть недомерок без исключения — код должен быть 1');

    const allExcepted = await main([], {
      suppliersRoot,
      exceptionsBySlug: { acme: { 'small-sku': 'тест', 'excepted-sku': 'тест' } },
    });
    assert.equal(allExcepted, 0, 'все недомерки с исключением — код должен быть 0');

    const onlyBig = join(tmp, 'suppliers-ok');
    mkdirSync(join(onlyBig, 'acme', 'products'), { recursive: true });
    await makeImage(join(onlyBig, 'acme', 'products', 'big-sku.jpg'), 900);
    const okResult = await main([], { suppliersRoot: onlyBig, exceptionsBySlug: {} });
    assert.equal(okResult, 0, 'нет недомерков вовсе — код должен быть 0');

    // Порог меняется параметром: отдельная фикстура без excepted-sku, чтобы
    // проверять только эффект --threshold, не взаимодействие с исключениями.
    const thresholdRoot = join(tmp, 'suppliers-threshold');
    mkdirSync(join(thresholdRoot, 'acme', 'products'), { recursive: true });
    await makeImage(join(thresholdRoot, 'acme', 'products', 'small-sku.jpg'), 440);
    await makeImage(join(thresholdRoot, 'acme', 'products', 'big-sku.jpg'), 800);
    const atDefaultThreshold = await main([], { suppliersRoot: thresholdRoot, exceptionsBySlug: {} });
    assert.equal(atDefaultThreshold, 1, 'порог по умолчанию (800) — 440px недомерок, код 1');
    const atLowerThreshold = await main(['--threshold=400'], { suppliersRoot: thresholdRoot, exceptionsBySlug: {} });
    assert.equal(atLowerThreshold, 0, '--threshold=400 снимает 440px из недомерков, код 0');

    const badArg = await main(['--threshold=0'], { suppliersRoot, exceptionsBySlug: {} });
    assert.equal(badArg, 64, 'некорректный --threshold должен вернуть код ошибки аргументов');
  }

  rmSync(tmp, { recursive: true, force: true });
  console.log('test-check-product-photo-size: ok');
}

await run();
