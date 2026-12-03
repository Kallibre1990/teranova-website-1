// R-087 (Антон, 01.12.2026): наверху и в карточках покупатель видит только
// бренд; кому он принадлежит — одна мелкая сноска в самом конце страницы
// профиля. Постбилд-проверка читает реальный dist, а не логику сортировки
// (ту проверяет check-supplier-brand-order.mjs).
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { publicLocaleCodes } from '../src/i18n/locale-policy.mjs';

const dist = resolve(process.argv[2] ?? 'dist');

export function catalogDistPath(locale, slug) {
  return locale === 'ru' ? `catalog/${slug}/index.html` : `${locale}/catalog/${slug}/index.html`;
}

/* T-20261201-106 (R-087, round 2): content-level remediation (title/meta/OG/
   visible text before the footnote never naming the legal company) is a
   ~2400-edit sweep across 46 slugs × 14 languages, done slug-by-slug across
   several passes — not something that can land atomically. MIGRATED_SLUGS is
   the ratchet: slugs already fully rewritten get the strict content check
   below; everything else keeps the pre-existing h1/footnote structural check
   so the build stays green while the remaining slugs are migrated. Grows
   only as a slug's content is actually fixed and verified — never shrinks. */
export const MIGRATED_SLUGS = new Set([
  'abelty', 'kift', 'plu', 'oanic', 'doobom',
  'skinroom', 'hanscos', 'missmore', 'aberede', 'aoi', 'loobee', 'dongdonggurimoo', 'chaewun',
  'ck-regeon', 'rnh-bio', 'slow-lounge', 'fau', 'cubecap', 'cayclly',
  'dreamcos', 'sante', 'desert-free', 'dr-papirub', 'wati-for-skin', 'cheon365',
  'biopt', 'pineworld', 'sioris',
]);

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

/** Content-level check (title/meta description/OG description/visible text
    before the brand-owner footnote never names the legal company) — scoped
    to `MIGRATED_SLUGS`, see the comment on that constant. */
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

/** Structural check on one rendered profile/hub page: h1 shows exactly the
    brand field (one brand, or several joined by "·" for a multi-brand
    company — never the legal entity), the legacy "role — legal name" line
    next to it is gone, the footnote appears exactly when the rule requires
    it, and it sits after the page's main content and before the site
    footer. */
export function checkProfileDisclosure(html, { brandField, companyName, noteClass, legacyClasses }) {
  const problems = [];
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
      const path = resolve(dist, catalogDistPath(locale, s.slug));
      if (!existsSync(path)) { fail.push(`${s.slug} [${locale}]: dist page missing at ${path}`); continue; }
      const html = readFileSync(path, 'utf8');
      const problems = checkProfileDisclosure(html, {
        brandField: s.brand,
        companyName: s.name,
        noteClass: 'sp-brand-note',
        legacyClasses: ['sp-legal'],
      });
      // Both checks below are gated to MIGRATED_SLUGS: the JSON-LD
      // `Organization.description` field is built from `descriptor` +
      // `about[0]` (see supplierJsonLd() in src/data/jsonld.ts), so it still
      // names the company for every slug whose content isn't rewritten yet
      // — that's the same outstanding content debt, not a separate
      // structural bug, and enforcing it before the content fix lands would
      // just turn the whole build red.
      if (MIGRATED_SLUGS.has(s.slug)) {
        const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
          .map((m) => { try { return JSON.parse(m[1]); } catch { return null; } })
          .filter(Boolean);
        problems.push(...checkJsonLdDisclosure(jsonLdBlocks, { brandField: s.brand, companyName: s.name }));
        problems.push(...checkContentDisclosure(html, { brandField: s.brand, companyName: s.name, noteClass: 'sp-brand-note' }));
      }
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

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(`supplier brand disclosure OK: ${checked} cosmetics profile pages checked across ${publicLocaleCodes.length} locales against dist (${MIGRATED_SLUGS.size} slugs under the full content check: ${[...MIGRATED_SLUGS].join(', ')}).`);
}

await main();
