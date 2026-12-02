import sys; sys.path.insert(0,'skript'); from mk import *
a=load('ram/97.6.jpg'); FL=690
l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]; sat=np.max(a,-1)-np.min(a,-1)
bg=((sat<70)&(l>110)&(l<236)&(B>=R)).astype(float)
bg=big_comp(bg,80000)
# skydda kulan och danstecknet
y,x=np.mgrid[0:H,0:W]
kula=((x-960)**2+(y-125)**2<88**2); tecken=((x-1738)**2+(y-140)**2<112**2)
bg[kula|tecken]=0
bg=blur(bg,1)
fig=(1-bg); fig[:FL-320]=0; fig[kula|tecken]=0; fig=big_comp(fig,4000)
# nytt rum
wall=crayon_field(vgrad([(0,'#140f45'),(.62,'#2a2280'),(1,'#2a2280')]),5,8)
# golv: ljusa rutor -> silver, mörka -> kobolt (behåller rutornas ritning)
t=np.clip((l-140)/(205-140),0,1)[...,None]
floor=hexc('#25308f')*(1-t)+hexc('#d3d8ea')*t+grain(amp=6,seed=7)[...,None]
room=np.where((y>=FL)[...,None],floor,wall)
# golvkant
room[FL-4:FL+4]=hexc('#e9ecf8')
out=comp(a,bg,room)
im=img(out).convert('RGBA'); ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
# vita käglor från kulan
for ang,w in [(-62,70),(-35,60),(-10,55),(15,55),(40,60),(65,70)]:
    import math
    L=1300; a0=math.radians(90+ang)
    p=[(960,150),(960+L*math.cos(a0-0.06),150+L*math.sin(a0-0.06)),(960+L*math.cos(a0+0.06),150+L*math.sin(a0+0.06))]
    d.polygon(p,fill=(235,240,255,38))
# ljusfläckar på väggen och golvet
rng=random.Random(4)
for _ in range(70):
    xx,yy=rng.uniform(0,W),rng.uniform(80,FL-20); r=rng.uniform(3,9); d.ellipse([xx-r,yy-r,xx+r,yy+r],fill=(225,232,255,int(rng.uniform(90,200))))
for _ in range(16):
    xx,yy=rng.uniform(0,W),rng.uniform(FL+30,H-10); r=rng.uniform(16,34); d.ellipse([xx-r,yy-r*.35,xx+r,yy+r*.35],fill=(255,255,255,70))
ov=ov.filter(ImageFilter.GaussianBlur(1.2))
room2=np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
out=comp(out,1-blur(fig,1),room2)  # käglor bakom figurerna
fin=out
print('färgrikedom före %.0f efter %.0f'%(satmeasure(a),satmeasure(fin)))
ref=load('ram/ref013-118.jpg')
sheet([(a,'Före 1:37 (08a)','vägg #b2b8c8, golv #8592bf/#c3ccdb, figurerna ca 45 % här (30–35 % i 08e–08m)'),(fin,'Efter','vägg #140f45 till #2a2280, golv kobolt #25308f + silver #d3d8ea'),
       (ref,'Förlaga: 013 discot','mättat golv, starka käglor, figurer ca 45 %')],'02-fore-efter.jpg',2,'02 Discot: mörk kobolt och silver i stället för blek dimma')
