"""Delar glassen i strut (glass-body) och kula (glass-kula), så att kulan kan bli mindre. Kör i repots rot."""
import numpy as np
from PIL import Image
D='assets/rekvisita/glass-abc/cut/'
a=np.array(Image.open(D+'glass-abc.png').convert('RGBA')).astype(int); h,w=a.shape[:2]
lila=(a[...,3]>128)&(a[...,2]>a[...,0]+15)
und=np.array([np.max(np.where(lila[:,x])[0]) if lila[:,x].any() else -1 for x in range(w)])
Y=np.arange(h)[:,None]; kon_x0=lambda y:64+(y-380)*0.31; 
kula=a.copy(); bort=Y>und+1
# vid sidorna (utanför struten) följer den vita kanten med kulan
sida=(np.arange(w)<52)|(np.arange(w)>402)
bort=bort&~(sida[None,:]&(Y<400)); kula[bort,3]=0
Image.fromarray(kula.astype('uint8'),'RGBA').save(D+'glass-kula.png')
# struten: allt under kulan, och fyllt upp under den (sträck raden strax under kanten uppåt)
st=a.copy(); mask=~bort; st[mask]=0
for x in range(58,398):
    if und[x]>0: st[max(0,und[x]-2):und[x]+7,x]=[222,164,80,255]
for y in range(372,425):
    for x in range(w):
        if st[y,x,3]<200:
            xl=64+(y-385)*0.25; xr=391-(y-385)*0.25
            if xl+5<=x<=xr-5: st[y,x]=[222,164,80,255]
            elif xl-6<=x<=xr+6 and st[y,x,3]<200: st[y,x]=[255,255,255,255]
            elif xl<=x<=xr: st[y,x]=[190,130,50,255]
Image.fromarray(st.astype('uint8'),'RGBA').save(D+'glass-body.png')
