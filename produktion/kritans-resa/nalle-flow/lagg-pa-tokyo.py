"""Nallen i 129 Bussen till Tokyo: samma recept som lagg-pa-paris.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-tokyo.py      del: vagen-in-tokyo karpen taget glasogonfageln fika-tokyo korsbarstraden slut-tokyo
Tiderna: plattor/tokyo-<del>.txt, kamera-<djur>.txt, kamera-trad-lage.txt, kamera-trad-ute.txt, fika-tokyo-tider.txt och slut-tokyo.json, skrivs av rendera-tokyo.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/tokyo_vag.rs').read())[1]); L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR=dict(karpen='karp',taget='tag',glasogonfageln='fagel',korsbarstraden='trad'); FORE=dict(taget='karpen',glasogonfageln='taget')          # träden kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/tokyo-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
class Ute:
    """tiderna då träden ses utifrån, i stället för ett enda klockslag: `t<d['ute']` är sant där (tokyo::utifran)"""
    def __init__(s,*r): s.r=r
    def __gt__(s,t): return type(t) is not int and any(a-1e-3<=t<b-1e-3 for a,b in s.r)
    def __lt__(s,t): return True
def vagen_in():
    d=H.vagen_in(); v=VILA; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t
    np.savetxt('plattor/lage-vagen-in-tokyo.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f'); return {**d,'film':'lager/vagen-in-tokyo'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-tokyo-tider.txt'))}; T=tid('glasogonfageln'); l0,l2=F['liv_0'],F['liv_2']
    d=L.fikan(F,'fika-tokyo',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+.3,'glad'),(l0+2.2,'av'),(F['liv_1']+.6,'hapen'),(F['liv_1']+2.4,'av'),(l2+.2,'glad'),(l2+3.4,'av')])
    # risbollen har tre repliker (30b, 31, 31b): blunda bara åt det mjuka riset, titta på onigirin i de andra och le vid nalle-nojd. Annars blundar nallen i 10 s
    R={k:float(v) for k,v in re.findall(r'const (R\w+): f64 = ([\d.]+)',open('../stopp/src/tokyo_rader.rs').read())}; r31=F['fakta_0']+R['R30B']+.45; r31b=r31+R['R31']+.45; nojd=r31b+R['R31B']+.05
    d['blunda']=[(r31,r31+R['R31'])]; d['glad'].append((nojd,nojd+1.7)); d['blink'].append(r31b+1.4); return d
def slutet():
    T=json.load(open('plattor/slut-tokyo.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-tokyo',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-tokyo':vagen_in,'fika-tokyo':fikan,'slut-tokyo':slutet}
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='tokyo-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(1e9,1e9),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    # ingen närbild på nallen (format/kritans-resa.md): den sitter kvar och tittar, och ler
    d['klipp']=[x for x in d['klipp'] if x[0]!=a or x[0]==b]
    if a==b: d['klipp'].pop(2)
    if n=='karpen': d['glad']+=[(h+1.,h+3.)]
    if n=='taget': d['bryn']=[(a+.6,'hapen'),(a+3.6,'av')]
    if n=='glasogonfageln': d['glad']+=[(h+.4,h+2.2)]
    if n=='korsbarstraden':
        U=tid('trad-ute'); l=np.loadtxt('plattor/kamera-trad-lage.txt'); d['ute']=Ute((U['ut1'],U['in1']),(U['ut2'],U['in2'])); d['lage']=lambda t:L.rad(l,t)
        d['klipp'][1]=(T['vem']+1.15,titta('buss-1',T['vem']+1.15,.9,4.2),'klipp')
        d.update(glad=[(T['pop']+.1,U['ut1']),(U['regn']+3.2,U['ut2']),(T['nick'],T['hejda']+1.4)],bryn=[(T['vem']+.3,'hapen'),(T['pop']+.2,'glad'),(U['in1']-.1,'av'),(U['regn']+.6,'hapen'),(U['regn']+3.,'av')],blink=[T['vem']+2.2,U['regn']+4.4,u+.3])
    return d
