"""Byter bara nallens ögon i en färdig del (ogon_mjuka.py), utan plattor (utom i skarvarna där nallen var dubbel): skillnaden mellan nallen med nya och gamla ögon läggs på delens egna bildpunkter. Allt annat, bakgrunden också, är oförändrat.
[EN=en] python3 ogon_byt.py <skript> <del> <gammal del.mp4> <ny del.mp4>       (RUTOR="från till" för en bit)      skript: lagg-pa.py, lagg-pa-djungel.py …
Skriver <ny del>.txt: ruta, största ändringen och hur väl den gamla nallen stämmer med filmen (medelfel i ljushet där ögonen byts; ska vara lågt, annars är läget fel)."""
import sys,os,subprocess,importlib.util,numpy as np,cv2
skript,del_,gammal,ut=sys.argv[1:5]; sys.argv[1:]=[del_]
sp=importlib.util.spec_from_file_location('N',skript); N=importlib.util.module_from_spec(sp); sp.loader.exec_module(N); L=getattr(N,'L',N); import ogon_mjuka
class Klipp:
    """klippets rutor packade i minnet (0,1 GB i stället för 0,5 per klipp): fyra processer med hela klipp fyllde datorns minne och disk 27/12"""
    def __init__(s,f,w=640,h=360):
        p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'scale={w}:{h}:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE); s.b=[]; s.egna=None
        while len(x:=p.stdout.read(w*h*3))==w*h*3: s.b.append(cv2.imencode('.png',np.frombuffer(x,np.uint8).reshape(h,w,3),[cv2.IMWRITE_PNG_COMPRESSION,1])[1])
        assert s.b, f'{f} går inte att läsa (tömd av iCloud?)'
        s.shape=(len(s.b),h,w,3)
    def __len__(s): return len(s.b)
    def __getitem__(s,i):
        if s.egna is not None and i in s.egna: return s.egna[i]
        x=cv2.imdecode(s.b[i],cv2.IMREAD_COLOR)
        if s.egna is not None and 37<=i<=42: s.egna[i]=x      # rutorna som ogon_mjuka.py lagar
        return x
    def copy(s): k=object.__new__(Klipp); k.b,k.shape,k.egna=s.b,s.shape,{}; return k
L.S.las=Klipp; import functools
_hitta=functools.lru_cache(6)(lambda n:Klipp(L.hitta(n)+'.mp4',*((1280,840) if n=='hoppar' else (1280,720) if '/720/' in L.hitta(n) else (640,360)))); L.rutor=_hitta
A=('rutor','drag','laget','BRUN','klart'); FORE={a:getattr(L,a) for a in A}; ogon_mjuka.pa(L); NY={a:getattr(L,a) for a in A}
def lager(v,*a):
    for x,y in v.items(): setattr(L,x,y)
    return L.nalle(*a)
YUV=np.array([[65.481,128.553,24.966],[-37.797,-74.203,112.],[112.,-93.786,-18.214]])/255      # smpte170m, som lagg-pa.py kodar
W,H=1920,1080; BYTS=('buss-1','buss-3','slut-tur')
delen=lambda v:(lager_satt(v),L.klart(dict(N.delen(del_) if L is not N else L.DELAR[del_.replace('-','_')])))[1]
def lager_satt(v):
    for x,y in v.items(): setattr(L,x,y)
PL=[None,-1]
def platta(d,j):
    """plattan utan nalle, bara där nallens kontur ändras (den dubbla nallen i skarvarna)"""
    if PL[1]!=j:
        if PL[0]: PL[0].kill()
        f=f"plattor/{d['film']}-1.mp4" if d['ute']>0 else f"plattor/{d['film']}-utan-nalle.mp4"
        if L.EN: f=f.replace('/lager/','/').replace('plattor/',f'plattor/{L.EN}/')
        PL[0]=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{max(j/30-.001,0):.4f}','-i',f,'-an','-vf','scale=in_color_matrix=smpte170m','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    PL[1]=j+1; return np.frombuffer(PL[0].stdout.read(W*H*3),np.uint8).reshape(H,W,3)
def tillyuv(x):
    y=x.astype(np.float32)@YUV.T.astype(np.float32)+np.float32([16,128,128]); c=cv2.resize(y[...,1:],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); return np.concatenate([np.rint(q).clip(16,240).astype(np.uint8).ravel() for q in (y[...,0],c[...,0],c[...,1])])
def byt(d,ny,b,j,t):
    """b: rutan som yuv420p. Ger största ändringen och medelfelet mot den gamla nallen"""
    K=d['klipp']; k=max(i for i,x in enumerate(K) if x[0]<=t+1e-3); u=(t-K[k][0]+1/30)/(L.TONA+1/30) if K[k][2]=='mjuk' and t-K[k][0]<L.TONA else 1.
    D=0; G=0; hel=0; par=[(*K[i][1](t),w) for i,w in ((k-1,1-u),(k,u)) if w>0]
    nya=[ny['klipp'][i][1](t) for i,w in ((k-1,1-u),(k,u)) if w>0]
    if t>=d['ute'] and any(round(x[1]*24)!=round(y[1]*24) for x,y in zip(nya,par)): lager_satt(NY); b[:]=tillyuv(L.bild(ny,[platta(d,j)],j)); return 255,-1.
    if not any(n in BYTS for n,_,_ in par): return 0,0
    for n,kt,w in par:
        a=lager(FORE,d,n,kt,t)
        if a is None: return 0,0
        G=G+w*(a[0]*a[1]); hel=hel+w*a[1]
        if n in BYTS: D=D+w*(lager(NY,ny,n,kt,t)[0]-a[0])*a[1]
    if np.isscalar(D) or np.abs(D).max()<1: return 0,0
    m=cv2.dilate((np.abs(D).max(2)>4).astype(np.float32),np.ones((9,9)))      # där ögonen byts helt; runt om och i konturen läggs bara skillnaden på
    ys,xs=np.nonzero((m>0)|(np.abs(D).max(2)>.5)); y0,x0=ys.min()//2*2,xs.min()//2*2; y1,x1=min(ys.max()//2*2+2,H),min(xs.max()//2*2+2,W); s=np.s_[y0:y1,x0:x1]
    Y=b[:H*W].reshape(H,W); mm=(np.abs(D[s]).max(2)>8)&(hel[s][...,0]>.98); fel=float(np.abs(Y[s]-16-G[s]@YUV[0])[mm].mean()) if mm.any() else 0.
    v=(cv2.GaussianBlur(m,(0,0),1.5)*np.clip((hel[...,0]-.9)*10,0,1))[s] if fel<20 else 0*m[s]; d3=D[s]@YUV.T; g3=G[s]@YUV.T+[16,128,128]
    Y[s]=np.clip(np.rint(Y[s]+d3[...,0]+v*(g3[...,0]-Y[s])),16,235); ner=lambda q:cv2.resize(q,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
    for c in (1,2):
        C=b[H*W+(c-1)*H*W//4:H*W+c*H*W//4].reshape(H//2,W//2); r=np.s_[y0//2:y1//2,x0//2:x1//2]; C[r]=np.clip(np.rint(C[r]+ner(d3[...,c])+ner(v)*(ner(g3[...,c])-C[r])),16,240)
    return float(np.abs(D).max()),fel
if __name__=='__main__':
    TID=[float(x) for x in open(f'plattor/{L.EN}/tid-{del_}.txt')] if L.EN else None
    L.TID=TID; d,ny=delen(FORE),delen(NY); j,j1=(int(x) for x in (os.environ.get('RUTOR','0 99999').split()))
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{max(j/30-.001,0):.4f}','-i',gammal,'-an','-f','rawvideo','-pix_fmt','yuv420p','-'],stdout=subprocess.PIPE)
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{H}','-r','30','-i','-','-an','-vf','setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','10','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
    logg=open(ut+'.txt','w')
    while j<j1 and len(x:=p.stdout.read(W*H*3//2))==W*H*3//2:
        b=np.frombuffer(x,np.uint8).copy(); st,fel=byt(d,ny,b,j,TID[j] if TID else j/30); e.stdin.write(b.tobytes())
        if st: logg.write(f'{j} {st:.0f} {fel:.1f}\n')
        j+=1
    p.kill(); e.stdin.close(); e.wait(); print(del_,'till ruta',j)
