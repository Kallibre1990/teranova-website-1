"""EXSOLU release checks for the approved five-product range; after build."""
from pathlib import Path
from html.parser import HTMLParser
import json
import re
ROOT = Path(__file__).resolve().parents[2]
LANGS = 'ru en ko ja zh de fr it es pt tr ar he hi'.split()
class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(); self.tags = []; self.feed(html)
    def handle_starttag(self, tag, attrs): self.tags.append((tag, dict(attrs)))
    def cls(self, name): return [a for _, a in self.tags if name in a.get('class', '').split()]
def failures(html, lang, view, sitemap):
    p = Page(html); errors = []
    path = ('' if lang == 'ru' else lang + '/') + 'catalog/exsolu/' + (view + '/' if view else '')
    url = 'https://teranovagroup.com/' + path
    canonical = [a.get('href') for t,a in p.tags if t == 'link' and a.get('rel') == 'canonical']
    if canonical != [url]: errors.append('canonical')
    if url not in sitemap: errors.append('sitemap')
    langs = {a.get('hreflang') for t,a in p.tags if t == 'link' and a.get('rel') == 'alternate'}
    if not set(LANGS + ['x-default']) <= langs: errors.append('hreflang')
    if not any(t == 'html' and a.get('lang','').split('-')[0] == lang for t,a in p.tags): errors.append('html-lang')
    if lang in ['ar','he'] and not any(t == 'html' and a.get('dir') == 'rtl' for t,a in p.tags): errors.append('rtl')
    products = p.cls('product') if view else p.cls('preview')
    if len(products) != 5: errors.append('five-products')
    images = {a.get('src','') for t,a in p.tags if t == 'img'}
    for sku in ['s0','s1','s2','s3','s4']:
        if '/images/exsolu/' + sku + '.png' not in images: errors.append('missing-image:' + sku)
    if re.search(r'/images/exsolu/(?:pcl|dplla|sosu|nad-air-shot|dangun-s|exobene-s)\.png', html): errors.append('removed-range')
    if not view and len(p.cls('article-card')) != 3: errors.append('three-localized-articles')
    if p.cls('photo-pending'): errors.append('placeholder')
    for raw in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S): json.loads(raw)
    return errors
sitemap = ''.join(p.read_text() for p in (ROOT/'dist').glob('sitemap*.xml'))
results=[]
for lang in LANGS:
    for view in ['', 'skincare']:
        path = ('' if lang == 'ru' else lang + '/') + 'catalog/exsolu/' + (view + '/' if view else '')
        html = (ROOT/'dist'/path/'index.html').read_text()
        results.append({'path': path, 'errors': failures(html,lang,view,sitemap)})
# A missing SKU must fail even when the other pictures remain valid.
html=(ROOT/'dist/en/catalog/exsolu/skincare/index.html').read_text()
assert 'five-products' in failures(html.replace('class="product"','class="removed"',1),'en','skincare',sitemap)
print(json.dumps({'pages':results,'negative_control':'missing SKU rejected','release_ready':all(not x['errors'] for x in results)},ensure_ascii=False,indent=2))
raise SystemExit(1 if any(x['errors'] for x in results) else 0)
