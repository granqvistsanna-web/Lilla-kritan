"""Rättningar i 108:s bilder 2026-12-23: python3 skarv.py
1. Kritstrecken i gräset som når plattans kant bort: speglade blev de ett V mitt i bilden. original/{gard,gard-ute}-med-kantstreck.jpg → gard/media/
   De små trädens mörka stammar längst bort blir bruna (Sanna: "trees shall have brown stam").
2. gris-svans-nara.png: knorren i närbilden (stopp 2, dubbel zoom) med tunn vit kant."""
import os, shutil, cv2, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); M=H+'/../../../produktion/kritans-resa/nalle-flow/gard/media/'
# strecken: mittlinjen och halva tjockleken i plattans px. rent: en bit gräs utan streck (x0,y0,x1,y1) som ger kornet
STRECK={'gard':((430,575,700,625),[([(1000,752),(1150,724),(1300,694),(1450,664),(1560,644),(1645,626)],24),([(-5,686),(60,702),(130,712),(200,716)],16),([(-5,707),(80,727),(180,746),(310,760)],20)]),
 'gard-ute':((500,670,820,730),[([(1170,868),(1300,850),(1500,812),(1700,776),(1800,752),(1925,726)],28),([(-5,798),(70,816),(150,828),(230,832)],18),([(-5,820),(90,845),(200,866),(370,882)],22),
   ([(1170,1054),(1300,1036),(1500,998),(1700,962),(1800,938),(1925,912)],28),([(-5,984),(70,1002),(150,1014),(230,1018)],18),([(-5,1006),(90,1031),(200,1052),(370,1068)],22)])}
STAMMAR=[(254.7,261,376,390),(287,292.5,378,388),(737.5,742,391,399),(1301,1306.5,376,388),(1327,1334,376,386)]   # de små trädens stammar i 1640 px bredd (x0,x1,y0,y1)
suddig=lambda x,s:cv2.GaussianBlur(x,(0,0),s)
for n,((x0,y0,x1,y1),streck) in STRECK.items():
    fran=f'{H}/original/{n}-med-kantstreck.jpg'
    if not os.path.exists(fran): shutil.copy2(M+n+'.jpg',fran)
    b=cv2.imread(fran).astype(np.float32); h,w=b.shape[:2]
    m=np.zeros((h,w),np.uint8)
    for p,r in streck: cv2.polylines(m,[np.array(p,np.int32)],False,255,2*r,cv2.LINE_AA)
    m=m.astype(np.float32)/255; bort=cv2.dilate(m,np.ones((13,13)))
    # färgen: gräset runt om utan streck och väg. kornet: den rena biten, speglad över hela ytan
    med=cv2.medianBlur(b.astype(np.uint8),101).astype(np.float32); ren=((bort<.01)&(abs(b-med).max(2)<9)&(b[...,1]-b[...,2]>25)).astype(np.float32)[...,None]
    farg=suddig(b*ren,40)/(suddig(np.repeat(ren,3,2),40)+1e-4); bit=b[y0:y1,x0:x1]; bit=bit-suddig(bit,14); bit=np.hstack([bit,bit[:,::-1]]); bit=np.vstack([bit,bit[::-1]])
    korn=np.tile(bit,(h//bit.shape[0]+1,w//bit.shape[1]+1,1))[:h,:w]; a=suddig(m,6)[...,None]
    b=b*(1-a)+(farg+korn)*a
    # den ljusa fläcken under kullen vid vänsterkanten blev också ett svagt V: ängen 800 px längre in läggs över den
    k=w/1640; Y,X=np.mgrid[0:h,0:w]/k; mj=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); a=(mj((Y-474)/22)*mj((650-Y)/60)*mj((430-X)/160))[...,None]; b=b*(1-a)+np.roll(b,-round(800*k),1)*a
    for x0,x1,y0,y1 in STAMMAR:                                    # allt mörkt i stammens ruta blir brunt
        r=np.s_[round(y0*k):round(y1*k)+1,round((x0-1.5)*k):round((x1+1.5)*k)+1]; v=np.clip((150-b[r].mean(2))/28,0,1)[...,None]; b[r]=b[r]*(1-v)+np.array((58,96,160))*v
    cv2.imwrite(M+n+'.jpg',np.clip(b+.5,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
KANT=4.5                                                             # px i riggen, ca 9 px i bild i närbilden (delens egen kant är 13)
q=cv2.imread(M+'gris-svans.png',cv2.IMREAD_UNCHANGED); f=((q[...,3]>200)&(q[...,:3].min(2)<225)).astype(np.uint8)
f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); c,_=cv2.findContours(f,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); f=cv2.drawContours(np.zeros_like(f),[max(c,key=cv2.contourArea)],-1,1,-1)
a=np.clip(KANT+.5-cv2.distanceTransform(1-f,cv2.DIST_L2,5),0,1); q[...,3]=np.minimum(q[...,3],a*255); cv2.imwrite(M+'gris-svans-nara.png',q)
