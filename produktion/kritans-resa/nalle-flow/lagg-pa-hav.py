"""Nallen i 120 Bussen till havet: samma recept som lagg-pa-flod.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL), så här behövs inga plattor.
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-hav.py      del: vagen-in-havet krabban skoldpaddan blackfisken fika-havet delfinen slut-havet
Tiderna: plattor/hav-<del>.txt, kamera-<djur>.txt, fika-havet-tider.txt och slut-havet.json, skrivs av rendera-hav.sh."""
import re,json,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
titta,lugn,bortat=L.titta,L.lugn,L.bortat; DJUR=dict(krabban='krabba',skoldpaddan='skoldpadda',blackfisken='blackfisk',delfinen='delfin'); FORE=dict(skoldpaddan='krabban',blackfisken='skoldpaddan')
skutt=lambda t,a,h=38:-h*np.sin(np.pi*np.clip((t-a)/.46,0,1))+h*.18*np.sin(np.pi*np.clip((t-a-.46)/.24,0,1))
VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/hav.rs').read())[1])                                                            # VILA i ../stopp/src/hav.rs: rad 01b, innan kameran åker in
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/hav-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
LUT=[]                                                              # (från, till, grader, period eller None): hela nallen lutar sig kring magen, mjukt in och ut
_laget=L.laget
def laget(d,namn,kt,t):
    g=_laget(d,namn,kt,t)
    if g is None or not LUT: return g
    i,k,M,sk,vrid,c,pad,lyft,m=g
    if d['nara'][0]-1e-3<=t<d['nara'][1]-1e-3: lyft=L.LYFT; M=M-np.array([0,lyft]); c=(c[0],c[1]-lyft)      # ritas högre upp och flyttas ner efter vridningen, så att magen inte kapas
    for a,b,v,p in LUT: vrid+=v*L.fonster(t,a,b,.7)*(np.sin(2*np.pi*(t-a)/p) if p else 1)
    return i,k,M,sk,vrid,c,pad,lyft,m
L.laget=laget
if __name__!='H': import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12). 123, 124 och 126–129 läser in den här filen som H: de har en egen rad
def letar(a,b):
    """åt vänster, mot oss, åt höger. Inget av Flow-klippen tittar åt vänster (alla vänder sig mot rutan till höger), så där lutar hela nallen sig åt vänster"""
    LUT[:]=[(a-.3,a+1.75,-7,None)]; return L.tidkarta('buss-1',(a,0),(a+1.75,0),(b,(b-a-1.75)*24))
def vagen_in():
    v=VILA; d=L.DELAR['vagen_in']; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t      # samma buss och kamera, åkningen in v s senare
    np.savetxt('plattor/lage-vagen-in-havet.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f')
    return {**d,'film':'lager/vagen-in-havet','ute':d['ute']+v,'glid':tuple(x+v for x in d['glid']),'kam':lambda t:d['kam'](t-v),
      'klipp':[(0,titta('buss-3',0,2.4,3.7,4.7+v,4.4),'klipp'),(6.5+v,L.vinka_klart(6.5+v),'mjuk'),(9.75+v,lugn(9.75+v),'mjuk'),(12.3+v,bortat(12.3+v),'mjuk')],'glad':[(a+v,b+v) for a,b in d['glad']],'blink':[1.2,3.6,6.9+v,11.6+v]}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-havet-tider.txt'))}; T=tid('blackfisken'); l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); a,b=F['fakta_0']+R32+.15,F['sakslut_0']-.1
    # lutar örat mot snäckan och blundar medan havet susar, gungar med sjögräset, och häpnar när fiskarna kikar fram
    LUT[:]=[(l0+.5,b,7,None),(l1+.3,F['sakslut_1']-.3,2.6,3.2)]
    d=L.fikan(F,'fika-havet',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l2+.2,'hapen'),(l2+1.2,'glad'),(l2+3.4,'av')])
    d['blunda']=[(l0+1.,b-.2)]
    # hela sjögräset ryms: nallen tittar på det rakt fram i stället för att sträcka på sig
    d['klipp']=[(x[0],L.andas(x[0],F['inn_2']),x[2]) if abs(x[0]-(F['liv_1']-.05))<1e-6 else x for x in d['klipp']]; return d
R32,R44=(float(re.search(rf'R{i}: f64 = ([\d.]+)',open('../stopp/src/hav_rader.rs').read())[1]) for i in (32,44))
def slutet():
    T=json.load(open('plattor/slut-havet.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-havet',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-havet':vagen_in,'fika-havet':fikan,'slut-havet':slutet}
def delen(n):
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='hav-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(a,b),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    if n=='krabban':         # klappar i krabbans takt: tassarna möts när klorna gör det (0,6 s, havet.rs)
        c=[h+.6+.6*i for i in range(20)]; c=[x for x in c if x>=a+.4][:5]; d['klipp'][2]=(a,L.tidkarta('klappar',(a,77),*zip(c,(83.6,93.6,102.6,113.6,124.6)),(c[-1]+.5,128),(c[-1]+1.2,139)),'klipp'); d['glad']+=[(a+.3,b)]
    if n=='skoldpaddan':     # sträcker på halsen, högst ruta 45 (längre bak trängs det bortre ögat mot nosen)
        d['klipp'][2]=(a,L.tidkarta('stracker',(a+.1,10),(a+1.4,45),(b-1.3,41),(b,24)),'klipp'); d['glad']+=[(b-1.4,b)]
    if n=='blackfisken': d['klipp'][2]=(a,L.vinka(a+.1,.9),'klipp'); d['glad']+=[(a+.9,b)]
    if n=='delfinen':        # letar: åt vänster, mot oss, åt höger. Tittar sedan ut i det tomma vattnet, hoppar till när delfinen är tillbaka och skrattar
        e=T['harm']+.3+R44+2.; f1=e+1.9; d['klipp'][2]=(a,letar(a,b),'klipp'); d['klipp'][3]=(b,titta('buss-1',b-2.2,.9,4.2,u-1.45,6.6),'klipp')
        d.update(hopp=lambda t:skutt(t,e+.75,22),forv=(h+.8,h+2.4),bryn=[(h+.7,'hapen'),(h+2.6,'av'),(a+.1,'hapen'),(b-.2,'av'),(e+.6,'hapen'),(e+1.7,'glad'),(e+5.,'av')],glad=[d['glad'][0],(e+1.7,T['hejda']+1.4)],fniss=(f1+1.,f1+2.6),blink=[7.4,9.4,b+.9,u+.3])
    return d
