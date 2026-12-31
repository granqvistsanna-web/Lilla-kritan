"""Nallen i 141 Bussen till Polen: samma recept som lagg-pa-london.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-polen.py      del: vagen-in-polen storken malade-huset visenten fika-polen draken slut-polen
Tiderna: plattor/polen-<del>.txt, kamera-<djur>.txt, kamera-hus-lage.txt, kamera-drake-lage.txt, polen-hus-ute.txt, polen-drake-ute.txt, fika-polen-tider.txt och slut-polen.json, skrivs av rendera-polen.sh."""
import re,json,importlib.util,numpy as np,fika_polen_kort as KORT
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
H.VILA=VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/polen_vag.rs').read())[1]); L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR={'storken':'stork','malade-huset':'malat-hus','visenten':'visent','draken':'drake'}; FORE={'malade-huset':'storken','visenten':'malade-huset'}          # draken kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/polen-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
class Ute:
    """tiderna då huset och draken ses utifrån, i stället för ett enda klockslag: `t<d['ute']` är sant där (polen::utifran)"""
    def __init__(s,*r): s.r=r
    def __gt__(s,t): return type(t) is not int and any(a-1e-3<=t<b-1e-3 for a,b in s.r)
    def __lt__(s,t): return True
def vagen_in():
    d=H.vagen_in(); v=VILA; l=np.loadtxt('plattor/lage-vagen-in.txt'); u=lambda t:max(t-v,4.85) if t>4.85 else t
    np.savetxt('plattor/lage-vagen-in-polen.txt',[l[min(round(u(j/30)*30),len(l)-1)] for j in range(round((11+v)*30))],fmt='%.4f'); return {**d,'film':'lager/vagen-in-polen'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-polen-tider.txt'))}; T=tid('visenten'); l0,l2=F['liv_0'],F['liv_2']
    d=L.fikan(F,'fika-polen',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+.3,'glad'),(l0+2.2,'av'),(F['liv_1']+1.2,'hapen'),(F['liv_1']+3.2,'av'),(l2+.2,'glad'),(l2+3.4,'av')])
    K=KORT; d['klipp']=sorted([x for x in d['klipp'] if abs(x[0]-(F['klunk']-3.))>1e-6]+[(K.K0,lambda t:('kakao',min(max((K.spelad(t)-K.K0)*K.FART*24,0),191)/24),'mjuk')],key=lambda x:x[0])          # muggen direkt efter "Ja, vad kul!", ingen rad om mjölken
    d['blunda']=[(F['sakslut_0']-1.3,F['sakslut_0']-.3)]; return d          # känner ångan från pierogin, blundar nöjt en kort stund sist
def slutet():
    T=json.load(open('plattor/slut-polen.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-polen',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-polen':vagen_in,'fika-polen':fikan,'slut-polen':slutet}
def delen(n):
    LUT[:]=[]
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    d=dict(film='polen-'+n,kam=lambda t:L.rad(k,t),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(1e9,1e9),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3])
    # ingen närbild på nallen (format/kritans-resa.md): den sitter kvar och tittar, och ler
    d['klipp']=[x for x in d['klipp'] if x[0]!=a or x[0]==b]
    if a==b: d['klipp'].pop(2)
    if n=='storken': d.update(glad=d['glad']+[(h+1.6,h+3.4)],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av'),(a+.5,'hapen'),(b+.2,'av')])
    if n=='visenten': d.update(glad=d['glad']+[(h+1.8,h+3.6)],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av'),(a+1.5,'hapen'),(a+3.6,'av')])
    if n in ('malade-huset','draken'):
        q=dict([('malade-huset','hus'),('draken','drake')])[n]; U=tid(q+'-ute'); l=np.loadtxt(f'plattor/kamera-{q}-lage.txt'); d['ute']=Ute((U['ut'],U['inn'])); d['lage']=lambda t:L.rad(l,t)
        d['klipp'][1]=(T['vem']+1.15,titta('buss-1',T['vem']+1.15,.9,4.2),'klipp')
        if q=='hus': d.update(glad=[(T['pop']+.1,U['ut']),(U['inn'],T['hejda']+1.4)],bryn=[(T['vem']+.6,'hapen'),(T['pop']+.2,'av')],blink=[T['vem']+2.2,U['m14']+1.1,u+.3])
        # första lågan: rycker till bakåt, häpen, och skrattar sedan. Andra lågan: den vet vad som kommer och ler
        else:
            i=U['inn']; d['klipp']=[x for x in d['klipp'] if x[0]!=b]; d['klipp'].insert(2,(i,titta('buss-3',i,2.6,3.7,u-1.45,4.9),'klipp'))
            d.update(glad=[(T['pop']+.1,U['ut']),(i+.95,T['hejda']+1.4)],bryn=[(T['vem']-1.6,'hapen'),(T['pop']+.2,'av'),(U['eld1'],'hapen'),(i+.9,'av')],blink=[T['vem']+2.2,U['m43']+.6,i+.8,u+.3])
    return d
