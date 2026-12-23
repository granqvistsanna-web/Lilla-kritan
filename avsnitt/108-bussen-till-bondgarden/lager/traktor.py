"""Den röda traktorn i bakgrunden (108): traktorn ur Gissa siluetten, röd med gräddvita nav och utan vit kant, hjulen för sig så att de rullar.
python3 traktor.py (härifrån) → traktor-{kropp,hjul-1,hjul-2}.png här och gard-traktor-*.png i gard/media"""
import numpy as np,cv2,os
from scipy import ndimage as nd
R='../../../';d=R+'assets/rekvisita/gissa-siluett/cut/traktor-';M=R+'produktion/kritans-resa/nalle-flow/gard/media/gard-'
k,h1,h2=(cv2.imread(d+n+'.png',-1) for n in ('kropp','hjul-1','hjul-2'))
b=k[...,:3].astype(int);mx,mn=b.max(2),b.min(2);vit=nd.binary_dilation((mn>205)&(mx-mn<45),iterations=3)
a=k[...,3].copy();a[vit]=0
yy,xx=np.mgrid[:864,:1152]
for cx,cy,r in ((336,577,199),(884.5,644.5,130)):                      # hjulen i kroppen bort, bakom de lösa hjulen
    q=np.hypot(xx-cx,yy-cy); a[(q>r-6)&(q<r+14)&(b.max(2)<125)&(mx-mn<30)]=0; a[(q<=r-6)&(mx-mn<30)]=0
l,n=nd.label(a>60);sz=nd.sum(a>60,l,range(1,n+1))
for i,v in enumerate(sz,1):
    if v<1500: a[l==i]=0
k[...,3]=cv2.GaussianBlur(a,(0,0),.9)
def farg(im,fr,h,sm,vm):
    c=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2HSV).astype(float);m=(c[...,1]>45)&(c[...,0]>fr[0])&(c[...,0]<fr[1])
    c[...,0][m]=h
    for j,f in ((1,sm),(2,vm)): c[...,j][m]=np.clip(c[...,j][m]*f,0,255)
    im[...,:3]=cv2.cvtColor(c.astype(np.uint8),cv2.COLOR_HSV2BGR)
farg(k,(35,95),4,1.42,1.36); farg(h1,(10,34),19,.42,.97); farg(h2,(10,34),19,.42,.97)
for n,i in (('kropp',k),('hjul-1',h1),('hjul-2',h2)): cv2.imwrite(f'traktor-{n}.png',i); cv2.imwrite(M+f'traktor-{n}.png',i)
