"""Prov: Flow-nallen (grön skärm, utan ansikte) i fönsterbilden: nyckling, ansikte i kod, vit kant.
uv/python3 prov-still.py <plattor-mapp> <ut-mapp>"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import os
H=os.path.dirname(os.path.abspath(__file__)); P,U=sys.argv[1:3]
def nyckla(f):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)
    k=a[...,1]-np.maximum(a[...,0],a[...,2])            # grönt över det näst starkaste
    al=np.clip(1-(k-8)/70,0,1)
    a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0],a[...,2])) # inget grönt spill
    lab,n=nd.label(al>.5); st=nd.sum(al>.5,lab,range(1,n+1)); al*=nd.binary_dilation(lab==1+np.argmax(st),iterations=3)
    return Image.fromarray(np.dstack([a,al*255]).astype('uint8'),'RGBA')
def ansikte(im,s=4):
    """ögon, kinder och mun mot nosen; mått i stillens px (1344 bred)"""
    w,h=im.size; l=Image.new('RGBA',(w*s,h*s)); d=ImageDraw.Draw(l)
    e=lambda x,y,rx,ry,f:d.ellipse([(x-rx)*s,(y-ry)*s,(x+rx)*s,(y+ry)*s],fill=f)
    for x,y,rx,ry in KIND: e(x,y,rx,ry,(240,132,120,215))
    for x,y,rx,ry in OGA: e(x,y,rx,ry,(58,36,24,255)); e(x+rx*.25,y-ry*.4,rx*.28,ry*.24,(255,255,255,255))
    d.line([(MUN[0]*s,(MUN[1]-14)*s),(MUN[0]*s,(MUN[1]+7)*s)],fill=(74,44,28,255),width=4*s)
    d.arc([(MUN[0]-21)*s,(MUN[1]-13)*s,(MUN[0]+21)*s,(MUN[1]+9)*s],15,165,fill=(74,44,28,255),width=5*s)
    return Image.alpha_composite(im,l.resize((w,h),Image.LANCZOS))
# nosen ligger i (723, 288) i stillen, nosplattan 635-781 x 250-379
OGA=[(612,262,13,17),(787,258,10,16)]; KIND=[(583,326,31,28),(812,318,17,25)]; MUN=(719,333)
def lagg(platta,nalle,skala,x,y,ut):
    b=Image.open(platta).convert('RGBA'); n=nalle.resize((round(nalle.width*skala),round(nalle.height*skala)),Image.LANCZOS)
    lager=Image.new('RGBA',b.size); lager.paste(n,(round(x),round(y)))
    al=np.asarray(lager)[...,3]/255.; r=3+.01*640*skala                          # vita kanter: 3 px + 1 % av höjden
    dist=nd.distance_transform_edt(al<.5); kant=np.clip(r-dist+.5,0,1)
    k=Image.fromarray(np.dstack([np.full(al.shape+(3,),253),kant*250]).astype('uint8'),'RGBA')
    Image.alpha_composite(Image.alpha_composite(b,k),lager).convert('RGB').save(ut)
vila=ansikte(nyckla(f'{H}/scene-01-v1.jpeg')); pek=ansikte(nyckla(f'{H}/scene-02-v1.jpeg'))
vila.save(f'{U}/vila.png')
lagg(f'{P}/14.0s.png',vila,1.18,-370,1080-756*1.18,f'{U}/still-vila.png')
lagg(f'{P}/14.0s.png',pek,1.18,-370,1080-756*1.18,f'{U}/still-pekar.png')
lagg(f'{P}/17.5s.png',vila,2.0,-560,-60,f'{U}/still-nara.png')
