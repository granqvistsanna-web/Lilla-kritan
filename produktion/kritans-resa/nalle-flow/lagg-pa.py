"""Lägger Flow-nallen (klipp/, spårad med spara-ansikte.py) över plattorna utan 3D-nalle (rendera-plattor.sh): nyckling, ansikte i kod,
vit kant, fönstrets mask utifrån. Bara bild, inget ljud.
python3 lagg-pa.py <del> film/ut.mp4 [ruta0 ruta1]      del: vagen-in, giraffen, lejonet, zebran, elefanten, slut"""
import os, functools, sys, subprocess, importlib.util, numpy as np, cv2
sp=importlib.util.spec_from_file_location('s','spara-ansikte.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
FPS=30; W,H=1920,1080
SK,X0,Y0=1344*1.18/640,-370.,1084-756*1.18            # klippets px → plattans px i helbild (4 px under kanten för gunget)
LYFT=90
NOSSPETS=(.64,-.45)                                                # från nosens spårade punkt till spetsen, i nosbredder (nos mot nos)
BRUN,MUN,KIND=(58,36,24),(74,44,28),(240,132,120)
UTAN={'aker-loop'}                                                  # bortvänd hela tiden: inget ansikte
# ögonbrynen (Sanna 22/12: "try adding eyebrows to bear for more emotion"): lyft över nära och bortre ögat, båge och lutning (+ = inre änden upp), i 640-px
# Mjuka, och bara när känslan är stark (Sanna 22/12: "soften eyebrows and only show on heightened emotions"): sista talet är styrkan, 0 = syns inte
BRYNF=(142,90,52)
BRYN=dict(av=(17,17,2.6,0,0),glad=(20.5,20.5,4.2,.6,1),hapen=(25,25,5,1,1))
def bryn_vid(d,t):
    """läget vid t ur d['bryn'] = [(från s, läge)], mjuk övergång på 0,35 s"""
    v=np.array(BRYN['av'],float)
    for a,n in d['bryn']: v=v+(np.array(BRYN[n])-v)*mjuk((t-a)/.35)
    return v
mjuk=lambda x:(lambda x:x*x*(3-2*x))(float(np.clip(x,0,1)))
fonster=lambda t,a,b,d:mjuk((t-a)/d)-mjuk((t-b)/d)
bump=lambda t,a,d:np.sin(np.pi*(t-a)/d) if a<=t<=a+d else 0.

# ---- klippens tid: funktioner stopptid → (klipp, klippets tid) ----
def titta(n,a,k0,c,ut=1e9,kut=0.,A=1.2):
    """vänder sig mot fönstret från k0 vid a, vajar lugnt kring c, och vänder tillbaka så att klippet är på kut vid ut"""
    def f(t):
        u=k0+t-a; h=u if u<c else c+A*np.sin((u-c)/A); g=mjuk((t-ut+.8)/.8); return n,h*(1-g)+(kut+t-ut)*g
    return f
def vinka_klart(a,L=.85,varv=2,ner=.8):
    """vinken före glidet: upp från vila (klippets ruta 24 → 48), `varv` svängar, och armen helt nere igen efter `ner` s, i vila"""
    def f(t):
        u=t-a; e=u-1-varv*L
        return 'arm',1+max(u,0) if u<1 else 2-.19*(1-np.cos(2*np.pi*(u-1)/L)) if e<0 else 2-1.1*mjuk(e/ner)
    return f
def vinka(a,k0=.7,varv=2):
    """armen upp (klippet arm, ruta 48), `varv` lugna svängar mellan ruta 48 och 39, och samma väg ner igen"""
    L=1.12
    def f(t):
        u=k0+t-a; e=u-2.-varv*L
        return 'arm',u if u<2 else 2-.19*(1-np.cos(2*np.pi*(u-2)/L)) if e<0 else max(2-e,0.)
    return f
def bortat(a):
    """vänder sig till fönstret från a (slut-tur) och går vidare i slingan bortvänd (samma bilder: slut-tur 88 = aker-loop 0)"""
    def f(t): k=(t-a)*24; return ('slut-tur',k/24) if k<88 else ('aker-loop',((k-88)%184)/24)
    return f
def titta_vidare(fran,a,v):
    """tittar på djuret och vänder sig sedan vidare mot fönstret i ett drag, utan att först svänga fram mot oss (137, Sanna 30/12: "polish nalle transition").
    buss-1 från `fran` (vändningen börjar vid a). Skarven till bortat(v): buss-1 ruta 63 är samma pose som slut-tur ruta 34 (nosen 2 px isär). Ger klippen och skarvens tid"""
    s=v+34/24; return [(fran,titta('buss-1',a,.9,4.2,s,63/24),'klipp'),(s,bortat(v),'mjuk')],s
def tittafram(a,ut):
    """buss-1 från vila vid a: vänder sig mot fönstret, vajar kring 4 s, och är tillbaka i exakt vila vid ut"""
    def f(t):
        u=max(t-a,0); h=u if u<4 else 4+1.2*np.sin((u-4)/1.2)
        if t>ut-1.05: return 'buss-1',min(6.67+t-ut+1.05,7.75)
        g=mjuk((t-ut+2.3)/1.25); return 'buss-1',h*(1-g)+6.67*g
    return f
def andas(a,ut):
    """som lugn, men börjar och slutar i exakt vila"""
    A=min(1.6,(ut-a)*.5); return lambda t:('andas',A*np.sin(np.pi*np.clip((t-a)/(ut-a),0,1))**2)
fram=lambda n,a,k0=0.,v=1.:(lambda t:(n,k0+v*(t-a)))
ett_hopp=lambda a:[(a,fram('hoppar',a,14/24),'klipp'),(a+2.1,lugn(a+2.1),'mjuk')]      # upp a+0,5, högst a+0,9, ner a+1,6
lugn=lambda a:(lambda t:('andas',4-4*np.cos((t-a)*np.pi/16) if t>a else 0.))      # stilla framifrån: andningen i halv fart
KLAPP=[(16.307,83.6),(17.077,93.6),(17.847,102.6),(18.617,113.6),(19.387,124.6),(19.9,128),(20.6,139)]      # stopptid, klippets ruta: tassarna möts på hovslagen (zebrans klapp-1 i ljudlista.md)
def klappar(t): return 'klappar',float(np.interp(t,*zip(*KLAPP)))/24

tidkarta=lambda n,*p:(lambda t:(n,float(np.interp(t,*zip(*p)))/24))                 # klippet n: (stopptid, ruta) för ruta

# ---- delarna. klipp: (från s, funktion, 'klipp' = rakt byte vid en kapning eller utanför bild, 'mjuk' = kort övertoning på samma pose) ----
B0=[1.6,7.9,13.4,19.0,24.2,27.9]
def travhopp(t,a=16.39,b=20.55): return -9*abs(np.sin(np.pi*1.3*(t-13.24)))*fonster(t,a,b,.3)       # nallen studsar på vartannat hovslag (2,6/s)
F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-tider.txt'))} if os.path.exists('plattor/fika-tider.txt') else {}      # fikapausens tider
DELAR=dict(
  vagen_in=dict(film='lager/vagen-in',ute=11.0,glid=(9.8,11.0),kam=lambda t:(0,960,540,1,2.5*np.sin(2*np.pi*1.7*(t+6.6))*mjuk((t+6.6-19.5)/1.5)),      # glidet genom fönstret: ../utsidan med GLID=1, allt efter 1 s senare
    klipp=[(0,titta('buss-3',0,2.4,3.7,4.7,4.4),'klipp'),(6.5,vinka_klart(6.5),'mjuk'),(9.75,lugn(9.75),'mjuk'),(12.3,bortat(12.3),'mjuk')],
    glad=[(8.5,9.95)],blink=[1.2,3.6,6.9,11.6]),
  giraffen=dict(film='giraffen',kam='giraff',nara=(15.44,19.97),
    klipp=[(0,bortat(-2.3),'klipp'),(6.5,titta('buss-1',8.0,.9,4.2),'klipp'),(15.44,fram('stracker',15.44,.7),'klipp'),(19.97,vinka(20.3),'klipp'),(25.3,bortat(25.3),'mjuk')],
    glad=[(10.4,11.7),(20.4,22.2)],blink=[1.6,7.9,13.4,16.0,19.2,24.6]),
  lejonet=dict(film='lejonet',kam='lejon',nara=(16.21,20.72),
    klipp=[(0,bortat(25.3-29.2),'klipp'),(7.0,titta('buss-3',7.6,1.2,3.7),'klipp'),(16.21,tidkarta('gaspar',(16.23,14),(17.3,62),(18.0,80),(19.6,126),(20.8,146)),'klipp'),(20.72,titta('buss-1',20.72,2.8,4.0,22.4,6.6),'klipp'),(23.8,lugn(23.8),'mjuk'),(25.3,bortat(25.3),'mjuk')],
    glad=[(10.5,11.9),(18.6,20.2),(21.1,23.0)],blink=[7.9,13.4,15.2,24.6],gasp=(16.51,18.41)),
  zebran=dict(film='zebran',kam='zebra',undan=780,nara=(16.39,20.55),hopp=travhopp,
    klipp=[(0,bortat(-(F['slut']-F['upp0']-.2) if F else -9.),'klipp'),(5.0,titta('buss-1',5.0,1.3,4.2),'klipp'),(16.39,klappar,'klipp'),(20.55,titta('buss-3',20.55,2.6,3.7,23.2,4.9),'klipp'),(24.7,lugn(24.7),'mjuk'),(26.0,bortat(26.0),'mjuk')],
    glad=[(11.05,12.5),(16.3,20.55),(21.7,23.5)],blink=[7.3,9.6,13.4,15.3,24.9]),
  elefanten=dict(film='elefanten',kam='elefant',nara=(15.70,20.54),stot=14.5,
    klipp=[(0,bortat(26.0-30.6),'klipp'),(6.0,titta('buss-1',6.4,.9,4.2),'klipp'),(15.70,tidkarta('fnissar',(15.73,28),(17.4,50),(18.3,66),(19.04,74),(20.6,111)),'klipp'),(20.54,titta('buss-1',20.54,2.8,4.0,23.0,6.6),'klipp'),(24.4,vinka(24.4),'mjuk'),(29.6,bortat(29.6),'mjuk')],
    glad=[(9.45,10.9),(17.75,22.7),(23.8,25.7)],blink=[8.6,12.6,23.3,28.3],forv=(14.5,17.6)),
  # 106 stopp 1: nallen tittar på sälen hela tiden, ingen närbild (Sanna 23/12: "scip this nalle scene")
  salen=dict(film='salen',kam='sal',undan=780,
    klipp=[(0,bortat(-2.3),'klipp'),(6.5,titta('buss-1',7.6,.9,4.2,23.21,6.6),'klipp'),(24.71,lugn(24.71),'mjuk'),(26.01,bortat(26.01),'mjuk')],
    glad=[(10.35,11.9),(15.6,17.75),(21.06,23.01)],blink=[7.3,9.4,13.2,15.0,19.15,25.01],
    bryn=[(7.6,'hapen'),(9.8,'av'),(15.7,'glad'),(17.5,'av')]),
  # 106 stopp 2: häpen när räven dyker, ett litet skutt i närbilden och sedan fniss
  raven=dict(film='raven',kam='rav',undan=780,nara=(21.01,25.17),fniss=(23.13,24.93),
    klipp=[(0,bortat(25.9-29.58),'klipp'),(6.5,titta('buss-1',7.6,.9,4.2),'klipp'),*ett_hopp(21.01),(25.17,titta('buss-3',25.17,2.6,3.7,27.83,4.9),'klipp'),(29.33,lugn(29.33),'mjuk'),(30.63,bortat(30.63),'mjuk')],
    glad=[(10.5,12.1),(13.2,16.6),(19.93,21.01),(22.28,25.17),(25.73,27.63)],blink=[7.4,9.5,17.03,21.28,29.63],forv=(17.78,19.68),
    bryn=[(17.63,'hapen'),(19.73,'av'),(21.53,'hapen'),(22.23,'glad'),(23.83,'av')]),
  # 106 stopp 3: häpen när valen kommer upp, blåser två gånger på rutan (imman ligger i plattan)
  valen=dict(film='valen',kam='val',undan=780,nara=(20.05,24.96),
    klipp=[(0,bortat(26.3-29.94),'klipp'),(7.0,titta('buss-1',7.4,.9,4.2),'klipp'),(20.05,lambda t:('buss-1',4+.35*np.sin((t-20.05)*1.3)),'klipp'),(24.96,titta('buss-3',24.96,2.6,3.7,27.78,4.9),'klipp'),(29.18,lugn(29.18),'mjuk'),(30.38,bortat(30.38),'mjuk')],
    glad=[(10.95,12.7),(18.00,19.70),(22.73,24.96),(25.78,27.68)],blink=[8.1,14.9,21.33,29.38],forv=(8.75,10.75),blas=[(20.56,21.20),(21.63,22.53)],
    bryn=[(8.7,'hapen'),(10.8,'av'),(13.2,'hapen'),(14.7,'av'),(22.58,'glad'),(24.38,'av')]),
  # 106 stopp 4: häpen när isbjörnen kommer, lutar sig fram i närbilden så att nosspetsen når rutan mitt för isbjörnens (KONTAKT i isbjornen.rs, 18 px till höger: de vita kanterna får plats emellan) (nos: börjar luta, framme, klippet till helbild, punkten på rutan)
  isbjornen=dict(film='isbjornen',kam='isbjorn',undan=780,nos=(21.32,22.32,26.97,(752,556)),
    klipp=[(0,bortat(-2.3),'klipp'),(6.5,titta('buss-3',7.6,1.2,3.7),'klipp'),(21.02,lambda t:('buss-3',3.7+.2*np.sin((t-21.02)*1.1)),'klipp'),(26.97,titta('buss-3',26.97,2.6,3.7,30.34,4.9),'klipp'),(31.80,lugn(31.80),'mjuk'),(32.80,bortat(32.80),'mjuk')],
    glad=[(12.05,13.60),(16.20,17.60),(24.20,26.97),(28.10,30.10)],blink=[7.4,14.40,18.40,32.10],blunda=[(22.67,23.42)],forv=(8.35,11.00),
    bryn=[(8.3,'hapen'),(11.10,'av'),(19.10,'hapen'),(20.50,'av'),(24.20,'glad'),(26.20,'av')]),
  slut=dict(film='lager/slut',ute=1e9,
    klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(25.38,titta('buss-1',25.38,3.0,4.0,26.2,6.6),'klipp'),(27.6,lugn(27.6),'mjuk'),(31.8,lugn(31.8),'klipp'),(35.65,vinka(36.0),'klipp')],iris=35.65,
    glad=[(.4,2.6),(24.18,25.3),(28.0-.23,29.6),(36.9,41.3)],blink=[3.1,8.2,14.0,26.5,30.3,36.0]))
# fikapausen (fika/): tiderna ur fika/src/main.rs (TIDER), en fil per plats: 104 är `fika`, 106 (PLATS=isen) `fika_is`. kakao.mp4 används när det är spårat (spara-ansikte.py), annars en lugn klunkfri stund
def fikan(F,namn,k0,ut=None,tidigt=False,**extra):
    """tidigt: mjölken direkt efter fikafrågan, innan rullgardinen går ner (106). k0: slingans ruta där stoppet före slutar. ut: så långt före slutet vänder sig nallen mot fönstret (som nästa stopp börjar), annars när rullgardinen går upp"""
    def franfonstret(t): k=k0-24*1.35*t; return ('aker-loop',(k-88)/24) if k>=88 else ('slut-tur',max(k,0)/24)      # vänder sig från fönstret: samma bilder baklänges, från förra stoppets sista ruta
    har=os.path.exists('klipp/720/kakao.npz'); K0=F['klunk']-(3. if har else 1.6); T0,V0,V1,V2,V3=F['ner0']-.1,F['fakta_0']+.1,F['inn_1']-.2,F['liv_1']-.05,F['inn_2']-.1; N,U=F['tack']+.1,F['slut']-ut if ut else F['upp0']+.2
    kakao=(lambda t:('kakao',min(max((t-K0)*24,0),191)/24)) if har else andas(K0,N)
    return {**dict(film=namn,kam=namn,                          # alla mjuka byten möts i exakt vila framifrån
      klipp=[(0,franfonstret,'klipp'),*([(4.2,andas(4.2,K0),'mjuk'),(K0,kakao,'mjuk')] if tidigt else [(4.2,andas(4.2,T0),'mjuk')]),(T0,tittafram(T0,V0),'mjuk'),(V0,andas(V0,V1),'mjuk'),(V1,tittafram(V1,V2),'mjuk'),
             (V2,tidkarta('stracker',(V2,0),(V2+1.25,38),((V2+F['sakslut_1'])/2,45),(F['sakslut_1']-1.1,38),(V3,0)),'mjuk'),      # högst ruta 45: längre bak trängs det bortre ögat mot nosen (Sanna 23/12: "when nalle look up the eyes move a bit odd")
             *([(V3,tittafram(V3,N),'mjuk')] if tidigt else [(V3,tittafram(V3,K0),'mjuk'),(K0,kakao,'mjuk')]),(N,andas(N,U),'mjuk'),(U,bortat(U),'mjuk')],
      glad=[(F['brum']-.2,F['ner0']-.1),(F['pop_0'],F['fakta_0']-.1),(F['pop_1'],F['liv_1']-.05),(F['pop_2'],F['liv_2']+.6),(F['klunk']-.1,F['klunk']+1.75),(F['tack']-.1,F['tack']+1.6)],
      blunda=[(F['fakta_0'],F['sakslut_0']-.35)],blink=[2.9,F['ner1']+.5,F['fraga_0']+.4,F['fraga_1']+1.2,F['fraga_2']+.8,F['liv_2']+1.7]+([] if har else [K0+1.])),**extra}
if F: DELAR['fika']=fikan(F,'fika',111)
FI={a:float(b) for a,b in (r.split() for r in open('plattor/fika-is-tider.txt'))} if os.path.exists('plattor/fika-is-tider.txt') else {}
if FI: DELAR['fika_is']=fikan(FI,'fika-is',90,ut=2.3,tidigt=True,blunda=(),huttra=(FI['liv_0']+.1,FI['liv_0']+2.1),blas=[(FI['liv_0']+.1,FI['liv_0']+1.9)],      # huttrar när flingorna faller
    bryn=[(FI['brum']-.1,'glad'),(FI['brum']+1.5,'av'),(FI['liv_0']+.1,'hapen'),(FI['liv_0']+2.,'av')])
# 106 slutet (../stopp/src/slut_isen.rs, tiderna ur TIDER): som 104, nallen vinkar på hej då
if os.path.exists('plattor/slut-is.json'):
    import json
    T=json.load(open('plattor/slut-is.json')); a_,h_,c_=T['nara'],T['hel'],T['nalle']
    DELAR['slut_is']=dict(film='lager/slut-is',ute=1e9,iris=c_,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a_,titta('buss-1',a_,3.0,4.0,a_+.82,6.6),'klipp'),(a_+2.22,lugn(a_+2.22),'mjuk'),(h_,lugn(h_),'klipp'),(c_,vinka(c_+.35),'klipp')],
      glad=[(.4,2.6),(T['ord'][2]-.2,T['ord'][2]+1.4),(T['tut'],a_-.1),(T['brum']-.2,T['brum']+1.4),(h_+.3,h_+2.),(c_+1.25,99)],blink=[3.1,7.2,14.,a_+1.1,T['da']+.8,c_+.35])
DELAR['vagen_in_is']={**DELAR['vagen_in'],'film':'lager/vagen-in-is'}
# EN=en|de|pl: språkversioner av 104. Delens svenska tid per bildruta (en-karta.mjs), plattorna i plattor/<språk>/; kameran och läget räknas fram mellan de svenska bildrutorna
EN=os.environ.get('EN',''); TID=[float(x) for x in open(f"plattor/{EN}/tid-{sys.argv[1]}.txt")] if EN and __name__=='__main__' else None
def rad(k,t):
    if not EN: return k[min(round(t*FPS),len(k)-1)]
    x=min(max(t*FPS,0),len(k)-1); i=int(x+1e-3); f=max(x-i,0); return k[i] if f<1e-3 or i+1>=len(k) else k[i]*(1-f)+k[i+1]*f
def klart(d):
    d.setdefault('nara',(9e9,9e9)); d.setdefault('ute',-1); d.setdefault('hopp',lambda t:0.)
    if isinstance(d.get('kam'),str): k=np.loadtxt(f"plattor/kamera-{d['kam']}.txt"); d['kam']=lambda t,k=k:rad(k,t)
    if d['ute']>0: l=np.loadtxt(f"plattor/lage-{d['film'][6:]}.txt"); d['lage']=lambda t,l=l:rad(l,t)
    # kapningarna ligger på samma bildruta som plattans: närmaste hopp i kamerans zoom eller nallens storlek
    z=[d['kam'](j/FPS)[3] for j in range(1100)] if d['ute']<0 else [d['lage'](j/FPS)[3] if j/FPS<d['ute']-1e-3 else 1e4 for j in range(1238)]
    hopp=[j/FPS for j in range(1,len(z)) if not .8<z[j]/z[j-1]<1.25]; snap=lambda t:min([h for h in hopp if abs(h-t)<.07] or [t],key=lambda h:abs(h-t))
    d['nara']=tuple(map(snap,d['nara'])); d['klipp']=[(snap(a) if m=='klipp' else a,g,m) for a,g,m in d['klipp']]
    if 'iris' in d: d['iris']=snap(d['iris'])
    d['hopp_t']=hopp; return d

# klipp/720/ används när filen finns där, annars klipp/ (360p). Spårningen (npz) är alltid i 640 x 360-px
def hitta(n): return next(f'{d}{n}' for d in ('klipp/720/','klipp/') if os.path.exists(f'{d}{n}.mp4') and (n in UTAN or os.path.exists(f'{d}{n}.npz')))
@functools.lru_cache(None)
def sparat(n):
    if n in UTAN: return None
    q=dict(np.load(hitta(n)+'.npz'))
    if n in ('gungar','tuggar'): q['roll']=q['nr']      # öronens linje lutar mer än ansiktet när huvudet tippar: ögonen och kinderna följer nosen
    return q
@functools.lru_cache(4)
def rutor(n): return S.las(hitta(n)+'.mp4',*((1280,840) if n=='hoppar' else (1280,720) if '/720/' in hitta(n) else (640,360)))

# stracker: huvudet lutas uppåt och bakåt, så ögon och kinder är satta för hand mot nosplattans mitt (640-px) och följs åt däremellan:
# ruta, nära ögat, bortre ögat, nära kinden, bortre ögats bredd, bortre kindens bredd
STRACK=np.array([[16,-42,-27, 41,-27, -57,6, 1,1],[22,-42,-28,37,-32,-55,5,.85,.7],[28,-41,-31,24,-41,-52,3,.65,0],[34,-39,-34,5,-45,-49,1,.55,0],[46,-39,-34,3,-45,-49,2,.55,0],
    [51,-42,-27,-13,-39,-50,8,.5,0],[56,-45,-17,-20,-35,-51,15,.5,0],[126,-45,-17,-20,-35,-51,15,.5,0]],float)
def nyckla(x):
    a=x.astype(np.float32); m=np.maximum(a[...,0],a[...,2]); al=np.clip(1-(a[...,1]-m-8)/70,0,1); a[...,1]=np.minimum(a[...,1],m); return a,al
class Pensel:
    """masker i fyra gånger subpixel, ritade i en ruta runt ansiktet"""
    def __init__(s,o,n): s.o=np.array(o); s.n=n
    def tom(s): return np.zeros((s.n,s.n),np.uint8)
    def p(s,q): return tuple(int(round(v*16)) for v in np.array(q)-s.o)
    def ell(s,c,ax,vr): m=s.tom(); cv2.ellipse(m,s.p(c),(max(int(ax[0]*16),1),max(int(ax[1]*16),1)),vr,0,360,255,-1,cv2.LINE_AA,4); return m/255.
    def linje(s,pts,b): m=s.tom(); cv2.polylines(m,[np.array([s.p(q) for q in pts],np.int32)],False,255,max(int(round(b)),1),cv2.LINE_AA,4); return m/255.
def drag(q,i,namn):
    """ögonen och kinderna i 640-px: [(mitt, bredd 0–1)], och lutningen i grader. Bortre sidan smalnar av i vridningen men hålls
    innanför huvudets kontur, strax bredvid nosplattan (Sanna 22/12: "ops the far eye is gone, revert back")"""
    m=q['m'][i]
    if namn=='stracker' and 16<=i<=126:
        v=[float(np.interp(i,STRACK[:,0],STRACK[:,k])) for k in range(1,9)]
        return [(m+v[0:2],1.),(m+v[2:4],v[6])],[(m+v[4:6],1.),(m+[max(55-1.4*(i-16),38),6],v[7])],float(q['nr'][i])
    R=float(q['R']); yg=q['yaw'][i]; y,ro=np.radians(yg),np.radians(q['roll'][i]); u=np.array([np.cos(ro),np.sin(ro)]); v=np.array([-u[1],u[0]])
    P=lambda x,yy:m+R*((x-np.sin(y))*u+yy*v); og,ki=[],[]; w=np.clip((yg-12)/24,0,1)
    for s in (-1,1):
        a=y+s*np.radians(26); b=np.cos(a)/np.cos(np.radians(26))
        og.append((P(min(np.sin(a),.80-.08*np.clip((yg-28)/8,0,1)),-.28-(.09*w+.03*np.clip((yg-28)/8,0,1) if s>0 else 0)),np.clip(b,.5,1.08)))
        a=y+s*np.radians(36); b=np.cos(a)/np.cos(np.radians(36))
        ki.append((P(min(np.sin(a),.86),.06),np.clip(b,.3,1.2)*(np.clip((34-yg)/8,0,1) if s>0 else 1)))
    return og,ki,q['roll'][i]
def ansikte(bild,inne,djup,q,i,namn,M,sk,min_):
    """bild: nallen (float), inne: masken innanför huvudets kontur, djup: px in till konturen, M: klippets px → bild, sk: skalan, min_: minen"""
    R=float(q['R']); bl,glad,gasp,forv,bryn,tugg=min_      # tugg: (styrka, varv): stängd mun som mal runt, och kinderna putar ut varannan gång
    tk,tv=tugg; tx,ty=.15*tk*np.sin(2*np.pi*tv),.09*tk*(1-np.cos(2*np.pi*tv)); puta=[1+.34*tk*np.sin(np.pi*tv)**2*(int(tv)%2==s) for s in (0,1)]
    T=lambda p:np.asarray(M)+sk*np.asarray(p); c=T(q['m'][i]); n=int(2.6*R*sk); o=np.round(c-n/2); pe=Pensel(o,n)
    ox,oy=int(o[0]),int(o[1]); a0,b0=max(oy,0),max(ox,0); a1,b1=min(oy+n,bild.shape[0]),min(ox+n,bild.shape[1])
    if a1<=a0 or b1<=b0: return
    ruta=bild[a0:a1,b0:b1]; ins=inne[a0:a1,b0:b1]; pals=ins*np.clip((135-ruta[...,2])/20,0,1)     # pals: utan nosplattan
    munp=None
    if namn=='kakao': pals=pals*np.clip((178-ruta[...,1])/12,0,1); munp=ins*np.clip((ruta[...,2]-112)/16,0,1)      # muggen och tassarna ligger framför kinderna och munnen
    def pa(mask,f,k=1.,var=None):
        w=(mask[a0-oy:a1-oy,b0-ox:b1-ox]*(ins if var is None else var)*k)[...,None].astype(np.float32); ruta[:]=ruta*(1-w)+np.array(f,np.float32)*w
    egen='j0' in q and i>=int(q['j0']); mun=float(q['mun'][i]) if 'mun' in q else 1.     # slut-tur: Flows ögon, och kind och mun som följer med runt (bygg-slut.py)
    if egen:
        if q['kind'][i][2]>.05 and i<58: kx,ky,kb=q['kind'][i]; kb*=min((58-i)/6,1); pa(pe.ell(T((kx,ky)),(11.3*sk*kb,10.4*sk),0),KIND,.84,pals)
    else:
        og,ki,gr=drag(q,i,namn); ro=np.radians(gr); u=np.array([np.cos(ro),np.sin(ro)]); v=np.array([-u[1],u[0]])
        for (p,b),pu in zip(ki,puta):
            if b>.05: pa(pe.ell(T(p),(11.3*sk*b*pu,10.4*sk*min(1,.5+b)*pu),gr),KIND,.84*min(1,3*b),pals)
        for s,(p,b) in enumerate(og):
            br=6.4*sk*b*(1+.22*forv); ho=8.1*sk*(1+.26*forv); C=T(p)
            for _ in range(60 if s else 0):                          # hela det bortre ögat innanför konturen: flyttas in mot nosen tills det får plats (Sanna 22/12)
                if not(0<=C[0]<bild.shape[1] and 0<=C[1]<bild.shape[0]) or djup[int(C[1]),int(C[0])]>=br+6.5*sk: break
                C=C-.01*R*sk*u
            pt=lambda x,yy:C+x*u+yy*v
            if glad: pa(pe.linje([pt(br*1.25*np.cos(w),3.8*sk-8.1*sk*np.sin(w)) for w in np.linspace(np.pi*.94,np.pi*.06,15)],2.9*sk),BRUN)
            elif bl>.6: pa(pe.linje([pt(br*1.15*np.cos(w),1*sk+2.9*sk*np.sin(w)) for w in np.linspace(np.pi,0,11)],2.4*sk),BRUN)
            else:
                h1=ho*(1-bl); pa(pe.ell(C,(br,h1),gr),BRUN)
                if bl<.3: pa(pe.ell(C+np.array([br*.25,-h1*.4]),(br*.3,ho*.24),gr),(255,255,255))
        if bryn is not None and bryn[4]>.01:
            styrka=float(np.clip((int(q['j0'])-i)/8,0,1)) if 'j0' in q else 1.      # borta innan Flows egna ögon tar över i vridningen
            for s,(p,b) in enumerate(og):
                w=np.linspace(-1,1,17); ny=bryn[s]-1.6*bl; inat=1 if s==0 else -1       # inåt = mot nosen
                C=T(p); far=.86 if s else 1.; hb=8.2*b*far
                pts=[C+sk*((hb*x+(1.2*inat))*u+(-ny+bryn[2]*x*x-bryn[3]*x*inat)*v) for x in w]
                pa(cv2.GaussianBlur(pe.linje(pts,3.3*sk),(0,0),max(.55*sk,.3)),BRYNF,styrka*.8*bryn[4],pals)
    if mun<=.05: return
    # munnen hänger i nosen (mått i nosbredder ur ref/nalle-ref.png): strecket från nosens underkant, leendets lägsta punkt i streckets ände
    yw=np.radians(min(q['yaw'][i],40)); nb=1.13*q['nb'][i]; f=np.sin(yw); lut=-.05*f; rn=np.radians(q['nr'][i]); u=np.array([np.cos(rn),np.sin(rn)]); v=np.array([-u[1],u[0]])   # lut: strecket följer plattans rundning en aning inåt i vridningen
    Q=lambda x,yy:T(q['n'][i]+nb*(x*u+yy*v))
    g=max(gasp,.5*forv); br=.45*(1.04 if glad else 1)*(1-.3*tk); tj=2.1*sk
    def le(x): k=br*(1-.32*max(f,0) if x>0 else 1)*(1 if mun==1 else mun**(2 if x>0 else .7)); return Q(lut+tx+x*k,.38+ty-(.22-.1*tk)*abs(x)**2.6)
    pa(pe.linje([Q(0,-.05),Q(lut*.6,.12),Q(lut+tx,.38+ty if g<.05 else .2)],tj),MUN,var=munp)
    if g<.05: pa(pe.linje([le(x) for x in np.linspace(-1,1,21)],tj),MUN,var=munp)
    else:                                                           # runt O (gäspningen, häpen): en öppen mun strax under nosen
        ho=nb*(.06+.36*g)*sk; bb=nb*(.13+.17*g)*sk*(1-.15*max(f,0)); C=Q(lut*1.6,.19+.06+.36*g); mm=pe.ell(C,(bb,ho),q['nr'][i]); pa(mm,MUN)
        if g>.4: pa(np.minimum(mm,pe.ell(C+v*ho*.75,(bb*.72,ho*.55),q['nr'][i])),(226,112,112),mjuk((g-.4)/.3))
def laget(d,namn,kt,t):
    """allt om nallen vid t utom bildpunkterna: klippets ruta, platsen, skalan, vridningen och minen (nalle() här, och nalle-tabell.py för nallen i fframes)"""
    x,q=rutor(namn),sparat(namn); nara=False; pad=0; k=x.shape[2]/640; i=int(np.clip(round(kt*24),0,len(x)-1)); vrid=0.; ute=t<d['ute']
    if ute:                                                         # utifrån: huvudet på samma plats och 15 % större och lite längre ner än 3D-nallens (Sanna 22/12: "make bear a bit bigger and move down a bit"; lage-*.txt: halsens punkt och huvudets höjd)
        _,mx,my,hh,vrid=d['lage'](min(t,d['glid'][0]-1/FPS) if 'glid' in d else t); sk=.0108*1.15*hh; M=np.array([mx+(.17 if t>d.get('iris',1e9)-1e-3 else .02)*hh-316*sk,my+.375*hh-205*sk])
        if 'glid' in d and t>d['glid'][0]:                          # samma nalle hela vägen: huvudet går mjukt från platsen i bussfönstret till platsen inne i bussen
            a,b=d['glid']; e=mjuk((t-a)/(b-a)); h=np.array([316.,125.]); p=(M+sk*h)*(1-e)+(np.array([X0,Y0])+SK*h)*e; sk=sk*(1-e)+SK*e; M=p-sk*h
    else:
        _,cx,cy,z,g=d['kam'](t); nara=d['nara'][0]-1e-3<=t<d['nara'][1]-1e-3; sk=SK*(d.get('narskala',1.48) if nara else z)
        M=np.array([900-335*sk,105-28*sk]) if nara else np.array([W/2+z*(X0-cx),H/2+z*(Y0-cy)+g*z])          # närbilden: samma storlek och plats i alla stopp
        dy=d['hopp'](t); dx=0.
        luta='nos' in d and d['nos'][0]-1<t<d['nos'][2]-1e-3
        if not nara and not luta: M[0]-=d.get('undan',0)*min(max(z-1,0),1)       # detaljen: nallen står utanför bild och kommer in när kameran går ut (Sanna 22/12)
        if 'fniss' in d: dy-=9*np.sin(np.pi*2.3*(t-d['fniss'][0]))**2*fonster(t,*d['fniss'],.2)
        if 'stot' in d: s=mjuk((t-d['stot'])/.14)-mjuk((t-d['stot']-.35)/.9); dx-=26*s; dy-=10*s; vrid=-3.2*s     # rycker till bakåt när vattnet träffar rutan
        if 'huttra' in d: dx+=5*np.sin(2*np.pi*6.5*t)*fonster(t,*d['huttra'],.3)      # små snabba darrningar i sidled
        if 'gung' in d: s=np.sin(2*np.pi*d.get('takt',.55)*(t-d['gung'][0]))*fonster(t,*d['gung'],.5); dx+=17*s; vrid+=5.5*s      # hela nallen vaggar mjukt från sida till sida
        M+=np.array([dx,dy])*(sk/SK)
        if luta:                                                    # nosspetsen går från vila till punkten på rutan, hela nallen lutar sig 4 grader
            pad=160; a,b,_,P=d['nos']; e=mjuk((t-a)/(b-a)); vrid=4*e; w=np.radians(vrid); rn=np.radians(q['nr'][i])
            sp=M+sk*(q['n'][i]+q['nb'][i]*(NOSSPETS[0]*np.array([np.cos(rn),np.sin(rn)])+NOSSPETS[1]*np.array([-np.sin(rn),np.cos(rn)]))); c=M+np.array([316,360])*sk; v=sp-c
            M+=e*(np.array([W/2+z*(P[0]-cx),H/2+z*(P[1]-cy)+g*z])-c-np.array([v[0]*np.cos(w)-v[1]*np.sin(w),v[0]*np.sin(w)+v[1]*np.cos(w)]))
            M+=pad
        if 'gung' in d and nara: M[1]-=LYFT      # ritas högre upp och flyttas ner efter vridningen, annars kapas magen snett i underkanten
    if M[0]+480*sk<0 or M[0]>W: return None
    if namn=='hoppar': M[1]-=60*sk-(.6*max(q['m'][0,1]-q['m'][i,1],0)*sk if nara else 0)                                   # klippet har 120 px mer luft uppåt (laga-hopp.py)
    lyft=LYFT if 'gung' in d and nara else 0; c=(d['lage'](t)[1],d['lage'](t)[2]) if ute else (M[0]+316*sk,M[1]+360*sk); min_=None
    if q is not None:
        bl=max([np.exp(-((t-b-.08)/.055)**2) for b in d['blink']]+[fonster(t,a,b,.3) for a,b in d.get('blunda',())]+[0]); ga=0.
        if 'gasp' in d: ga=fonster(t,*d['gasp'],.45); bl=max(bl,mjuk((ga-.2)/.3))
        if 'blas' in d: ga=max(ga,.3*max(fonster(t,a,b,.16) for a,b in d['blas']))      # liten rund mun, ögonen öppna
        fo=fonster(t,*d['forv'],.14) if 'forv' in d else 0.
        min_=(bl,any(a<=t<=b for a,b in d['glad']) and ga<.05 and fo<.05,ga,fo,bryn_vid(d,t) if 'bryn' in d else None,(fonster(t,*d['tugg'][:2],.2),max(t-d['tugg'][0],0)/d['tugg'][2]) if 'tugg' in d else (0.,0.))
    return i,k,M,sk,vrid,c,pad,lyft,min_
def nalle(d,namn,kt,t):
    if (g:=laget(d,namn,kt,t)) is None: return None
    i,k,M,sk,vrid,c,pad,lyft,min_=g; im=rutor(namn)[i]
    B=(W+2*pad,H+2*pad)                                             # luften runt om när nallen lutar sig, annars kapas örat och ärmen vid bildkanten
    while sk/k<.55: im=cv2.resize(im,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); k/=2
    s1=sk/k; A=np.array([[s1,0,M[0]+(s1-1)/2],[0,s1,M[1]+(s1-1)/2]])
    rgb,al=nyckla(im); wa=lambda x:cv2.warpAffine(x,A,B,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    rgb=np.clip(wa(rgb),0,255); al=cv2.GaussianBlur(wa(al),(0,0),max(1.25*s1,1.05*sk,.4)); al=np.clip((al-.56)*max(2.2*sk,1.8)+.5,0,1)   # trapporna från 360p slätas ut, konturen skärps igen
    hel=(al>.5).astype(np.uint8); djup=cv2.distanceTransform(hel,cv2.DIST_L2,5); inne=np.clip(djup-3.2*sk,0,1)
    if min_ is not None: ansikte(rgb,inne,djup,sparat(namn),i,namn,M,sk,min_)
    r=min(3+.01*360*sk,.03*360*sk); kant=np.clip(r-cv2.distanceTransform(1-hel,cv2.DIST_L2,5)+.5,0,1)      # 3 px + 1 % av höjden; tunnare när nallen är pytteliten
    if vrid or lyft: Rm=cv2.getRotationMatrix2D(c,-vrid,1); Rm[1,2]+=lyft; rgb,al,kant=(cv2.warpAffine(x,Rm,B,flags=cv2.INTER_LINEAR) for x in (rgb,al,kant))
    if pad: rgb,al,kant=(x[pad:-pad,pad:-pad] for x in (rgb,al,kant))
    return rgb,al[...,None],kant[...,None]*.985
TONA=5/30                                                           # mjuk skarv på framifrånposen
def bild(d,pl,j):
    """pl: plattan, och utifrån också plattan med svart respektive vit yta där nallen ska vara"""
    t=TID[j] if TID else j/FPS; K=d['klipp']; k=max(i for i,x in enumerate(K) if x[0]<=t+1e-3); ut=pl[0].astype(np.float32); ute=t<d['ute']
    if ute:
        sv=pl[1].astype(np.float32); oppen=np.clip((pl[2]-sv)/247.,0,1); oppen[oppen<.02]=0
        if not oppen.any(): return pl[0]
    def med(k):
        n=nalle(d,*K[k][1](t),t)
        if n is None: return ut
        rgb,al,ka=n; fg=253*(1-al)+rgb*al; a=1-(1-ka)*(1-al)       # kanten bakom nallen
        if ute: return ut*(1-a)+(sv+oppen*fg)*a
        b=ut*(1-ka)+253*ka; return b*(1-al)+rgb*al
    b=med(k)
    if K[k][2]=='mjuk' and t-K[k][0]<TONA: u=(t-K[k][0]+1/FPS)/(TONA+1/FPS); b=med(k-1)*(1-u)+b*u
    return np.clip(b+.5,0,255).astype(np.uint8)
def plattor(d,t0):
    f=[f"plattor/{d['film']}-{m}.mp4" for m in ('1','svart','vitt')] if d['ute']>0 else [f"plattor/{d['film']}-utan-nalle.mp4"]
    if EN: f=[x.replace('plattor/',f'plattor/{EN}/').replace(f'{EN}/lager/',f'{EN}/') for x in f]
    return [subprocess.Popen(['ffmpeg','-v','error','-ss',f'{t0:.4f}','-i',x,'-an','-vf','scale=in_color_matrix=smpte170m','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE) for x in f]
def las_en(pp):
    b=[p.stdout.read(W*H*3) for p in pp]; return None if len(b[0])<W*H*3 else [np.frombuffer(x,np.uint8).reshape(H,W,3).astype(np.int16 if n else np.uint8) for n,x in enumerate(b)]
if __name__=='__main__':
    d=klart(DELAR[sys.argv[1].replace('-','_')]); ut=sys.argv[2]; j0,j1=(int(x) for x in (sys.argv[3:5] or (0,99999)))      # bildrutor
    pp=plattor(d,max(j0/FPS-.001,0))
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-vf','scale=out_range=tv:out_color_matrix=smpte170m,format=yuv420p,setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','15','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
    j=j0
    while j<j1 and (x:=las_en(pp)): e.stdin.write(bild(d,x,j).tobytes()); j+=1
    [p.kill() for p in pp]; e.stdin.close(); e.wait(); print(sys.argv[1],'rutor',j0,j)
