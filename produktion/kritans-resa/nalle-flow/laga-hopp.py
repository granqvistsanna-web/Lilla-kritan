"""Lagar Flow-klippet med nallens hopp (23/12): topparna på öronen var kapade i bild. Mer luft uppåt, och huvudets topp ur en hel bildruta läggs på.
python3 laga-hopp.py <flow.mp4> → klipp/720/hoppar.mp4 (1280 × 840, P px luft uppåt) och .npz"""
import cv2,numpy as np,sys,os
P=120; c=cv2.VideoCapture(sys.argv[1]); f=[]
while 1:
    r,x=c.read()
    if not r: break
    f.append(x)
def mask(x): a=x.astype(int); return ~((a[...,1]>a[...,2]+40)&(a[...,1]>a[...,0]+40))
kap=[bool(mask(x)[:3].any()) for x in f]; print('kapade',[i for i,k in enumerate(kap) if k])
def gra(x): return cv2.GaussianBlur(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY),(0,0),1.5).astype(np.float32)
ut=[]; res={}
seg=[]; i=0
while i<len(f):
    if kap[i]:
        j=i
        while kap[j]: j+=1
        seg.append((i,j)); i=j
    i+=1
H=.5; cv2.setNumThreads(2)
def liten(x): return cv2.resize(gra(x[:460,360:920]),None,fx=H,fy=H,interpolation=cv2.INTER_AREA)
def passa(ref,x,W):
    """huvudet i x (från bildens kant till hakan) mot ref, i halv storlek och beskuret"""
    m=np.zeros(x.shape,np.uint8); m[2:124,30:240]=255
    return cv2.findTransformECC(x,ref,W.copy(),cv2.MOTION_EUCLIDEAN,(3,40,1e-5),m,3)
def prova(q):
    a,b,cand=q; W=np.array([[1,0,0],[0,1,30]],np.float32); cs=[];Ws=[]
    try:
        for k in range(a,b): cc,W=passa(liten(f[cand]),liten(f[k]),W); cs.append(cc); Ws.append(W.copy())
    except cv2.error: return None
    return a,b,cand,min(cs),float(np.mean(cs)),Ws
from concurrent.futures import ThreadPoolExecutor
plan={}
for r in ThreadPoolExecutor(4).map(prova,[(a,b,c) for a,b in seg for c in (a-1,b,b+2,0)]):
    if not r: continue
    a,b,cand,mi,me,Ws=r; print(a,b,'ref',cand,'min',round(mi,4),'medel',round(me,4))
    if a not in plan or me>plan[a][0]:
        for W in Ws: W[:,2]=W[:,2]/H+(np.array([360,0])-W[:,:2]@np.array([360,0]))      # till hela rutans px
        plan[a]=(me,cand,Ws)
h,w=f[0].shape[:2]
for k,x in enumerate(f):
    o=np.empty((h+P,w,3),np.uint8); o[P:]=x; o[:P]=x[:1,:1] if kap[k] else x[:1].mean(1,keepdims=True)
    for a,b in seg:
        if a<=k<b:
            _,cand,Ws=plan[a]; W=Ws[k-a].copy(); W[:,2]-=W[:,1]*P
            t=cv2.warpAffine(f[cand],W,(w,h+P),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderValue=[int(v) for v in f[cand][2,2]])
            v=np.clip((np.arange(h+P)-P-3)/14,0,1)[:,None,None]; o=np.where(np.arange(h+P)[:,None,None]<P+17,t*(1-v)+o*v,o).astype(np.uint8)
    ut.append(o)
def tassar(x,extra=()):
    """trampdynorna och tumstrecken i händerna målas bort (fotsulorna är kvar): ljusa fläckar i pälsen, och mörka streck nära dem innanför konturen"""
    a=x.astype(int); b,g,r=a[...,0],a[...,1],a[...,2]
    inne=cv2.distanceTransform(mask(x).astype(np.uint8),cv2.DIST_L2,5)
    kram=((r>195)&(g>148)&(b>95)&(r-g>18)&(r-g<82)&(g-b>22)).astype(np.uint8); kram=cv2.morphologyEx(kram,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    n,l,st,c=cv2.connectedComponentsWithStats(kram); fyll=np.zeros(kram.shape,np.uint8); yy,xx=np.mgrid[:x.shape[0],:x.shape[1]]; hittat=[]
    mitt=[c[i][1] for i in range(1,n) if st[i,4]>4200 and 420<c[i][0]<840 and c[i][1]<P+420]; grans=P+(590 if mitt and min(mitt)<P+280 else 720)      # i luften syns sulorna nedtill
    for i in range(1,n):
        cx,cy=c[i]; A=st[i,4]
        if not 60<A<4200 or 420<cx<840 and cy<P+400 or cy>grans or st[i,3]>75: continue      # nosplattan, sulorna och ränderna
        ring=cv2.dilate((l==i).astype(np.uint8),np.ones((13,13),np.uint8))>0; ring&=l!=i; m=np.median(a[ring],0)
        if m[2]-m[1]>95 or m[2]<m[1]+20: continue                    # rött runt om: en rand på tröjan
        hittat.append((int(cx),int(cy),int(A))); lagt=348<cx<908      # armen nere vid tröjan: bara fläcken, aldrig konturen
        q=cv2.dilate((l==i).astype(np.uint8),np.ones((9,9),np.uint8)); fyll|=q&(r>135).astype(np.uint8)&(r-g<100).astype(np.uint8) if lagt else q
        if not lagt: fyll|=cv2.dilate(((np.hypot(xx-cx,yy-cy)<62)&(r<158)&(inne>9)).astype(np.uint8),np.ones((9,9),np.uint8))&(inne>6).astype(np.uint8)
    for cx,cy in extra:                                                # en suddig bildruta där dynan inte syns tydligt: platsen räknas ur de två nästa
        fyll|=((np.hypot(xx-cx,yy-cy)<30)&(inne>6)).astype(np.uint8); hittat.append((int(cx),int(cy),0))
    if not hittat: return x,hittat
    # mjuk fyllning: pälsens färg runt om, utjämnad, så att handen får samma jämna skuggning
    pals=((r-g>38)&(r-g<92)&(r>140)&(inne>8)&(cv2.dilate(fyll,np.ones((5,5),np.uint8))==0)).astype(np.float32)
    ut=x.copy(); v=lambda q:cv2.resize(cv2.GaussianBlur(cv2.resize(q,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),4),(q.shape[1],q.shape[0]))
    for cx,cy,_ in hittat:
        R=np.s_[max(cy-110,0):cy+110,max(cx-110,0):cx+110]; X=x[R].astype(np.float32); p=pals[R]
        y=v(X*p[...,None])/np.maximum(v(p),1e-4)[...,None]
        w=cv2.GaussianBlur(fyll[R].astype(np.float32),(0,0),1.6)[...,None]*np.clip((inne[R]-4)/3,0,1)[...,None]; ut[R]=np.clip(X*(1-w)+y*w,0,255).astype(np.uint8)
    return ut,hittat
with ThreadPoolExecutor(4) as e: r=list(e.map(tassar,ut))
for k in range(len(ut)-2):
    v=[[h[:2] for h in r[k+n][1] if h[0]<420] for n in (0,1,2)]
    if not v[0] and v[1] and v[2]: r[k]=tassar(ut[k],[tuple(2*np.array(v[1][0])-v[2][0])])
ut=[a for a,_ in r]; print('tassar',{k:h for k,(_,h) in enumerate(r) if h})
import subprocess
e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h+P}','-r','24','-i','-','-c:v','libx264','-crf','12','-pix_fmt','yuv420p','klipp/720/hoppar.mp4'],stdin=subprocess.PIPE)
[e.stdin.write(a.tobytes()) for a in ut]; e.stdin.close(); e.wait()
# ansiktet: nosplattan och öronens lutning spåras, huvudet är rakt fram hela tiden
import importlib; A=importlib.import_module('spara-ansikte'); L0=A.las; A.las=lambda f,w=640,h=360:L0(f,w,h*7//6)
K='klipp/720/hoppar.mp4'; q=A.spara(K); q['yaw'][:]=np.median(q['yaw'][:6]); q.update(A.nos(K,q)); q['roll']=q['nr']; np.savez('klipp/720/hoppar.npz',**q)
print('mitt',np.round(q['m'][::8]).astype(int).tolist(),'nr',np.round(q['nr'][::8]).astype(int).tolist(),'R',q['R'],'yaw',q['yaw'][0])
