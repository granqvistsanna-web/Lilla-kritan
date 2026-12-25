# provar dockarkens delar ihopsatta: python3 original/satt-ihop.py → dockor-prov.jpg. Bara ett prov, riggen görs i nästa steg
import sys; sys.path.insert(0,'original')
from delar import *
from PIL import ImageDraw,ImageFont
KANT={'albatross':10,'sjoelefant':14,'spackhuggare':16,'pingvin':11}
def bit(namn,i,sk,rot=0,flip=False,mork=1):
    s,d,a=D[namn][i]; k=KANT[namn]+(5 if (namn,i)==('sjoelefant',0) else 0)
    if namn=='pingvin': g=np.dstack([N.median_filter(a[...,c],9) for c in range(3)]); a=np.where((np.abs(a-g).max(2)>22)[...,None]&N.binary_erosion(d,iterations=k+7)[...,None],g,a)   # kornen bort
    m=N.binary_erosion(np.pad(d,4),iterations=k)[4:-4,4:-4]
    al=np.clip(N.gaussian_filter(m.astype(float),1),0,1)*255
    im=Image.fromarray(np.dstack([a*mork,al]).clip(0,255).astype('uint8'))
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    im=im.resize((int(im.width*sk),int(im.height*sk)),Image.LANCZOS)
    return im.rotate(rot,expand=True,resample=Image.BICUBIC)
def vax(al,r): return N.gaussian_filter((N.distance_transform_edt(al<128)<=r).astype(float),.8)
def docka(namn,lista,oga,W=1200,H=950,ring=None):
    lag=[]
    for i,x,y,sk,rot,flip,mork,kant in lista:
        L=Image.new('RGBA',(W,H)); b=bit(namn,i,sk,rot,flip,mork); L.paste(b,(int(x-b.width/2),int(y-b.height/2))); lag.append((np.asarray(L).astype(float),kant))
    ut=np.zeros((H,W,4)); allt=np.max([l[...,3] for l,_ in lag],0)
    def over(rgb,al):
        al=al[...,None]; ut[...,:3]=rgb*al+ut[...,:3]*(1-al); ut[...,3:]=np.maximum(ut[...,3:],al*255)
    over(np.array([255,255,255.]),vax(allt,9))
    under=np.zeros((H,W))
    for l,kant in lag:
        sh=N.shift(N.gaussian_filter(l[...,3]/255,7),(6,3))*.28*(under>128); over(np.array([60,45,45.]),sh)
        if kant: over(np.array([255,255,255.]),vax(l[...,3],7)*(under>128))
        over(l[...,:3],l[...,3]/255); under=np.maximum(under,l[...,3])
    im=Image.fromarray(ut.clip(0,255).astype('uint8'),'RGBA'); d=ImageDraw.Draw(im); x,y,r=oga
    if ring: d.ellipse([x-r-4,y-r-5,x+r+4,y+r+5],fill=ring)
    d.ellipse([x-r*.85,y-r,x+r*.85,y+r],fill='#26211f'); d.ellipse([x-r*.6,y-r*.65,x,y-r*.05],fill='white')
    return im
D={n:delar(n) for n in KANT}
# (del, x, y, skala, vridning, spegelvänd, mörkhet, vit kant inåt)
ben=[(5,510,705,1.5,0,0,.88,0),(6,610,722,1.5,0,0,1,0)]
A=docka('albatross',ben+[(0,650,455,1.6,0,0,1,0),(2,765,470,1.6,0,0,1,1),(1,345,225,1.6,0,0,1,1)],(405,195,20))
def ny(l,dx,dy): return [(i,x+dx,y+dy,*r) for i,x,y,*r in l]
V=docka('albatross',ny([(4,980,20,1.35,50,0,.9,0)]+ben+[(0,650,455,1.6,0,0,1,0),(3,1080,160,1.35,32,0,1,1),(1,345,225,1.6,0,0,1,1)],0,360),(405,555,20),1650,1270)
S=docka('sjoelefant',[(3,965,622,.8,-4,0,1,0),(5,225,625,.85,-20,1,.86,0),(2,600,490,1.1,0,0,1,0),(4,565,640,.93,0,0,1,1),(1,310,285,.97,0,0,1,1),(0,170,325,.95,0,0,1,0)],(330,265,20))
O=docka('spackhuggare',[(4,850,500,.85,-80,0,1,0),(2,352,585,.85,-22,1,.85,0),(1,590,570,1,0,0,1,0),(3,570,620,.9,0,0,1,1),(0,465,255,.97,0,0,1,1)],(462,238,20),ring='#8a8d92')
P=docka('pingvin',[(4,800,675,.75,-25,0,1,0),(3,325,510,.85,-20,1,.85,0),(5,440,775,1,0,0,.88,0),(6,625,795,1,8,0,1,0),(1,595,445,.95,0,0,1,0),(2,715,500,.92,0,0,1,1),(0,570,235,.95,0,0,1,1)],(480,215,21))
if __name__=='__main__':
    W=Image.new('RGB',(2500,1500),'#bcd9f0'); d=ImageDraw.Draw(W); f=ImageFont.truetype('../../produktion/kritans-resa/nalle-flow/intro/media/Fredoka-Bold.ttf',44)
    for (im,t,x,y,sk) in ((A,'Albatrossen',20,70,.65),(V,'… med vingarna ute',800,10,.58),(P,'Pingvinen',1780,70,.65),(S,'Sjöelefanten',150,830,.72),(O,'Späckhuggaren',1300,830,.72)):
        j=im.resize((int(im.width*sk),int(im.height*sk)),Image.LANCZOS); W.paste(j,(x,y),j); d.text((x+30,12 if y<200 else 770),t,fill='#4a3428',font=f)
    W.save('dockor-prov.jpg',quality=90)
