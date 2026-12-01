// R-087 (Антон, 01.12.2026): наверху и в карточках покупатель видит только
// бренд; кому он принадлежит — одна мелкая сноска в самом конце страницы
// профиля. Постбилд-проверка читает реальный dist, а не логику сортировки
// (ту проверяет check-supplier-brand-order.mjs).
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';

const dist = resolve(process.argv[2] ?? 'dist');

export function stripNonVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s(?:alt|title)="[^"]*"/gi, '');
}

/** Structural check on one rendered profile/hub page: the profile has a
    brand at all (T-20261201-080 — without one there is nothing to show in
    h1/title/the catalog card, and nothing for the footnote to disclose),
    h1 shows exactly the brand field (one brand, or several joined by "·"
    for a multi-brand company — never the legal entity), the legacy
    "role — legal name" line next to it is gone, the footnote appears
    exactly when the rule requires it, and it sits after the page's main
    content and before the site footer. (Title/meta/visible-body company-
    name leakage is a separate, larger content migration tracked by
    T-20261201-106.) */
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
    '<h1 class="sp-name">Brand</h1><p class="sp-brand-note">note</p><footer>f</footer>',
    { brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note', legacyClasses: ['sp-legal'] },
  );
  if (noteLastProblems.length) {
    throw new Error(`negative control failed: footnote immediately before <footer> was wrongly flagged: ${noteLastProblems.join('; ')}`);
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

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(`supplier brand disclosure OK: ${checked} cosmetics profile pages checked against dist.`);
}

await main();
