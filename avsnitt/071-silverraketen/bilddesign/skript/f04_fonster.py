import sys; sys.path.insert(0,'skript'); from mk import *
def fonster(a,col,glint=True):
    m=key(a,'#868f9e',16,10); m=big_comp(m,3000); m=blur(m,0.8)
    ys,xs=np.nonzero(m>.5); cx,cy=xs.mean(),ys.mean(); r=np.sqrt(((xs-cx)**2+(ys-cy)**2).max())
    f=crayon_field(np.zeros_like(a)+hexc(col),9,5)
    # svag ljusare mitt bakom huvudet
    f=f+blob(cx,cy-r*.15,r*.9,r*.9,soft=1)[...,None]*18
    out=replace_bg(a,m,f,keep_grain=.2)
    if glint:
        im=img(out).convert('RGBA'); ov=Image.new('RGBA',im.size); d=ImageDraw.Draw(ov)
        d.arc([cx-r*.62,cy-r*.62,cx+r*.62,cy+r*.62],205,245,fill=(255,255,255,200),width=max(6,int(r*.07)))
        out=np.asarray(Image.alpha_composite(im,ov).convert('RGB')).astype(float)
    return out,(cx,cy,r)
P=[]
for t,lab in [('36.8','0:37 (04b)'),('41.8','0:42 (04c)')]:
    a=load(f'ram/{t}.jpg'); b,c=fonster(a,'#dde2ec'); print(t,c)
    def zoomc(x,c=c): 
        cx,cy,r=c; s=min(H,r*2.6); x0=int(max(0,min(W-s*16/9,cx-s*8/9))); y0=int(max(0,min(H-s,cy-s/2)))
        return img(x).crop((x0,y0,x0+int(s*16/9),y0+int(s))).resize((W,H))
    P+= [(zoomc(a),'Före '+lab,'insidan #868F9E: svart katt på mellangrått'),(zoomc(b),'Efter','ljust silver #DDE2EC + glasblänk vit 200/255')]
sheet(P,'04-fore-efter.jpg',2,'04 Fönstret: ljust silver bakom den svarta katten (närbilder, detalj)')
