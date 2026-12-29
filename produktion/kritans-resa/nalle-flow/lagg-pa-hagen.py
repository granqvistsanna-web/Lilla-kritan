"""Nallen i 122 Bussen till hagen: samma recept som lagg-pa-flod.py och lagg-pa-hav.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-hagen.py      del: vagen-in-hagen hasten ankan hunden fika-hagen geten slut-hagen
Tiderna: plattor/hage-<del>.txt, kamera-<djur>.txt, fika-hagen-tider.txt och slut-hagen.json, skrivs av rendera-hagen.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
titta,lugn,bortat=L.titta,L.lugn,L.bortat; DJUR=dict(hasten='hast',ankan='anka',hunden='hund',geten='get'); FORE=dict(ankan='hasten',hunden='ankan')          # geten kommer efter fikapausen
R={int(a):float(b) for a,b in re.findall(r'R(\d+): f64 = ([\d.]+)',open('../stopp/src/hagen_rader.rs').read())}
skutt=lambda t,a,h=38:-h*np.sin(np.pi*np.clip((t-a)/.46,0,1))+h*.18*np.sin(np.pi*np.clip((t-a-.46)/.24,0,1))
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/hage-{n}.txt').read())}
vand=lambda T:T['tut']+2.5          # vänder sig till fönstret igen medan bussen får fart, och nästa del börjar i samma ruta
def get_extra(T):
    """extra() i ../stopp/src/hagen.rs: börjar backa, äpplet lossnar, landar, 45, går, tar äpplet, 46, uppätet"""
    a=T['k3']+.25; f=a+1.5; l=f+.55; r=l+.5; g=r+R[45]-.2; b=g+1.5; return a,f,l,r,g,b,b+2.1,b+2.1+R[46]+.3
def vagen_in(): return {**L.DELAR['vagen_in'],'film':'lager/vagen-in-hagen'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-hagen-tider.txt'))}; T=tid('hunden'); l0,l1,l2=(F[f'liv_{i}'] for i in range(3))
    # blåser på maskrosen (fröna lyfter i fika/src/hagen.rs), tittar upp mot trädet (stracker) och blir glad när traktorn rullar
    return L.fikan(F,'fika-hagen',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,blunda=[],blas=[(l0-.25,l0+1.)],
        bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+1.2,'glad'),(F['fakta_0']+R[32]+.5,'av'),(l2+.3,'hapen'),(l2+1.2,'glad'),(l2+3.4,'av')])
def slutet():
    T=json.load(open('plattor/slut-hagen.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-hagen',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-hagen':vagen_in,'fika-hagen':fikan,'slut-hagen':slutet}
def vickar(a,v=2.2):
    """gungar i v gånger farten (SKAKAR i lagg-pa-flod.py), ca 0,9 s per sving"""
    def f(t): k=4+max(t-a-.25,0)*24*v; return 'gungar',(k if k<86 else 38+k-86 if k<134 else min(86+k-134,140))/24
    return f
def delen(n):
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='hage-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(a,b),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    if n=='hasten':         # frustar tillbaka: två pustar med liten rund mun, sedan glad
        p=T['harm']+.2; d.update(blas=[(p,p+.55),(p+.85,p+1.5)],huttra=(p,p+1.5),bryn=[(p-.1,'hapen'),(p+1.6,'glad'),(b,'av')],glad=d['glad']+[(p+1.75,b)])
    if n=='ankan':          # vickar i sidled i ankans takt
        d['klipp'][2]=(a,vickar(a),'klipp'); d.update(glad=d['glad']+[(a+.3,b)],bryn=[(a+.2,'glad'),(b-.6,'av')],blink=[T['pop']-2.8,T['pop']-.8,h+.2,u+.3])
    if n=='hunden': d['klipp'][2]=(a,L.vinka(a+.1,.9),'klipp'); d['glad']+=[(a+.9,b)]
    if n=='geten':          # häpen när geten smakar på bussen, följer äpplet med blicken och fnissar när geten äter
        e=get_extra(T); d['klipp'][3]=(b,titta('buss-3',b,1.2,3.7,u-1.45,4.9),'klipp')
        d.update(forv=(h+4.7,h+5.9),blas=[(a+.05,a+1.)],hopp=lambda t:skutt(t,h+4.7,20),bryn=[(h+4.5,'hapen'),(a-.05,'hapen'),(b+.6,'av'),(e[1]+.05,'hapen'),(e[2]+.8,'glad'),(e[7],'av')],glad=[d['glad'][0],(e[2]+.8,T['hejda']+1.4)],fniss=(e[7]-.05,e[7]+1.2),blink=[T['pop']-2.8,T['pop']-.8,h+.4,b+.7,e[4]+.3,u+.3])
    return d
