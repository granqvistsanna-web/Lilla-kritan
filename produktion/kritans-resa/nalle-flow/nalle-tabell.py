"""Nallens läge och min per bildruta till fframes, som ritar nallen i samma rendering som plattan (../savann-prov/fframes/src/nalle_flow.rs).
Räknas av samma skript som lägger på nallen i Python, så klippen, minerna och språkens tider (EN=<språk>) är desamma.
[EN=de] python3 nalle-tabell.py <del> <ut.txt> [antal rutor, om EN saknas] [skriptet: lagg-pa.py, lagg-pa-djungel.py …]"""
import sys,os,subprocess,importlib.util,functools,numpy as np
del_,ut=sys.argv[1:3]; antal=int(sys.argv[3]) if len(sys.argv)>3 else 0; skript=sys.argv[4] if len(sys.argv)>4 else 'lagg-pa.py'
sp=importlib.util.spec_from_file_location('N',skript); N=importlib.util.module_from_spec(sp); sp.loader.exec_module(N); L=getattr(N,'L',N)
if L.EN and (L is N or 'djungel' in skript): import ogon_mjuka; ogon_mjuka.pa(L)      # 104, 106 och 107 på andra språk: de mjukare ögonen som de svenska filmerna har sedan 27/12 (de andra resornas skript slår på dem själva)
d=L.klart(N.delen(del_) if L is not N else L.DELAR[del_.replace('-','_')])
TID=[float(x) for x in open(f"plattor/{L.EN}/tid-{del_}.txt")] if L.EN else None
@functools.lru_cache(None)
def form(n):                                                        # klippets mått räcker, bildpunkterna läser Rust
    w,h,r=map(int,subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v:0','-show_entries','stream=width,height,nb_read_packets','-of','csv=p=0',L.hitta(n)+'.mp4'],capture_output=True,text=True,check=True).stdout.strip().strip(',').split(','))
    w,h=(1280,840) if n=='hoppar' else (1280,720) if '/720/' in L.hitta(n) else (640,360); return np.broadcast_to(np.uint8(0),(r,h,w,3))
L.rutor=form; klipp={}; fil=getattr(L,'hitta_tabell',L.hitta)      # ogon_mjuka.py: det rättade slut-tur-klippet
def ansiktet(q,i,namn,m):
    bl,glad,ga,fo,bryn,(tk,tv)=m; egen='j0' in q and i>=int(q['j0']); styrka=0. if bryn is None else bryn[4]*(float(np.clip((int(q['j0'])-i)/8,0,1)) if 'j0' in q else 1.)
    kx,ky,kb=q['kind'][i] if egen else (0,0,0); kb=kb*min((58-i)/6,1) if egen and kb>.05 and i<58 else 0.
    og,ki,gr=([((0,0),0)]*2,)*2+(0.,) if egen else L.drag(q,i,namn)
    return [bl,glad,ga,fo,styrka,*(bryn[:4] if bryn is not None else (0,)*4),tk,tv,egen,kx,ky,kb,float(q['R']),*(v for p,b in [*og,*ki] for v in (*p,b)),gr,
            float(q['mun'][i]) if 'mun' in q else 1.,q['yaw'][i],*q['n'][i],q['nb'][i],q['nr'][i],namn=='kakao']
def en(kn,t,w):
    namn,kt=kn; kt+=2e-5*bool(TID); g=L.laget(d,namn,kt,t)      # tid-filerna har fem decimaler: utan påslaget blev var tredje ruta samma som den förra i hoppet (1,25 × 24 = en klippruta per bildruta)
    if g is None: return None
    i,k,M,sk,vrid,c,pad,lyft,m=g; kid=klipp.setdefault(namn,len(klipp)); q=L.sparat(namn)
    return ' '.join(['nalle',str(kid),str(i)]+[f'{float(v):.6g}' if abs(v)<1e-3 else f'{float(v):.5f}' for v in [w,k,*M,sk,vrid,*c,pad,lyft,m is not None,*(ansiktet(q,i,namn,m) if m is not None else [])]])
rader=[]; K=d['klipp']; SV=K[-1][0] if TID and del_=='gard-fika' else 1e9
for j in range(len(TID) if TID else antal):
    t=TID[j] if TID else j/L.FPS; tn=t
    # 108: repliken "nu åker vi" är dubbelt så lång på tyska och polska, så vändningen mot fönstret gick i halv fart och hackade. Den går nu i vanlig fart, räknat från delens slut (nästa del tar vid i samma ruta)
    if t>=SV: tn=max(TID[-1]-(len(TID)-1-j)/L.FPS,K[-2][0]+L.TONA)
    k=max(i for i,x in enumerate(K) if x[0]<=tn+1e-3); u=1.       # som bild() i lagg-pa.py
    if K[k][2]=='mjuk' and tn-K[k][0]<L.TONA: u=(tn-K[k][0]+1/L.FPS)/(L.TONA+1/L.FPS)
    rader.append(f'ruta {int(t<d["ute"])}'); rader+=[x for x in ([en(K[k-1][1](tn),t,1-u)] if u<1 else [])+[en(K[k][1](tn),t,u)] if x]
with open(ut,'w') as f:
    for n in klipp: x=form(n); f.write(f"klipp {x.shape[2]} {x.shape[1]} {os.path.abspath(fil(n)+'.mp4')}\n")
    f.write('\n'.join(rader)+'\n')
