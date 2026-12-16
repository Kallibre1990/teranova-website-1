import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkPdfFile, checkPdfText, pdfOwnerNote } from './supplier-pdf-disclosure.mjs';

const PY = process.env.PDF_PYTHON || 'python3';

// Real PDF fixtures, extracted through the same portable extraction path as postbuild.
const dir = mkdtempSync(join(tmpdir(), 'pdf-disclosure-test-'));
const metadata = { brandField: 'Brand', companyName: 'Legal Entity Co., Ltd.', locale: 'en' };
const note = pdfOwnerNote('en', metadata.brandField, metadata.companyName);
const fixtures = [
  ['clean', ['Brand', `Brand\n${note}`], false],
  ['company-above', ['Brand\nLegal Entity Co., Ltd.', note], true],
  ['short-company-above', ['Brand\nLegal Entity', note], true],
  ['missing-note', ['Brand'], true],
  ['wrong-page', [note, 'Brand'], true],
  ['repeated-note', [note, note], true],
  ['company-after', [`Brand\n${note}\nLegal Entity Co., Ltd.`], true],
  ['supplier-contact', [`Brand\nx@example.com\n${note}`], true],
  ['supplier-url', [`Brand\nhttps://brand.example.com\n${note}`], true],
];
try {
  for (const [name, pages, fails] of fixtures) {
    const file = join(dir, `${name}.pdf`);
    const result = spawnSync(PY, ['-c', 'import fitz,json,sys; d=fitz.open(); [(d.new_page().insert_text((40,40),s,fontsize=10)) for s in json.loads(sys.argv[2])]; d.save(sys.argv[1])', file, JSON.stringify(pages)], {encoding:'utf8'});
    assert.equal(result.status, 0, result.stderr);
    const problems = await checkPdfFile(file, metadata);
    assert.equal(problems.length > 0, fails, `${name}: ${problems.join('; ')}`);
    console.log(`${name}: ${fails ? 'rejected' : 'accepted'}`);
  }
  for (const [brand, company] of [['DREAMCOS','DREAMCOS'],['KIFT','KIFT COMPANY'],['AGAFAR','AGAFAR'],['Feelody','Feelody']]) {
    assert.equal(pdfOwnerNote('en', brand, company), null);
  }
  assert.ok(pdfOwnerNote('en','CELLAHEAL','ESTC INTERNATIONAL'));
  assert.ok(pdfOwnerNote('en','AgingTarget (에이징타겟)','AgingTarget Inc.'));
  console.log('PDF disclosure controls passed, including four no-note exceptions');

  // Chrome's print-to-PDF stores this ar paragraph in visual (reordered) glyph order —
  // real output from cellaheal-catalog-ar.pdf, T-20261203-022 — exact substring matching
  // alone reports a correctly placed footnote as missing/leaked; the word-level fallback
  // must still accept it, and must still catch a genuine leak on an earlier page.
  const arMeta = { brandField: 'CELLAHEAL', companyName: 'ESTC INTERNATIONAL', locale: 'ar' };
  const scrambledNote = 'ESTC INTERNATIONAL لشركة مملوكة CELLAHEAL التجارية العلامة.';
  const arClean = checkPdfText(`Product list\x0cBrand footer\n${scrambledNote}`, arMeta);
  assert.equal(arClean.length, 0, `ar clean: ${arClean.join('; ')}`);
  const arLeak = checkPdfText(`Legal: ESTC INTERNATIONAL\x0cBrand footer\n${scrambledNote}`, arMeta);
  assert.ok(arLeak.length > 0, 'ar leak on earlier page should still be caught');
  console.log('bidi-reorder (ar) footnote match: accepted when correct, rejected when leaked');

  // T-20261216-018: VEO Biotech is the one consented exception (written
  // consent on file, suppliers.ts) where the manufacturer is named in the
  // body on purpose — the leak checks must stay off for it, but the
  // footnote itself must still be required and other suppliers must still
  // be caught normally for the same shape of leak.
  const veoMeta = { brandField: 'Helio PDRN', companyName: 'VEO Biotech (为邑生物)', locale: 'en' };
  const veoNote = pdfOwnerNote('en', veoMeta.brandField, veoMeta.companyName);
  const veoBodyNamed = checkPdfText(`VEO Biotech manufactures Helio PDRN.\x0cFooter\n${veoNote}`, veoMeta);
  assert.equal(veoBodyNamed.length, 0, `veo body-disclosed: ${veoBodyNamed.join('; ')}`);
  const veoMissingNote = checkPdfText('VEO Biotech manufactures Helio PDRN.', veoMeta);
  assert.ok(veoMissingNote.length > 0, 'veo missing footnote should still be caught');
  const otherMeta = { brandField: 'Helio PDRN', companyName: 'Other Legal Co., Ltd.', locale: 'en' };
  const otherNote = pdfOwnerNote('en', otherMeta.brandField, otherMeta.companyName);
  const otherBodyNamed = checkPdfText(`Other Legal Co., Ltd. manufactures Helio PDRN.\x0cFooter\n${otherNote}`, otherMeta);
  assert.ok(otherBodyNamed.length > 0, 'unrelated supplier with the same shape of leak must still be caught');
  console.log('veo-biotech body-disclosure exception: scoped to its own company name only');
} finally { rmSync(dir, {recursive:true, force:true}); }
