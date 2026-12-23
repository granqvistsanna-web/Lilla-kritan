"""Träd och buskar till 108, ritade i kod: släta former utan kontur, svagt kritkorn och några ljusa kritdrag, brun stam, som savannens träd
(Sanna 2026-12-23: "make trees a bit darker for better contrast", "make new bush assets and trees shall have brown stam").
python3 vaxter.py  → gard/media/gard-trad.png, gard-buske.png, gard-buske-2.png, gard-buske-nara.png (samma buske i dubbel storlek till närbilderna)
och ladan ur 076 (assets/rekvisita/ladugard) utan sin vita kant → form-lada.png, gard-lada.png, och dess kontur → gard/data/lada.json"""
import os, shutil, cv2, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); R=H+'/../../../'; M=R+'produktion/kritans-resa/nalle-flow/gard/media/'
SS=3; sud=lambda x,s:cv2.GaussianBlur(x,(0,0),s)
def rita(namn,w,h,klot,botten,fro,farg,stam=None,skala=1,drag=()):
    """klot: (x, y, rx, ry). farg: (bas, skugga, ljus) i RGB. drag: (x, y, längd) ljusa kritdrag"""
    k=SS*skala; W_,H_=w*k,h*k; r=np.random.default_rng(fro); Y,X=np.mgrid[0:H_,0:W_].astype(np.float32)/k
    brus=lambda s:(lambda n:n/n.std())(cv2.resize(sud(r.normal(size=(h*2,w*2)).astype(np.float32),s),(W_,H_),interpolation=cv2.INTER_CUBIC))
    v1,v2,korn=brus(14),brus(14),brus(.7)
    def massa(dx=0,dy=0,f=1.):      # mjuk förening av kloten med lite handritad kant
        d=np.full(X.shape,9e9,np.float32)
        for x,y,a,b in klot: d=np.minimum(d,(np.hypot((X+1.3*v1-x-dx)/(a*f),(Y+1.3*v2-y-dy)/(b*f))-1)*min(a,b))
        return d
    mask=lambda d,m=.6:np.clip(.5-d/m,0,1)
    d=massa(); a=mask(d)*mask(Y+.8*v1-botten); bas,sk,lj=(np.array(c,np.float32) for c in farg)
    ut=np.broadcast_to(bas,(H_,W_,3)).copy(); y0=min(y-b for _,y,_,b in klot)
    lagg=lambda m,c:ut*(1-m[...,None])+c*m[...,None]
    ut=lagg(np.clip(mask(-massa(-.045*w,-.075*h,.97)+1.2*korn,5)*.62,0,1),sk)                        # undersidan i skugga
    def kritdrag(lista,tj):          # sneda kritdrag, lite böjda
        m=np.zeros((H_,W_),np.uint8)
        for x,y,l in lista: cv2.polylines(m,[np.int32(np.array([(x+l*u,y-.5*l*u-.1*l*np.sin(np.pi*u)) for u in np.linspace(0,1,12)])*k)],False,255,int(tj*k),cv2.LINE_AA)
        return sud(m,.4*k).astype(np.float32)/255*np.clip(.62+.32*korn,0,.95)
    yt=mask(-massa(-.09*w,-.14*h,.93)+1.2*korn,4); ut=lagg(np.clip(yt*kritdrag([(r.uniform(0,w),r.uniform(y0+.3*(botten-y0),botten+20),r.uniform(26,52)) for _ in range(int(w*h/2600))],4.5),0,1)*.6,sk)   # skuggan slutar i kritdrag
    ut=lagg(kritdrag(drag,5),lj)
    if stam:                                                                                       # stammen bakom kronan, med två grenar upp i den
        s=np.zeros((H_,W_),np.uint8)
        for poly in stam: cv2.fillPoly(s,[np.int32(np.array(poly)*k)],255,cv2.LINE_AA)
        s=sud(s,1.2*k); s=np.clip((s.astype(np.float32)/255-.5)*6+.5,0,1); cx=np.mean([p[0] for p in stam[0]])
        br=np.array((168,100,62),np.float32)*(1-.24*np.clip((X-cx)/16,0,1)[...,None]); br=br*(1-.22*np.clip((botten+26-Y)/22,0,1)*(Y>botten-30))[...,None]
        ut=br*(1-a[...,None])+ut*a[...,None]; a=np.maximum(a,s)
    ut=ut*(1+.022*korn[...,None]); q=np.dstack([ut[...,::-1],a*255]); q[...,:3]*=a[...,None]
    q=cv2.resize(q,(w*skala,h*skala),interpolation=cv2.INTER_AREA); al=q[...,3:]/255; q[...,:3]=np.where(al>.004,q[...,:3]/np.maximum(al,.004),bas[::-1])
    cv2.imwrite(M+namn+'.png',np.clip(q+.5,0,255).astype(np.uint8))
TRAD=((92,140,64),(66,110,50),(134,176,92)); BUSKE=((84,133,61),(58,101,46),(128,172,88))
rita('gard-trad',408,595,[(204,215,150,150),(96,232,88,86),(312,232,88,86),(136,122,98,92),(272,120,98,92),(204,86,92,78),(150,318,96,74),(262,318,94,74)],1e4,3,TRAD,
     [[(182,592),(190,470),(186,360),(222,360),(219,470),(230,592)]],drag=[(96,120,46),(120,140,34),(176,62,44),(262,92,40),(66,226,34),(286,214,38),(180,196,30)])
B1=[(262,200,150,130),(84,214,76,78),(442,216,74,76),(168,130,92,104),(330,122,94,102),(250,96,84,88),(40,246,34,40),(488,248,34,38)]
for n,s in (('gard-buske',1),('gard-buske-nara',2)): rita(n,527,290,B1,286,5,BUSKE,skala=s,drag=[(122,92,44),(146,112,32),(224,52,42),(312,72,44),(336,94,30),(52,196,30),(420,190,34),(236,150,34)])
rita('gard-buske-2',527,290,[(264,214,176,96),(120,196,108,98),(300,160,122,122),(432,210,86,82),(52,246,46,44)],286,8,BUSKE,drag=[(74,152,42),(98,172,30),(258,88,46),(284,108,34),(410,176,34),(196,190,32)])
q=cv2.imread(R+'assets/rekvisita/ladugard/cut/ladugard.png',cv2.IMREAD_UNCHANGED); inne=cv2.distanceTransform((q[...,3]>127).astype(np.uint8),cv2.DIST_L2,5)
q[...,3]=np.minimum(q[...,3],np.clip(inne-9,0,1)*255)
for n in ('form-lada','gard-lada'): cv2.imwrite(M+n+'.png',q)
shutil.copy2(R+'assets/rekvisita/ladugard/cut/ladugard-kontur.json',M+'../data/lada.json')
# introts karta: samma lada, stående på underkanten i samma 640:560-ruta som förut
r=np.zeros((874,999,4),np.uint8); r[:, (999-890)//2:(999-890)//2+890]=q; y=np.where(q[...,3].max(1)>20)[0].max(); r=np.roll(r,872-y,0); cv2.imwrite(R+'produktion/kritans-resa/nalle-flow/intro/media/lada.png',r)
