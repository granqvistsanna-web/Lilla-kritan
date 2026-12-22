"""Formlekens sol med halva vita kanten (Sanna 22/12: "reduce white outline of sun"): kanten räknas ut från det gula, så att inget vitt blir kvar mellan strålarna och rundeln.
python3 tunn-sol.py → ../stopp/media/form-sol-tunn.png (används bara av fika/)"""
import cv2,numpy as np
KANT=5.                                                             # px i filen, 4 px i bild (förut 9,5)
x=cv2.imread('../stopp/media/form-sol.png',-1); a=x[...,3].astype(np.float32)/255; b=x[...,:3].astype(int)
gul=((b[...,0]<170)&(a>.5)).astype('uint8'); gul=cv2.morphologyEx(gul,cv2.MORPH_OPEN,np.ones((3,3),'uint8'))
c,_=cv2.findContours(gul,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=[k for k in c if cv2.contourArea(k)>500]; print('delar',len(c)); gul=cv2.drawContours(gul*0,c,-1,1,-1)     # kritans ljusa drag inuti hör till det gula
m=np.clip(KANT-cv2.distanceTransform(1-gul,cv2.DIST_L2,5)+.5,0,1); x[...,3]=(np.minimum(a,cv2.GaussianBlur(m,(0,0),.6))*255).round(); cv2.imwrite('../stopp/media/form-sol-tunn.png',x)
