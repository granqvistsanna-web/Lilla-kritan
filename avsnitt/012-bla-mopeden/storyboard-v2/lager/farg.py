import numpy as np, sys
from PIL import Image
from colorsys import rgb_to_hsv
R='/Users/sannagranqvist/Documents/Lilla-kritan/'; V=R+'avsnitt/'; S=sys.argv[1]
def hsv(a): return np.asarray(a.convert('RGB').convert('HSV')).astype(float)
# discot: 013:s röda, nyans till blått (samma schackgolv och ljushet, golvet mörkare än tågets blå)
for n,ut in (('disco-rod','disco-bla'),('discokula-rod','discokula-bla')):
    im=Image.open(V+f'013-rod-brandbil/storyboard-v2/{n}.png'); h=hsv(im); h[...,0]=153+((h[...,0]+128)%256-128)*.15
    o=Image.fromarray(h.clip(0,255).astype('uint8'),'HSV').convert('RGB')
    if im.mode=='RGBA': o.putalpha(im.getchannel('A'))
    o.save(V+f'012-bla-mopeden/storyboard-v2/lager/{ut}.png'); print(ut,im.size, np.asarray(o.convert('RGB'))[[100,300,800,1000] if n=='disco-rod' else [300]][:,300 if im.size[0]>400 else 100])
# himlen: plattans gula får starkare orange; gräset orört (mask = varm ton, mjuk kant)
p=Image.open(R+'assets/bakgrunder/ralsen/ralsen.jpg').convert('RGB'); a=np.asarray(p).astype(float)
h=hsv(p); hue=h[...,0]*360/255; m=np.clip((56-hue)/10,0,1)[...,None]
print('himmel', a[100:500,:].mean((0,1)))
L=a/np.array([254,224,150.])   # plattans himmel = 1, kritkorn och moln behålls som avvikelse
for n,c in (('a',(255,196,92)),('b',(255,172,62)),('c',(250,146,44))):
    moln=np.clip((a[...,2:3]-165)/60,0,1)           # molnen (ljusare blåkanal) blir varmvita
    ny=np.clip(L*np.array(c),0,255); ny=ny*(1-moln)+np.array([255,240,212])*moln
    ny=a*(1-m)+ny*m
    Image.fromarray(ny.clip(0,255).astype('uint8')).save(f'{S}/ralsen-{n}.jpg',quality=93)
