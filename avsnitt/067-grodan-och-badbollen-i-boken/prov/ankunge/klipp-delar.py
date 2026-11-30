import numpy as np,os
from PIL import Image,ImageDraw
from scipy import ndimage as nd
D='assets/rekvisita/ankunge-bok/'
im={'h':Image.open(D+'original/ankunge-hel.jpg').convert('RGB')}
# hela ankungen: den bild där (900,600) är vit och (650,250) gul
def arr(k):return np.asarray(im[k]).astype(int)
hel='h'
if 0: hel=max('ab',key=lambda k:int((arr(k)[200:260,480:560].max(2)-arr(k)[200:260,480:560].min(2)).mean()))
a=arr(hel);print('hel',hel)
P=np.asarray(Image.open(D+'original/ankunge-delar.jpg').convert('RGB')).astype(int)
H=W=1024
def fg(x): 
    m=(x.max(2)-x.min(2))>45
    return nd.binary_fill_holes(nd.binary_opening(m,iterations=1))
def big(m,n=1):
    l,k=nd.label(m);s=nd.sum(m,l,range(1,k+1));return np.isin(l,1+np.argsort(s)[-n:])
def poly(pts):
    i=Image.new('L',(W,H));ImageDraw.Draw(i).polygon(pts,fill=255);return np.asarray(i)>0
def ell(cx,cy,r):
    y,x=np.mgrid[:H,:W];return (x-cx)**2+(y-cy)**2<r*r
M=big(fg(a)); g=a[...,1];b=a[...,2];r=a[...,0]
orange=M&((r-g)>70)&(r>190)                      # näbb och ben (även den mörka konturen)
orange=nd.binary_closing(nd.binary_opening(orange),iterations=3)
yy,xx=np.mgrid[:H,:W]
beak=big(nd.binary_fill_holes(orange&(yy<430)&(xx>690)))
leg=nd.binary_fill_holes(orange&(yy>770))
L,n=nd.label(nd.binary_opening(leg,iterations=2));s=nd.sum(leg,L,range(1,n+1));ids=1+np.argsort(s)[-2:]
legs=[L==i for i in ids];legs.sort(key=lambda m:np.nonzero(m)[1].mean())
yel=M&~nd.binary_dilation(orange,iterations=2)
YEL=np.median(a[180:260,500:600].reshape(-1,3),0);print('gul',YEL)
# kritkorn: en ren gul ruta ur huvudet, speglad ut
tile=a[170:400,470:690];tex=np.pad(tile,((0,0),(0,0),(0,0)));T=np.empty((H,W,3),int)
for yi in range(0,H,tile.shape[0]):
    for xi in range(0,W,tile.shape[1]):
        t=tile[::(-1 if (yi//tile.shape[0])%2 else 1),::(-1 if (xi//tile.shape[1])%2 else 1)]
        h=min(H-yi,t.shape[0]);w=min(W-xi,t.shape[1]);T[yi:yi+h,xi:xi+w]=t[:h,:w]
def save(n,rgb,m,soft=.7,al=None):
    A=nd.gaussian_filter(m.astype(float),soft) if al is None else al
    # färgen utåt från kanten så att inget vitt läcker
    inn=nd.binary_erosion(m,iterations=2);i=nd.distance_transform_edt(~inn,return_indices=True)[1]
    c=np.where(inn[...,None],rgb,rgb[i[0],i[1]])
    Image.fromarray(np.dstack([c,np.clip(A*255,0,255)]).astype('uint8')).save(D+f'cut/ankunge-{n}.png')
# vingen
wing=poly([(294,585),(300,540),(420,505),(500,488),(560,492),(606,560),(598,640),(540,690),(440,708),(380,690),(380,672),(330,655),(325,620),(296,610)])
dark=(g<190)&wing; fillw=wing&((b<75)|(g<182))
w=big(nd.binary_fill_holes(nd.binary_closing(fillw,iterations=3)));save('vinge',a,w)
# kroppen: allt gult, vingen fylld; huvudet bort ovanför halsens kurva
base=a.copy();ww=nd.binary_dilation(w,iterations=5);base[ww]=T[ww]
# undre kanten där benen möter kroppen är kroppens egen kontur: behåll
cx,cy,R=584,290,189
body=big(nd.binary_fill_holes(nd.binary_opening(yel&~nd.binary_dilation(legs[0]|legs[1],iterations=1))))
# huvudet
HEADCUT=(ell(cx,cy,R+9)&(yy<452)&~((xx<500)&(yy>412)&(np.hypot(xx-cx,yy-cy)>R-2)))|poly([(496,425),(700,425),(700,395),(790,380),(790,436),(702,436),(690,470),(640,500),(560,500),(510,470)])
headm=body&HEADCUT
# laga huvudets högra kant under näbben: rotera ren kontur dit
rot=np.asarray(Image.fromarray(a.astype('uint8')).rotate(-62,center=(cx,cy),resample=Image.BICUBIC)).astype(int)
rotm=np.asarray(Image.fromarray((M*255).astype('uint8')).rotate(-62,center=(cx,cy)))>128
ang=np.degrees(np.arctan2(yy-cy,xx-cx)); patch=(ang>-14)&(ang<31)&(np.hypot(xx-cx,yy-cy)<R+14)&(np.hypot(xx-cx,yy-cy)>90)
hr=base.copy();hr[patch]=rot[patch]
headm=(headm&~patch)|(patch&rotm&(np.hypot(xx-cx,yy-cy)<R+8))|(ell(cx,cy,150))
headm=big(nd.binary_fill_holes(headm))
# mjuk nederkant: halsen tonas ut i kroppen
al=nd.gaussian_filter(headm.astype(float),.7)*np.clip((500-yy)/46,0,1)
hr=np.where(((yy>425)&headm&nd.binary_erosion(headm,iterations=16))[...,None],T,hr)
save('huvud',hr,headm,al=al)
# kroppen utan huvud: rundad topp under halsen
bm=body&~HEADCUT
neck=poly([(492,440),(520,432),(600,424),(680,426),(704,440),(712,470),(660,520),(540,520),(490,470)])
bm=big(nd.binary_fill_holes(nd.binary_closing(bm|neck,iterations=4)))
base[neck&bm]=T[neck&bm]
save('kropp',base,bm)
# näbben: linjen mellan halvorna (720,340) -> (850,338)
up=poly([(700,260),(880,260),(880,345),(836,348),(800,347),(770,349),(742,347),(717,336)])
save('nabb-upp',a,beak&up); dn=big(nd.binary_opening(beak&~up,iterations=2))
# undre halvan får en rot bakåt/uppåt under den övre
rotp=poly([(718,334),(770,338),(772,356),(730,360)]);c2=a.copy();OR=np.median(a[beak&(r>230)],0);c2[rotp]=OR
save('nabb-ned',c2,big(nd.binary_fill_holes(dn|rotp)))
# benen: rot upp bakom kroppen
for i,l in enumerate(legs):
    ys,xs=np.nonzero(l);top=ys.min()+14;xa=xs[(ys>top)&(ys<top+6)];x0,x1=xa.min(),xa.max()
    c=a.copy();m=l.copy();c[top-90:top+1,x0:x1+1]=a[top+2:top+3,x0:x1+1];m[top-90:top+1,x0:x1+1]=True
    save(f'ben{i+1}',c,m);print('ben',i,x0,x1,top)
print('vinge',np.nonzero(w)[1].min(),np.nonzero(w)[1].max(),'nabb',np.nonzero(beak)[1].min(),np.nonzero(beak)[0].min())
w_=Image.new('RGB',(1500,1000),(108,192,74))
for i,n in enumerate(['huvud','kropp','vinge','nabb-upp','nabb-ned','ben1']):
    m=Image.open(D+f'cut/ankunge-{n}.png').resize((490,490));w_.paste(m,(i%3*500,i//3*500),m)
w_.save('/private/tmp/claude-501/-Users-sannagranqvist-Documents-Lilla-kritan/2c3f408b-b64b-4f6e-88f5-f6d53a71e030/scratchpad/delar.jpg')
