"""Nallen i 119 Bussen till Sydpolen: samma recept som lagg-pa-polen.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-sydpolen.py      del: vagen-in-sydpolen albatrossen sjoelefanten spackhuggaren fika-sydpolen pingvinerna slut-sydpolen
Tiderna: plattor/sydpolen-<del>.txt, sydpolen-skutt.txt, kamera-<djur>.txt, fika-sydpolen-tider.txt och slut-sydpolen.json, skrivs av rendera-sydpolen.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/sydpolen_vag.rs').read())[1]); L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR={'albatrossen':'albatross','sjoelefanten':'sjoelefant','spackhuggaren':'spackhuggare','pingvinerna':'pingvin'}; FORE={'sjoelefanten':'albatrossen','spackhuggaren':'sjoelefanten'}          # pingvinerna kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/sydpolen-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
def vagen_in():
    return {**H.vagen_in('vagen-in-sydpolen'),'film':'lager/vagen-in-sydpolen'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-sydpolen-tider.txt'))}; T=tid('spackhuggaren'); l0,l1,l2=F['liv_0'],F['liv_1'],F['liv_2']
    d=L.fikan(F,'fika-sydpolen',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+1.4,'hapen'),(l0+3.2,'av'),(l1+.2,'hapen'),(l1+2.4,'av'),(l2+.4,'glad'),(l2+3.6,'av')]); return d
def slutet():
    T=json.load(open('plattor/slut-sydpolen.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-sydpolen',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-sydpolen':vagen_in,'fika-sydpolen':fikan,'slut-sydpolen':slutet}
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='sydpolen-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(a,b),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    if n in ('albatrossen','sjoelefanten'):          # nallen härmar inte (Sanna 30/12): den sitter kvar, tittar och ler
        d['nara']=(1e9,1e9); d['klipp'].pop(2); d['klipp'][2]=(a,)+d['klipp'][2][1:]
        d.update(glad=d['glad']+[(a+1.6,a+4.)],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av'),(a+.4,'hapen'),(a+2.4,'av')])
    if n=='spackhuggaren': d['klipp'][2]=(a,L.tidkarta('stracker',(a,0),(a+1.25,38),(b-.5,38),(b,20)),'klipp'); d.update(glad=d['glad']+[(b+.2,b+2.4)],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av'),(h+.6,'hapen'),(a,'av')])          # sträcker på sig för att se bättre
    if n=='pingvinerna':
        S=tid('skutt'); p=T['k2']+.5; j=[S['hopp1'],S['hopp2'],S['hopp3']]
        d['klipp'][1]=(T['vem']+1.15,titta('buss-1',T['vem']+1.15,.9,4.2),'klipp'); d['klipp'][2]=(a,L.tidkarta('fnissar',(a,2),(p+.45,24),(p+1.05,50),(p+1.75,66),(b+.1,84)),'klipp')
        d.update(hopp=lambda t:H.skutt(t,j[0]+.25,16),glad=[(j[0]+1.6,j[0]+4.),(j[1]+1.1,j[1]+3.),(j[2]+1.1,a),(p+.3,b),(T['nick'],T['hejda']+1.4)],bryn=[(S['bub']+.4,'hapen'),(S['bub']+2.6,'av'),(j[0]+.2,'hapen'),(j[0]+1.5,'av'),(j[1]+.2,'hapen'),(j[1]+1.1,'av'),(j[2]-1.2,'hapen'),(j[2]+1.1,'av')],blink=[T['vem']+2.2,j[1]-1.,S['m45']+.7,j[2]+2.4,b+1.,u+.3])
    return d
