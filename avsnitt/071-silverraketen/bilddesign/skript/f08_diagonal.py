import sys; sys.path.insert(0,'skript'); from rymd import *
a=load('ram/139.4.jpg'); m=bgmask(a); objs=1-m
y,x=np.mgrid[0:H,0:W]
rk=objs*(x<760); mo=objs*(x>=760)
A=rymd(a,'A')            # före med rymd A, för att bara visa kompositionen
base=rymd(a*0+hexc('#1d2170'),'A')  # tom rymd
def cut(mask):
    arr=np.dstack([a,blur(mask,.7)*255]).astype(np.uint8); return Image.fromarray(arr)
def bbox(mask):
    ys,xs=np.nonzero(mask>.5); return xs.min(),ys.min(),xs.max(),ys.max()
R=cut(rk).crop(bbox(rk)); M=cut(mo).crop(bbox(mo))
out=img(base).convert('RGBA')
# rökpuffar längs diagonalen
d=ImageDraw.Draw(out)
for i,(px,py,r) in enumerate([(500,900,20),(430,955,28),(350,1015,36)]):
    d.ellipse([px-r-6,py-r-6,px+r+6,py+r+6],fill=(255,255,255,255)); d.ellipse([px-r,py-r,px+r,py+r],fill=(228,231,242,255))
# fartstreck parallella med banan
for k in range(5):
    x0,y0=200+k*70,700+k*40; d.line([(x0,y0),(x0+90,y0-58)],fill=(200,210,255,150),width=5)
Rr=R.rotate(-28,resample=Image.BICUBIC,expand=True)
Mm=M.resize((int(M.width*1.12),int(M.height*1.12)),Image.LANCZOS)
out.alpha_composite(Mm,(1290-Mm.width//2,330-Mm.height//2))
out.alpha_composite(Rr,(660-Rr.width//2,640-Rr.height//2))
out=np.asarray(out.convert('RGB')).astype(float)
im=img(out); d=ImageDraw.Draw(im)
for xx in (640,1280): d.line([(xx,0),(xx,H)],fill=(255,255,255),width=2)
for yy in (360,720): d.line([(0,yy),(W,yy)],fill=(255,255,255),width=2)
sheet([(A,'Före 2:19 (09c), rymd A','raketen rak, på mittlinjen; månen i mitten'),(im,'Efter','raketen lutar 28° mot månen, katten nära skärningen (640, 640), månen (1290, 330)'),
       ],'08-fore-efter.jpg',2,'08 Refrängen: en diagonal från raketen till månen (tredjedelslinjer i vitt)')
