import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkPdfFile, pdfOwnerNote } from './supplier-pdf-disclosure.mjs';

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
    const result = spawnSync('python3', ['-c', 'import fitz,json,sys; d=fitz.open(); [(d.new_page().insert_text((40,40),s,fontsize=10)) for s in json.loads(sys.argv[2])]; d.save(sys.argv[1])', file, JSON.stringify(pages)], {encoding:'utf8'});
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
} finally { rmSync(dir, {recursive:true, force:true}); }
