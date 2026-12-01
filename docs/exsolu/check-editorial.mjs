// T-20261201-076: source/data and built-page checks for the public EXSOLU scope.
// This checks integrity and routing; linguistic/source review is recorded separately.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { pageLocaleCodes, localizedPath, publicLocaleCodes } from '../../src/i18n/locale-policy.mjs';

const out = await build({
  stdin: { contents: "export {exsoluContent} from './src/data/exsolu'; export {exsoluPosts} from './src/data/blog-exsolu';", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, write: false, platform: 'node', format: 'esm',
});
const { exsoluContent, exsoluPosts } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const removedNames = /\b(?:PCL|dPLLA|DAEMU|YURI|BOOST SOLUTION|HYDRO-WHITE|EXO-PLUS|EXOBENE-[SH]|SOSU|SAMSHIN|NOPA|DANGUN-(?:S|SS|SM)|NAD\+ AIR SHOT)\b/i;
const forbidden = /[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b(?:MOQ|WhatsApp|guarantee\w*|patented)\b|гарант\w*|Пусан|Busan|부산(?!물)|釜山|\b(?:USD|KRW)\s*\d/i;
const textOf = c => [c.title, c.excerpt, c.seoTitle, c.seoDesc, ...c.sections.flatMap(s => [s.h, ...s.p])].join('\n');
function validatePost(post) {
  assert.deepEqual(Object.keys(post.i18n).sort(), [...publicLocaleCodes].sort(), post.slug + ': 14 full locales');
  for (const lang of publicLocaleCodes) {
    const c = post.i18n[lang];
    for (const key of ['title', 'excerpt', 'seoTitle', 'seoDesc']) assert.ok(c[key]?.trim(), `${lang}/${post.slug}/${key}`);
    assert.equal(c.sections.length, 4, `${lang}/${post.slug}: four substantive sections`);
    for (const s of c.sections) {
      assert.ok(s.h?.trim() && s.p.length > 0 && s.p.every(p => p.trim().length > 40), `${lang}/${post.slug}: empty section`);
    }
    const text = textOf(c);
    assert.ok(!forbidden.test(text), `${lang}/${post.slug}: confidential/banned wording`);
    assert.ok(!removedNames.test(text), `${lang}/${post.slug}: removed professional product`);
    if (lang !== 'en') for (const s of c.sections) for (const p of s.p)
      assert.ok(!post.i18n.en.sections.some(es => es.p.includes(p)), `${lang}/${post.slug}: English paragraph fallback`);
    if (lang !== 'ru') assert.ok(!/[А-Яа-яЁё]/.test(text), `${lang}/${post.slug}: Russian fallback`);
    assert.deepEqual([...pageLocaleCodes('/blog/' + post.slug)].sort(), [...publicLocaleCodes].sort());
  }
}
assert.equal(exsoluPosts.length, 3);
assert.deepEqual(pageLocaleCodes('/blog/other-supplier-example'), publicLocaleCodes);
assert.ok(!pageLocaleCodes('/blog/exsolu-untranslated-future-article').includes('he'));
assert.ok(!pageLocaleCodes('/blog/exsolu-untranslated-future-article').includes('hi'));
for (const post of exsoluPosts) validatePost(post);
// Missing translations and accidental restoration of the removed range must fail.
for (const mutation of [
  p => { delete p.i18n.he; },
  p => { p.i18n.en.sections[0].p[0] += ' BOOST SOLUTION'; },
  p => { p.i18n.he.sections[0].p[0] = p.i18n.en.sections[0].p[0]; },
]) {
  const bad = structuredClone(exsoluPosts[0]); mutation(bad);
  assert.throws(() => validatePost(bad));
}
const expectedPacks = [[5, 4], [30], [30], [10], [30]];
for (const lang of publicLocaleCodes) {
  const c = exsoluContent(lang);
  assert.deepEqual(c.skincareProducts.map(p => p.id), ['s0', 's1', 's2', 's3', 's4']);
  for (const [i, p] of c.skincareProducts.entries()) {
    assert.deepEqual(p.pack.match(/\d+/g).map(Number), expectedPacks[i], `${lang}/${p.id}: pack`);
    assert.ok(p.name && p.ingredients && p.description);
    assert.ok(!forbidden.test([p.name, p.ingredients, p.description].join(' ')), `${lang}/${p.id}: public copy`);
  }
}
const results = [];
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
for (const post of exsoluPosts) for (const lang of publicLocaleCodes) {
  const route = localizedPath('/blog/' + post.slug, lang);
  const html = readFileSync('dist' + route + 'index.html', 'utf8');
  const decoded = html.replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  for (const text of [post.i18n[lang].title, post.i18n[lang].excerpt, ...post.i18n[lang].sections.flatMap(s => [s.h, ...s.p])])
    assert.ok(decoded.includes(text), route + ': localized content missing from rendered page');
  const url = 'https://teranovagroup.com' + route;
  assert.ok(html.includes(`rel="canonical" href="${url}"`), route + ': canonical');
  assert.ok(sitemap.includes(url), route + ': sitemap');
  const alternates = [...html.matchAll(/hreflang="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...new Set(alternates)].sort(), [...publicLocaleCodes, 'x-default'].sort(), route + ': alternates');
  assert.ok(new RegExp(`<html[^>]+lang="${lang === 'pt' ? 'pt-BR' : lang}"`).test(html), route + ': html lang');
  if (['he', 'ar'].includes(lang)) assert.ok(/<html[^>]+dir="rtl"/.test(html), route + ': RTL');
  assert.equal((html.match(/class="bp__sec"/g) || []).length, post.i18n[lang].sections.length);
  results.push({route, sections: post.i18n[lang].sections.length});
}
console.log(JSON.stringify({status: 'PASS', localizedArticles: results.length, productRecords: 70, negativeControls: 3, pages: results}, null, 2));
