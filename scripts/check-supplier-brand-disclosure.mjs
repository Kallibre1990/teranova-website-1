import { spawnSync } from 'node:child_process';
import { checkPdfFile } from './supplier-pdf-disclosure.mjs';
// R-087 (Антон, 01.12.2026): наверху и в карточках покупатель видит только
// бренд; кому он принадлежит — одна мелкая сноска в самом конце страницы
// профиля. Постбилд-проверка читает реальный dist, а не логику сортировки
// (ту проверяет check-supplier-brand-order.mjs).
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { build } from 'esbuild';
import { publicLocaleCodes, supplierHiddenLocales } from '../src/i18n/locale-policy.mjs';

const dist = resolve(process.argv[2] ?? 'dist');

export function catalogDistPath(locale, slug) {
  return locale === 'ru' ? `catalog/${slug}/index.html` : `${locale}/catalog/${slug}/index.html`;
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/** Company-name "forms" to search for: the full legal name, and the same
    name with a trailing parenthetical (translation/transliteration) and
    common legal-entity suffixes stripped — minus any form that is itself
    one of the brand's own "·"-separated segments (same exclusion rule
    `brandOwnerFootnote()` uses: a company is not "disclosing" its own name). */
function companyForms(brandField, companyName) {
  const brandSegments = new Set(brandField.split('·').map((b) => b.trim().toLowerCase()).filter(Boolean));
  const stripped = companyName
    .replace(/\s*\([^)]*\)\s*$/, '')
    .replace(/,?\s*(CO\.,?\s*LTD\.?|LTD\.?|INC\.?|CORP\.?|CORPORATION|COMPANY|GLOBAL CO\.,?\s*LTD\.?)\s*$/i, '')
    .trim();
  return [...new Set([companyName, stripped].filter(Boolean))]
    .filter((f) => !brandSegments.has(f.toLowerCase()));
}

/** Strips every literal occurrence of the brand (the full field, and each
    "·"-separated segment) out of a string before it is tested for a company
    form. Needed because a stripped company form (e.g. legal suffix removed)
    can coincide with a word that is legitimately *part of the brand's own
    display name* — e.g. brand "Glow Pumpkin by FAU" vs. company "FAU CO.,
    LTD." stripped to "FAU": every JSON-LD/breadcrumb/product-name field
    legitimately repeats the brand (which contains "FAU") and must not be
    flagged. Longest-first so a multi-segment brand field is removed whole
    before its own sub-segments would otherwise re-match leftovers. */
function maskBrand(text, brandField) {
  const parts = [brandField, ...brandField.split('·').map((b) => b.trim())]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  return parts.reduce((acc, part) => acc.split(part).join(''), text);
}

/** Structural JSON-LD check: the company's legal name may appear in exactly
    one place in a supplier page's JSON-LD — `parentOrganization.name` — and
    that `parentOrganization` object must carry no contact-style fields
    (phone/email/address/contactPoint). Any other occurrence (as the primary
    Organization name/description, inside a Product, etc.) is a violation.
    Path-aware on purpose — review T-20261201-106 round 1 flagged the earlier
    blind-substring prototype for wrongly treating the *allowed*
    `parentOrganization.name` mention as a failure. */
export function checkJsonLdDisclosure(jsonLdBlocks, { brandField, companyName }) {
  const forms = companyForms(brandField, companyName);
  if (!forms.length) return [];
  const problems = [];
  const CONTACT_KEYS = ['telephone', 'email', 'address', 'contactPoint', 'url', 'sameAs'];

  const walk = (node, path) => {
    if (node == null) return;
    if (Array.isArray(node)) { node.forEach((v, i) => walk(v, `${path}[${i}]`)); return; }
    if (typeof node === 'object') {
      const isParentOrg = /\.parentOrganization$/.test(path) || path.endsWith('parentOrganization');
      if (isParentOrg) {
        for (const k of CONTACT_KEYS) {
          if (node[k] !== undefined) problems.push(`${path}.${k}: parentOrganization carries a contact field, not just a name`);
        }
      }
      for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`);
      return;
    }
    if (typeof node === 'string') {
      const isAllowedSpot = /\.parentOrganization\.name$/.test(path);
      if (!isAllowedSpot) {
        const masked = maskBrand(node, brandField);
        for (const form of forms) {
          if (masked.includes(form)) problems.push(`${path}: contains company name "${form}" outside parentOrganization.name`);
        }
      }
    }
  };
  jsonLdBlocks.forEach((block, i) => walk(block, `[${i}]`));
  return problems;
}

/** Content-level check: title/meta description/OG description/visible text
    before the brand-owner footnote never names the legal company. */
export function checkContentDisclosure(html, { brandField, companyName, noteClass }) {
  const forms = companyForms(brandField, companyName);
  if (!forms.length) return [];
  const problems = [];
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
  const ogMatch = html.match(/<meta property="og:description" content="([^"]*)"/);
  const noteIdx = html.indexOf(noteClass);
  const footerIdx = html.indexOf('<footer');
  const beforeFootnote = noteIdx === -1 ? html.slice(0, footerIdx === -1 ? html.length : footerIdx) : html.slice(0, noteIdx);
  const visibleBefore = maskBrand(stripNonVisibleText(beforeFootnote).replace(/<[^>]+>/g, ' '), brandField);
  const title = titleMatch ? maskBrand(titleMatch[1], brandField) : null;
  const desc = descMatch ? maskBrand(descMatch[1], brandField) : null;
  const og = ogMatch ? maskBrand(ogMatch[1], brandField) : null;
  for (const form of forms) {
    if (title && title.includes(form)) problems.push(`title contains company name "${form}"`);
    if (desc && desc.includes(form)) problems.push(`meta description contains company name "${form}"`);
    if (og && og.includes(form)) problems.push(`og:description contains company name "${form}"`);
    if (visibleBefore.includes(form)) problems.push(`visible text above the footnote contains company name "${form}"`);
  }
  return problems;
}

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
    h1 and title show the brand field (one brand, or several joined by "·"
    for a multi-brand company — never the legal entity), the legacy
    "role — legal name" line next to it is gone, the footnote appears
    exactly when the rule requires it, it sits after the page's main
    content and before the site footer, and the company name does not
    appear above it. Both fatal — T-20261201-106 migrated title/meta/body
    text for all 45 brand-differs-from-company profiles across 14
    languages, so there is nothing left to defer. */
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
  if (!titleMatch) problems.push('title not found');
  else if (!brands.some((b) => titleMatch[1].toLowerCase().includes(b.toLowerCase()))) {
    problems.push(`title "${titleMatch[1].trim()}" does not contain the brand field "${brandField}"`);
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
    // Mask out the brand first: a multi-brand field (e.g. "ACFIT · V-SANG
    // BETA-G") can have one segment literally equal the company name — that
    // segment's legitimate appearance in h1 is not a disclosure leak.
    const beforeNote = maskBrand(visible.slice(0, noteIdx), brandField);
    if (beforeNote.includes(companyName)) {
      problems.push(`company name "${companyName}" appears above the footnote`);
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
  // legal name leaking above the footnote, must both be caught — and stay
  // quiet on clean fixtures.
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

  // Negative control for the JSON-LD path-aware check: company name as the
  // primary Organization name must be caught, but the same name sitting
  // only in parentOrganization.name (with no contact fields) must not be.
  const goodJsonLd = [{ '@type': 'Organization', name: 'Brand', parentOrganization: { '@type': 'Organization', name: 'Legal Entity Co' } }];
  if (checkJsonLdDisclosure(goodJsonLd, { brandField: 'Brand', companyName: 'Legal Entity Co' }).length) {
    throw new Error('negative control failed: allowed parentOrganization.name mention was wrongly flagged');
  }
  const badJsonLdPrimary = [{ '@type': 'Organization', name: 'Legal Entity Co' }];
  if (!checkJsonLdDisclosure(badJsonLdPrimary, { brandField: 'Brand', companyName: 'Legal Entity Co' }).length) {
    throw new Error('negative control failed: company name as primary Organization.name was not caught');
  }
  const badJsonLdContact = [{ '@type': 'Organization', name: 'Brand', parentOrganization: { '@type': 'Organization', name: 'Legal Entity Co', email: 'x@example.com' } }];
  if (!checkJsonLdDisclosure(badJsonLdContact, { brandField: 'Brand', companyName: 'Legal Entity Co' }).length) {
    throw new Error('negative control failed: contact field on parentOrganization was not caught');
  }

  // Negative control for the content-level check: a page with a correct h1
  // and footnote must still fail if the company name leaks into title/meta/
  // OG/visible body text above the footnote.
  const badContent = '<html><head><title>Legal Entity Co</title><meta name="description" content="Legal Entity Co"><meta property="og:description" content="Legal Entity Co"></head><body><h1>Brand</h1><section>Legal Entity Co</section><p class="sp-brand-note">Legal Entity Co</p><footer>f</footer></body></html>';
  if (!checkContentDisclosure(badContent, { brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note' }).length) {
    throw new Error('negative control failed: company name in title/meta/OG/body was not caught');
  }
  const goodContent = '<html><head><title>Brand</title><meta name="description" content="Brand"><meta property="og:description" content="Brand"></head><body><h1>Brand</h1><section>Brand</section><p class="sp-brand-note">Legal Entity Co</p><footer>f</footer></body></html>';
  if (checkContentDisclosure(goodContent, { brandField: 'Brand', companyName: 'Legal Entity Co', noteClass: 'sp-brand-note' }).length) {
    throw new Error('negative control failed: clean content was wrongly flagged');
  }

  const fail = [];
  const cosmetics = api.visibleSuppliers.filter((s) => s.category === 'cosmetics');
  let checked = 0;
  for (const s of cosmetics) {
    for (const locale of publicLocaleCodes) {
      // T-20261223-005: снятая языковая версия (supplierHiddenLocales) не
      // отдаёт страницу вовсе — это ожидаемо, не дефект сборки.
      if ((supplierHiddenLocales[s.slug] ?? []).includes(locale)) continue;
      const path = resolve(dist, catalogDistPath(locale, s.slug));
      if (!existsSync(path)) { fail.push(`${s.slug} [${locale}]: dist page missing at ${path}`); continue; }
      const html = readFileSync(path, 'utf8');
      const problems = checkProfileDisclosure(html, {
        brandField: s.brand,
        companyName: s.name,
        noteClass: 'sp-brand-note',
        legacyClasses: ['sp-legal'],
      });
      const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map((m) => { try { return JSON.parse(m[1]); } catch { return null; } })
        .filter(Boolean);
      problems.push(...checkJsonLdDisclosure(jsonLdBlocks, { brandField: s.brand, companyName: s.name }));
      problems.push(...checkContentDisclosure(html, { brandField: s.brand, companyName: s.name, noteClass: 'sp-brand-note' }));
      checked += 1;
      for (const p of problems) fail.push(`${s.slug} [${locale}]: ${p}`);
    }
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

  let pdfCount = 0;
  const docs = resolve(dist, 'docs');
  // HQ 03.12.2026 (R-042): Cloudflare Pages build image has no poppler `pdftotext`,
  // so the PDF text check failed every production build (deploy fdbd1595). The PDFs
  // are committed artifacts: the full check runs locally before push via
  // release-main.mjs (pdftotext present). On Cloudflare only the linked-file check runs.
  const pdftextAvailable = !spawnSync('pdftotext', ['-v'], { encoding: 'utf8' }).error;
  const skipPdfText = !pdftextAvailable && Boolean(process.env.CF_PAGES);
  if (skipPdfText) console.warn('PDF disclosure: pdftotext unavailable on Cloudflare build — text check skipped here (runs locally before push)');
  const files = existsSync(docs) ? readdirSync(docs) : [];
  for (const supplier of api.visibleSuppliers) {
    const linked = new Set(['termsFile', 'priceFile', 'presFile'].flatMap((field) => Object.values(supplier[field] || {})).map((p) => p.split('/').at(-1)));
    for (const name of linked) if (!files.includes(name)) fail.push(`${supplier.slug}: linked PDF missing: ${name}`);
    for (const name of files.filter((f) => f.startsWith(`${supplier.slug}-`) && /-(?:presentation|terms|price|catalog)-[a-z]{2}\.pdf$/.test(f))) {
      const locale = name.match(/-([a-z]{2})\.pdf$/)[1];
      if (!skipPdfText) for (const issue of await checkPdfFile(resolve(docs, name), { brandField: supplier.brand, companyName: supplier.name, locale })) fail.push(`${name}: ${issue}`);
      pdfCount++;
    }
  }
  if (!pdfCount) fail.push('No supplier PDFs checked');
  console.log(`PDF disclosure: ${pdfCount} documents checked`);
  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(`supplier brand disclosure OK: ${checked} cosmetics profile pages checked across ${publicLocaleCodes.length} locales against dist, full content/JSON-LD check on every brand-differs-from-company slug, no exceptions.`);
}

// check-supplier-contact-leak.mjs подключает отсюда stripNonVisibleText; раньше
// при этом вся проверка (включая текст 1770 PDF) выполнялась второй раз внутри
// него при каждой сборке. Пропуск — только для этого одного известного случая:
// при любом другом запуске или сомнении проверка выполняется.
if (basename(process.argv[1] ?? '') !== 'check-supplier-contact-leak.mjs') await main();
