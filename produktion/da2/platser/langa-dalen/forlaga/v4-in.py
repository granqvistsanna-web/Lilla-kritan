import numpy as np
from PIL import Image, ImageOps, ImageDraw, ImageFilter
S='/private/tmp/claude-501/s/968235407876/scratchpad/'
P='/Users/sannagranqvist/Documents/Lilla-kritan/produktion/da2/platser/langa-dalen/forlaga/'
a=Image.open(S+'f20.jpg').convert('RGB'); b=Image.open(S+'f12.jpg').convert('RGB'); W,H=a.size
# ren platta: vänster ur 0:20, höger ur 0:12, ängen under rosa ur den spegelvända högra delen
pl=a.copy(); m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([1060,0,W,H],fill=255)
pl.paste(b,(0,0),m.filter(ImageFilter.GaussianBlur(12)))
mir=ImageOps.mirror(b); m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([330,590,880,1010],fill=255)
pl.paste(mir,(0,0),m.filter(ImageFilter.GaussianBlur(25))); pl.save(S+'platta.jpg',quality=95)
h=512; w=round(W*h/H); p=pl.resize((w,h),Image.LANCZOS); T=h*8; ut=Image.new('RGB',(T,h)); x=0;k=0
while x<T: ut.paste(ImageOps.mirror(p) if k%2 else p,(x,0)); x+=w; k+=1
v=Image.open(P+'v3-bas.jpg').convert('RGB'); s=v.width/2560
def sak(ruta,mask,till,hojd):
    r=[round(q*s) for q in ruta]; c=v.crop(r); mk=mask(np.asarray(c).astype(int),c.size); mk=Image.fromarray((mk*255).astype('uint8')).filter(ImageFilter.MedianFilter(3))
    n=(round(c.width*hojd/c.height),hojd); ut.paste(c.resize(n,Image.LANCZOS),till,mk.resize(n,Image.LANCZOS))
def trad(z,sz):   # allt som är grönt eller brunt mot himmel och kulle, och stammarnas fot mot ängen
    r,g,bl=z[...,0],z[...,1],z[...,2]; yy=np.arange(sz[1])[:,None]/sz[1]
    himmel=(r>225); bla=(bl>r+8)&(bl>g-22); ang=(abs(r-160)<26)&(abs(g-185)<24)&(bl<125)
    return ~(himmel|bla|(ang&(yy>.6)))
def poly(pts):
    def f(z,sz):
        i=Image.new('L',sz,0); ImageDraw.Draw(i).polygon([(px*sz[0],py*sz[1]) for px,py in pts],fill=255); return np.asarray(i)/255
    return f
sak((0,45,290,265),trad,(0,60),270)                     # skogskanten
sak((1605,228,1905,268),poly([(0.03,.5),(.12,.28),(.5,.12),(.88,.25),(.98,.5),(.9,.78),(.5,.93),(.12,.8)]),(2540,300),64)  # dammen
sak((2370,75,2560,275),poly([(0,.92),(.09,.68),(.2,.4),(.42,.18),(.75,.05),(1,.02),(1,1),(.1,1)]),(3869,150),240)     # stenen
ut.save(P+'v4-in.jpg',quality=95); ut.resize((2560,320)).save(S+'v4in.jpg')
