# Friläggning av bilderna från ElevenLabs: den vita bakgrunden (sammanhängande med kanten) blir genomskinlig, bilden beskärs. python3 bilder/frilagg.py
import numpy as np
from PIL import Image
from scipy import ndimage as N
import os
B=os.path.dirname(os.path.abspath(__file__))
def fri(fil,ut,ruta=None,minst=400,storsta=True,gras=False):
    im=np.asarray(Image.open(f'{B}/original/{fil}.png').convert('RGB')).astype(float)
    if ruta: hh,ww=im.shape[:2]; x0,y0,x1,y1=ruta; im=im[int(y0*hh):int(y1*hh),int(x0*ww):int(x1*ww)]
    im=np.pad(im,((6,6),(6,6),(0,0)),constant_values=255)
    vit=(im.min(2)>232); et,_=N.label(vit); bak=et==et[0,0]
    fore=N.binary_opening(~bak,iterations=1)
    et,n=N.label(fore); st=N.sum(fore,et,range(1,n+1)); hall=[i+1 for i,s in enumerate(st) if (s==st.max() if storsta else s>minst)]
    m=np.isin(et,hall); m=N.binary_fill_holes(m) if not gras else m&(im.min(2)<205)   # gräs: allt vitt bort, även mellan stråna
    a=N.gaussian_filter(N.binary_erosion(m,iterations=1).astype(float),0.8)
    # kantens färg dras inifrån, så att inget vitt blir kvar
    inn=N.binary_erosion(m,iterations=3); idx=N.distance_transform_edt(~inn,return_distances=False,return_indices=True); f=np.where(inn[...,None],im,np.minimum(im,im[idx[0],idx[1]]+18))
    ys,xs=np.where(a>.02); r=np.dstack([f,a*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].clip(0,255).astype('uint8')
    i=Image.fromarray(r,'RGBA'); i.save(f'{B}/{ut}.png'); print(ut,i.size)
fri('sang','sang'); fri('tacke','tacke'); fri('kudde','kudde'); fri('kudde-snett','kudde-snett'); fri('gras2','grashog',storsta=False,gras=True)
for k,r in enumerate([(.63,.02,.75,.42),(.84,.02,.95,.42),(.74,.33,.85,.65),(.645,.6,.75,1),(.84,.6,.96,1)]): fri('gras',f'tuss-{k+1}',r,gras=True)
for l in ('guld','rosa','violet'): Image.open(f'{B}/original/fond-{l}.png').convert('RGB').save(f'{B}/fond-{l}.jpg',quality=93)
# kuddens kontur görs kraftigare (bilden är liten i bild och ligger grönt på grönt)
_i=np.asarray(Image.open(f'{B}/kudde-snett.png')).astype(float); _d=N.distance_transform_edt(np.pad(_i[...,3]>128,1))[1:-1,1:-1]; _k=np.clip((11-_d)/3,0,1)[...,None]*0.8
Image.fromarray(np.dstack([_i[...,:3]*(1-_k)+np.array([72,112,62])*_k,_i[...,3]]).clip(0,255).astype('uint8')).save(f'{B}/kudde-snett.png')
