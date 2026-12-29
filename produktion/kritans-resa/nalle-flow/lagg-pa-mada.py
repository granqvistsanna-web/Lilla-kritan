"""Nallen i 123 Bussen till Madagaskar: samma recept som lagg-pa-hav.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-mada.py      del: vagen-in-madagaskar lemuren flamingon geckon fika-madagaskar kameleonten slut-madagaskar
Tiderna: plattor/mada-<del>.txt, kamera-<djur>.txt, fika-madagaskar-tider.txt och slut-madagaskar.json, skrivs av rendera-mada.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/mada.rs').read())[1]); L,LUT,skutt=H.L,H.LUT,H.skutt; titta,lugn,bortat=L.titta,L.lugn,L.bortat; laget=H.laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR=dict(lemuren='lemur',flamingon='flamingo',geckon='gecko',kameleonten='kameleont'); FORE=dict(flamingon='lemuren',geckon='flamingon')          # kameleonten kommer efter fikapausen
R={a:float(b) for a,b in re.findall(r'R(\d+): f64 = ([\d.]+)',open('../stopp/src/mada_rader.rs').read())}
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/mada-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
def farger(T):
    """extra() i ../stopp/src/madagaskar.rs: börjar bli gul, "Gul!", börjar bli röd, "Och röd!" """
    g=T['handl']; gul=max(g+1.6,g+.5+R['43']+.3); rod=gul+R['44']+1.5; return g,gul,rod,rod+1.6
def vagen_in():
    d=H.vagen_in(); v=VILA; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t
    np.savetxt('plattor/lage-vagen-in-madagaskar.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f'); return {**d,'film':'lager/vagen-in-madagaskar'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-madagaskar-tider.txt'))}; T=tid('geckon'); l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); b=F['sakslut_0']-.1
    # blundar och luktar på vaniljen, glad när chokladen poppar fram (29/12; förr den varma stenen, trädets krona och lemuren som sov)
    LUT[:]=[(l0+.5,b,5,None)]
    d=L.fikan(F,'fika-madagaskar',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l2+.2,'glad'),(l2+3.4,'av')]); d['blunda']=[(l0+.9,b-.2)]; return d
def slutet():
    T=json.load(open('plattor/slut-madagaskar.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-madagaskar',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-madagaskar':vagen_in,'fika-madagaskar':fikan,'slut-madagaskar':slutet}
def solar(a):
    """armarna ut (`gungar`), lugnt, som lemuren"""
    return lambda t:('gungar',min(4+max(t-a-.25,0)*24*1.4,140)/24)
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='mada-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(a,b),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    if n=='lemuren': d['klipp'][2]=(a,solar(a),'klipp'); d['blunda']=[(a+1.4,b-.6)]; d['glad']+=[(a+.4,b)]; d['blink']=[T['pop']-2.8,T['pop']-.8,h+.2,u+.3]
    if n=='flamingon': d.pop('nara'); d['nara']=(1e9,1e9); d['klipp']=[x for x in d['klipp'] if x[0]!=a]      # ingen närbild på nallen (Sanna 29/12: "remove nallen lägger huvudet på sne"), som geckon
    if n=='geckon': d.pop('nara'); d['nara']=(1e9,1e9); d['klipp']=[x for x in d['klipp'] if x[0]!=a]; d.update(bryn=[(h+1.8,'hapen'),(T['nick']-.3,'av')])
    if n=='kameleonten':
        g,gul,rod,rot=farger(T); c=[a+.75+.42*i for i in range(5)]
        d['klipp'][2]=(a,L.tidkarta('klappar',(a,77),*zip(c,(83.6,93.6,102.6,113.6,124.6)),(c[-1]+.5,128),(c[-1]+1.2,139)),'klipp')
        d.update(bryn=[(g+.4,'hapen'),(gul+.5,'av'),(rod+.4,'hapen'),(rot+.6,'glad'),(b,'av')],glad=d['glad']+[(gul+.6,rod),(a+.2,b)],hopp=lambda t:skutt(t,rot+.1,18),blink=[T['pop']-2.8,T['pop']-.8,g-.5,gul+.9,rot+1.3,u+.3])
    return d
