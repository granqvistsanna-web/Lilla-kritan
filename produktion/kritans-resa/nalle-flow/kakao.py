"""Gör muggklippet klart (python3 kakao.py): kakaon blir varm mjölk (Sanna 22/12: "instead of kakao say varm mjölk"), tar bort ångan utanför nallen (originalet: kakao-original.mp4), och spårar huvudet på öronen och
hjässan, för muggen och ångan skymmer nosen. → klipp/720/kakao.mp4 och kakao.npz (samma nycklar som spara-ansikte.py)"""
import os,subprocess,importlib.util,numpy as np,cv2
from scipy.ndimage import gaussian_filter1d as g1
sp=importlib.util.spec_from_file_location('s','spara-ansikte.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
f='klipp/720/kakao.mp4'; o=f.replace('.mp4','-original.mp4')
if not os.path.exists(o): os.rename(f,o)
def mjolk(x,i):
    """drycken i muggen blir gräddvit: det mörkbruna innanför det gulas konvexa hölje, högst upp i muggen"""
    r,g,b=[x[...,i].astype(int) for i in range(3)]; gul=((r>170)&(b<140)&(g>.71*r)&(r-b>80)&(g<r)).astype('uint8'); gul[:640 if i<33 or i>154 else 300]=0          # muggen på väg upp eller ner: ångan över armen är också gul
    n,lab,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(gul,cv2.MORPH_OPEN,np.ones((3,3),'uint8'))); mjolk.yta=0
    if n<2 or st[1:,4].max()<80: return x
    k=1+st[1:,4].argmax(); topp=st[k,1]; nara=[j for j in range(1,n) if st[j,4]>40 and st[j,0]>st[k,0]-15 and st[j,0]+st[j,2]<st[k,0]+st[k,2]+15 and st[j,1]>topp-35]          # bakre kanten kan vara en egen bit
    topp=min(st[j,1] for j in nara); c,_=cv2.findContours(np.isin(lab,nara).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    hel=cv2.erode(cv2.fillConvexPoly(gul*0,cv2.convexHull(np.vstack(c)),1),np.ones((3,3),'uint8')); hel[720 if i>154 else topp+62:]=0
    mork=((hel==1)&(r<165)&(g<120)&(b<90)).astype('uint8'); allt=mork; mork=cv2.morphologyEx(mork,cv2.MORPH_OPEN,np.ones((3,3),'uint8'))
    n,lab,st,_=cv2.connectedComponentsWithStats(mork)
    ok=[j for j in range(1,n) if st[j,4]>60 and (st[j,2]>1.6*st[j,3] or st[j,1]+st[j,3]>715)]          # eller avklippt av bildens kant
    if not ok: return x
    ut=np.isin(lab,ok).astype('uint8'); ut=cv2.dilate(ut,np.ones((5,19),'uint8'))&allt|ut; ut=cv2.morphologyEx(ut,cv2.MORPH_CLOSE,np.ones((3,9),'uint8'))&hel; c,_=cv2.findContours(ut,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); ut=cv2.drawContours(ut,c,-1,1,-1); mjolk.yta=int(ut.sum())
    w=cv2.GaussianBlur(cv2.dilate(ut,np.ones((3,3),'uint8')).astype(np.float32),(0,0),.7)[...,None]
    return np.clip(x*(1-w)+np.array([255,247,230.])*w+.5,0,255).astype(np.uint8)
X=S.las(o,1280,720).copy(); ytor=[]; mjolk.yta=0
for i in range(len(X)): X[i]=mjolk(X[i],i) if i>27 else X[i]; ytor.append(mjolk.yta)
print('mjölk px per ruta',dict(enumerate(ytor)))
e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-c:v','libx264','-crf','8','-pix_fmt','yuv444p',f],stdin=subprocess.PIPE)
gron=np.median(X[0][:60,:200].reshape(-1,3),0); bort=[]
for x in X:
    a=x.astype(int); fast=((a[...,1]-np.maximum(a[...,0],a[...,2]))<22).astype('uint8'); fast=cv2.morphologyEx(fast,cv2.MORPH_OPEN,np.ones((5,5),'uint8'))
    n,lab,st,_=cv2.connectedComponentsWithStats(fast); beh=np.isin(lab,[j for j in range(1,n) if st[j,4]>400]).astype('uint8')
    w=cv2.GaussianBlur(cv2.dilate(beh,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7))).astype(np.float32),(0,0),.8)[...,None]
    y=x*w+gron*(1-w); bort.append(int((abs(y-x).sum(2)>40).sum())); e.stdin.write(np.clip(y+.5,0,255).astype(np.uint8).tobytes())
e.stdin.close(); e.wait(); print('ändrade px var 8:e ruta',bort[::8])
# spårningen: hela huvudets övre del (öronen, hjässan) mot första rutan, vridning + flytt. Mitten, där ångan stiger, räknas inte
q0=dict(np.load('klipp/720/andas.npz')); L=[cv2.cvtColor(cv2.resize(x,(640,360),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2GRAY) for x in X]
s0=S.matt(cv2.resize(X[0],(640,360),interpolation=cv2.INTER_AREA)); m0=np.array(s0[:2]); T=[]; W=np.eye(2,3,dtype=np.float32)
mask=np.zeros((360,640),np.uint8); mask[int(m0[1])-125:int(m0[1])-8,int(m0[0])-115:int(m0[0])+115]=255; mask[int(m0[1])-105:,int(m0[0])-22:int(m0[0])+42]=0
for g in L: c,W=cv2.findTransformECC(L[0],g,W.copy(),cv2.MOTION_EUCLIDEAN,(3,200,1e-6),mask,5); T.append([*W.ravel(),c])
T=np.array(T); print('ECC minst',T[:,6].min().round(4))
for k in range(6): T[:,k]=g1(T[:,k],1.,mode='nearest')
# nosplattan: nickar mer än öronen. Överkanten syns alltid; höjden tas ur rutorna där muggen inte skymmer den
ra=np.array([S.matt(cv2.resize(x,(640,360),interpolation=cv2.INTER_AREA)) for x in X]); j=np.arange(len(X)); fri=(j<62)|(j>114)
topp=ra[:,1]-ra[:,6]/2; hojd=np.interp(j,j[fri],ra[fri,6]); M=np.c_[g1(ra[:,0],1.5,mode='nearest'),g1(topp+hojd/2,1.5,mode='nearest')]
P=lambda p:np.c_[T[:,0]*p[0]+T[:,1]*p[1]+T[:,2],T[:,3]*p[0]+T[:,4]*p[1]+T[:,5]]
gr=np.degrees(np.arctan2(T[:,3],T[:,0])); N=len(X); d=q0['n'][0]-q0['m'][0]
np.savez(f.replace('.mp4','.npz'),m=M,yaw=np.full(N,q0['yaw'][0]),roll=gr,R=q0['R'],ra=np.zeros((N,7)),n=M+np.c_[d[0]*np.cos(np.radians(gr))-d[1]*np.sin(np.radians(gr)),d[0]*np.sin(np.radians(gr))+d[1]*np.cos(np.radians(gr))],nb=np.full(N,q0['nb'][0]),nr=.72*gr+q0['nr'][0],nra=np.zeros((N,4)),mun=np.where((j>=69)&(j<=104),0.,1.))        # mun: helt dold medan muggen är vid munnen
print('m0',m0,'andas m0',q0['m'][0],'yaw',q0['yaw'][0]); print('m',M[::16].round(1).tolist(),'lutning',gr[::16].round(1))
