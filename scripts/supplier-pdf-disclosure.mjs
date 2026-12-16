import { brandOwnerFootnote } from '../src/i18n/brand-owner-footnote.mjs';
import { spawnSync } from 'node:child_process';
import { cachedPdfText } from './pdf-text-cache.mjs';

const legalBase = (s) => s.trim().toLowerCase()
  .replace(/\s*\([^)]*\)\s*$/, '')
  .replace(/,?\s*(co\.,?\s*ltd\.?|ltd\.?|inc\.?|corp\.?|corporation|company)\s*$/, '').trim();
export function pdfOwnerNote(lang, brand, company) {
  const segments = brand.split('·').map((s) => s.trim());
  if (segments.every((s) => s === company.trim())) return null;
  // R-087 acceptance explicitly treats KIFT/KIFT COMPANY as one public name.
  if (brand === 'KIFT' && company === 'KIFT COMPANY') return null;
  return brandOwnerFootnote(lang, brand, company);
}
// Poppler can insert line wraps and directional isolates in multilingual PDFs.
const stripInvisible = (s) => s.normalize('NFKC').replace(/[​-‏‪-‮⁦-⁩]/g, '');
const normalize = (s) => stripInvisible(s).replace(/\s+/g, '').toLowerCase();
// Chrome's print-to-PDF stores RTL (ar/he) paragraphs in visual glyph order, so poppler
// can hand back a correctly placed Arabic/Hebrew footnote with its word blocks reshuffled
// relative to how it was authored — exact substring matching then reports it as "missing"
// or reports the company name as "leaked" out of its own (reordered) footnote text.
// Individual words survive the reorder intact, so an order-independent word check is the
// bidi-safe fallback for real cases (cellaheal/kift ar PDFs, T-20261203-022).
// Poppler's space-insertion heuristic can also drop the space at a Hebrew/Arabic-to-Latin
// script boundary once isolates are stripped (e.g. "לחברת ESTC" extracts as "לחברתESTC") —
// split on the boundary itself so the embedded Latin name still comes out as its own word.
const scriptBoundary = (s) => s.replace(/([֐-׿؀-ۿיִ-﷿ﹰ-﻿ऀ-ॿ])(?=[A-Za-z0-9])|([A-Za-z0-9])(?=[֐-׿؀-ۿיִ-﷿ﹰ-﻿ऀ-ॿ])/gu, '$1$2 ');
const WORDS = (s) => scriptBoundary(stripInvisible(s)).toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const wordSet = (s) => new Set(WORDS(s));
const hasAllWords = (set, words) => words.length > 0 && words.every((w) => set.has(w));

/* R-087's "legal name only in the footnote" rule targets the cosmetics brand/
   reseller pattern, where the storefront hides the manufacturer by design
   (check-supplier-brand-disclosure.mjs scopes its HTML/JSON-LD checks to
   `category === 'cosmetics'` for the same reason). This PDF check has no such
   category scoping and applies to every supplier, so it misreads a *different*
   and already-consented pattern as a leak: ingredient/chemical suppliers whose
   profile names the manufacturer in the body on purpose, for buyer traceability
   (suppliers.ts: "VEO Biotech / Helio PDRN: письменное согласие 22.09.2026").
   That body mention is already live on the HTML profile (outside this script's
   cosmetics-only reach) — the footnote itself still renders and is still
   checked for presence below; only the "stay out of the body" checks are
   skipped for these names (T-20261216-018). */
const BODY_DISCLOSED_COMPANIES = new Set(['VEO Biotech (为邑生物)']);

export function checkPdfText(text, { brandField, companyName, locale }) {
  const issues = [];
  const pages = text.split('\f').filter((p) => p.trim());
  if (!pages.length) return ['PDF has no extractable text'];
  const bodyDisclosed = BODY_DISCLOSED_COMPANIES.has(companyName);
  const note = pdfOwnerNote(locale, brandField, companyName);
  const whole = normalize(text);
  const expected = note && normalize(note);
  const pageSets = pages.map(wordSet);
  const lastIdx = pageSets.length - 1;
  // Arabic text shaping in Chrome's print-to-PDF has also been seen to transpose two
  // adjacent letters inside a connector word (e.g. "العلامة" -> "العالمة") — close enough
  // visually to not be a real typo, but it breaks a literal word match on the translated
  // sentence. The brand/company names themselves are the part that matters for R-087 and
  // come through as plain Latin text intact, so anchor the fallback on those only.
  const anchorWords = note ? [...new Set([...WORDS(brandField), ...WORDS(companyName)])] : [];
  let above = whole;
  if (expected) {
    const exactOnLast = normalize(pages.at(-1)).includes(expected);
    const wordsOnLast = hasAllWords(pageSets[lastIdx], anchorWords);
    const at = whole.lastIndexOf(expected);
    if (at !== -1) {
      above = whole.slice(0, at) + whole.slice(at + expected.length);
      if (whole.indexOf(expected) !== at) issues.push('brand-owner footnote repeated');
    } else if (wordsOnLast) {
      // Exact phrase not found (bidi reorder) but every word of it is on the last page —
      // trust the word match and only scan earlier pages for leaks below.
      above = pages.slice(0, -1).map(normalize).join('');
    }
    if (!exactOnLast && !wordsOnLast) issues.push('brand-owner footnote missing on last page');
  }
  // note === null also covers the hardcoded public-name exceptions (e.g. KIFT/KIFT
  // COMPANY) where the "legal name" IS the public name — mentioning it anywhere is the
  // point, not a leak (T-20261203-022: this used to misfire on "KIFT Company" in body copy).
  if (note && !bodyDisclosed && !brandField.toLowerCase().includes(companyName.toLowerCase()) && above.includes(normalize(companyName))) {
    issues.push(`company outside footnote: ${companyName}`);
  }
  // Mask legitimate brand names, longest first, before looking for the legal owner.
  for (const brand of [brandField, ...brandField.split('·')].sort((a,b) => b.length-a.length)) {
    above = above.split(normalize(brand)).join('');
  }
  const companyVariants = [...new Set([companyName, companyName.replace(/\s*\([^)]*\)\s*$/, ''), legalBase(companyName)])].filter(Boolean);
  // A company-name "form" built entirely out of words the brand itself already
  // contains (company "AgingTarget Inc." -> legalBase "agingtarget" vs. brand
  // "AgingTarget (에이징타겟)") proves nothing on its own: that word is on every
  // page legitimately as the brand, with or without a trailing legal suffix the
  // substring mask above didn't happen to match (T-20261203-022 round 2).
  const brandWords = new Set(WORDS(brandField));
  if (note && !bodyDisclosed) {
    for (const company of companyVariants) {
      if (WORDS(company).every((w) => brandWords.has(w))) continue;
      if (above.includes(normalize(company))) issues.push(`company above footnote: ${company}`);
    }
    // Bidi-safe net: a reordered earlier page can hide a leak from the substring scan above.
    // Same reasoning as above, plus: an unrelated word coincidentally sharing a page with
    // a brand word (sante-en: brand word "sante" + the tagline's unrelated "cosmetics")
    // must not read as a leak either — require at least two non-brand words so a single
    // coincidental word match can't trigger this net.
    for (const company of companyVariants) {
      const needle = WORDS(company).filter((w) => !brandWords.has(w));
      if (needle.length < 2) continue;
      for (let i = 0; i < lastIdx; i++) if (hasAllWords(pageSets[i], needle)) issues.push(`company above footnote: ${company}`);
    }
  }
  const emails = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [];
  for (const email of emails) if (!email.toLowerCase().endsWith('@teranovagroup.com')) issues.push(`supplier contact: ${email}`);
  const urls = text.match(/(?:https?:\/\/|www\.)[^\s<>]+/gi) || [];
  for (const url of urls) if (!/^https?:\/\/(?:www\.)?teranovagroup\.com(?:\/|$)/i.test(url) && !/^www\.teranovagroup\.com(?:\/|$)/i.test(url)) issues.push(`supplier URL: ${url}`);
  return [...new Set(issues)];
}
// Версия pdftotext — часть ключа кэша текста (scripts/pdf-text-cache.mjs):
// другой poppler может извлечь текст иначе, и тогда кэш не используется.
let pdftotextId;
function pdftotextExtractor() {
  if (pdftotextId === undefined) {
    const v = spawnSync('pdftotext', ['-v'], { encoding: 'utf8' });
    const version = v.error ? '' : `${v.stderr}${v.stdout}`.match(/version\s+([0-9][0-9A-Za-z.]*)/)?.[1] || '';
    pdftotextId = version ? `pdftotext-enc-utf8-${version}` : null;
  }
  return pdftotextId;
}
function pdftotext(file) {
  const result = spawnSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.error || result.status !== 0) throw new Error(`pdftotext failed: ${result.error?.message || result.stderr}`);
  return result.stdout;
}
export async function checkPdfFile(file, metadata) {
  let text;
  try {
    const id = pdftotextExtractor();
    text = id ? await cachedPdfText(file, id, () => pdftotext(file)) : pdftotext(file);
  } catch (err) {
    return [err.message];
  }
  return checkPdfText(text, metadata);
}
