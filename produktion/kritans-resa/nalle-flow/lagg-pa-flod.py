"""Nallen i 110 Bussen till floden: samma recept som lagg-pa.py, med tiderna ur stoppen själva (TIDER, sparade i plattor/flod-<del>.txt av rendera-flod.sh).
python3 lagg-pa-flod.py <del> film/ut.mp4 [ruta0 ruta1]      del: vagen-in-floden strutsen noshorningen krokodilen fika-floden flodhasten slut-floden
python3 lagg-pa-flod.py <del> ut-mapp <s,s,…>                stillbilder"""
import sys,os,re,json,subprocess,importlib.util,numpy as np,cv2
sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
titta,lugn,bortat=L.titta,L.lugn,L.bortat; DJUR=dict(strutsen='struts',noshorningen='noshorning',krokodilen='krokodil',flodhasten='flodhast'); FORE=dict(noshorningen='strutsen',krokodilen='noshorningen')          # flodhästen kommer efter fikapausen
skutt=lambda t,a,h=38:-h*np.sin(np.pi*np.clip((t-a)/.46,0,1))+h*.18*np.sin(np.pi*np.clip((t-a-.46)/.24,0,1))
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/flod-{n}.txt').read())}
vand=lambda T:T['tut']+2.5          # vänder sig till fönstret igen medan bussen får fart, och nästa del börjar i samma ruta
def vagen_in(): return {**L.DELAR['vagen_in'],'film':'lager/vagen-in-floden'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-floden-tider.txt'))}; T=tid('krokodilen'); l0,l1,l2=(F[f'liv_{i}'] for i in range(3))
    # fnissar när tassarna trycks ner i leran, tittar upp mot vassens toppar (stracker) och ler när den lilla krokodilen somnar
    return L.fikan(F,'fika-floden',round((T['slut']-vand(T))*24),ut=2.3,tidigt=True,blunda=[(F['fakta_2']+1.6,F['fakta_2']+2.5)],fniss=(l0+1.6,l0+3.2),
        bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l0+.2,'hapen'),(l0+.9,'glad'),(l0+2.8,'av')])
def slutet():
    T=json.load(open('plattor/slut-floden.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-floden',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[0]-.2,o[0]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-floden':vagen_in,'fika-floden':fikan,'slut-floden':slutet}
def kapa_med_plattan(n):
    """kameran ur tabellen, men kapningarna i samma ruta som i plattan: en tid mitt på rutgränsen (19,40 s) blir en ruta senare där, och då bytte nallen läge en ruta för tidigt (0:44, 25/12)"""
    k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt'); c=cv2.VideoCapture(f'plattor/flod-{n}-utan-nalle.mp4'); z=k[:,3]
    def ruta(j): c.set(cv2.CAP_PROP_POS_FRAMES,j); return cv2.resize(c.read()[1],(320,180),interpolation=cv2.INTER_AREA).astype(int)
    for j in [j for j in range(1,len(z)-1) if not .8<z[j]/z[j-1]<1.25]:
        x,y,w=(ruta(i) for i in (j-1,j,j+1))
        if abs(y-x).mean()<.3*abs(w-y).mean(): k[j]=k[j-1]; print(n,'kapningen flyttad från ruta',j,'till',j+1,file=sys.stderr)
    return lambda t:L.rad(k,t)
def delen(n):
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3
    d=dict(film='flod-'+n,kam=kapa_med_plattan(n),undan=780,
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(6.5,titta('buss-1',7.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      nara=(a,b),glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[7.4,9.4,h+.2,b-.9,u+.3])
    if n=='strutsen':        # skakar också: Flow-klippet gungar i dubbel takt och hela nallen dallrar lite
        d['klipp'][2]=(a,SKAKAR(a,b),'klipp'); d.update(huttra=(a+.35,b-.75),glad=d['glad']+[(a+.3,b)],blink=[7.4,9.4,h+.2,u+.3],bryn=[(a+.2,'glad'),(b-.8,'av')])
    if n=='noshorningen':    # kliar sig också (Sannas Flow-klipp 24/12). Utan klippet, NALLEN_KLIAR = false i ../stopp/src/floden.rs: nallen tittar på noshörningen hela tiden
        if os.path.exists('klipp/720/nallen-kliar.npz') and b>a+.5: d['klipp'][2]=(a,L.fram('nallen-kliar',a,.35),'klipp'); d['glad']+=[(a+.4,b)]; d['narskala']=1.32      # lite vidare: hela tassen på magen syns
        else: d.pop('nara'); d['klipp'][1:4]=[(6.5,titta('buss-1',7.6,.9,4.2,u-1.45,6.6),'klipp')]; d.update(glad=d['glad']+[(h+1.2,h+3.2)],blink=[7.4,9.4,13.2,h+.4,h+3.9,u+.3])
    if n=='krokodilen':      # häpen när stocken blinkar, och blundar i solen i närbilden
        o=T['vem']-1.4; d.update(forv=(o+.9,o+2.6),bryn=[(o+.8,'hapen'),(o+2.8,'av')],blunda=[(a+.55,b-.35)],blink=[5.2,9.6,h+.2,h+3.,u+.3])
    if n=='flodhasten':      # följer bubblan med blicken, rycker till när den spricker och skrattar
        p=T['harm']; d['klipp'][2:3]=[(a,titta('buss-1',a,3.9,4.1,p+1.05,7.6,.4),'klipp'),(p+1.05,L.tidkarta('fnissar',(p+1.05,2),(p+1.5,24),(p+2.1,50),(p+2.8,66),(b+.1,84)),'mjuk')]      # vänder sig till oss i vila, sedan skrattet: inga två nallar i övertoningen
        d.update(forv=(p-3.9-.9,p-3.9+.6),hopp=lambda t:skutt(t,p+.03,22),glad=d['glad']+[(p+1.,b)],bryn=[(p-4.7,'hapen'),(p-3.,'av'),(p,'hapen'),(p+1.1,'glad'),(b-.5,'av')],blink=[7.4,9.4,h+.2,a+.9,b+1.2,u+.3])
    return d
def SKAKAR(a,b,v=2.2):
    """gungar i v gånger farten: ruta 4–86, en sving till (38–86, samma läge i båda ändar) och 86–140 där den stannar av. Ca 0,9 s per sving"""
    def f(t): k=4+max(t-a-.3,0)*24*v; return 'gungar',(k if k<86 else 38+k-86 if k<134 else min(86+k-134,140))/24
    return f
if __name__=='__main__':
    n,ut=sys.argv[1:3]; d=L.klart(delen(n))
    if not ut.endswith('.mp4'):
        os.makedirs(ut,exist_ok=True)
        for t in sys.argv[3].split(','): j=round(float(t)*30); pp=L.plattor(d,max(j/30-.001,0)); cv2.imwrite(f'{ut}/{t}.jpg',cv2.resize(L.bild(d,L.las_en(pp),j)[...,::-1],(640,360),interpolation=cv2.INTER_AREA)); [p.kill() for p in pp]
        sys.exit()
    j0,j1=(int(x) for x in (sys.argv[3:5] or (0,99999))); pp=L.plattor(d,max(j0/30-.001,0))
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-an','-vf','scale=out_range=tv:out_color_matrix=smpte170m,format=yuv420p,setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','15','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
    j=j0
    while j<j1 and (x:=L.las_en(pp)): e.stdin.write(L.bild(d,x,j).tobytes()); j+=1
    [p.kill() for p in pp]; e.stdin.close(); e.wait(); print(n,'rutor',j0,j)
