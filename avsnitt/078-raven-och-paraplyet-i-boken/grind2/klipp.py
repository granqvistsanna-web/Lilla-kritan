"""Klipper alla tagningar (färgytan som mask, ny jämn vit kant 1 % av höjden) till grind2/klipp/ och gör jämförelsen."""
import numpy as np, glob, os
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(H+'/../../..'); os.makedirs(H+'/klipp',exist_ok=True)
def klipp(f,ut):
    im=Image.open(f).convert('RGB'); a=np.asarray(im).astype(int)
    mn,sp=a.min(2),a.max(2)-a.min(2)
    m=(mn<225)&((sp>14)|(mn<190))                 # färg eller mörkt, inte den grå klipplinjen
    m=nd.binary_opening(m,iterations=2); lab,n=nd.label(m); s=nd.sum(m,lab,range(1,n+1)); m=np.isin(lab,1+np.nonzero(s>.01*s.max())[0])
    hal=nd.binary_fill_holes(m)&~m; hl,hn=nd.label(hal)
    if hn:
        hs=nd.sum(hal,hl,range(1,hn+1)); m|=np.isin(hl,1+np.nonzero(hs<.004*m.sum())[0])   # bara småhål fylls
    ys,xs=np.nonzero(m); k=max(6,round(.01*(ys.max()-ys.min()))+3)
    d=nd.distance_transform_edt(~m); al=np.clip(k+.5-d,0,1)
    f=np.clip(1.5-d,0,1)[...,None]; rgb=a*f+255*(1-f)
    o=Image.fromarray(np.dstack([rgb,al*255]).astype('uint8'),'RGBA'); o=o.crop(o.getbbox()); o.save(ut); print(os.path.basename(ut),o.size,'kant',k)
for sak in ['koja','ekorre-regn','mus-bok']:
    for i in range(1,5): klipp(f'{R}/assets/rekvisita/{sak}/original/{sak}-v{i}.jpeg',f'{H}/klipp/{sak}-{i}.png')
F=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf',44)
B=Image.new('RGB',(2000,1500),'#d2a23a'); d=ImageDraw.Draw(B)
for r,(sak,n) in enumerate([('koja','Koja'),('ekorre-regn','Ekorre'),('mus-bok','Mus')]):
    for i in range(1,5):
        im=Image.open(f'{H}/klipp/{sak}-{i}.png'); im.thumbnail((440,400)); B.paste(im,((i-1)*500+250-im.width//2,r*500+470-im.height),im); d.text(((i-1)*500+20,r*500+14),f'{n} {i}',font=F,fill='#4a2c1a')
B.save(H+'/jamforelse.jpg',quality=90)
