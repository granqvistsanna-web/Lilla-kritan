import sys; sys.path.insert(0,'skript'); from mk import *
a=load('ram/180.7.jpg'); l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]
y,x=np.mgrid[0:H,0:W]
green=(G>R+8)&(G>B+5)
sat=np.max(a,-1)-np.min(a,-1); grey=(sat<28)&(l>110)&(l<222)
gw=border_conn(((l>228)&(y>815)).astype(float))>0
def obj(x0,y0,x1,y1,minA=5000):
    m=((~green)&(~gw)&(x>=x0)&(x<x1)&(y>=y0)&(y<y1)).astype(float); return big_comp(m,minA)
import scipy.ndimage as nd
def seed(m,px,py,er=3):
    mm=shrink(m,er); lab,_=nd.label(mm>.5); k=lab[py,px]; return grow((lab==k).astype(float),er)*m
katt=seed(obj(340,540,745,905),520,760); hund=None; raket=obj(645,30,1245,912); hund=seed(obj(1250,560,1556,905),1420,760); uggla=seed(obj(1548,540,1860,905),1690,760)
katt=katt*~((grey)&(x>640)); katt=katt*~((x>650)&(y<690)); hund=hund*(x<1528); uggla=uggla*(x>1572); raket=raket*~((x<700)&(y>640)&(l<120))
katt=seed(katt,520,760,2)
# bakgrund som i 06
GROUND=840
bg=crayon_field(vgrad([(0,'#4fb0e8'),(.75,'#9edcf5'),(1,'#9edcf5')]),31,7)
hill_top=GROUND-40+(((x-960)/960.0)**2*70); bg=np.where((y>hill_top)[...,None],crayon_field(np.zeros_like(a)+hexc('#3f9a45'),32,8),bg)
bg[np.abs(y-hill_top)<7]=hexc('#7fd36f')
im=img(bg).convert('RGBA'); d=ImageDraw.Draw(im)
for (cx,cr,top) in [(1830,200,150)]:
    d.rectangle([cx-34,top+cr,cx+34,GROUND+10],fill=(122,90,51,255),outline=(255,255,255,255),width=8)
    d.ellipse([cx-cr-8,top-8,cx+cr+8,top+2*cr+8],fill=(255,255,255,255)); d.ellipse([cx-cr,top,cx+cr,top+2*cr],fill=(47,138,60,255))
def cut(mask):
    arr=np.dstack([a,blur(mask,.7)*255]).astype(np.uint8); I=Image.fromarray(arr); ys,xs=np.nonzero(mask>.5); return I.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
sh=Image.new('RGBA',im.size); ds=ImageDraw.Draw(sh)
FOOT=930
items=[(raket,0.7,330),(katt,1.15,820),(hund,1.15,1250),(uggla,1.15,1670)]
cuts=[]
for m,s,cx in items:
    c=cut(m); c=c.resize((int(c.width*s),int(c.height*s)),Image.LANCZOS); cuts.append((c,cx))
    ds.ellipse([cx-c.width*.42,FOOT-14,cx+c.width*.42,FOOT+22],fill=(15,50,25,105))
im=Image.alpha_composite(im,sh.filter(ImageFilter.GaussianBlur(9)))
for c,cx in cuts:
    fy=FOOT-40 if c is cuts[0][0] else FOOT
    im.alpha_composite(c,(int(cx-c.width/2),int(fy-c.height+10)))
out=im.convert('RGB')
d=ImageDraw.Draw(out)
for xx in (): d.line([(xx,0),(xx,H)],fill=(255,255,255),width=2)
sheet([(a,'Före 3:00 (10c2) hemma, helbild','raketen störst i mitten, hunden och ugglan överlappar, figurerna ca 33 %'),
       (out,'Efter','raketen parkerad till vänster (x 330, 0,7), katten 820, hunden 1250, ugglan 1670, ca 40 %, isär')],'11-fore-efter.jpg',2,'11 Hemma: tre vänner på rad, raketen får vila i bakgrunden')
