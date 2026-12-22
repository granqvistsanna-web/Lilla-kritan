"""Slutet där nallen vänder sig till fönstret igen: buss-1 (början av vridningen) → vander-sig (hela vägen bort).
python3 bygg-slut.py → klipp/720/slut-tur.mp4 + .npz. Klippen möts där huvud, nosplatta och nos ligger lika (buss-1 ruta 38, vander-sig ruta 33),
med två mellanrutor som förs ihop med optiskt flöde. Flows bortre öga syns tills det når konturen, sedan målas det bort; närmaste ögat är Flows från ruta EGET, innan dess ritas det i kod."""
import subprocess, importlib.util, numpy as np, cv2
sp=importlib.util.spec_from_file_location('s','spara-ansikte.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
A0,A1,V0,V1,N=4,38,33,120,2; EGNA=0                         # rutor; EGNA = så många rutor av vander-sig som får ögat ritat i kod (blinkningen)
B=S.las('klipp/720/buss-1.mp4',1280,720); V=S.las('klipp/720/vander-sig.mp4',1280,720)[V0:V1].copy()
def ogon(x):
    """mörka ovaler på pälsen (inte nosen eller konturen), i 1280-px: [x,y,mask]"""
    a=x.astype(int); fg=(a[...,1]-np.maximum(a[...,0],a[...,2])<50).astype('uint8'); inne=cv2.distanceTransform(fg,cv2.DIST_L2,5)>9
    d=((a.sum(2)<190)&inne).astype('uint8'); d[:190]=0; d[330:]=0; n,lab,st,c=cv2.connectedComponentsWithStats(d); ut=[]
    for k in range(1,n):
        w,h,ar=st[k,2:]
        if h<20 or ar<90 or w>h*1.05: continue                # nosen är bredare än hög
        ut.append((c[k][0],c[k][1],lab==k))
    return sorted(ut,key=lambda o:o[0])
def bort(x,m,vid=11,ner=720):
    """målar ett öga med pälsens färg runt om, utan att röra kontur, nos eller nosplatta"""
    a=x.astype(float); r,g_,b_=a[...,0],a[...,1],a[...,2]; Y,X=np.nonzero(m); m=np.zeros(m.shape,'uint8'); cv2.fillConvexPoly(m,cv2.convexHull(np.c_[X,Y].astype(np.int32)),1); hel=cv2.dilate(m,np.ones((5,5),'uint8')); fg=(g_-np.maximum(r,b_)<50).astype('uint8'); d=cv2.distanceTransform(fg,cv2.DIST_L2,5)
    pals=(r>170)&(g_<165)&(g_>105)&(b_<115)&(d>9); ring=cv2.dilate(m,np.ones((41,41),'uint8')).astype(bool)&pals; f=np.median(a[ring],0)
    yta=cv2.dilate(m,np.ones((vid,vid),'uint8'))*((b_<125)|(hel>0))*(d>6); yta[ner:]=0; w=cv2.GaussianBlur(yta.astype(np.float32),(0,0),1.2)[...,None]*(d>5)[...,None]; return (a*(1-w)+f*w).astype(np.uint8)
def mindre(x,c,k):
    """Flows öga krymps med faktorn k kring sin mitt, så att det är lika stort som ögonen i kod"""
    y0,x0=int(c[1])-60,int(c[0])-60; yy,xx=np.mgrid[:120,:120].astype(np.float32); dx,dy=xx-c[0]+x0,yy-c[1]+y0; w=np.clip((36-np.hypot(dx,dy))/16,0,1); w=w*w*(3-2*w); s_=1+(1/k-1)*w
    r=x[y0:y0+120,x0:x0+120].copy(); x[y0:y0+120,x0:x0+120]=cv2.remap(r,(c[0]-x0+dx*s_).astype(np.float32),(c[1]-y0+dy*s_).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); return x
V0r=V[0].copy()                                             # mellanrutorna får ögonen i kod: Flows ögon målas bort i den ruta de förs ihop med
for _,ey,m in ogon(V0r)[:2]: V0r=bort(V0r,m,7,int(ey)+22)
nara=np.full((len(V),2),np.nan)
for i in range(len(V)):
    o=ogon(V[i])
    if not o or i>28: continue
    if i==0 or np.hypot(*(np.array(o[0][:2])-nara[i-1]))<20: nara[i]=o[0][:2]
    else: continue
    for j,(ex,ey,m) in enumerate(o):
        if (j==1 and 5<=i<7 and ey<nara[i][1]+8) or (j==0 and i<EGNA): V[i]=bort(V[i],m)
        elif j==0 and i>=EGNA: V[i]=mindre(V[i],(ex,ey),.8+.2*min((i-EGNA)/18,1))
print('närmaste ögat',[None if np.isnan(p[0]) else (round(p[0]),round(p[1])) for p in nara[:30]])
# mellanrutorna
a,b=B[A1],V0r; g=lambda x:cv2.cvtColor(x,cv2.COLOR_RGB2GRAY); D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); fab,fba=D.calc(g(a),g(b),None),D.calc(g(b),g(a),None)
yy,xx=np.mgrid[:720,:1280].astype(np.float32); vr=lambda x,f,k:cv2.remap(x,xx+f[...,0]*k,yy+f[...,1]*k,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(float)
def blanda(p,r,u):                                                 # där bara den ena rutan är grön väljs en av dem, annars blir kanten grågrön
    gr=lambda x:x[...,1]-np.maximum(x[...,0],x[...,2])>40
    olika=(gr(p)!=gr(r))[...,None]; return np.where(olika,p if u<.5 else r,p*(1-u)+r*u).astype(np.uint8)
mell=[blanda(vr(a,fba,u),vr(b,fab,1-u),u) for u in ((k+1)/(N+1) for k in range(N))]
ut=[*B[A0:A1+1],*mell,*V]; j0=A1-A0+1+N; print('rutor',len(ut),'vander-sig börjar på',j0)
# ansiktet: spårningen ur buss-1, sedan vander-sig
q=dict(np.load('klipp/720/buss-1.npz')); R=float(q['R']); d=np.array([S.matt(cv2.resize(x,(640,360),interpolation=cv2.INTER_AREA)) for x in V[:6]])
qv=dict(m=d[:,:2],yaw=np.degrees(np.arcsin(np.clip((d[:,0]-d[:,2])/R,-.9,.9))),roll=d[:,4])

def nosen(x,mx,my):                                                 # nosens underkant och bredd i 640-px: största mörka klumpen vid plattan
    r=cv2.GaussianBlur(x,(0,0),1).astype(int); mk=(r.sum(2)<250).astype('uint8'); mk=cv2.morphologyEx(mk,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
    _,lab,st,c=cv2.connectedComponentsWithStats(mk); k=1+np.argmin(np.hypot(c[1:,0]-mx,c[1:,1]-my)+1e3*(c[1:,0]<mx-15)); Y,X=np.nonzero(lab==k); return np.array([(np.percentile(X,1)+np.percentile(X,99))/4,np.percentile(Y,99)/2,(np.percentile(X,99)-np.percentile(X,1))/2])
nv=[]; p=(q['n'][A1]-[0,8])*2
for x in V[:16]: e=nosen(x,*p); nv.append(e); p=(e[0]*2,e[1]*2-18)
nv=np.array(nv); print('nos',nv.round(0).tolist())
def ihop(f,s):
    f,s=np.asarray(f,float),np.asarray(s,float); s=np.concatenate([s,np.repeat(s[-1:],len(V)-len(s),0)]); u=((np.arange(N)+1)/(N+1)).reshape((-1,)+(1,)*(f.ndim-1)); return np.concatenate([f[A0:A1+1],f[A1]*(1-u)+s[0]*u,s])
ny=dict(m=ihop(q['m'],qv['m']),yaw=ihop(q['yaw'],qv['yaw']),roll=ihop(q['roll'],qv['roll']),n=ihop(q['n'],nv[:,:2]),nb=ihop(q['nb'],np.r_[nv[:6,2],nv[6:,2]]),nr=ihop(q['nr'],np.zeros(16)),R=R)
# kinden efter bytet: huvudets vridning räknas ur Flows öga (26° från nosen, kinden 36°), och kinden smalnar av och försvinner bakom kanten
L=np.array([np.nonzero(np.ptp(x[250].astype(int),1)*0+(x[250,:,1].astype(int)-np.maximum(x[250,:,0],x[250,:,2]).astype(int)<50))[0].min() for x in V])/2.
ok=~np.isnan(nara[:,0]); I=np.arange(len(V)); s=np.clip((nara[ok,0]/2-(L[ok]+R))/R,-.99,.99); vrid=np.degrees(np.arcsin(s))+26; f=np.polyfit(I[ok],vrid,2 if ok.sum()>6 else 1)
vr2=np.interp(I,I[ok],vrid); sist=I[ok][-1]; k=max(np.median(np.diff(vrid)[-6:]),2.5); vr2[sist+1:]=np.minimum(vrid[-1]+k*(I[sist+1:]-sist),150); vr2=S.g1(vr2,1.2)
print('vridning',vr2[:34].round(0)); eyy=np.interp(I,I[ok],nara[ok,1]/2); al=np.radians(vr2-36)
kind=np.c_[L+R+R*np.sin(al),eyy+.34*R,np.maximum(np.cos(al),0)*np.clip((108-vr2)/16,0,1)/np.cos(np.radians(36))]
mun=np.clip((68-vr2)/14,0,1); ny['j0']=j0+EGNA; ny['kind']=np.concatenate([np.zeros((j0,3)),kind]); ny['mun']=np.concatenate([np.ones(j0),mun]); ny['vrid']=np.concatenate([np.zeros(j0),vr2])
np.savez('klipp/720/slut-tur.npz',**ny)
e=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1280x720 -r 24 -i - -an -c:v libx264 -crf 10 -pix_fmt yuv420p klipp/720/slut-tur.mp4'.split(),stdin=subprocess.PIPE); e.stdin.write(np.array(ut).tobytes()); e.stdin.close(); e.wait()
