// R-086/R-087 (T-20261201-079, T-20261201-080): the only contact on a
// supplier profile is Teranova. This build check scans the built dist
// pages, the supplier source data, the blog articles AND the published
// supplier PDFs (public/docs/*.pdf) for a leaked email, phone or the
// brand's/company's own domain or social handle, and for a profile that
// has no brand at all (R-087 needs a brand to show in h1/title/the catalog
// card — there is nothing to disclose a footnote about without one).
//
// PDF text is extracted with the pure-JS `pdf-parse` package, not a system
// `pdftotext` binary (T-20261201-080 round 3: the earlier pdftotext-based
// version passed locally but broke every Cloudflare Pages build, since
// poppler-utils isn't installed there and the check could not fall back —
// a mandatory check that only runs on one machine is not actually
// mandatory). pdf-parse has no native/binary dependency, so it runs the
// same way in any Node 22 environment, including the Cloudflare build
// container. The pre-extracted-text-dir override (arg 3) is kept for the
// rare case a PDF truly can't be parsed by it.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { build } from 'esbuild';
import pdfParse from 'pdf-parse';
import { cachedPdfText } from './pdf-text-cache.mjs';
import { stripNonVisibleText } from './check-supplier-brand-disclosure.mjs';

const dist = resolve(process.argv[2] ?? 'dist');
const pdfTextDir = process.argv[3] ? resolve(process.argv[3]) : null;
const PDF_DIR = resolve('public/docs');
// Имя и версия извлекателя — часть ключа кэша текста PDF (scripts/pdf-text-cache.mjs).
const PDF_PARSE_ID = `pdf-parse-${JSON.parse(readFileSync(resolve('node_modules/pdf-parse/package.json'), 'utf8')).version}`;

const TERANOVA_DOMAIN = 'teranovagroup.com';
// Real-world mail providers (gmail.com and friends) are NOT placeholders —
// a leaked supplier gmail address is a real leak. The only domains that are
// never a real channel are the ones nobody actually emails: the .example
// TLD and the generic form-field placeholders below (T-20261201-080 review:
// gmail.com was wrongly in this set and hid a real sales@gmail.com leak —
// it only ever appeared inside /* ... */ provenance comments in
// suppliers.ts, already removed by stripJsComments() before this runs).
const PLACEHOLDER_EMAIL_DOMAINS = new Set(['example.com', 'example.org', 'email.com', 'company.com']);
// Research-publisher and independent-press domains cited in profile content
// (studies, third-party media coverage — not a supplier's own site/social
// channel) — a separate, explicit allowlist so a real supplier domain can
// never hide behind "it looks like a citation".
const CITATION_DOMAINS = new Set(['pubmed.ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov', 'ncbi.nlm.nih.gov', 'mdpi.com', 'wiley.com', 'doi.org', 'theravenreports.com', 'thepowernews.co.kr']);
// Standard XML/markup namespace URIs that every page's inline SVG carries
// (xmlns="http://www.w3.org/2000/svg") — a protocol identifier, not a
// contact channel. Discovered by T-20261201-080 review round 2's broader,
// non-href-only URL scan: the old href="..."-only regex never saw these.
const NAMESPACE_DOMAINS = new Set(['www.w3.org', 'w3.org']);
const TERANOVA_PHONE_DIGITS = '+82-10-2286-0969'.replace(/\D/g, '');
// Demo category cards are fictional placeholders (src/data/demoSuppliers.ts),
// always phone `+82 (00) 0000-XXXX` — the all-zero area/exchange marks them.
const isDemoPhone = (digits) => digits.includes('820000') || digits.includes('00000');

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
// Any http(s) URL, not just one inside href="...": a bare link in plain
// text, in a JSON string value, or in extracted PDF text is just as much a
// leak as one in an <a href> (T-20261201-080 review — the old href-only
// regex missed exactly these three shapes).
const URL_RE = /https?:\/\/([^\s"'<>,;)\]]+)/gi;
const HANDLE_RE = /@[A-Za-z0-9_][A-Za-z0-9_.]{1,30}\b/g;
const PHONE_RE = /\+\d{1,3}[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}\b/g;

function emailDomain(email) {
  return email.slice(email.indexOf('@') + 1).toLowerCase();
}
function isAllowedEmail(email) {
  const domain = emailDomain(email);
  // Exact match or a subdomain of it ONLY — "evil-teranovagroup.com" must
  // not pass just because the string ends with "teranovagroup.com"
  // (T-20261201-080 review: the old `domain.endsWith(TERANOVA_DOMAIN)`
  // branch allowed exactly that).
  if (domain === TERANOVA_DOMAIN || domain.endsWith('.' + TERANOVA_DOMAIN)) return true;
  if (PLACEHOLDER_EMAIL_DOMAINS.has(domain) || domain.endsWith('.example')) return true;
  return false;
}
function isAllowedHrefDomain(host) {
  const domain = host.replace(/^www\./i, '').toLowerCase();
  if (domain === TERANOVA_DOMAIN || domain.endsWith('.' + TERANOVA_DOMAIN)) return true;
  if (NAMESPACE_DOMAINS.has(domain)) return true;
  for (const d of CITATION_DOMAINS) {
    if (domain === d || domain.endsWith('.' + d)) return true;
  }
  return false;
}
/** Strip JS/TS comments before scanning source files — a provenance note
    like "fixed per sales@factory.com's email" in a code comment is not a
    rendered contact channel (T-20261201-079 hit exactly this by hand in
    blog-feelody.ts; this makes the check itself immune to it). */
function stripJsComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

/** Scan one text blob for forbidden contact channels. Returns a list of
    short, labelled findings (empty = clean). */
export function findContactLeaks(text) {
  const found = [];
  const emails = text.match(EMAIL_RE) ?? [];
  for (const email of emails) {
    if (!isAllowedEmail(email)) found.push(`email ${email}`);
  }
  const textWithoutEmails = text.replace(EMAIL_RE, ' ');
  const handles = textWithoutEmails.match(HANDLE_RE) ?? [];
  for (const handle of handles) found.push(`social handle ${handle}`);

  let urlMatch;
  const urlRe = new RegExp(URL_RE);
  while ((urlMatch = urlRe.exec(text))) {
    const host = urlMatch[1].split(/[/?#]/)[0];
    if (!isAllowedHrefDomain(host)) found.push(`link to ${host}`);
  }

  const phones = text.match(PHONE_RE) ?? [];
  for (const phone of phones) {
    const digits = phone.replace(/\D/g, '');
    if (digits === TERANOVA_PHONE_DIGITS || isDemoPhone(digits)) continue;
    found.push(`phone ${phone}`);
  }
  return found;
}

/** Read the real PDF corpus as text, mandatorily. Returns a list of
    { file, text }. Throws (never returns empty-and-silent) if the corpus
    can't be read, so a missing extractor or an empty docs folder can never
    masquerade as "clean" (T-20261201-080 review round 2). */
async function extractPdfTexts() {
  if (pdfTextDir) {
    const texts = walk(pdfTextDir, ['.txt']);
    if (!texts.length) {
      throw new Error(`pre-extracted PDF text dir ${pdfTextDir} has no .txt files — refusing to pass a check with an empty PDF corpus`);
    }
    return texts.map((file) => ({ file, text: readFileSync(file, 'utf8') }));
  }
  if (!existsSync(PDF_DIR)) {
    throw new Error(`${PDF_DIR} does not exist — expected the supplier PDF corpus; refusing to pass a check with nothing checked`);
  }
  const pdfFiles = walk(PDF_DIR, ['.pdf']);
  if (!pdfFiles.length) {
    throw new Error(`no PDFs found under ${PDF_DIR} — expected the supplier PDF corpus; refusing to pass a check with nothing checked`);
  }
  const out = [];
  for (const file of pdfFiles) {
    let text;
    try {
      const raw = await cachedPdfText(file, PDF_PARSE_ID, async (bytes) => (await pdfParse(bytes)).text);
      // pdf-parse (pdfjs-dist) occasionally renders the "." in our own
      // "teranovagroup.com" footer/credit line as a plain space depending
      // on the font run (confirmed: poppler's pdftotext never does this,
      // the same string elsewhere in the same PDF keeps its dot). That
      // turns our own domain into a bogus "@teranovagroup" handle/leak
      // finding. Restore the dot for this one known, our-own-domain-only
      // artifact — it can never be used to hide a real supplier leak,
      // since it only ever reconstructs OUR domain, never a supplier's.
      text = raw.replace(/teranovagroup\s+(com)\b/gi, 'teranovagroup.$1');
    } catch (err) {
      throw new Error(`pdf-parse failed on ${file} — this mandatory PDF leak check could not read it, or pass a pre-extracted text dir as arg 3: ${err.message}`);
    }
    out.push({ file, text });
  }
  return out;
}

function walk(dir, exts) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full, exts));
    else if (exts.includes(extname(entry))) out.push(full);
  }
  return out;
}

async function loadSuppliers() {
  const bundle = await build({
    stdin: {
      contents: `export { visibleSuppliers } from './src/data/suppliers';`,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
  });
  const api = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
  return api.visibleSuppliers;
}

function runNegativeControls() {
  if (!findContactLeaks('reach the factory at sales@acme-brand.co').some((f) => f.includes('email'))) {
    throw new Error('negative control failed: a plain supplier email was not caught');
  }
  if (findContactLeaks('press office: info@teranovagroup.com').length) {
    throw new Error('negative control failed: a Teranova email was wrongly flagged');
  }
  if (findContactLeaks('demo listing: demo@acme-brand.example').length) {
    throw new Error('negative control failed: a demo placeholder email was wrongly flagged');
  }
  if (!findContactLeaks('follow us @acme_official for updates').some((f) => f.includes('handle'))) {
    throw new Error('negative control failed: a social handle was not caught');
  }
  if (!findContactLeaks('<a href="https://acme-brand.com/shop">shop</a>').some((f) => f.includes('link to'))) {
    throw new Error('negative control failed: a supplier domain link was not caught');
  }
  if (findContactLeaks('<a href="https://teranovagroup.com/en">home</a>').length) {
    throw new Error('negative control failed: a Teranova link was wrongly flagged');
  }
  if (findContactLeaks('see the study on https://pubmed.ncbi.nlm.nih.gov/12345').length) {
    throw new Error('negative control failed: a whitelisted citation link was wrongly flagged');
  }
  if (!findContactLeaks('call the factory at +82-2-555-1234').some((f) => f.includes('phone'))) {
    throw new Error('negative control failed: a supplier phone was not caught');
  }
  if (findContactLeaks('contact Teranova at +82-10-2286-0969').length) {
    throw new Error('negative control failed: the Teranova phone was wrongly flagged');
  }
  if (findContactLeaks('demo card phone +82 (00) 0000-1011').length) {
    throw new Error('negative control failed: a demo placeholder phone was wrongly flagged');
  }
  if (findContactLeaks('see the review on https://isevjournals.onlinelibrary.wiley.com/doi/x').length) {
    throw new Error('negative control failed: a citation subdomain was wrongly flagged');
  }
  if (findContactLeaks(stripJsComments('/* fixed per sales@factory.com\'s note */ const x = 1;')).length) {
    throw new Error('negative control failed: an email inside a code comment was not stripped');
  }
  // T-20261201-080 review round 2: a real mail provider (gmail.com) is a
  // leak, not a placeholder; a domain that merely ends with the Teranova
  // domain as a substring ("evil-teranovagroup.com") must not be let
  // through; a bare URL with no href= wrapper (plain text or JSON string
  // value) must be caught too.
  if (!findContactLeaks('reach the factory at sales@gmail.com').some((f) => f.includes('email'))) {
    throw new Error('negative control failed: a plain gmail.com supplier email was not caught');
  }
  if (!findContactLeaks('reach the factory at sales@evil-teranovagroup.com').some((f) => f.includes('email'))) {
    throw new Error('negative control failed: a look-alike Teranova domain email was not caught');
  }
  if (!findContactLeaks('shop at https://acme-brand.com/shop for more').some((f) => f.includes('link to'))) {
    throw new Error('negative control failed: a bare URL with no href= wrapper was not caught');
  }
  if (!findContactLeaks('{"website":"https://acme-brand.com/shop"}').some((f) => f.includes('link to'))) {
    throw new Error('negative control failed: a URL inside a JSON string value was not caught');
  }
  if (findContactLeaks('<svg xmlns="http://www.w3.org/2000/svg"></svg>').length) {
    throw new Error('negative control failed: the standard SVG xmlns namespace URI was wrongly flagged as a link');
  }
}

async function main() {
  runNegativeControls();

  const suppliers = await loadSuppliers();
  const fail = [];

  const noBrand = suppliers.filter((s) => !s.brand || !s.brand.trim());
  for (const s of noBrand) fail.push(`${s.slug}: profile has no brand`);

  const sourceFiles = [
    'src/data/suppliers.ts',
    ...walk('src/data/suppliers-i18n', ['.json']),
    ...walk('src/data', ['.ts']).filter((f) => /\/blog[-.]/.test(f) || f.endsWith('/blog.ts')),
  ];
  let sourceChecked = 0;
  for (const file of sourceFiles) {
    if (!existsSync(file)) continue;
    sourceChecked += 1;
    const raw = readFileSync(file, 'utf8');
    const text = file.endsWith('.ts') ? stripJsComments(raw) : raw;
    for (const leak of findContactLeaks(text)) fail.push(`${file}: ${leak}`);
  }

  const pages = walk(dist, ['.html']);
  let pagesChecked = 0;
  for (const page of pages) {
    pagesChecked += 1;
    const visible = stripNonVisibleText(readFileSync(page, 'utf8'));
    for (const leak of findContactLeaks(visible)) fail.push(`${page.replace(dist + '/', '')}: ${leak}`);
  }

  const pdfTexts = await extractPdfTexts();
  for (const { file, text } of pdfTexts) {
    for (const leak of findContactLeaks(text)) fail.push(`${file}: ${leak}`);
  }

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(
    `supplier contact leak check OK: ${suppliers.length} profiles (brand present), ` +
    `${sourceChecked} source data files, ${pagesChecked} dist pages, ${pdfTexts.length} PDF texts clean.`
  );
}

await main();
