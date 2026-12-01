// R-086/R-087 (T-20261201-079, T-20261201-080): the only contact on a
// supplier profile is Teranova. This build check scans the built dist
// pages, the supplier source data and the blog articles for a leaked
// email, phone or the brand's/company's own domain or social handle, and
// for a profile that has no brand at all (R-087 needs a brand to show in
// h1/title/the catalog card — there is nothing to disclose a footnote
// about without one).
//
// PDF text is not produced by `npm run build` (gen-supplier-pdfs.mjs needs
// a local Chrome and is run by hand, like scripts/check-desert-free-public.mjs
// already assumes for its own PDF argument) — so PDF scanning here is an
// optional extra: pass a directory of pre-extracted `pdftotext -layout`
// .txt files as the second argument. Without it, dist/data/blog are still
// fully checked; only the PDF corpus is skipped, visibly, not silently.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { build } from 'esbuild';
import { stripNonVisibleText } from './check-supplier-brand-disclosure.mjs';

const dist = resolve(process.argv[2] ?? 'dist');
const pdfTextDir = process.argv[3] ? resolve(process.argv[3]) : null;

const TERANOVA_DOMAIN = 'teranovagroup.com';
const PLACEHOLDER_EMAIL_DOMAINS = new Set(['example.com', 'example.org', 'email.com', 'company.com', 'gmail.com']);
// Research-publisher domains cited by the EXSOLU blog (studies, not a
// supplier's own site/social channel) — a separate, explicit allowlist so a
// real supplier domain can never hide behind "it looks like a citation".
const CITATION_DOMAINS = new Set(['pubmed.ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov', 'ncbi.nlm.nih.gov', 'mdpi.com', 'wiley.com', 'doi.org']);
const TERANOVA_PHONE_DIGITS = '+82-10-2286-0969'.replace(/\D/g, '');
// Demo category cards are fictional placeholders (src/data/demoSuppliers.ts),
// always phone `+82 (00) 0000-XXXX` — the all-zero area/exchange marks them.
const isDemoPhone = (digits) => digits.includes('820000') || digits.includes('00000');

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const HREF_RE = /href="https?:\/\/([^"/?#]+)/gi;
const HANDLE_RE = /@[A-Za-z0-9_][A-Za-z0-9_.]{1,30}\b/g;
const PHONE_RE = /\+\d{1,3}[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}\b/g;

function emailDomain(email) {
  return email.slice(email.indexOf('@') + 1).toLowerCase();
}
function isAllowedEmail(email) {
  const domain = emailDomain(email);
  if (domain === TERANOVA_DOMAIN || domain.endsWith('.' + TERANOVA_DOMAIN) || domain.endsWith(TERANOVA_DOMAIN)) return true;
  if (PLACEHOLDER_EMAIL_DOMAINS.has(domain) || domain.endsWith('.example')) return true;
  return false;
}
function isAllowedHrefDomain(host) {
  const domain = host.replace(/^www\./i, '').toLowerCase();
  if (domain === TERANOVA_DOMAIN || domain.endsWith('.' + TERANOVA_DOMAIN)) return true;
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

  let hrefMatch;
  const hrefRe = new RegExp(HREF_RE);
  while ((hrefMatch = hrefRe.exec(text))) {
    if (!isAllowedHrefDomain(hrefMatch[1])) found.push(`link to ${hrefMatch[1]}`);
  }

  const phones = text.match(PHONE_RE) ?? [];
  for (const phone of phones) {
    const digits = phone.replace(/\D/g, '');
    if (digits === TERANOVA_PHONE_DIGITS || isDemoPhone(digits)) continue;
    found.push(`phone ${phone}`);
  }
  return found;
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

  let pdfChecked = 0;
  if (pdfTextDir) {
    const texts = walk(pdfTextDir, ['.txt']);
    for (const file of texts) {
      pdfChecked += 1;
      const text = readFileSync(file, 'utf8');
      for (const leak of findContactLeaks(text)) fail.push(`${file}: ${leak}`);
    }
  }

  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log(
    `supplier contact leak check OK: ${suppliers.length} profiles (brand present), ` +
    `${sourceChecked} source data files, ${pagesChecked} dist pages` +
    (pdfTextDir ? `, ${pdfChecked} extracted PDF texts` : ' (PDF text not supplied — pass a pdftotext extract dir as arg 2 to include it)') +
    ' clean.'
  );
}

await main();
