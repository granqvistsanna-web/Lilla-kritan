import sys; sys.path.insert(0,'skript'); from mk import *
def bgmask(a):
    m=keyfn(a,lambda r,g,b,l:(l<75)&(b>=r))
    m=shrink(grow(m,5),5)            # stäng: gamla stjärnprickar räknas som himmel
    m=big_comp(m,60000)
    return blur(m,1.2)
def rymd(a,var,seed=3):
    m=bgmask(a)
    if var=='A':
        f=vgrad([(0,'#121548'),(.55,'#1d2170'),(1,'#2a2a86')])
        f=crayon_field(f,seed,8)
        for (cx,cy,r,col,al,s) in [(1500,180,520,'#5a2f9a',.7,11),(250,880,600,'#1f62b0',.6,12),(980,520,380,'#3b2c8c',.45,13)]:
            n=nebula(s,cx,cy,r); f=comp(f,n*al,f*0+hexc(col)+grain(amp=10,seed=s)[...,None])
    else:
        f=vgrad([(0,'#1f3aa0'),(.6,'#2f57c4'),(1,'#4373d8')])
        f=crayon_field(f,seed,9)
        for (cx,cy,r,col,al,s) in [(1500,180,520,'#5a48c8',.5,11),(250,880,600,'#2a86d0',.45,12)]:
            n=nebula(s,cx,cy,r); f=comp(f,n*al,f*0+hexc(col)+grain(amp=10,seed=s)[...,None])
    out=replace_bg(a,m,f,keep_grain=0.25)
    out=planet(out,300,230,44,'#f07a5a','#d85e48',ring='#f6c945',mask=m)
    out=planet(out,1780,900,22,'#3cc7b0','#2aa695',mask=m)
    out=stars(out,seed,n_small=170 if var=='A' else 110,n_mid=26,n_big=7,warm=.35,mask=m)
    return out
