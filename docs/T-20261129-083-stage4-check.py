from pathlib import Path
from html.parser import HTMLParser
import json, subprocess, hashlib, datetime
W=Path('/Users/madelkanov/teranovagroup/teranova-website/.worktrees/T-20261129-083')
class Node:
 def __init__(self,tag='',attrs=()): self.tag=tag; self.a=dict(attrs); self.children=[]; self.text=''
 def all(self):
  yield self
  for c in self.children: yield from c.all()
 def txt(self): return self.text+''.join(c.txt() for c in self.children)
class Parse(HTMLParser):
 def __init__(self,s):
  super().__init__(convert_charrefs=True); self.root=Node(); self.stack=[self.root]; self.feed(s)
 def handle_starttag(self,t,a):
  n=Node(t,a); self.stack[-1].children.append(n)
  if t not in ['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']: self.stack.append(n)
 def handle_endtag(self,t):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i].tag==t: self.stack=self.stack[:i]; break
 def handle_data(self,s): self.stack[-1].text+=s
langs='ru en ko zh ja it de fr tr es pt he hi ar'.split()
base='0690005e'
def old(p): return json.loads(subprocess.check_output(['git','show',base+':'+p],cwd=W))
def load(p): return json.loads((W/p).read_text())
prefix='src/data/suppliers-i18n/feelody.'
cat=load(prefix+'catalog.json'); lines=load(prefix+'lines.json')
expected={x['name']:x['certs'] for g in cat for x in g['items']}
checks=[]
for suffix in ['catalog','lines']:
 p=prefix+suffix+'.json'; a=load(p); b=old(p)
 for g in a:
  for x in g['items']: x['certs']=[v for v in x['certs'] if v!='MoCRA']
 for g in b:
  for x in g['items']: x['certs']=[v for v in x['certs'] if v!='MoCRA']
 assert a==b, suffix+' unrelated fields changed'
checks.append('catalog and lines baseline: only MoCRA changes')
rows=[]
for lang in langs:
 data=load(prefix+lang+'.json'); baseline=old(prefix+lang+'.json'); note=data['ui'].pop('certs_note'); baseline['ui'].pop('certs_note',None); assert data==baseline,lang+' unrelated fields'
 path=('' if lang=='ru' else lang+'/')+'catalog/feelody/'
 html=(W/'dist'/path/'index.html').read_text(); nodes=list(Parse(html).root.all())
 assert next(n.a['lang'] for n in nodes if n.tag=='html')==('pt-BR' if lang=='pt' else lang)
 links=[n.a for n in nodes if n.tag=='link']
 assert [x['href'] for x in links if x.get('rel')=='canonical']==['https://teranovagroup.com/'+path]
 alts={x['hreflang']:x['href'] for x in links if 'hreflang' in x}
 for other in langs:
  key=other
  assert alts[key]=='https://teranovagroup.com/'+('' if other=='ru' else other+'/')+'catalog/feelody/'
 assert len(alts)==15 and alts['x-default']=='https://teranovagroup.com/catalog/feelody/'
 notes=[n for n in nodes if 'sp-certs__note' in n.a.get('class','').split()]; assert len(notes)==1 and ' '.join(notes[0].txt().split())==' '.join(note.split())
 prods=[n for n in nodes if 'sp-prod' in n.a.get('class','').split()]; assert len(prods)==5
 for p in prods:
  name=p.a['data-name']; cert=next(n for n in p.all() if 'sp-prod__certs' in n.a.get('class','').split())
  assert [n.txt() for n in cert.children]==expected[name],(lang,name)
 rows.append({'lang':lang,'path':path,'sha256':hashlib.sha256(html.encode()).hexdigest(),'products':5,'MoCRA_products':4,'note_exact':True,'canonical_and_15_alternates':True,'other_locale_fields_unchanged':True})
report={'task':'T-20261129-083','observed_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'baseline':base,'checks':checks,'profiles':rows,'build':'PASS 4694 pages; prebuild guards and home-locale PASS','layout':{'status':'NOT CHECKED','widths':[390,768,1280],'reason':'Chrome about:blank exits 134 before document load; no browser tool or running local CDP endpoint available'},'general_parity':'previous checker reports 985 errors/28 warnings; not asserted PASS','publication':'not performed'}
out=W/'docs/T-20261129-083-stage4-static-checks.json'
b=json.dumps(report,ensure_ascii=False,indent=2).encode(); tmp=out.with_suffix('.json.tmp'); tmp.write_bytes(b); tmp.replace(out); assert out.read_bytes()==b
print(json.dumps({'profiles':len(rows),'product_cards':len(rows)*5,'sha256':hashlib.sha256(b).hexdigest(),'artifact':str(out)},ensure_ascii=False))
