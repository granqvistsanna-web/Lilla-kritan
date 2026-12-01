# Lugn platta (Sanna 2026-12-01: "a bit more calm bg, no clouds"): jämn orange himmel utan moln och streck, två låga mjuka kullar, samma äng med färre blommor.
# Kullarna är cosinus med lodrät noll-lutning i kanterna, så att speglingen i scenen inte ger hack. Källa för ängen: ralsen-bold.jpg.
import sys
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
P='/Users/sannagranqvist/Documents/Lilla-kritan/assets/bakgrunder/ralsen/'
a=np.asarray(Image.open(P+'ralsen-bold.jpg').convert('RGB')).astype(np.float32); H,W=a.shape[:2]
rng=np.random.default_rng(4); u=np.arange(W)/W; yy=np.arange(H)[:,None]/H
# papperskornet: äkta, ur himlen (högpass)
def korn(y0,y1,x0,x1):
    b=a[int(y0*H):int(y1*H),int(x0*W):int(x1*W)]; g=(b-gaussian_filter(b,(6,6,0))).mean(2)
    g=np.concatenate([g,g[::-1]],0); g=np.concatenate([g,g[:,::-1]],1)
    return np.tile(g,(H//g.shape[0]+1,W//g.shape[1]+1))[:H,:W]
sky=korn(.30,.36,.66,.78); gr=korn(.70,.78,.40,.60)
brus=lambda s,k: gaussian_filter(rng.standard_normal((H,W)).astype(np.float32),s)*s*k
vax=brus(18,.0022)+brus(3,.0012)                         # ojämn vaxkant
mjuk=brus(140,1.0); mjuk/=np.abs(mjuk).max()             # mycket svag, stor skiftning
col=lambda c: np.array(c,np.float32)[None,None]
BLA='bla' in sys.argv   # python platta-lugn.py bla → ljusblå himmel (Sanna 2026-12-01 "try light blue skies bg")
out=col([168,220,246] if BLA else [255,142,34])+mjuk[...,None]*4+sky[...,None]*(.5 if BLA else .8)
def kulle(top,c,kant):
    global out
    d=yy-(top[None]+vax); m=np.clip(d/.0022,0,1)[...,None]; e=(np.exp(-((d-.006)/.006)**2)*(d>0))[...,None]
    out=out*(1-m)+(col(c)+sky[...,None]*.8)*m; out=out*(1-.35*e)+col(kant)*.35*e
pi=np.pi
kulle(.515-.055*np.cos(pi*(2*u))-.02*np.cos(pi*3*u+0),*([[158,212,92],[128,188,70]] if BLA else [[255,190,52],[236,160,30]]))
kulle(.60+.035*np.cos(pi*(2*u))+.02*np.cos(pi*u),[52,152,74],[36,128,60])
# ängen
hor=.664; d=yy-(hor+vax*.8); m=np.clip(d/.0022,0,1)[...,None]
ang=col([76,174,60])+gr[...,None]*.9+mjuk[...,None]*3
# gräset och blommorna längst ner ur originalet, men bara vänster hörns tre blommor
U=u[None]*np.ones((H,1)); Y=yy*np.ones((1,W))
k=((U<.165)&(Y>.80))|((Y>.90)&~((U>.205)&(U<.275))&~((U>.855)&(U<.965)))
k=k.astype(np.float32)
k=gaussian_filter(k.astype(np.float32),4)[...,None]
ang=ang*(1-k)+(a+np.array([8,4,4]))*k
out=out*(1-m)+ang*m
Image.fromarray(out.clip(0,255).astype('uint8')).save(P+('ralsen-ljusbla.jpg' if BLA else 'ralsen-lugn.jpg'),quality=93)
