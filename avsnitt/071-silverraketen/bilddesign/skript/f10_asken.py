import sys; sys.path.insert(0,'skript'); from p04_manytan_lib import *
a=load('ram/66.5.jpg'); l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]
pink=((R>G+25)&(R>B+5)&(l>120)).astype(float); pink=blur(big_comp(pink,3000),.8)
t=np.clip((l-150)/(225-150),0,1)[...,None]
box=hexc('#1c2a7a')*(1-t)+hexc('#3a55c4')*t+grain(amp=5,seed=4)[...,None]
b=comp(a,pink,box)
sat=np.max(a,-1)-np.min(a,-1)
g=((sat<40)&(l>120)&(l<246)&(R>=B-2)).astype(float); g[pink>0.1]=0; g=blur(g,1)
tt=np.clip((l-170)/(240-170),0,1)[...,None]
b=comp(b,g,hexc('#6f63a6')*(1-tt)+hexc('#b9b0de')*tt+grain(amp=6,seed=3)[...,None])
im=img(b).convert('RGBA'); ov=Image.new('RGBA',im.size); d=ImageDraw.Draw(ov)
for (x,y,r) in [(760,300,30),(1180,250,40),(1260,430,24),(700,520,20)]: star4(d,x,y,r,(240,244,255,255))
b=np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
sheet([(a,'Före 1:06 (05d) detalj','rosa ask #e8a3b4: barnet ser "rosa ask"'),(b,'Efter','ask i koboltsammet #1c2a7a/#3a55c4, ringen störst i bild, 4 silvergnistor')],'10-fore-efter.jpg',2,'10 Ringen i kratern: silver mot mörk sammet')
