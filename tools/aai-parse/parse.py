import re, csv, os, sys, urllib.parse
base=os.path.expanduser('~/nldsl-digitwin')
txt=base+'/tools/scratch-aai-parse/txt'
inv={}
for r in csv.DictReader(open(base+'/data-sources/aai_traffic_inventory.csv',encoding='utf-8')):
    inv[urllib.parse.unquote(r['url'].split('/')[-1]).strip().replace(' ','')]=(r['year'],r['month'])
num=r'-?[\d,]+(?:\.\d+)?'
row=re.compile(r'^\s*(\S*?\s?\S*?)\s*(.*?[A-Z]{3}.*?)\s+('+num+r')\s+('+num+r')\s+(\S+)\s+('+num+r')\s+('+num+r')(?:\s+(\S+))?\s*$')
tot=re.compile(r'^(.*?\bTotal)\s+('+num+r')\s+('+num+r')\s+(\S+)\s+('+num+r')\s+('+num+r')\s+(\S+)\s*$',re.I)
bare=re.compile(r'^(\s*)('+num+r')\s+('+num+r')\s+(\S+)\s+('+num+r')\s+('+num+r')\s+(\S+)\s*$')
def f(x): return float(x.replace(',',''))
def eng(s):
    m=re.search(r"[A-Z][A-Z0-9 .()\-&/']*$",s.strip()); return m.group(0).strip() if m else s.strip()
out=[];report=[]
for fn in sorted(os.listdir(txt)):
    pdf=fn[:-4]+'.pdf'; ym=inv.get(urllib.parse.unquote(pdf).replace(' ',''))
    if not ym:
        cand=[k for k in inv if k.replace(' ','').lower()==pdf.replace(' ','').lower()]; ym=inv[cand[0]] if cand else ('?','?')
    sec=None;grp=None;unit=None;rows=0;mism=[];gsum=0.0;gsum_all={}
    for line in open(os.path.join(txt,fn),encoding='utf-8',errors='replace'):
        l=line.rstrip('\n')
        if not row.match(l):
            if re.search(r"Total Freight|TOTAL\s*\(INTL|INT'L\s*\+\s*DOM",l,re.I): sec='total'
            elif re.search(r'International Freight',l,re.I): sec='international'
            elif re.search(r'Domestic Freight',l,re.I): sec='domestic'
        mu=re.search(r'Freight\s*\(\s*In\s+([^)]+?)\s*\)',l,re.I)
        if mu: unit=mu.group(1).strip()
        m=row.match(l)
        if m and sec and not re.search(r'Total',m.group(2),re.I) and not re.match(r'\s*\([A-H]\)\s',l):
            name=eng(m.group(2)); v=f(m.group(3)); rows+=1; gsum+=v
            out.append([ym[0],ym[1],sec,grp or '',name,v,f(m.group(4)),unit or '',pdf]); continue
        t=tot.match(l) or bare.match(l)
        if t and sec:
            label=t.group(1).strip() or 'Total'; pv=f(t.group(2))
            if re.search(r'Grand',label,re.I):
                s=sum(gsum_all.get(sec,[]))
                if abs(s-pv)>0.25: mism.append(f'{sec} GRAND printed {pv} vs sum of group totals {round(s,1)}')
            else:
                if abs(gsum-pv)>0.25: mism.append(f'{sec} group "{grp}" printed {pv} vs sum of rows {round(gsum,1)}')
                gsum_all.setdefault(sec,[]).append(pv); gsum=0.0
            continue
        g=re.search(r"([A-Z][A-Z ()/&.\-]{6,})\s*$",l)
        if g and not row.match(l) and not tot.match(l) and re.search(r'AIRPORT|INTERNATIONAL|CUSTOM|DOMESTIC|JV|PPP|STATE|OTHER|CIVIL|GREENFIELD',g.group(1)): grp=g.group(1).strip()
    report.append((ym,pdf,rows,unit,mism)); big=[x for x in mism if abs(float(x.split('printed ')[1].split(' ')[0])-float(x.split(' ')[-1]))>0.5]
    for r in out:
        if r[-1]==pdf and len(r)==9: r.append('totals do not match' if big else ('matches within rounding' if mism else 'matches printed totals'))
with open(base+'/data-sources/aai_freight_by_airport.csv','w',newline='',encoding='utf-8') as fh:
    w=csv.writer(fh); w.writerow(['year','month','section','airport_group_as_printed','airport_as_printed','freight_this_month','freight_same_month_previous_year','unit_as_printed','source_file','check_against_printed_totals']); w.writerows(out)
mo=['January','February','March','April','May','June','July','August','September','October','November','December']
for ym,pdf,rows,unit,mism in sorted(report,key=lambda r:(r[0][0],mo.index(r[0][1]) if r[0][1] in mo else 99)):
    print(ym[0],ym[1][:3],pdf,'rows',rows,'unit',unit,'MISMATCH '+str(len(mism)) if mism else 'ok')
    for x in mism[:20]: print('     ',x)
print('total rows',len(out))
