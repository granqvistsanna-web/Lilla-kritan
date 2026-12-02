import sys; sys.path.insert(0,'skript'); from rymd import *
def manyta(a,warm_blanket=True):
    l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]; sat=np.max(a,-1)-np.min(a,-1)
    y,x=np.mgrid[0:H,0:W]
    g=((sat<40)&(l>150)&(l<234)&(R>=B-4)&(y>420)).astype(float)
    g=border_conn(shrink(grow(g,2),2)); g=blur(g,1)
    t=np.clip((l-175)/(222-175),0,1)[...,None]
    f=hexc('#6f63a6')*(1-t)+hexc('#9c92c8')*t+grain(amp=7,seed=21)[...,None]
    out=comp(a,g,f)
    if warm_blanket:
        bl=((B>R+40)&(sat>60)&(y>800)&(l>110)).astype(float); bl=blur(big_comp(bl,800),.8)
        tt=np.clip((l-150)/(200-150),0,1)[...,None]
        out=comp(out,bl,hexc('#d9483b')*(1-tt)+hexc('#f07a5a')*tt)
    out=rymd(out,'A')
    return out
