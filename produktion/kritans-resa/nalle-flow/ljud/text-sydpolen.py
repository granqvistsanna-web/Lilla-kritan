"""119: Malins rader och tiderna ur plattor/ (rendera-sydpolen.sh), till bygg-sydpolen.py. Tiderna är samma som koden räknar med (Tider::ny och sydpolen.rs). Från nalle-flow/."""
import re,json,pathlib
R=pathlib.Path('../../..').resolve(); A=R/'avsnitt/119-bussen-till-sydpolen'
L={a.lstrip('R').lower().lstrip('0') or '0':float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/sydpolen_rader.rs').read())}
TEXT={}
for f in sorted(A.glob('rost-*.txt')):
    for r in f.read_text().splitlines():
        if m:=re.match(r'(\d+b?)-\S+\s+(?:\[[^]]*\]\s*)*(.+)',r): TEXT[m[1].lstrip('0')]=m[2]
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/sydpolen-{n}.txt').read())}
VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/sydpolen_vag.rs').read())[1])      # det enda stället där vilan i vägen in står
def rader():
    D={}; V=VILA; r=lambda n,*q:[(tid(n)[k]+d,str(x)) for k,d,x in q]
    D['vagen-in-sydpolen']=[(2.2,'1'),(5.9+V,'2'),(11.1+V,'3'),(13.2+V,'4')]          # som bygg-gard.py
    D['albatrossen']=r('albatrossen',('vem',0,5),('pop',.7,6),('handl',.6,7),('k2',.8,8),('hejda',0,10),('tut',.7,11))
    D['sjoelefanten']=r('sjoelefanten',('vem',0,12),('pop',.7,13),('handl',.6,14),('k2',2.35,15),('hejda',0,17),('tut',.7,18))          # BROL
    D['spackhuggaren']=r('spackhuggaren',('vem',0,19),('pop',.7,20),('handl',.6,21),('k2',.5,22),('k3',.5,23),('hejda',0,24),('tut',.7,25))
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-sydpolen-tider.txt'))}
    D['fika-sydpolen']=[(F['paus'],'26'),(F['vill'],'27'),(F['kul'],'28'),(F['rit0_0']-.1,'30')]+[(F[f'{a}_{i}'],str(31+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'40'),(F['aker'],'41')]
    S=tid('skutt'); T=tid('pingvinerna'); D['pingvinerna']=[(T['vem'],'42'),(T['pop']+.3,'43'),(S['land2']+.9,'44'),(S['m45'],'45'),(S['m46'],'46'),(T['k2']+.5,'47'),(T['hejda'],'48'),(T['tut']+.7,'49')]
    Z=json.load(open('plattor/slut-sydpolen.json')); D['slut-sydpolen']=[(Z['sett'],'50')]+[(t,str(51+i)) for i,t in enumerate(Z['ord'])]+[(Z[a],n) for a,n in (('framme','58'),('tack','59'),('fin','60'),('da','61'),('plats','62'),('hejda','63'))]
    return {k:sorted(v) for k,v in D.items()}
RAD=rader(); alla=[n for v in RAD.values() for _,n in v]; STRUKNA={'9','16'}          # Sanna 30/12: "No copying". 29 (mjölkkommentaren) finns inte längre i rost-3-fika.txt
assert sorted(alla)==sorted(set(TEXT)-STRUKNA) and len(alla)==60,(set(TEXT)^set(alla),len(alla))
for k,v in RAD.items(): assert all(a+L[n]<=b+.02 for (a,n),(b,_) in zip(v,v[1:])),(k,[(round(a,2),n,round(a+L[n],2),round(b,2)) for (a,n),(b,_) in zip(v,v[1:]) if a+L[n]>b+.02])
