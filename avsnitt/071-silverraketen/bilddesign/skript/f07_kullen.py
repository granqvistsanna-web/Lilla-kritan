import sys; sys.path.insert(0,'skript'); from mk import *
a=load('ram/20.6.jpg'); l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]
y,x=np.mgrid[0:H,0:W]
green=(G>R+25)&(G>B+25)
gw=((l>228)&(y>815)).astype(float); gw=border_conn(gw)>0
def obj(x0,y0,x1,y1):
    m=(~green)&(~gw)&(x>=x0)&(x<x1)&(y>=y0)&(y<y1); m=m.astype(float); return big_comp(m,5000)
raket=obj(630,30,1290,912); katt=obj(25,490,500,900)
# skugga under katten finns i marken, tas bort med marken
wall=green&(l>140)&(G>170)   # ljusa väggen
GROUND=840
# ny bakgrund: himmel + kulle
sky=crayon_field(vgrad([(0,'#4fb0e8'),(.75,'#9edcf5'),(1,'#9edcf5')]),31,7)
bg=sky.copy()
# kulle: mjuk båge
hill_top=GROUND-40+ (((x-960)/960.0)**2*70)
hill=(y>hill_top)
hillc=crayon_field(np.zeros_like(a)+hexc('#3f9a45'),32,8)
bg=np.where(hill[...,None],hillc,bg)
edge=(np.abs(y-hill_top)<7); bg[edge]=hexc('#7fd36f')
im=img(bg).convert('RGBA'); d=ImageDraw.Draw(im)
for (cx,cr,top) in [(170,230,120),(1830,200,190)]:
    d.rectangle([cx-34,top+cr,cx+34,GROUND+10],fill=(122,90,51,255),outline=(255,255,255,255),width=8)
    d.ellipse([cx-cr-8,top-8,cx+cr+8,top+2*cr+8],fill=(255,255,255,255)); d.ellipse([cx-cr,top,cx+cr,top+2*cr],fill=(47,138,60,255))
bg=crayon_field(np.asarray(im.convert('RGB')).astype(float)*0+0,33,0)*0+np.asarray(im.convert('RGB')).astype(float)+grain(amp=6,seed=34)[...,None]
# klistra raket och katt på tredjedelarna
def paste(base,mask,dx,dy=0):
    m=np.roll(np.roll(mask,dx,1),dy,0); src=np.roll(np.roll(a,dx,1),dy,0); return comp(base,blur(m,.7),src)
out=bg
# markskuggor
im=img(out).convert('RGBA'); sh=Image.new('RGBA',im.size); d=ImageDraw.Draw(sh)
d.ellipse([1280-290,890,1280+290,935],fill=(15,50,25,110)); d.ellipse([640-160,880,640+160,912],fill=(15,50,25,110))
out=np.asarray(Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(9))).convert('RGB')).astype(float)
out=paste(out,raket,320,-6); out=paste(out,katt,375,-8)
sheet([(a,'Före 0:21 (02a/03c) helbild','raketen i mitten, katten vid kanten, vit mark, grönt på grönt'),
       (out,'Efter','katten x 640, raketen x 1280, himmel #4fb0e8 till #9edcf5, kulle #3f9a45, två träd i kanten, raketen och katten i luft')],'07-fore-efter.jpg',2,'07 Kullen: tredjedelar, en himmel att åka upp i, en riktig kulle')
