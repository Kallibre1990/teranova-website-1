// Кэш извлечённого текста PDF для проверок сборки.
//
// Зачем. Замер 06.12.2026: `npm run build` — это 19 с сборки и ещё около двух
// минут двух проверок, которые при каждом запуске заново извлекают текст из
// всех 1770 PDF в public/docs (check-supplier-contact-leak через pdf-parse,
// check-supplier-brand-disclosure через pdftotext). Сами PDF меняются редко, а
// сборка в задаче идёт по 2–6 раз. С тёплым кэшем обе проверки — около 15 с.
//
// Что проверяется, не меняется: ключ кэша — sha256 байтов файла плюс имя и
// версия извлекателя, поэтому из кэша приходит ровно тот текст, который этот
// извлекатель уже выдал для этих же байтов. Изменился файл или версия
// извлекателя — текст извлекается заново. Ошибка извлечения не кэшируется.
// Запись хранит хэш своего текста; испорченная запись равна отсутствующей.
// Кэш лежит в node_modules/.cache (общий для отдельных деревьев, где
// node_modules — ссылка), в git не попадает; TERANOVA_PDF_TEXT_CACHE=0
// выключает его, TERANOVA_PDF_TEXT_CACHE=<папка> переносит.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

function cacheRoot() {
  const env = process.env.TERANOVA_PDF_TEXT_CACHE;
  if (env === '0' || env === 'off') return null;
  if (env) return resolve(env);
  const modules = resolve('node_modules');
  if (!existsSync(modules)) return null;
  return join(realpathSync(modules), '.cache', 'teranova-pdf-text');
}

const sha256 = (data) => createHash('sha256').update(data).digest('hex');

/** Запись кэша несёт хэш своего текста. Обнулённый, обрезанный или иначе
    испорченный файл не читается как «пустой, значит чистый» текст, а
    считается отсутствующим: текст извлекается заново. */
function readEntry(entry) {
  try {
    const record = JSON.parse(readFileSync(entry, 'utf8'));
    if (record?.v === 1 && typeof record.text === 'string' && record.sha256 === sha256(record.text)) return record.text;
  } catch {
    // нет файла или он испорчен — извлекаем заново
  }
  return null;
}

/** Текст PDF: из кэша по содержимому файла либо через extract(bytes, file).
    extractor — имя и версия извлекателя, часть ключа. extract может быть
    синхронным или асинхронным и обязан бросить исключение при неудаче. */
export async function cachedPdfText(file, extractor, extract) {
  const bytes = readFileSync(file);
  const root = cacheRoot();
  if (!root) return extract(bytes, file);
  const dir = join(root, extractor.replace(/[^A-Za-z0-9._-]+/g, '_'));
  const entry = join(dir, `${sha256(bytes)}.json`);
  const cached = readEntry(entry);
  if (cached !== null) return cached;
  const text = await extract(bytes, file);
  if (typeof text !== 'string') throw new Error(`extractor ${extractor} returned no text for ${file}`);
  try {
    mkdirSync(dir, { recursive: true });
    const tmp = `${entry}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify({ v: 1, sha256: sha256(text), text }));
    renameSync(tmp, entry);
  } catch {
    // кэш — ускорение, а не условие проверки: не записался — работаем без него
  }
  return text;
}
