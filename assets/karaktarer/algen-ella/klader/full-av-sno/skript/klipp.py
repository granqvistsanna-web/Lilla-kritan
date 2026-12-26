# Älgen full av snö (ABC väska P, 4:e uppslaget i backen), urklippt ur den ljusblå bakgrunden. Bilden / 2 är riggens ruta.
import json,numpy as np;from PIL import Image,ImageFilter;from scipy import ndimage
K='assets/karaktarer/algen-ella/klader/full-av-sno/'
a=np.asarray(Image.open(K+'original/algen-full-av-sno-1.jpeg').convert('RGB')).astype(float)
bg=np.median(a[:200].reshape(-1,3),0);print(bg)
d=np.abs(a-bg).max(2)
bak=d<15
lab,n=ndimage.label(bak); kant=np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]); 
m=~np.isin(lab,kant[kant>0]); 
# hal mellan ben/armar
for i in range(1,n+1):
    if i not in kant and (lab==i).sum()>3000 and d[lab==i].mean()<4: m&=lab!=i
m=ndimage.binary_opening(m,iterations=3); lab,n=ndimage.label(m); m=lab==1+np.argmax(ndimage.sum(m,lab,range(1,n+1)))
m=ndimage.binary_erosion(m,iterations=2)
al=ndimage.gaussian_filter(m.astype(float),1.0)
o=np.dstack([a,255*al]).round().astype(np.uint8)
im=Image.fromarray(o); bb=im.getchannel('A').point(lambda v:255*(v>3)).getbbox(); im.crop(bb).save(K+'cut/algen-full-av-sno.png')
json.dump({"flow":"original/algen-full-av-sno-1.jpeg","rigg_ruta":[bb[0]/2,bb[1]/2,(bb[2]-bb[0])/2,(bb[3]-bb[1])/2]},open(K+'cut/algen-full-av-sno.json','w'));print(bb)
