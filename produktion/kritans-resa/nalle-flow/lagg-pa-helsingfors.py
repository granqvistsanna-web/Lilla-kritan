"""Nallen i 137 Bussen till Helsingfors: samma recept som lagg-pa-paris.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-helsingfors.py      del: vagen-in-helsingfors doppingen domkyrkan uttern fika-helsingfors isbrytaren slut-helsingfors
Tiderna: plattor/helsingfors-<del>.txt, kamera-<djur>.txt, kamera-kyrka-lage.txt, kamera-bat-lage.txt, helsingfors-kyrka-ute.txt, helsingfors-bat-ute.txt, fika-helsingfors-tider.txt och slut-helsingfors.json, skrivs av rendera-helsingfors.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/helsingfors_vag.rs').read())[1]); L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR=dict(doppingen='dopping',domkyrkan='kyrka',uttern='utter',isbrytaren='bat'); FORE=dict(domkyrkan='doppingen',uttern='domkyrkan')          # fartyget kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/helsingfors-{n}.txt').read())}
vand=lambda T:T['tut']+1.6      # nallen går rakt från djuret till fönstret (titta_vidare i lagg-pa.py)
class Ute:
    """tiderna då kyrkan eller fartyget ses utifrån, i stället för ett enda klockslag: `t<d['ute']` är sant där (helsingfors::utifran)"""
    def __init__(s,*r): s.r=r
    def __gt__(s,t): return type(t) is not int and any(a-1e-3<=t<b-1e-3 for a,b in s.r)
    def __lt__(s,t): return True
def vagen_in():
    d=H.vagen_in(); v=VILA; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t
    np.savetxt('plattor/lage-vagen-in-helsingfors.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f'); return {**d,'film':'lager/vagen-in-helsingfors'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-helsingfors-tider.txt'))}; T=tid('uttern'); l0,l2=F['liv_0'],F['liv_2']
    d=L.fikan(F,'fika-helsingfors',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+.3,'glad'),(l0+2.2,'av'),(F['liv_1']+.6,'glad'),(F['liv_1']+2.4,'av'),(l2+.2,'glad'),(l2+3.4,'av')]); k=d['klipp']; i=next(i for i,x in enumerate(k) if abs(x[0]-F['ner0']+.1)<1e-6); T0=F['klunk']+4.; k[i]=(T0,L.tittafram(T0,F['fakta_0']+.1),'mjuk'); return d      # rullgardinen börjar medan nallen ställer ner muggen
def slutet():
    T=json.load(open('plattor/slut-helsingfors.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-helsingfors',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-helsingfors':vagen_in,'fika-helsingfors':fikan,'slut-helsingfors':slutet}
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    tittar,s=L.titta_vidare(T['vem']+1.15,T['vem']+1.15 if n=='isbrytaren' else T['pop']-2.6,v)
    d=dict(film='helsingfors-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),*tittar],
      nara=(1e9,1e9),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,s+.05])
    # ingen närbild på nallen (format/kritans-resa.md): den sitter kvar och tittar, och ler
    if n=='doppingen': d['glad']+=[(h+1.,h+3.4)]
    if n=='domkyrkan':
        U=tid('kyrka-ute'); l=np.loadtxt('plattor/kamera-kyrka-lage.txt'); d['ute']=Ute((U['ut'],U['inn'])); d['lage']=lambda t:L.rad(l,t); d['bryn']=[(h+.3,'hapen'),(h+2.6,'av')]
    if n=='uttern': d.update(glad=d['glad']+[(h+.8,h+2.8)],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av'),(a+1.4,'hapen'),(b+.2,'av')])
    if n=='isbrytaren':
        U=tid('bat-ute'); l=np.loadtxt('plattor/kamera-bat-lage.txt'); d['ute']=Ute((U['ut'],U['inn'])); d['lage']=lambda t:L.rad(l,t)
        d.update(glad=[(T['pop']+.1,U['ut']),(U['svar'],T['hejda']+1.4)],bryn=[(T['vem']-1.6,'hapen'),(T['pop']+.2,'glad'),(U['ut']+.1,'av'),(U['tut']+.2,'hapen'),(U['svar']-.2,'av')],blink=[T['vem']+2.2,U['m43']+.6,s+.05])
    return d
