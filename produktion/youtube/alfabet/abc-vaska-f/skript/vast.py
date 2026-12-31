import numpy as np,cv2,sys
from PIL import Image
from scipy import ndimage
W=sys.argv[1]; D=W+'/assets/karaktarer/algen-ella/klader/flytvast/'
g=np.asarray(Image.open(D+'original/alg-med-vast.jpeg').convert('RGB')).astype(np.float32); b=cv2.bilateralFilter(g,9,30,5)
R_,G_,B_=b[...,0],b[...,1],b[...,2]
m=((R_-B_>112)&(R_>172))|((B_>R_+18)&(B_>70))|((R_>190)&(G_>150)&(B_<125))
m=ndimage.binary_opening(m,iterations=2); y,x=np.mgrid[-24:25,-24:25]; m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,(x*x+y*y<=24*24).astype(np.uint8))>0; m=ndimage.binary_closing(np.pad(m,20),iterations=7)[20:-20,20:-20]
l,n=ndimage.label(m); m=l==1+np.argmax(ndimage.sum(m,l,range(1,n+1)))
inv,n=ndimage.label(~m); s=ndimage.sum(~m,inv,range(1,n+1)); 
for i,v in enumerate(s,1):
    if v<9000: m|=inv==i
m=cv2.GaussianBlur(m.astype(np.float32),(0,0),2.5)>.5
# färgen dras ut under kanten så att inget brunt eller vitt följer med
inn=ndimage.binary_erosion(m,iterations=4); _,(iy,ix)=ndimage.distance_transform_edt(~inn,return_indices=True); rgb=g[iy,ix]
# riggens ruta (1024) i dubbel storlek: x = .519 (x - 1195.5) + 509.5, y = .519 (y - 279) + 192, mätt på hornen och klövarna
K=2; q=K*.519; M=np.float32([[q,0,K*509.5-q*1195.5],[0,q,K*192-q*279]]); w=lambda a:cv2.warpAffine(a.astype(np.float32),M,(1024*K,1024*K),flags=cv2.INTER_AREA)
al=np.clip(w(cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)),0,1); rgb=w(rgb)
kropp=np.asarray(Image.open(W+'/produktion/youtube/alfabet/abc-vaska/f/media/ella-body-tom.png').convert('RGBA').resize((1024*K,1024*K),Image.LANCZOS))[...,3]>128
d=ndimage.distance_transform_edt(al<.5); kant=np.clip(6.2*K+.5-d,0,1)*(1-ndimage.binary_erosion(kropp,iterations=5*K))      # vit kant bara utanför kroppen: på älgen ligger västen an utan kant
kant=cv2.GaussianBlur(kant.astype(np.float32),(0,0),.8)
A=al+(1-al)*kant; ut=(rgb*al[...,None]+255*((1-al)*kant)[...,None])/np.maximum(A,1e-4)[...,None]
im=Image.fromarray(np.dstack([ut,255*A]).round().clip(0,255).astype(np.uint8)); bb=im.getbbox(); bb=(bb[0]-2,bb[1]-2,bb[2]+2,bb[3]+2); im.crop(bb).save(D+'cut/vast-pa.png'); print('ruta',[v/K for v in bb])
f=Image.new('RGBA',(2048,2048),(120,190,220,255))
for n in ('ella-tail','ella-arm-l','ella-arm-r','ella-leg-l','ella-leg-r','ella-horn-l','ella-horn-r','ella-ear-l','ella-ear-r','ella-body-tom','ella-nos'): f.alpha_composite(Image.open(W+'/produktion/youtube/alfabet/abc-vaska/f/media/'+n+'.png').convert('RGBA').resize((2048,2048)))
f.alpha_composite(im); f.crop((250,150,1750,1900)).resize((750,875)).convert('RGB').save(sys.argv[2])
