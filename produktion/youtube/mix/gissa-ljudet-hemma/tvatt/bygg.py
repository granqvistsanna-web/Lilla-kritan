#!/usr/bin/env python3
"""Tvättmaskinen i lager, så att luckan kan stängas och tvätten snurra (QA 2026-12-23).   python3 bygg.py
Ur assets/rekvisita/gissa-ljudet-hemma/cut/tvattmaskin.png (orörd): kropp (vänsterkanten under luckan speglas från höger), lucka-oppen,
lucka-kant (dess vita kant, bakom kroppen), gangjarn, lucka-stangd, trumma, vatten och tre plagg. Alla utom vatten och plagg på samma duk (1304 px)."""
from pathlib import Path
import cv2, numpy as np
from PIL import Image
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
a = np.asarray(Image.open(REK / 'gissa-ljudet-hemma/cut/tvattmaskin.png').convert('RGBA')).astype(np.float32); H, W = a.shape[:2]
Y, X = np.mgrid[:H, :W].astype(np.float32)
spara = lambda rgb, al, n: Image.fromarray(np.dstack([rgb, np.clip(al, 0, 1) * 255]).clip(0, 255).astype(np.uint8)).save(HAR / f'{n}.png', optimize=True)
mjuk = lambda d: np.clip(d + .5, 0, 1)   # avstånd inåt i px -> täckning
cirkel = lambda r: mjuk(r - np.hypot(X - CX, Y - CY))
MITT, CX, CY = 713, 713, 736            # maskinens mitt; hålets mitt efter speglingen
ELL = (293.5, 743, 168, 276)            # luckans ellips
GJ = (436, 663, 487, 785)               # gångjärnet

# kroppen: vänstra halvan mellan y 440 och 1050 är högra halvan speglad
skjut = 8 * np.clip((Y - 900) / 130, 0, 1) * np.clip((600 - X) / 200, 0, 1)   # nederkanten är 8 px bredare åt vänster
sp = np.where((X < MITT)[..., None], cv2.remap(a, 2 * MITT - X - skjut, Y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), a)
v = (np.clip((Y - 432) / 12, 0, 1) * np.clip((1052 - Y) / 14, 0, 1))[..., None]
k = a * (1 - v) + sp * v; spara(k[..., :3], k[..., 3] / 255, 'kropp')

# den öppna luckan, gångjärnet ifyllt under
m = np.zeros((H, W), np.uint8); m[GJ[1]:GJ[3], GJ[0]:GJ[2]] = 255
rgb = cv2.inpaint(a[..., :3].astype(np.uint8), m, 5, cv2.INPAINT_TELEA).astype(np.float32)
ell = lambda e: mjuk((1 - np.hypot((X - ELL[0]) / (ELL[2] + e), (Y - ELL[1]) / (ELL[3] + e))) * ELL[2])
spara(rgb, ell(-2), 'lucka-oppen'); spara(np.full((H, W, 3), 255.), ell(12), 'lucka-kant')
g = np.minimum(mjuk(np.minimum(X - GJ[0] - 2, GJ[2] - 5 - X)), mjuk(np.minimum(Y - GJ[1] - 2, GJ[3] - 5 - Y))); spara(a[..., :3], g, 'gangjarn')

# kritkornet ur luckans glas, speglat ut över hela duken
ruta = a[620:870, 262:370, :3].mean(-1); ruta -= cv2.GaussianBlur(ruta, (0, 0), 20)
lagg = lambda r: np.pad(r, ((0, H), (0, W)), mode='symmetric')
korn = (.7 * lagg(ruta)[:H, :W] + .7 * lagg(ruta[::-1])[71:71 + H, 47:47 + W])[..., None]   # två lager, så att speglingen inte syns
farg = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32)
yta = lambda h, st=1.: farg(h) + korn * st
spara(yta('A9BFC9') - 26 * np.clip((np.hypot(X - CX, Y - CY) - 150) / 100, 0, 1)[..., None], mjuk((1 - np.hypot((X - CX) / 226, (Y - CY) / 238)) * 226), 'trumma')

# den stängda luckan: samma mörka ring och ljusare kant som den öppna, glaset nästan genomskinligt med två blänk
r = np.hypot(X - CX, Y - CY); ring = cirkel(276) * (1 - cirkel(206))
f = yta('438E06', 1.3) * (1 - cirkel(262) + cirkel(238))[..., None] + yta('74BC14', 1.3) * (cirkel(262) - cirkel(238))[..., None]
v = np.degrees(np.arctan2(Y - CY, X - CX)); blank = np.zeros((H, W), np.float32)
for r0, a0, a1 in ((172, -160, -118), (172, -108, -100)):
    p = [(CX + r0 * np.cos(np.radians(t)), CY + r0 * np.sin(np.radians(t))) for t in np.linspace(a0, a1, 30)]
    cv2.polylines(blank, [np.int32(np.array(p) * 16)], False, 1., 20, cv2.LINE_AA, 4)
glas = cirkel(207) * .10; al = np.maximum(ring, np.maximum(glas, blank * .8))
f = f * ring[..., None] + (1 - ring[..., None]) * (yta('BFE3FA') * (1 - blank[..., None]) + 255 * blank[..., None])
hx = mjuk(26 - np.hypot(np.maximum(np.abs(Y - CY) - 34, 0), (X - CX - 241)) )   # handtaget till höger
hk = mjuk(18 - np.hypot(np.maximum(np.abs(Y - CY) - 34, 0), (X - CX - 241)) )
f = f * (1 - hx[..., None]) + farg('357300') * hx[..., None]; f = f * (1 - hk[..., None]) + yta('8CD02A') * hk[..., None]
spara(f, np.maximum(al, hx), 'lucka-stangd')

# vattnet: en vågrand med perioden 240 px (skjuts i sidled), 960 x 520
hh, ww = 520, 960; y, x = np.mgrid[:hh, :ww].astype(np.float32); topp = 26 + 13 * np.sin(x / 240 * 2 * np.pi)
kk = korn[:hh, :ww]
f = farg('6FBDEB') + kk; f = np.where((y - topp < 12)[..., None], farg('D6F0FD'), f)
Image.fromarray(np.dstack([f, mjuk(y - topp) * 255]).clip(0, 255).astype(np.uint8)).save(HAR / 'vatten.png', optimize=True)

# plaggen: en rosa strumpa, samma strumpa i gult, pyjamaströjan
def plagg(fil, n, b, gul=False):
    p = Image.open(REK / fil).convert('RGBA'); p = p.crop(p.getbbox()); p = p.resize((b, round(p.height * b / p.width)), Image.LANCZOS)
    if gul:
        q = np.asarray(p).astype(np.float32); t = np.clip((q[..., 1] - 175) / 80, 0, 1)[..., None]
        q[..., :3] = farg('FFC93C') * (1 - t) + 255 * t; p = Image.fromarray(q.astype(np.uint8))
    p.save(HAR / f'{n}.png', optimize=True); print(n, p.size)
plagg('strumpor/cut/strumpa-rosa-1-tunn.png', 'strumpa-rosa', 150); plagg('strumpor/cut/strumpa-rosa-1-tunn.png', 'strumpa-gul', 150, True)
plagg('pyjamasskjorta/cut/pyjamasskjorta.png', 'troja', 235)
