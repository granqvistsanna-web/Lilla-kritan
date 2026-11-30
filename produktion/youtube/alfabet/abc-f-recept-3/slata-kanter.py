"""Fjärilens vingar och kropp med släta kanter: cut/ -> cut-slat/ (Sanna 2026-11-30, ABC-f3 0:39 "a bit jagged").
De vita kritstrecken i vingkanten hade blivit hål i urklippet. Formen tas ur fia-faceless.png, kanten blir RIM px.
Kör från repots rot: python3 produktion/youtube/alfabet/abc-f-recept-3/slata-kanter.py"""
import cv2, numpy as np
B='assets/karaktarer/fjarilen-fia/premium/'
RIM=9
k=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1))
m0=(cv2.imread(B+'cut/fia-faceless.png',-1)[...,:3].min(2)<247).astype(np.uint8)   # hela figurens form
_,l0,st0,_=cv2.connectedComponentsWithStats(m0); m0=(l0==1+np.argmax(st0[1:,4])).astype(np.uint8)
m0=cv2.morphologyEx(cv2.morphologyEx(m0,cv2.MORPH_CLOSE,k(7)),cv2.MORPH_OPEN,k(5))
c0,_=cv2.findContours(m0,0,1); sil=np.zeros_like(m0); cv2.drawContours(sil,[max(c0,key=cv2.contourArea)],-1,1,-1)
for n in ['wing-l','wing-r','body']:
    a=cv2.imread(B+f'cut/fia-{n}.png',-1); bgr=a[...,:3]; al=a[...,3]
    hsv=cv2.cvtColor(bgr,cv2.COLOR_BGR2HSV)
    # färgytan: allt med färg (inte vita kanten och kritstrecken)
    f=((al>128)&~((hsv[...,1]<38)&(bgr.min(2)>170))).astype(np.uint8)
    nn,lab,st,_=cv2.connectedComponentsWithStats(f); f=(lab==1+np.argmax(st[1:,4])).astype(np.uint8)
    tat=(al>128).astype(np.uint8)
    E=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
    r=16 if n!='body' else 4
    if n!='body':
        yy,xx=np.mgrid[:1024,:1024]; sida=(xx<398) if n=='wing-l' else (xx>630)
        sida&=(yy>240)
        f_form=np.where(sida,(sil>0),f>0).astype(np.uint8)
    else: f_form=f
    p=cv2.copyMakeBorder(f_form,80,80,80,80,cv2.BORDER_CONSTANT)
    c=cv2.morphologyEx(p,cv2.MORPH_CLOSE,E(r))
    cs,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); m=np.zeros_like(c); cv2.drawContours(m,[max(cs,key=cv2.contourArea)],-1,1,-1)
    sg=9 if n!='body' else 2.5
    big=cv2.resize(m.astype(np.float32),None,fx=1,fy=1)
    sm=cv2.GaussianBlur(big,(0,0),sg)
    fyll=np.clip((sm-0.5)*sg*2.5+0.5,0,1)[80:-80,80:-80]   # mjuk 1 px-kant
    hard=(cv2.GaussianBlur(big,(0,0),sg)>.5).astype(np.uint8)
    d=cv2.distanceTransform(1-hard,cv2.DIST_L2,5)[80:-80,80:-80]
    rim=np.clip(RIM+0.5-d,0,1)
    # färg utanför färgytan inpaintas; seamen (vita strecket mellan vingarna) blir kvar
    inne=(hard[80:-80,80:-80]>0)
    vit=((hsv[...,1]<60)&(bgr.min(2)>175)).astype(np.uint8)
    di=cv2.distanceTransform(hard,cv2.DIST_L2,5)[80:-80,80:-80]
    behall=(di>20) if n!='body' else (di>0)
    bad=((1-cv2.erode(f,E(3)))&(~behall).astype(np.uint8)) | (vit&(~behall).astype(np.uint8)) | (1-f)&(~behall).astype(np.uint8)
    bad=cv2.dilate(bad,E(2))
    k=cv2.erode(f,E(4)).astype(np.float32)*(1-bad)
    # närmaste färg utåt + lite blandning
    src=np.where(k>0,0,1).astype(np.uint8)
    _,lb=cv2.distanceTransformWithLabels(src,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.nonzero(src==0); tab=np.zeros((lb.max()+1,3),np.float32); tab[lb[ys,xs]]=bgr[ys,xs]
    nara=cv2.GaussianBlur(tab[lb],(0,0),3)
    rng=np.random.default_rng(3); korn=cv2.GaussianBlur(rng.normal(0,1,al.shape).astype(np.float32),(0,0),1.1)*9
    nara=nara+korn[...,None]
    w=cv2.GaussianBlur(k,(0,0),1.5)[...,None]*(k[...,None]>0)
    ut=bgr*w+nara*(1-w)
    ut=np.clip(ut,0,255)
    if n!='body':   # vecket mellan vingarna: en mjuk, mörkare lila linje (det vita kritstrecket var avbrutet)
        P=np.array([[284,606],[340,622],[440,604]] if n=='wing-l' else [[748,594],[690,612],[590,604]],float)
        u=np.linspace(0,1,60)[:,None]; Q=((1-u)**2*P[0]+2*u*(1-u)*P[1]+u*u*P[2])
        ln=np.zeros(al.shape,np.uint8); cv2.polylines(ln,[np.round(Q*16).astype(np.int32)],False,255,9,cv2.LINE_AA,4)
        lw=cv2.GaussianBlur(ln.astype(np.float32)/255,(0,0),1.2)[...,None]*.75; ut=ut*(1-lw)+np.array([158,98,122],np.float32)*lw
    col=ut*fyll[...,None]+255*(1-fyll[...,None])
    A=np.maximum(fyll,rim)
    cv2.imwrite(B+f'cut-slat/fia-{n}.png',np.dstack([col,A*255]).astype(np.uint8))
    print(n,a.shape,int(f.sum()),int(hard.sum()))
