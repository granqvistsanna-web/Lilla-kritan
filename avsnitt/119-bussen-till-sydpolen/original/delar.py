import numpy as np
from PIL import Image
from scipy import ndimage as N
def delar(namn):
    a=np.asarray(Image.open(f'original/{namn}-dockark.jpeg').convert('RGB')).astype(float)
    bg=np.median(np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3)]),0)
    vit=a.min(2)>238; m=(np.abs(a-bg).max(2)>38)|vit
    m=N.binary_fill_holes(N.binary_opening(m,iterations=2)); l,n=N.label(m); ut=[]
    for i,s in enumerate(N.find_objects(l)):
        d=l[s]==i+1
        if d.sum()<2500: continue
        ut.append((s,d,a[s]))
    return ut
if __name__=='__main__':
    for n in ('albatross','sjoelefant','spackhuggare','pingvin'):
        print(n)
        for i,(s,d,a) in enumerate(delar(n)):
            r=a[d.shape[0]//2]; k=np.where(d[d.shape[0]//2])[0][0]; rand=next((j for j in range(40) if r[min(k+j,len(r)-1)].min()<225 and j>3),-1)
            print(i,'x',s[1].start,s[1].stop,'y',s[0].start,s[0].stop,'kant',rand)
