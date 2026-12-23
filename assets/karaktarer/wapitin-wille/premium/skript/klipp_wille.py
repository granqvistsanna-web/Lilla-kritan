"""Klipper om wapitins öron, ben och svans ur wille-faceless.png (QA 2026-12-23): konstens pixlar utanför kroppen + målad rot bakom den."""
import sys; from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
R=Path('/Users/sannagranqvist/Documents/Lilla-kritan'); sys.path.insert(0,str(R/'verktyg')); import tunn_kant
P=R/'assets/karaktarer/wapitin-wille/premium'; UT=Path(sys.argv[1])
src=np.asarray(Image.open(P/'wille-faceless.png').convert('RGB')).astype(int)
fyll=nd.binary_opening((np.ptp(src,-1)>28)|(src.max(-1)<110),iterations=1)
yy,xx=np.mgrid[:1024,:1024]
# korn ur en ren bit av kroppen, speglat till hela rutan
bit=src[430:500,330:430].astype(float).mean(-1); bit-=nd.gaussian_filter(bit,12); bit=np.clip(bit,-10,10)
korn=np.pad(bit,((0,1024-70),(0,1024-100)),mode='symmetric')
def under(a,b,skift):   # sidan av linjen a-b, flyttad skift px utåt; positiv = till höger om riktningen a->b (y nedåt)
    d=np.array(b,float)-a; n=np.array([-d[1],d[0]])/np.hypot(*d); return (xx-a[0])*n[0]+(yy-a[1])*n[1]>skift
# namn: (snittets två hörn a, b, skift, ruta runt delen, rotens mitt, rotens radie)
D={'ear-l':((352,302),(318,342),9,(150,190,360,350),(362,346),19),
   'ear-r':((702,342),(668,302),9,(660,190,880,350),(660,346),19),
   'leg-l':((470,824),(386,803),2,(375,785,485,930),(430,752),37),
   'leg-r':((653,797),(567,821),2,(555,780,665,930),(610,748),37),
   'tail':((737,713),(691,763),6,(685,690,790,785),(690,722),19)}
for n,(a,b,sk,(x0,y0,x1,y1),c,r) in D.items():
    sida=under(a,b,sk)
    if not sida[(y0+y1)//2 if n[0]!='l' else 880,{'ear-l':200,'ear-r':830,'leg-l':428,'leg-r':610,'tail':765}[n]]: sida=under(b,a,sk)
    m=fyll&sida&(xx>=x0)&(xx<x1)&(yy>=y0)&(yy<y1); lab,k=nd.label(m); m=lab==1+np.argmax(nd.sum(m,lab,range(1,k+1))); m=nd.binary_fill_holes(m)
    # roten: konvext hölje mellan snittet (in i delen lite) och en cirkel bakom kroppen
    from scipy.spatial import ConvexHull
    rand=np.argwhere(m&nd.binary_dilation(~sida,iterations=3))[:,::-1]
    v=np.linspace(0,2*np.pi,60); pts=np.vstack([rand,np.c_[c[0]+r*np.cos(v),c[1]+r*np.sin(v)]]); h=pts[ConvexHull(pts).vertices]
    im=Image.new('L',(1024,1024)); ImageDraw.Draw(im).polygon([tuple(map(float,p)) for p in h],fill=1); rot=np.asarray(im)>0
    allt=m|rot; allt=nd.gaussian_filter(allt.astype(float),1.2)>.5
    nara=m&(nd.distance_transform_edt(~rot)<45)&(nd.distance_transform_edt(allt)>9); s=src[nara]
    brun=s[(s[:,2]<110)&(s[:,0]>150)]; brun=np.median(brun,0)
    kant=m&(nd.distance_transform_edt(allt)<5)&(src[...,2]<90)&(src.max(-1)>120); mork=np.percentile(src[kant],30,axis=0)
    rgb=np.where(True,brun,brun)+korn[...,None]*.8
    if n=='tail':
        kr=np.median(s[s[:,2]>170],0) if (s[:,2]>170).any() else np.array([243,226,203]); rgb=np.where((yy>757+(699-xx)*.3)[...,None],kr,rgb)
    d=nd.distance_transform_edt(allt); k=np.clip((5.5-d+korn*.12)/1.6,0,1)[...,None]; rgb=rgb*(1-k)+mork*k
    w=np.clip(nd.distance_transform_edt(m)/4,0,1)*m   # mjuk övergång konst -> rot, bara vid snittet
    langt=nd.distance_transform_edt(~(rot&~m))>5; w=np.where(langt,m*1.,w)
    ok=nd.binary_erosion(m&fyll&(np.ptp(src,-1)>38)|(m&(src.max(-1)<110)),iterations=2); _,(iy,ix)=nd.distance_transform_edt(~ok,return_indices=True)
    im2=np.where((nd.distance_transform_edt(m)<4)[...,None]&~ok[...,None],src[iy,ix],src); fin=im2*w[...,None]+rgb*(1-w[...,None]); utan=~m&~rot; fin=np.where(utan[...,None],src[iy,ix],fin)
    rgba=np.dstack([np.where(allt[...,None],fin,255),allt*255]).clip(0,255).astype(np.uint8)
    for mapp,kb in (('cut',10),('cut-tunn',6.5)):
        (UT/mapp).mkdir(parents=True,exist_ok=True); f,al=tunn_kant.ny_alfa(rgba,kb); Image.fromarray(np.dstack([f,(al*255).astype('uint8')])).save(UT/mapp/f'wille-{n}.png',optimize=True)
    print(n,brun,mork,m.sum())
W=Image.new('RGB',(2000,900),(90,150,220)); x=0
for n in D:
    i=Image.open(UT/'cut-tunn'/f'wille-{n}.png'); i=i.crop(i.getchannel('A').getbbox()); k=min(390/i.width,850/i.height); i=i.resize((int(i.width*k),int(i.height*k))); W.paste(i,(x,10),i); x+=400
W.save(UT/'prov.jpg')
