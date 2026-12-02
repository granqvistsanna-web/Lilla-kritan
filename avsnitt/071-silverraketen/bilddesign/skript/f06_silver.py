import sys; sys.path.insert(0,'skript'); from rymd import *
a=rymd(load('ram/139.4.jpg'),'A'); a0=load('ram/139.4.jpg'); m=bgmask(a0)
y,x=np.mgrid[0:H,0:W]; l=lum(a); sat=np.max(a,-1)-np.min(a,-1)
rk=((1-m)>.5)&(x<760)
body=rk&(sat<40)&(l>120)&(l<238)
# u = läge över raketens bredd i varje rad
u=np.zeros((H,W))
for r in range(H):
    xs=np.nonzero(rk[r])[0]
    if len(xs)>10: u[r]=(x[r]-xs.min())/max(1,xs.max()-xs.min())
mult=np.interp(u,[0,.15,.45,.62,.72,.9,1],[.56,.74,1.0,1.2,1.04,.84,.7])
tint=np.zeros_like(a); 
cool=np.clip(1-u/.35,0,1)[...,None]*hexc('#7fa0e8')*0+0
b=a.copy()
bb=a*mult[...,None]
# kall blå reflex på skuggsidan, varm nedtill
bb=bb*(1-np.clip(1-u/.3,0,1)[...,None]*.25)+np.clip(1-u/.3,0,1)[...,None]*.25*hexc('#6f8fe0')
yy=np.clip((y-700)/200,0,1)[...,None]; bb=bb*(1-yy*.18)+yy*.18*hexc('#f3d9a6')
b=comp(a,body.astype(float),bb)
# vit glansrand
im=img(b).convert('RGBA'); ov=Image.new('RGBA',im.size); d=ImageDraw.Draw(ov)
ys,xs=np.nonzero(body)
bx0,bx1,by0,by1=xs.min(),xs.max(),ys.min(),ys.max(); print('raket',bx0,bx1,by0,by1)
gx=bx0+.66*(bx1-bx0); gh=by1-by0
def rowpt(f,k):
    r=int(by0+f*gh); xs_=np.nonzero(rk[r])[0]; return (xs_.max()-k*(xs_.max()-xs_.min()),r)
d.line([rowpt(f,.13) for f in np.linspace(.12,.36,8)],fill=(255,255,255,235),width=12,joint='curve')
d.line([rowpt(f,.12) for f in np.linspace(.42,.5,4)],fill=(255,255,255,235),width=12)
for (sx,sy,r) in [(rowpt(.62,.2)[0],by0+.62*gh,15)]: star4(d,sx,sy,r,(255,255,255,255),rim=False)
b=np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
def z(arr): return img(arr).crop((80,120,880,570)).resize((W,H),Image.LANCZOS)
print('valörspann före', np.percentile(l[body],[5,95]), 'efter', np.percentile(lum(b)[body],[5,95]))
sheet([(z(a),'Före (rymd A), 2:19 (09c)','kroppen #b3b9c1 till #c9ced8: nästan en valör'),(z(b),'Efter','skuggsida #7d86a6 med blå reflex, kropp #c9cfdb, glansrand #ffffff, varm nederkant #f3d9a6')],'06-fore-efter.jpg',2,'06 Raketens silver: tre valörer och en glansrand, så att det läses som metall')
