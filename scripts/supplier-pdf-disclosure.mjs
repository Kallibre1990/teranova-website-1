import { brandOwnerFootnote } from '../src/i18n/brand-owner-footnote.mjs';
import { spawnSync } from 'node:child_process';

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
const normalize = (s) => s.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, '').toLowerCase();
export function checkPdfText(text, { brandField, companyName, locale }) {
  const issues = [];
  const pages = text.split('\f').filter((p) => p.trim());
  const note = pdfOwnerNote(locale, brandField, companyName);
  const whole = normalize(text);
  if (!pages.length) return ['PDF has no extractable text'];
  const expected = note && normalize(note);
  let above = whole;
  if (expected) {
    const last = normalize(pages.at(-1));
    if (!last.includes(expected)) issues.push('brand-owner footnote missing on last page');
    const at = whole.lastIndexOf(expected);
    if (at !== -1) above = whole.slice(0, at) + whole.slice(at + expected.length);
    if (at !== -1 && whole.indexOf(expected) !== at) issues.push('brand-owner footnote repeated');
  }
  if (!brandField.toLowerCase().includes(companyName.toLowerCase()) && above.includes(normalize(companyName))) {
    issues.push(`company outside footnote: ${companyName}`);
  }
  // Mask legitimate brand names, longest first, before looking for the legal owner.
  for (const brand of [brandField, ...brandField.split('·')].sort((a,b) => b.length-a.length)) {
    above = above.split(normalize(brand)).join('');
  }
  if (note) {
    for (const company of new Set([companyName, companyName.replace(/\s*\([^)]*\)\s*$/, ''), legalBase(companyName)])) {
      if (company && above.includes(normalize(company))) issues.push(`company above footnote: ${company}`);
    }
  }
  const emails = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [];
  for (const email of emails) if (!email.toLowerCase().endsWith('@teranovagroup.com')) issues.push(`supplier contact: ${email}`);
  const urls = text.match(/(?:https?:\/\/|www\.)[^\s<>]+/gi) || [];
  for (const url of urls) if (!/^https?:\/\/(?:www\.)?teranovagroup\.com(?:\/|$)/i.test(url) && !/^www\.teranovagroup\.com(?:\/|$)/i.test(url)) issues.push(`supplier URL: ${url}`);
  return [...new Set(issues)];
}
export async function checkPdfFile(file, metadata) {
  const result = spawnSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.error || result.status !== 0) return [`pdftotext failed: ${result.error?.message || result.stderr}`];
  return checkPdfText(result.stdout, metadata);
}
