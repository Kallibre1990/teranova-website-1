// Тесты scripts/pdf-text-cache.mjs: из кэша приходит только текст, уже
// извлечённый тем же извлекателем из тех же байтов.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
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

  // Испорченная запись кэша не может выдать «чистый» текст вместо настоящего:
  // PDF с утечкой контакта обязан остаться с утечкой и после порчи кэша.
  const leaky = join(tmp, 'leak.pdf');
  writeFileSync(leaky, 'leak');
  let leakCalls = 0;
  const leakExtract = () => { leakCalls++; return 'reach us at sales@factory.example.com'; };
  await cachedPdfText(leaky, 'y-1', leakExtract);
  const entryDir = join(cache, 'y-1');
  const entryFile = join(entryDir, readdirSync(entryDir)[0]);
  const good = readFileSync(entryFile, 'utf8');
  const damaged = {
    'обнулённая': '',
    'обрезанная': good.slice(0, Math.floor(good.length / 2)),
    'не JSON': 'clean text with no contacts',
    'подменённый текст': JSON.stringify({ ...JSON.parse(good), text: '' }),
    'без хэша': JSON.stringify({ v: 1, text: '' }),
  };
  for (const [name, body] of Object.entries(damaged)) {
    writeFileSync(entryFile, body);
    const before = leakCalls;
    assert.equal(await cachedPdfText(leaky, 'y-1', leakExtract), 'reach us at sales@factory.example.com', `${name} запись кэша`);
    assert.equal(leakCalls, before + 1, `${name} запись кэша — текст извлечён заново`);
    assert.equal(readFileSync(entryFile, 'utf8'), good, `${name} запись кэша — перезаписана исправной`);
  }
  const settled = leakCalls;
  await cachedPdfText(leaky, 'y-1', leakExtract);
  assert.equal(leakCalls, settled, 'исправная запись снова читается из кэша');

  // Пустой текст — законный результат (PDF из одних картинок) и кэшируется как есть.
  const blank = join(tmp, 'blank.pdf');
  writeFileSync(blank, 'blank');
  let blankCalls = 0;
  for (let i = 0; i < 2; i++) assert.equal(await cachedPdfText(blank, 'y-1', () => { blankCalls++; return ''; }), '');
  assert.equal(blankCalls, 1);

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
