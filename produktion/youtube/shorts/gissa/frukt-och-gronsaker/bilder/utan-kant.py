#!/usr/bin/env python3
"""Ta bort bildernas inbakade vita kant: gissa.js lägger den vita kanten själv (verktyg/kant.js).
Kör en gång på en ny bild: python3 utan-kant.py majs.png … (numpy och opencv behövs). Skriver över filen.
"""
from pathlib import Path
import sys
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
for namn in sys.argv[1:]:
    a = cv2.imread(str(HAR / namn), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    hsv = cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV)
    inne = a[:, :, 3] > 128
    vit = inne & (hsv[:, :, 1] < 75) & (hsv[:, :, 2] > 150)
    ute = ~inne
    # Ät bara vitt som hänger ihop med utsidan, högst 2 % av höjden in.
    for _ in range(round(h * 0.02)):
        ute |= (cv2.dilate(ute.astype('uint8'), np.ones((3, 3), np.uint8)) > 0) & vit
    kvar = cv2.morphologyEx((~ute).astype('uint8'), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    kvar = cv2.morphologyEx(kvar, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    mjuk = cv2.GaussianBlur(cv2.erode(kvar, np.ones((3, 3), np.uint8)) * 255, (0, 0), 1.2)
    a[:, :, 3] = np.minimum(a[:, :, 3], mjuk)
    cv2.imwrite(str(HAR / namn), a)
    print(namn, 'utan kant')
