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
} finally { rmSync(dir, {recursive:true, force:true}); }
