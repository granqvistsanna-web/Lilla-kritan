# mammas textur: rena ovala prickar (bara hela, inga vid sömmarna), kritbrus och vita prickar
import cv2, numpy as np
im=cv2.imread('tex1.png'); H,W=im.shape[:2]
L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB)[:,:,0].astype(np.float32)
bg=(L<25).astype(np.uint8)
nara_bg=cv2.dilate(bg,np.ones((31,31),np.uint8))
avst=cv2.distanceTransform(1-bg,cv2.DIST_L2,5)
f=im.copy(); f[bg>0]=np.median(im[bg==0],axis=0)
sm=cv2.resize(f,(W//4,H//4),interpolation=cv2.INTER_AREA)
kroppRGB=cv2.resize(cv2.medianBlur(sm,41),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)
kroppL=cv2.cvtColor(kroppRGB.astype(np.uint8),cv2.COLOR_BGR2LAB)[:,:,0].astype(np.float32)
mork=np.clip(kroppL-L,0,None); mork[bg>0]=0
# ryggplattorna och andra stora mörka fält vid sömmarna lämnas som de är
karna0=cv2.morphologyEx((mork>13).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((11,11),np.uint8))
n0,lab0,st0,_=cv2.connectedComponentsWithStats(karna0)
skydd=np.zeros((H,W),np.uint8)
for k in range(1,n0):
    p=lab0==k
    if st0[k,4]>2500 and avst[p].min()<30: skydd[p]=1
skydd=cv2.dilate(skydd,np.ones((15,15),np.uint8))
spar=cv2.dilate((mork>2.5).astype(np.uint8),np.ones((11,11),np.uint8))*(1-skydd)
s=cv2.GaussianBlur(spar.astype(np.float32),(0,0),3)[:,:,None]
ut=im.astype(np.float32)*(1-s)+kroppRGB*s
karna=(mork>13).astype(np.uint8)
karna=cv2.morphologyEx(karna,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8))
karna=cv2.morphologyEx(karna,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(karna)
behall=bort=0
for k in range(1,n):
    if st[k,4]<50: continue
    p=(lab==k).astype(np.uint8)
    cs,_=cv2.findContours(p,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=cv2.convexHull(max(cs,key=len))
    if len(c)<5: continue
    (cx,cy),(a,b),ang=cv2.fitEllipse(c); a,b=a*0.92,b*0.92
    # bara prickar som ligger hela inne i en bit av texturen (inte avklippta vid sömmen) och inte är för avlånga
    e=np.zeros((H,W),np.uint8); cv2.ellipse(e,((cx,cy),(a,b),ang),1,-1)
    if skydd[int(cy) % H, int(cx) % W]: continue
    if e.sum()==0 or avst[e>0].min()<30 or max(a,b)/max(min(a,b),1)>2.0: bort+=1; continue
    farg=np.median(im[p>0],axis=0)
    lay=np.zeros((H,W),np.float32); cv2.ellipse(lay,((cx,cy),(a,b),ang),1.0,-1,lineType=cv2.LINE_AA)
    lay=cv2.GaussianBlur(lay,(0,0),1.0)[:,:,None]
    ut=ut*(1-lay)+farg*lay; behall+=1
ut[nara_bg>0]=im[nara_bg>0]; ut[skydd>0]=im[skydd>0]
rng=np.random.default_rng(7)
kropp=cv2.erode(1-bg,np.ones((21,21),np.uint8))
n1=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.2)
n2=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),6)
ut=ut+(n1/n1.std()*2.4+n2/n2.std()*1.8)[:,:,None]*kropp[:,:,None]
lay=np.zeros((H,W),np.float32)
for _ in range(550):
    x,y=rng.integers(0,W),rng.integers(0,H)
    if not kropp[y,x]: continue
    r=rng.uniform(1.8,5.0); a=rng.uniform(0.3,0.7)
    cv2.ellipse(lay,((float(x),float(y)),(r*2,r*rng.uniform(1.4,2.2)),float(rng.uniform(0,180))),a,-1,lineType=cv2.LINE_AA)
lay=np.clip(cv2.GaussianBlur(lay,(0,0),0.9),0,1)[:,:,None]*kropp[:,:,None]
ut=ut*(1-lay*0.6)+np.array([246,240,250],np.float32)*(lay*0.6)
cv2.imwrite('/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/101-var-ar-mamma/utkast-5/farg/mamma-rena-prickar.png',np.clip(ut,0,255).astype(np.uint8))
print('behållna',behall,'bort',bort)
