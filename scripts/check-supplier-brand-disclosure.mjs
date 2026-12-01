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

/** Drop elements carrying a `hidden` attribute — e.g. SupplierProfile.astro's
    `<div class="sp-lb" id="spLb" hidden>` image-lightbox shell, which sits
    right after the footnote in DOM order but renders nothing (no nested
    element of the same tag inside it today, so the non-greedy same-tag
    close is safe). Used only for the footnote-order check below, not for
    the contact-leak scanner — stripping "non-visible" text there would be
    an unwanted loophole for a leak hidden on purpose. */
function stripHiddenElements(html) {
  return html.replace(/<([a-z0-9]+)\b([^>]*?\bhidden\b[^>]*)>[\s\S]*?<\/\1>/gi, '');
}

/** Structural check on one rendered profile/hub page: the profile has a
    brand at all (T-20261201-080 — without one there is nothing to show in
    h1/title/the catalog card, and nothing for the footnote to disclose),
    h1 shows exactly the brand field (one brand, or several joined by "·"
    for a multi-brand company — never the legal entity), the legacy
    "role — legal name" line next to it is gone, the footnote appears
    exactly when the rule requires it, and it sits after the page's main
    content and before the site footer. Title-contains-brand and
    company-name-above-the-footnote are checked too, but flagged as
    `[warn]` (non-fatal unless run with `--strict`): the per-profile content
    migration that clears these on the *current* 57 live profiles is
    T-20261201-106's separate, actively-landing scope (title/meta/body-text
    rewrites for 45 profiles × 14 languages) — making these fatal here today
    would redden the production build before that migration lands. Re-run
    with `--strict` once T-20261201-106 is done to promote them. */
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

  const titleMatch = visible.match(/<title[^>]*>([^<]*)</);
  if (!titleMatch) problems.push('[warn] title not found');
  else if (!brands.some((b) => titleMatch[1].toLowerCase().includes(b.toLowerCase()))) {
    problems.push(`[warn] title "${titleMatch[1].trim()}" does not contain the brand field "${brandField}"`);
  }

  const classToken = (cls) => new RegExp(`class="${cls}(?:"|\\s)`);
  for (const cls of legacyClasses) {
    if (classToken(cls).test(visible)) problems.push(`legacy role line "${cls}" is back near the header`);
  }

  // TwoTigersHub.astro reuses the note class for a second, earlier
  // "prepared with the company's consent" paragraph (tt-source-note) before
  // the actual disclosure paragraph — take the LAST match, so "the
  // footnote" means the final one, not the first (T-20261201-080 review:
  // taking the first match made the hub's own real footnote look like
  // content stuffed in after the footnote).
  const noteGlobalRe = new RegExp(classToken(noteClass).source, 'g');
  let noteMatch = null;
  for (let m; (m = noteGlobalRe.exec(visible)); ) noteMatch = m;
  const noteIdx = noteMatch ? noteMatch.index : -1;
  const needsNote = !(brands.length === 1 && brands[0] === companyName);
  if (needsNote && noteIdx === -1) {
    problems.push('footnote missing though the brand differs from the company name');
  } else if (!needsNote && noteIdx !== -1) {
    problems.push('footnote present though the brand equals the company name — nothing to disclose');
  } else if (needsNote) {
    const footerIdx = visible.indexOf('<footer', noteIdx);
    if (footerIdx === -1) problems.push('site footer not found after the footnote');
    // The footnote element itself is always a single <p>...</p> (see
    // SupplierProfile.astro / TwoTigersHub.astro); scan only what comes
    // *after* its closing tag, and fail on any leftover visible text —
    // not just a fixed list of heading/section tags, which missed a plain
    // <p>/<div>/<li> dropped after the footnote (T-20261201-080 review).
    const noteCloseIdx = visible.indexOf('</p>', noteIdx);
    const scanFrom = noteCloseIdx === -1 ? noteIdx + noteMatch[0].length : noteCloseIdx + 4;
    const afterNote = stripHiddenElements(visible.slice(scanFrom, footerIdx === -1 ? undefined : footerIdx));
    if (afterNote.replace(/<[^>]*>/g, ' ').trim()) {
      problems.push('another heading/section follows the footnote before the site footer');
    }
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
  // T-20261201-080: content after the footnote, before the site footer,
  // must fail; the same footnote immediately before <footer> must not.
  const contentAfterNote = '<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><section>late content</section><footer>f</footer>';
  const contentAfterNoteProblems = checkProfileDisclosure(contentAfterNote, {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!contentAfterNoteProblems.some((p) => p.includes('follows the footnote'))) {
    throw new Error('negative control failed: content after the footnote was not caught');
  }
  const noteLastProblems = checkProfileDisclosure(
    '<title>Brand</title><h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>',
    { brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'] },
  );
  if (noteLastProblems.length) {
    throw new Error(`negative control failed: footnote immediately before <footer> was wrongly flagged: ${noteLastProblems.join('; ')}`);
  }
  // T-20261201-080 review round 2: a plain <p>/<div>/<li> (not just a
  // heading or <section>) after the footnote must also fail.
  for (const tag of ['p', 'div', 'li']) {
    const html = `<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><${tag}>late content</${tag}><footer>f</footer>`;
    const problems = checkProfileDisclosure(html, {
      brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
    });
    if (!problems.some((p) => p.includes('follows the footnote'))) {
      throw new Error(`negative control failed: a <${tag}> after the footnote was not caught`);
    }
  }
  const bareTextAfterNote = checkProfileDisclosure(
    '<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p>late content<footer>f</footer>',
    { brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'] },
  );
  if (!bareTextAfterNote.some((p) => p.includes('follows the footnote'))) {
    throw new Error('negative control failed: bare text (no tag) after the footnote was not caught');
  }

  // T-20261201-080: the test must catch a profile with no brand, and stay
  // quiet once the brand is set (fixture mirrors the real shape: h1 and
  // footnote already correct, only the brand field is empty).
  const noBrand = checkProfileDisclosure('<h1>x</h1><footer>f</footer>', {
    brandField: '', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (!noBrand.some((p) => p.includes('no brand'))) {
    throw new Error('negative control failed: missing brand was not caught');
  }
  const withBrand = checkProfileDisclosure('<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>', {
    brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'],
  });
  if (withBrand.some((p) => p.includes('no brand'))) {
    throw new Error('negative control failed: a profile with a brand was wrongly flagged as brand-less');
  }

  // T-20261201-080 review round 2: brand missing from <title>, and the
  // legal name leaking above the footnote, must both be caught (as [warn]
  // — see the function doc comment) — and stay quiet on clean fixtures.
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
  if (titleOkProblems.some((p) => p.includes('does not contain'))) {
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
    console.error(`⚠ supplier brand disclosure: ${warnings.length} warning(s) (pre-R-087 title/body copy, migrated separately by T-20261201-106):\n${warnings.join('\n')}`);
  }
  if (errors.length || (STRICT && warnings.length)) {
    console.error((errors.length ? errors : warnings).join('\n'));
    process.exit(1);
  }
  console.log(`supplier brand disclosure OK: ${checked} cosmetics profile pages checked against dist (${warnings.length} warning(s)).`);
}

await main();
