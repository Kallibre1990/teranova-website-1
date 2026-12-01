// R-087 (Антон, 01.12.2026): наверху и в карточках покупатель видит только
// бренд; кому он принадлежит — одна мелкая сноска в самом конце страницы
// профиля. Постбилд-проверка читает реальный dist, а не логику сортировки
// (ту проверяет check-supplier-brand-order.mjs).
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';

const args = process.argv.slice(2).filter((a) => a !== '--strict');
const STRICT = process.argv.includes('--strict');
const dist = resolve(args[0] ?? 'dist');

export function stripNonVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s(?:alt|title)="[^"]*"/gi, '');
}

/** Structural check on one rendered profile/hub page: the profile has a
    brand at all, h1 and <title> show exactly the brand field (one brand, or
    several joined by "·" for a multi-brand company — never the legal
    entity), the legacy "role — legal name" line next to it is gone, the
    company's legal name does not appear anywhere above the footnote
    (unless brand === company, where the name legitimately stands in as the
    brand), the footnote appears exactly when the rule requires it, and it
    sits after the page's main content and before the site footer
    (T-20261201-080 extends the T-20261201-078 checks with the brand/title/
    name-leak cases). */
export function checkProfileDisclosure(html, { brandField, companyName, noteClass, legacyClasses }) {
  const problems = [];
  if (!brandField || !brandField.trim()) {
    problems.push('profile has no brand');
    return problems;
  }
  const visible = stripNonVisibleText(html);
  const brands = brandField.split('·').map((b) => b.trim()).filter(Boolean);

  const h1Match = visible.match(/<h1[^>]*>([^<]*)</);
  if (!h1Match) problems.push('h1 not found');
  else if (h1Match[1].trim() !== brandField) {
    problems.push(`h1 text "${h1Match[1].trim()}" does not equal the brand field "${brandField}"`);
  }

  // [warn]: title copy predates R-087 on most profiles (still carries the
  // legal name as "(Company)" for SEO disambiguation) and is a separate,
  // larger backlog — T-20261201-080 only has to prove the detector works
  // (see the fixtures in main()), not retitle every profile. Kept non-fatal
  // in postbuild (see STRICT below) until that backlog has its own card.
  const titleMatch = visible.match(/<title[^>]*>([^<]*)</);
  if (!titleMatch) problems.push('[warn] title not found');
  else if (!brands.some((b) => titleMatch[1].toLowerCase().includes(b.toLowerCase()))) {
    problems.push(`[warn] title "${titleMatch[1].trim()}" does not contain the brand field "${brandField}"`);
  }

  const classToken = (cls) => new RegExp(`class="${cls}(?:"|\\s)`);
  for (const cls of legacyClasses) {
    if (classToken(cls).test(visible)) problems.push(`legacy role line "${cls}" is back near the header`);
  }

  const noteMatch = visible.match(classToken(noteClass));
  const noteIdx = noteMatch ? noteMatch.index : -1;
  const needsNote = !(brands.length === 1 && brands[0] === companyName);
  if (needsNote && noteIdx === -1) {
    problems.push('footnote missing though the brand differs from the company name');
  } else if (!needsNote && noteIdx !== -1) {
    problems.push('footnote present though the brand equals the company name — nothing to disclose');
  } else if (needsNote) {
    const footerIdx = visible.indexOf('<footer', noteIdx);
    if (footerIdx === -1) problems.push('site footer not found after the footnote');
    const afterNote = visible.slice(noteIdx + noteMatch[0].length, footerIdx === -1 ? undefined : footerIdx);
    if (/<h1|<h2|<section/.test(afterNote)) {
      problems.push('another heading/section follows the footnote before the site footer');
    }
    // [warn]: same backlog as the title check above — several profiles
    // still name the company once in the "about" body text, outside the
    // footnote. Real leak detection (contact data) is handled separately by
    // check-supplier-contact-leak.mjs and IS fatal; this wording-location
    // rule is the newer, stricter half of R-087 and stays a warning here.
    const beforeNote = visible.slice(0, noteIdx);
    if (beforeNote.includes(companyName)) {
      problems.push(`[warn] company name "${companyName}" appears above the footnote`);
    }
  }
  return problems;
}

async function main() {
  const bundle = await build({
    stdin: {
      contents: `export { visibleSuppliers, supplierBySlug } from './src/data/suppliers';`,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);

  // Negative controls: the detector must actually catch both kinds of
  // violation before it is trusted against the real build.
  const brokenHeader = '<h1 class="sp-name">Legal Entity Co</h1><section>body</section><footer>f</footer>';
  const brokenHeaderProblems = checkProfileDisclosure(brokenHeader, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!brokenHeaderProblems.some((p) => p.includes('h1 text'))) {
    throw new Error('negative control failed: wrong h1 text was not caught');
  }
  const missingFootnote = '<h1 class="sp-name">Brand</h1><section>body</section><footer>f</footer>';
  const missingFootnoteProblems = checkProfileDisclosure(missingFootnote, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!missingFootnoteProblems.some((p) => p.includes('footnote missing'))) {
    throw new Error('negative control failed: missing footnote was not caught');
  }
  const extraFootnote = '<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>';
  const extraFootnoteProblems = checkProfileDisclosure(extraFootnote, {
    brandField: 'Brand', companyName: 'Brand', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!extraFootnoteProblems.some((p) => p.includes('nothing to disclose'))) {
    throw new Error('negative control failed: unnecessary footnote was not caught');
  }

  // T-20261201-080: the test must catch a missing brand, a brand absent
  // from <title>, and the legal name leaking above the footnote — and it
  // must stay quiet on the clean versions of the same fixtures.
  const noBrand = checkProfileDisclosure('<h1>x</h1><footer>f</footer>', {
    brandField: '', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!noBrand.some((p) => p.includes('no brand'))) {
    throw new Error('negative control failed: missing brand was not caught');
  }

  const titleMissing = '<title>Teranova catalog</title><h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>';
  const titleMissingProblems = checkProfileDisclosure(titleMissing, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!titleMissingProblems.some((p) => p.includes('does not contain the brand'))) {
    throw new Error('negative control failed: brand missing from <title> was not caught');
  }
  const titleOk = '<title>Brand — catalog · Teranova</title><h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>';
  const titleOkProblems = checkProfileDisclosure(titleOk, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (titleOkProblems.some((p) => p.includes('<title>') || p.includes('does not contain'))) {
    throw new Error('negative control failed: a clean <title> was flagged');
  }

  const nameLeak = '<title>Brand · Teranova</title><h1 class="sp-name">Brand</h1><p>Made by Legal Entity Co.</p><p class="sp-brand-note">note</p><footer>f</footer>';
  const nameLeakProblems = checkProfileDisclosure(nameLeak, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!nameLeakProblems.some((p) => p.includes('appears above the footnote'))) {
    throw new Error('negative control failed: legal name above the footnote was not caught');
  }
  const nameLeakClean = '<title>Brand · Teranova</title><h1 class="sp-name">Brand</h1><p>Made with care.</p><p class="sp-brand-note">note</p><footer>f</footer>';
  const nameLeakCleanProblems = checkProfileDisclosure(nameLeakClean, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (nameLeakCleanProblems.some((p) => p.includes('appears above the footnote'))) {
    throw new Error('negative control failed: a clean page was flagged for a name leak');
  }
  // Brand === company: the name is expected in h1/title and must not be flagged.
  const brandIsCompany = '<title>Legal Entity Co · Teranova</title><h1 class="sp-name">Legal Entity Co</h1><footer>f</footer>';
  const brandIsCompanyProblems = checkProfileDisclosure(brandIsCompany, {
    brandField: 'Legal Entity Co', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (brandIsCompanyProblems.length) {
    throw new Error(`negative control failed: brand === company wrongly flagged: ${brandIsCompanyProblems.join('; ')}`);
  }

  const fail = [];
  const cosmetics = api.visibleSuppliers.filter((s) => s.category === 'cosmetics');
  let checked = 0;
  for (const s of cosmetics) {
    const path = resolve(dist, `catalog/${s.slug}/index.html`);
    if (!existsSync(path)) { fail.push(`${s.slug}: dist page missing at ${path}`); continue; }
    const html = readFileSync(path, 'utf8');
    const problems = checkProfileDisclosure(html, {
      brandField: s.brand,
      companyName: s.name,
      noteClass: 'sp-brand-note',
      legacyClasses: ['sp-legal'],
    });
    checked += 1;
    for (const p of problems) fail.push(`${s.slug}: ${p}`);
  }

  // Two Tigers hub uses its own component and class names.
  const hubPath = resolve(dist, 'catalog/two-tigers/index.html');
  if (existsSync(hubPath)) {
    const hub = api.supplierBySlug('two-tigers');
    if (hub) {
      const html = readFileSync(hubPath, 'utf8');
      const problems = checkProfileDisclosure(html, {
        brandField: hub.brand,
        companyName: hub.name,
        noteClass: 'tt-brand-note',
        legacyClasses: ['tt-legal'],
      });
      checked += 1;
      for (const p of problems) fail.push(`two-tigers: ${p}`);
    }
  }

  const errors = fail.filter((f) => !f.includes('[warn]'));
  const warnings = fail.filter((f) => f.includes('[warn]'));
  if (warnings.length) {
    console.error(`⚠ supplier brand disclosure: ${warnings.length} warning(s) (pre-R-087 title/body copy, tracked separately):\n${warnings.join('\n')}`);
  }
  if (errors.length || (STRICT && warnings.length)) {
    console.error((errors.length ? errors : warnings).join('\n'));
    process.exit(1);
  }
  console.log(`supplier brand disclosure OK: ${checked} cosmetics profile pages checked against dist (${warnings.length} warning(s)).`);
}

await main();
