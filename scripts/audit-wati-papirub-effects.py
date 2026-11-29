"""Read-only SKU claim audit against the admitted T-100 source manifest."""
import copy
import hashlib
import json
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parents[1]
source = pathlib.Path(sys.argv[1])
manifest = json.loads(source.read_text())
products = {p['id']: p for p in manifest['products']}
langs = 'ru en ko zh ja it de fr tr es pt he hi ar'.split()
rows = []


def audit(item):
    p = products[item['manifestId']]
    admitted = list(dict.fromkeys(v.casefold() for v in p['properties']))
    assert [v.casefold() for v in item.get('actives', [])] == admitted, item['name']
    assert not item.get('price') and not item.get('moq'), item['name']
    assert 'Retinol Niacinamide Serum' not in item['name']
    assert (root / 'public' / item['img'].lstrip('/')).is_file()
    if p['properties']:
        assert p['properties_attribution'] == 'Supplier presentation'
        for lang in langs:
            values = item['actives'] if lang == 'en' else item['activesI18n'][lang]
            assert len(values) == len(admitted) and all(values), (item['name'], lang)
    else:
        assert 'gap-4' in p['explicit_gaps']
    return {'id': p['id'], 'name': item['name'], 'effects': p['properties'],
            'source_status': 'stated' if p['properties'] else 'not_stated',
            'source': p['source'], 'gaps': p['explicit_gaps']}


items = []
for slug in ['wati-for-skin', 'dr-papirub']:
    groups = json.loads((root / f'src/data/suppliers-i18n/{slug}.catalog.json').read_text())
    for group in groups:
        for item in group['items']:
            items.append(item)
            rows.append({'slug': slug, **audit(item)})
assert len(rows) == 139 and len({r['id'] for r in rows}) == 139
assert sum(r['source_status'] == 'stated' for r in rows) == 81
assert len({tuple(r['effects']) for r in rows}) > 1
bad = copy.deepcopy(items[0])
bad['actives'] = ['Unsupported invented effect']
try:
    audit(bad)
except AssertionError:
    negative = 'PASS: unsupported effect rejected'
else:
    raise AssertionError('Negative control did not fail')
print(json.dumps({'source': str(source), 'source_sha256': hashlib.sha256(source.read_bytes()).hexdigest(),
                  'count': len(rows), 'stated': 81, 'not_stated': 58,
                  'locales': langs, 'negative_control': negative, 'rows': rows}, ensure_ascii=False, indent=2))
