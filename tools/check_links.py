import os,re,html,collections,sys
S='public'; pages=[os.path.join(d,f) for d,_,fs in os.walk(S) for f in fs if f.endswith('.html')]
red={l.split()[0]:l.split()[1] for l in open(S+'/_redirects')}
ex=lambda p:os.path.isfile(S+p) if not p.endswith('/') else os.path.isfile(S+p+'index.html')
bad=collections.defaultdict(set);old=collections.defaultdict(set);n=0;W=collections.defaultdict(set)
for f in pages:
    p='/'+os.path.relpath(f,S).replace('index.html',''); t=open(f).read()
    body=re.sub(r'<script[\s\S]*?</script>','',t)
    for a,v in re.findall(r'\b(href|src|poster)="([^"]*)"',body):
        v=html.unescape(v); n+=1
        if v.startswith(('tel:','sms:','mailto:','data:')): continue
        if v.startswith('http'):
            if 'superioroneroofing.com' in v and 'rel="canonical"' not in body[max(0,body.find(v)-60):body.find(v)] : old[v].add(p)
            if 'workers.dev' in v: bad[v].add(p)
            continue
        if v.startswith('#'):
            if v!='#' and f'id="{v[1:]}"' not in t: bad[v].add(p)
            continue
        if not v: bad['(empty)'].add(p);continue
        q,_,an=v.partition('#'); q=q.split('?')[0]
        if not q.startswith('/'): q=os.path.normpath(os.path.join(p if p.endswith('/') else '/',q))
        if not ex(q): bad[v].add(p)
        elif q in red: bad['redirected '+v].add(p)
        elif an and q=='/' and f'id="{an}"' not in open(S+'/index.html').read(): bad[v].add(p)
    for k in ['static-media','wp-content','__CONFIG','tve_','undefined','project manager','financ','490-3138','209-9092','4903138','BLOG_ORIGIN','workers.dev']:
        if re.search(k,re.sub(r'<style[\s\S]*?</style>','',body),re.I) and not (p.startswith('/blog/') and k=='financ'): W[k].add(p)
    if len(re.findall(r'<h1\b',body))!=1: W['h1 count'].add(p)
    if 'name="description"' not in t: W['nodesc'].add(p)
print(len(pages),'pages',n,'refs'); print('BAD',{k:(len(v),list(v)[:3]) for k,v in bad.items()})
print('OLD',{k:len(v) for k,v in old.items() if 'canonical' not in k and not k.endswith(tuple(['/']))} , 'og/canonical ok')
for k,v in W.items(): print(k,len(v),sorted(v)[:12])
rd={v.split('?')[0] for v in red.values()}; print('redirect targets missing',[x for x in rd if not ex(x)])
