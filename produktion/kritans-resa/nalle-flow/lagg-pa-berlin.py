"""Nallen i 128 Bussen till Berlin: samma recept som lagg-pa-mada.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-berlin.py      del: vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin
Tiderna: plattor/berlin-<del>.txt, kamera-<djur>.txt, kamera-berlin-utan.txt, kamera-berlin-bjorn.txt, fika-berlin-tider.txt och slut-berlin.json, skrivs av rendera-berlin.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/berlin_vag.rs').read())[1]); L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR=dict(sparven='sparv',sparvagnen='sparvagn',vildsvinet='vildsvin',stenbjornen='stenbjorn'); FORE=dict(sparvagnen='sparven',vildsvinet='sparvagnen')          # stenbjörnen kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/berlin-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
class Ute:
    """klippen då nallen är utanför bilden (halvbilderna, berlin::utan_nalle), i stället för ett enda klockslag: `t<d['ute']` är sant där"""
    def __init__(s,*r): s.r=r
    def __gt__(s,t): return type(t) is not int and any(a-1e-3<=t<b-1e-3 for a,b in s.r)
    def __lt__(s,t): return True
def vagen_in():
    d=H.vagen_in(); v=VILA; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t
    np.savetxt('plattor/lage-vagen-in-berlin.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f'); return {**d,'film':'lager/vagen-in-berlin'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-berlin-tider.txt'))}; T=tid('vildsvinet'); l0,l2=F['liv_0'],F['liv_2']; b=F['sakslut_0']-.1
    LUT[:]=[(l0+.5,b,6,None)]      # luktar på croissanten: lutar sig mot den och blundar
    d=L.fikan(F,'fika-berlin',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(F['liv_1']+.6,'hapen'),(F['liv_1']+2.2,'av'),(l2+.2,'glad'),(l2+3.4,'av')]); d['blunda']=[(l0+.9,b-.2)]; return d
def slutet():
    T=json.load(open('plattor/slut-berlin.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-berlin',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-berlin':vagen_in,'fika-berlin':fikan,'slut-berlin':slutet}
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='berlin-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(1e9,1e9),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    # ingen närbild på nallen utom vid stenbjörnen: den sitter kvar och tittar, och ler
    d['klipp']=[x for x in d['klipp'] if x[0]!=a or x[0]==b]
    U={r.split()[0]:[float(x) for x in r.split()[1:]] for r in open('plattor/kamera-berlin-utan.txt')}[DJUR[n]]; d['ute']=Ute(U); d['lage']=lambda t:(0,-9000,-9000,10,0)
    if n=='sparven': d['glad']+=[(b,b+1.2)]
    if n=='stenbjornen':
        # lutar sig fram mot öronen, blir glad vid poppet, och vinkar i sin egen närbild (42). Vinkar en gång till vid hej då, fast björnen är av sten (46)
        d['klipp']=[d['klipp'][0],(T['vem']-.6,titta('buss-1',T['vem']-.6,.9,4.2),'klipp'),(h,L.vinka(h+.15),'klipp'),(b,titta('buss-3',b,2.6,3.7,T['hejda']-1.8,4.9),'klipp'),(T['hejda']-.35,L.vinka(T['hejda']-.25),'mjuk'),(v,bortat(v),'mjuk')]
        d.update(glad=[(T['pop']+.1,a),(T['nick'],T['hejda']+1.8)],bryn=[(T['vem']-.3,'hapen'),(T['pop']+.2,'glad'),(a,'av')],blink=[T['vem']+2.2,h+1.6,b+1.5])
    return d
