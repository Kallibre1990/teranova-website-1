// Тесты scripts/pdf-text-cache.mjs: из кэша приходит только текст, уже
// извлечённый тем же извлекателем из тех же байтов.
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cachedPdfText } from './pdf-text-cache.mjs';

const tmp = mkdtempSync(join(tmpdir(), 'pdf-text-cache-test-'));
const file = join(tmp, 'a.pdf');
const cache = join(tmp, 'cache');
let calls = 0;
const extract = (bytes) => { calls++; return `text of ${bytes.toString('utf8')}`; };

try {
  process.env.TERANOVA_PDF_TEXT_CACHE = cache;
  writeFileSync(file, 'one');
  assert.equal(await cachedPdfText(file, 'x-1.0', extract), 'text of one');
  assert.equal(await cachedPdfText(file, 'x-1.0', extract), 'text of one');
  assert.equal(calls, 1, 'второй вызов для тех же байтов и того же извлекателя — из кэша');

  writeFileSync(file, 'two');
  assert.equal(await cachedPdfText(file, 'x-1.0', extract), 'text of two', 'изменённый файл извлекается заново');
  assert.equal(calls, 2);

  assert.equal(await cachedPdfText(file, 'x-2.0', extract), 'text of two');
  assert.equal(calls, 3, 'другая версия извлекателя — свой кэш');

  await assert.rejects(() => cachedPdfText(file, 'bad-1', () => { throw new Error('boom'); }), /boom/);
  await assert.rejects(() => cachedPdfText(file, 'bad-1', () => { throw new Error('boom again'); }), /boom again/,
    'ошибка извлечения не кэшируется');
  await assert.rejects(() => cachedPdfText(file, 'bad-2', () => undefined), /returned no text/);
  assert.ok(!readdirSync(cache).includes('bad-2') || !readdirSync(join(cache, 'bad-2')).length, 'пустой результат не записан');

  process.env.TERANOVA_PDF_TEXT_CACHE = '0';
  const before = calls;
  await cachedPdfText(file, 'x-1.0', extract);
  await cachedPdfText(file, 'x-1.0', extract);
  assert.equal(calls, before + 2, 'выключенный кэш всегда извлекает');

  process.env.TERANOVA_PDF_TEXT_CACHE = join(file, 'not-a-dir');
  assert.equal(await cachedPdfText(file, 'x-1.0', extract), 'text of two', 'кэш не записался — проверка всё равно работает');
  console.log('pdf-text-cache tests OK');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
