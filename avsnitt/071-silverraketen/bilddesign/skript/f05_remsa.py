import sys; sys.path.insert(0,'skript'); from rymd import *
L=6472
fore=[(0,(14,14,36)),(1300,(28,26,72)),(2200,(36,40,112)),(3000,(30,62,172)),(3350,(31,79,209)),(3560,(40,104,210)),(3780,(56,140,200)),(4000,(68,170,168)),(4250,(80,190,116)),(4500,(89,198,88)),(6472,(89,198,88))]
efter=[(0,'#121548'),(1300,'#1d2170'),(2200,'#2a2a86'),(2900,'#2a3fae'),(3400,'#1f5fd1'),(3900,'#3f97e0'),(4300,'#6cc4ee'),(4700,'#86cff0'),(6472,'#9edcf5')]
def strip(stops,hexs=False):
    st=[(p/L,('#%02x%02x%02x'%c) if not hexs else c) for p,c in stops]
    g=vgrad(st,h=H,w=W)
    return crayon_field(g,51,6)
def remsa_panel(stops,hexs,title_marks):
    g=strip(stops,hexs); im=img(g); d=ImageDraw.Draw(im); f=ImageFont.truetype(FONT,30)
    for p,t in title_marks: yy=int(p/L*H); d.line([(1300,yy),(1380,yy)],fill='white',width=3); d.text((1395,yy-18),t,font=f,fill='white')
    return im
P1=remsa_panel(fore,False,[(650,'rymd #0e0e24'),(2200,'#242870'),(3350,'kobolt #1f4fd1'),(4000,'havsgrönt #44aaa8'),(4500,'grön vägg #59c658')])
P2=remsa_panel(efter,True,[(650,'rymd #121548'),(2200,'indigo #2a2a86'),(3400,'kobolt #1f5fd1'),(4300,'himmel #6cc4ee'),(5400,'ljus himmel #9edcf5')])
a=load('ram/168.2.jpg'); l=lum(a); R,G,B=a[...,0],a[...,1],a[...,2]
sat=np.max(a,-1)-np.min(a,-1)
bg=((sat>45)&((G>R+20)|(B>R+20))).astype(float); bg=blur(big_comp(bg,80000),1)
# samma utsnitt: där i remsan står bilden? grönt nertill -> vi lägger efter-remsans 3700-5000
st=[((p-3500)/1500,c) for p,c in efter]
f=crayon_field(vgrad(st),52,7)
b=replace_bg(a,bg,f,keep_grain=.15)
sheet([(P1,'Före: remsan (lager/remsa.py)','grönt till kobolt genom havsgrönt: grumligt i mitten'),(P2,'Efter: remsan','himmel till kobolt till indigo, inget grönt i himlen'),
       (a,'Före 2:48 (10a) hemfärden','grönt till turkos bakom raketen'),(b,'Efter','ljusblå himmel #6cc4ee till #3f97e0: silvret syns, man är på väg ner')],'05-fore-efter.jpg',2,'05 Remsan: ljus himmel, kobolt, indigo, rymd (utan grönt och havsgrönt)')
