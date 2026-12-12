import re,os,csv,collections
base=os.path.expanduser('~/nldsl-digitwin'); T=base+'/tools/scratch-aai-parse/txt'; C=base+'/data-sources/aai_freight_by_airport.csv'
num=r'-?[\d,]+(?:\.\d+)?'
grand=re.compile(r'(?:Grand\s*Total|GRAND TOTAL|कुल योग)[^\d-]*?(?:\([A-H+]+\))?\s*('+num+r')\s+('+num+r')\s',re.I)
bare=re.compile(r'^\s*('+num+r')\s+('+num+r')\s+(\S+)\s+('+num+r')\s+('+num+r')\s+(\S+)\s*$')
f=lambda x: float(x.replace(',',''))
rows=list(csv.DictReader(open(C,encoding='utf-8'))); sums=collections.defaultdict(float)
for r in rows: sums[(r['source_file'],r['section'])]+=float(r['freight_this_month'])
res={}
for pdf in sorted({r['source_file'] for r in rows}):
    sec=None; g={}; pend=False
    for l in open(f'{T}/{pdf[:-4]}.txt',encoding='utf-8',errors='replace'):
        l=l.rstrip('\n')
        if not re.search(r'\d{3}',l):
            if re.search(r"Total Freight|TOTAL\s*\(INTL|INT'L\s*\+\s*DOM",l,re.I): sec='total'
            elif re.search(r'International Freight',l,re.I): sec='international'
            elif re.search(r'Domestic Freight',l,re.I): sec='domestic'
        m=grand.search(l)
        if m and sec: g[sec]=f(m.group(1)); pend=False; continue
        if re.search(r'Grand\s*Total|कुल योग',l,re.I): pend=True; continue
        if pend and sec:
            b=bare.match(l)
            if b: g[sec]=f(b.group(1)); pend=False
    d=[]
    for s in ('international','domestic','total'):
        d.append((s,g.get(s),round(sums[(pdf,s)],1)))
    res[pdf]=d
out={}
for pdf,d in res.items():
    if any(p is None for _,p,_ in d): out[pdf]='grand total not found for: '+','.join(s for s,p,_ in d if p is None)
    else:
        mx=max(abs(p-v) for _,p,v in d)
        out[pdf]='rows sum to printed grand totals' if mx<=0.25 else ('rows differ from printed grand totals by up to %.1f t'%mx)
for r in rows: r['check_against_printed_totals']=out[r['source_file']]
with open(C,'w',newline='',encoding='utf-8') as fh:
    w=csv.DictWriter(fh,fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print(collections.Counter('exact' if v.startswith('rows sum') else v[:28] for v in out.values()))
for pdf,v in out.items():
    if not v.startswith('rows sum'): print(pdf,'|',v,'|',[(s[:4],p,x) for s,p,x in res[pdf]])
