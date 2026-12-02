"""Verktyg för före/efter-skisserna i 071 bilddesign (PIL + numpy). Ändrar inga scener."""
import numpy as np, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1920,1080
FONT='/System/Library/Fonts/Helvetica.ttc'
def load(p): return np.asarray(Image.open(p).convert('RGB').resize((W,H))).astype(float)
def img(a): return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def lum(a): return a[...,0]*.299+a[...,1]*.587+a[...,2]*.114
def key(a,col,tol=40,soft=20):
    d=np.sqrt(((a-hexc(col) if isinstance(col,str) else a-np.array(col))**2).sum(-1))
    return np.clip((tol+soft-d)/soft,0,1)
def keyfn(a,fn):  # mask från en funktion av (r,g,b,l)
    return fn(a[...,0],a[...,1],a[...,2],lum(a)).astype(float)
def border_conn(m,thr=.5):
    """bara de delar av masken som hänger ihop med bildkanten (ögon och fönster räknas inte)"""
    import scipy.ndimage as nd
    lab,n=nd.label(m>thr); e=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    return np.isin(lab,list(e)).astype(float)
def big_comp(m,minarea=20000,thr=.5):
    import scipy.ndimage as nd
    lab,n=nd.label(m>thr); sz=nd.sum(np.ones_like(m),lab,range(1,n+1)); keep=[i+1 for i,s in enumerate(sz) if s>=minarea]
    return np.isin(lab,keep).astype(float)
def grow(m,r=2): return np.asarray(img(m*255).filter(ImageFilter.MaxFilter(2*r+1))).astype(float)/255 if m.ndim==2 else m
def shrink(m,r=2): return np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(2*r+1))).astype(float)/255
def blur(m,r): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(float)/255
def vgrad(stops,h=H,w=W):
    ys=np.linspace(0,1,h); out=np.zeros((h,3))
    ps=[s[0] for s in stops]; cs=[hexc(s[1]) for s in stops]
    for k in range(3): out[:,k]=np.interp(ys,ps,[c[k] for c in cs])
    return np.repeat(out[:,None,:],w,1)
def grain(h=H,w=W,amp=7,seed=1):
    r=np.random.default_rng(seed); n=r.normal(0,1,(h//2,w//2)); n=np.asarray(img((n*40+128)[...,None].repeat(3,-1)).resize((w,h)))[...,0]
    return (n.astype(float)-128)/40*amp
def crayon_field(base,seed=2,amp=9):
    """vaxkrita: korn + svaga snedställda drag"""
    g=grain(amp=amp,seed=seed)
    r=np.random.default_rng(seed); s=np.zeros((H//4,W//4))
    for _ in range(260):
        x,y=r.integers(0,W//4),r.integers(0,H//4); L=r.integers(10,40)
        for t in range(L):
            xx,yy=x+t,y-t*0.45
            if 0<=int(yy)<H//4 and 0<=xx<W//4: s[int(yy),xx]+=r.uniform(.3,1)
    s=np.asarray(Image.fromarray((np.clip(s,0,1)*255).astype(np.uint8)).resize((W,H)).filter(ImageFilter.GaussianBlur(1.5))).astype(float)/255
    return base+g[...,None]+(s*amp*.8)[...,None]
def comp(a,m,b): m=m[...,None] if m.ndim==2 else m; return a*(1-m)+b*m
def replace_bg(a,mask,field,keep_grain=0.5,ref=None):
    """byt bakgrund, behåll lite av originalets korn"""
    if ref is None: ref=(a*mask[...,None]).sum((0,1))/max(mask.sum(),1)
    dev=(lum(a)-lum(ref[None,None,:]))[...,None]*keep_grain
    return comp(a,mask,field+dev)
def blob(cx,cy,rx,ry,h=H,w=W,soft=.5,ang=0):
    y,x=np.mgrid[0:h,0:w]; x=x-cx; y=y-cy
    c,s=np.cos(ang),np.sin(ang); xr=(x*c+y*s)/rx; yr=(-x*s+y*c)/ry
    d=np.sqrt(xr**2+yr**2); return np.clip((1-d)/soft,0,1)
def nebula(seed,cx,cy,r,n=7):
    rng=np.random.default_rng(seed); m=np.zeros((H,W))
    for _ in range(n):
        m=np.maximum(m,blob(cx+rng.normal(0,r*.5),cy+rng.normal(0,r*.25),r*rng.uniform(.4,.8),r*rng.uniform(.2,.4),soft=1,ang=rng.uniform(-.4,.4)))
    m=blur(m,18)
    # kritkanter: brus i masken
    g=(grain(amp=1,seed=seed+9)+1)/2
    return np.clip(m*1.2-0.12+g*.15,0,1)
def star4(d,x,y,r,col,rim=True):
    pts=[]
    for k in range(8):
        a=np.pi/4*k-np.pi/2; rr=r if k%2==0 else r*.32
        pts.append((x+rr*np.cos(a),y+rr*np.sin(a)))
    if rim: d.polygon([(x+(px-x)*1.35,y+(py-y)*1.35) for px,py in pts],fill=(255,255,255,235))
    d.polygon(pts,fill=col)
def stars(a,seed,area=None,n_small=160,n_mid=30,n_big=7,warm=0.25,mask=None):
    rng=random.Random(seed); im=img(a).convert('RGBA'); ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
    x0,y0,x1,y1=area or (0,0,W,H)
    for _ in range(n_small):
        x,y=rng.uniform(x0,x1),rng.uniform(y0,y1); r=rng.uniform(1.2,2.6)
        c=(255,240,200,int(rng.uniform(120,230))) if rng.random()<warm else (235,240,255,int(rng.uniform(120,230)))
        d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    for _ in range(n_mid):
        x,y=rng.uniform(x0,x1),rng.uniform(y0,y1); r=rng.uniform(4,7)
        c=(255,226,150,255) if rng.random()<warm else (240,244,255,255)
        d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    for _ in range(n_big):
        x,y=rng.uniform(x0,x1),rng.uniform(y0,y1); r=rng.uniform(14,24)
        star4(d,x,y,r,(255,222,130,255) if rng.random()<.5 else (236,240,255,255))
    if mask is not None:
        al=np.asarray(ov)[...,3].astype(float)*mask; arr=np.asarray(ov).copy(); arr[...,3]=al.astype(np.uint8); ov=Image.fromarray(arr)
    return np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
def planet(a,cx,cy,r,col,col2,ring=None,mask=None):
    im=img(a).convert('RGBA'); ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
    d.ellipse([cx-r-5,cy-r-5,cx+r+5,cy+r+5],fill=(255,255,255,220))
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=tuple(hexc(col).astype(int))+(255,))
    d.ellipse([cx-r*.2,cy-r*.9,cx+r*.95,cy+r*.95],fill=tuple(hexc(col2).astype(int))+(255,))
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(255,255,255,230),width=5)
    if ring: d.arc([cx-r*1.9,cy-r*.45,cx+r*1.9,cy+r*.45],195,345,fill=tuple(hexc(ring).astype(int))+(255,),width=max(4,int(r*.14)))
    if mask is not None:
        arr=np.asarray(ov).copy(); arr[...,3]=(arr[...,3]*mask).astype(np.uint8); ov=Image.fromarray(arr)
    return np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
def label(im,text,sub=None):
    d=ImageDraw.Draw(im); f=ImageFont.truetype(FONT,44); fs=ImageFont.truetype(FONT,30)
    w=d.textlength(text,font=f); d.rounded_rectangle([24,22,24+w+36,22+66],14,fill=(255,255,255))
    d.text((42,30),text,font=f,fill=(20,20,30))
    if sub:
        w2=d.textlength(sub,font=fs); d.rounded_rectangle([24,H-76,24+w2+30,H-24],12,fill=(255,255,255))
        d.text((39,H-70),sub,font=fs,fill=(20,20,30))
    return im
def sheet(panels,out,cols=2,title=None,pw=960):
    ph=int(pw*9/16); rows=(len(panels)+cols-1)//cols; top=60 if title else 0
    S=Image.new('RGB',(cols*pw+(cols-1)*12,top+rows*ph+(rows-1)*12),(250,248,242))
    if title: ImageDraw.Draw(S).text((14,12),title,font=ImageFont.truetype(FONT,34),fill=(20,20,30))
    for k,(a,t,s) in enumerate(panels):
        im=a if isinstance(a,Image.Image) else img(a); im=label(im.copy(),t,s).resize((pw,ph),Image.LANCZOS)
        S.paste(im,((k%cols)*(pw+12),top+(k//cols)*(ph+12)))
    S.save(out,quality=88)
def satmeasure(a):
    im=img(a); hsv=np.asarray(im.convert('HSV')).astype(float)
    R,G,B=a[...,0],a[...,1],a[...,2]; rg=R-G; yb=.5*(R+G)-B
    return np.sqrt(rg.std()**2+yb.std()**2)+.3*np.sqrt(rg.mean()**2+yb.mean()**2)
