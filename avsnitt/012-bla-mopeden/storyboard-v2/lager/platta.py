# Den nya kraftiga plattan (Flow 2026-12-01, bold-orange): de röda kullarna blir gröna (räven syns mot dem), prästkragarna som
# rälsen skulle gå genom täcks med ängens egen yta, och tunnelkullens gröna blir lika mättad som ängen. Originalen rörs inte.
import numpy as np
from PIL import Image
R='/Users/sannagranqvist/Documents/Lilla-kritan/assets/'
P=R+'bakgrunder/ralsen/'; hor=.664
im=Image.open(P+'original/bold-orange-2k.jpeg').convert('RGB'); W,H=im.size
h=np.asarray(im.convert('HSV')).astype(float); yy=np.arange(H)[:,None]/H
# röd nyans: hue < 13 (0–255), orange himmel ca 20
m=np.clip((15-h[...,0])/4,0,1)*np.clip((h[...,1]-120)/40,0,1)*(yy>.33)*(yy<.69); m+=((h[...,0]>245)&(yy>.33)&(yy<.69))*1.0; m=m.clip(0,1)[...,None]
lj=(h[...,2:3]/243).clip(0,1.1); gron=lj**2*np.array([34,142,74.])
a=np.asarray(im).astype(float); a=a*(1-m)+gron*m
ren=a[int((hor+.03)*H):int((hor+.10)*H), int(.40*W):int(.60*W)]
til=np.concatenate([ren,ren[::-1]],0); til=np.concatenate([til,til[:,::-1]],1)
stor=np.tile(til,(H//til.shape[0]+1,W//til.shape[1]+1,1))[:H,:W]
k=(np.clip((yy-(hor+.025))/.015,0,1)*np.clip((np.where(np.arange(W)[None]/W>.8,.806,.832)-yy)/.004,0,1))[...,None]
a=a*(1-k)+stor*k
Image.fromarray(a.clip(0,255).astype('uint8')).resize((2732,1524)).save(P+'ralsen-bold.jpg',quality=93)
for n in ('bak','fram'):
    t=Image.open(R+f'rekvisita/tunnelkulle/cut/tunnel-{n}.png').convert('RGBA'); q=np.asarray(t.convert('RGB').convert('HSV')).astype(float)
    g=((q[...,0]>50)&(q[...,0]<115)&(q[...,1]>60))
    q[...,1]=np.where(g,(q[...,1]*1.35).clip(0,200),q[...,1]); q[...,0]=np.where(g,q[...,0]+4,q[...,0])
    o=Image.fromarray(q.astype('uint8'),'HSV').convert('RGB'); o.putalpha(t.getchannel('A')); o.save(R+f'rekvisita/tunnelkulle/cut/tunnel-{n}-bold.png')
