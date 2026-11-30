#!/usr/bin/env python3
"""Spåra färgytorna i de fyra kritbilderna. Ändrar inga bildfiler.
Kör från valfri mapp: python3 spara-konturer.py (numpy och opencv behövs).
"""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent

def bana(p, sluten=True):
    p = np.asarray(p, dtype=float)
    f = lambda q: ' '.join(f'{v:.1f}' for v in q)
    d = 'M' + f(p[0])
    for i in range(len(p) if sluten else len(p)-1):
        a, b = p[i], p[(i+1) % len(p)]
        fore = p[(i-1) % len(p)] if sluten or i else a
        efter = p[(i+2) % len(p)] if sluten or i+2 < len(p) else b
        d += ' C' + f(a+(b-fore)/6) + ' ' + f(b-(efter-a)/6) + ' ' + f(b)
    return d + (' Z' if sluten else '')

def kontur(mask):
    m = cv2.morphologyEx(mask.astype('uint8'), cv2.MORPH_CLOSE, np.ones((17,17), np.uint8))
    m = (cv2.GaussianBlur(m*255, (0,0), 4) > 127).astype('uint8')
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)[:,0,:].astype(float)
    if cv2.contourArea(c.astype('float32'), oriented=True) < 0: c = c[::-1]
    L = np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[c,c[:1]],axis=0),axis=1))]
    u = np.linspace(0,L[-1],max(24,round(L[-1]/45)),endpoint=False)
    p = np.stack([np.interp(u,L,np.r_[c[:,i],c[:1,i]]) for i in (0,1)],axis=1)
    p = np.roll(p,-np.argmin(p[:,1]),axis=0)
    x,y,w,h = cv2.boundingRect(c.astype('int32'))
    return {'d':bana(p),'bbox':[x,y,x+w,y+h]}, p

resultat = {}
for namn in ('paprika','paron','broccoli','majs'):
    a = cv2.imread(str(HAR / (namn+'.png')),cv2.IMREAD_UNCHANGED)
    h,w = a.shape[:2]
    hsv = cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2HSV)
    H,S,V = cv2.split(hsv)
    giltig = (a[:,:,3]>128)&(S>75)
    y,x = np.indices((h,w))
    if namn=='paprika':
        masker={'kropp':giltig&((H<15)|(H>165)), 'stjalk':giltig&(H>34)&(H<100)}
    elif namn=='paron':
        masker={'kropp':giltig&(H>=15)&(H<35), 'stjalk':giltig&(H<15), 'blad':giltig&(H>=38)&(y<500)}
    elif namn=='broccoli':
        masker={'stam':giltig&(H>=15)&(H<50)&(y>580), 'krona':giltig&(H>=50)&(H<100)}
    else:
        masker={'blad':giltig&(H>=35)&(H<100), 'kolv':giltig&(H>=15)&(H<35)}
    delar={}
    for id,mask in masker.items():
        data,p = kontur(mask)
        delar[id]=data
        if namn=='paron' and id=='kropp':
            # Två öppna konturbågar: ingen svart tvärskarv mellan hals och mage.
            kors=np.where(np.diff((p[:,1]>660).astype(int))!=0)[0]
            i,j=kors[0]+1,kors[-1]+1
            delar['mage']={'d':bana(p[i:j+1],False),'bbox':[130,660,925,1405]}
            delar['hals']={'d':bana(np.r_[p[j:],p[:i+1]],False),'bbox':[330,310,735,700]}
    ys,xs=np.where(giltig)
    resultat[namn]={'w':w,'h':h,'bbox':[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],'delar':delar}
(HAR/'konturer.js').write_text('// Spårat från färgytorna med spara-konturer.py. Bildpixlar, inte scenpixlar.\nexport default '+json.dumps(resultat,ensure_ascii=False,indent=2)+';\n')
print('Sparade fyra bilders konturer.')
