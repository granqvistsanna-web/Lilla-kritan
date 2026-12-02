import sys; sys.path.insert(0,'skript'); from rymd import *
a=load('ram/85.0.jpg'); l=lum(a)
dim=((l>65)&(l<120)).astype(float); dim=big_comp(shrink(grow(dim,2),2),9000)
import scipy.ndimage as nd
filled=nd.binary_fill_holes(dim>.5).astype(float); dimb=blur(dim,1)
# släckta stjärnor: ljus lavendel kritfyllning + streckad vit kant (de väntar på att tändas)
t=np.clip((l-70)/(110-70),0,1)[...,None]
fill=hexc('#7c74c4')*(1-t)+hexc('#a59fe0')*t+grain(amp=8,seed=61)[...,None]
b=comp(a,dimb,fill)
edge=np.clip(grow(filled,5)-filled,0,1); 
# streckad: masken gånger ett vinkelmönster
y,x=np.mgrid[0:H,0:W]; dash=((np.floor((x+y)/14)%2)==0)
b=comp(b,blur(edge*dash,.6)*.9,np.zeros_like(a)+255)
b=rymd(b,'A')
sheet([(a,'Före 1:25 (07a) mellanspelet','släckta stjärnor #525373 på #161442: syns knappt'),(b,'Efter','släckta stjärnor lavendel #7c74c4/#a59fe0 med streckad vit kant, rymd A')],'12-fore-efter.jpg',2,'12 Stjärnraden: de släckta stjärnorna ska synas som tomma platser')
