#!/usr/bin/env python3
"""Delar den stängda resväskan i tre delar, så att locket kan fällas upp i scenen.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/resvaska/skript/delar.py

In:  cut/resvaska-stangd.png (Flow-bilden, utklippt med verktyg/egen_kant.py)
     cut/resvaska-uppifran.png (fodrets krita lånas härifrån)
Ut:  cut/resvaska-bas.png        lådan under skarven, med spännet
     cut/resvaska-lock-ut.png    locket utifrån, med handtaget (stängd väska)
     cut/resvaska-lock-in.png    locket inifrån, uppfällt på samma plats: gräddgult foder, teal kant, inget handtag
     cut/resvaska-oppen.png      lock-in + bas, för stillbilder
     cut/resvaska-delar.json     skarvens höjd (vridlinjen) och måtten
Alla delar ligger i samma ruta: resvaska-stangd.png med 340 tomma rader upptill (locket är högre uppfällt). Lager i scenen, bakifrån:
lock-in, saken som packas, bas. Locket stängs med lock-ut ovanpå basen.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

CUT = Path(__file__).resolve().parent.parent / "cut"
im = np.asarray(Image.open(CUT / "resvaska-stangd.png").convert("RGBA")).astype(np.int32)
H, W, _ = im.shape
rgb, al = im[..., :3], im[..., 3]
inne = al > 128
vit = inne & (rgb.min(2) > 232)
teal = inne & (rgb[..., 0] < 120) & (rgb[..., 1] > 90)
kram = inne & ~vit & (rgb[..., 0] > 200) & (rgb[..., 2] > 140)          # spännet
kram = ndimage.binary_opening(kram, iterations=3)
lab, n = ndimage.label(kram)
if n:
    kram = lab == 1 + np.argmax(ndimage.sum(kram, lab, range(1, n + 1)))
kram = ndimage.binary_fill_holes(ndimage.binary_dilation(kram, iterations=4))
ky, kx = np.nonzero(kram)

# Skarven: mörkaste raden per kolumn i ett band runt mitten, utom vid spännet. Andragradskurva.
band = slice(int(H * 0.45), int(H * 0.66))
lum = rgb.sum(2).astype(float)
xs, ys = [], []
for x in range(int(W * 0.08), int(W * 0.92), 6):
    if kx.min() - 30 < x < kx.max() + 30:
        continue
    kol = ndimage.uniform_filter1d(lum[band, x], 5)
    xs.append(x); ys.append(band.start + int(np.argmin(kol)))
k = np.polyfit(xs, ys, 2)
for _ in range(2):                                   # kasta kolumner där den mörkaste raden inte är skarven
    kvar = np.abs(np.polyval(k, xs) - ys) < 12
    xs, ys = np.array(xs)[kvar], np.array(ys)[kvar]
    k = np.polyfit(xs, ys, 2)
skarv = np.polyval(k, np.arange(W))                  # y per kolumn
Y = np.arange(H)[:, None]
over = Y < skarv[None, :]

def spara(a, namn):
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(CUT / namn)

# Basen: allt under skarven, plus spännet med en vit kant ovanför skarven.
bas = im.copy()
bas[over & ~kram, 3] = 0
kant = ndimage.binary_dilation(kram, iterations=11) & over & ~kram
bas[kant] = (255, 255, 255, 255)

# Locket utifrån: allt över skarven. Hålet efter spännet fylls med lockets egen teal.
medel = rgb[teal & over].mean(0)
lock = im.copy()
lock[~over, 3] = 0
hal = kram & over
for y, x in zip(*np.nonzero(hal)):
    kalla = x - (kx.max() - kx.min() + 40)             # samma rad, till vänster om spännet
    lock[y, x, :3] = rgb[y, kalla] if teal[y, kalla] else medel

# Locket inifrån. Siluetten utan handtag: där toppen sticker upp över den jämna kurvan är det handtaget.
topp = np.where(inne.any(0), inne.argmax(0), H).astype(float)
fin = (topp < H)
mitt = topp[int(W * 0.2):int(W * 0.8)]
kropp = np.percentile(mitt, 70)                       # lockets egen överkant i mitten
handtag = fin & (topp < kropp - 30) & (np.arange(W) > W * 0.2) & (np.arange(W) < W * 0.8)
hx = np.nonzero(handtag)[0]
utan = np.nonzero(fin & ~((np.arange(W) > hx.min() - 60) & (np.arange(W) < hx.max() + 60)))[0]
topp2 = np.interp(np.arange(W), utan, topp[utan])
S = inne & over & (Y >= topp2[None, :])
# kantens bredd: från siluettens kant till första teal på mittraden
rad = int((topp2.min() + skarv.mean()) / 2)
vx = np.nonzero(inne[rad])[0][0]
w = int(np.nonzero(teal[rad, vx:])[0][0]) + 2
ner = 120                                             # locket går en bit ner bakom basen, så att ingen glipa syns
Sp = S.copy()
for x in range(W):
    if fin[x]:
        Sp[int(skarv[x]) - 2:int(skarv[x]) + ner + 200, x] = True
Sp &= np.roll(S.any(0), 0)[None, :]
T = ndimage.binary_erosion(Sp, iterations=w)          # teal
C = ndimage.binary_erosion(T, iterations=105)  # foder
klipp = Y < (skarv[None, :] + ner)
# Uppfällt är locket högre än det ser ut stängt: N rader skjuts in i den raka delen strax över skarven.
N = 340
r0 = int(skarv.min()) - 30
def hoj(a):
    block = a[r0 - 80:r0]
    block = np.concatenate([block[::-1], block], 0)
    mer = np.concatenate([block] * (N // block.shape[0] + 1), 0)[:N]
    return np.concatenate([a[:r0], mer, a[r0:]], 0)
def lyft(a):                                           # de andra delarna får samma ruta: tomt upptill
    return np.concatenate([np.zeros((N,) + a.shape[1:], a.dtype), a], 0)
Sp2, T2, C2, klipp2 = hoj(Sp), hoj(T), hoj(C), hoj(klipp)
kalla, ok = hoj(lock[..., :3]), hoj(teal & over & ~hal)
H2 = H + N
ut = np.zeros((H2, W, 4), im.dtype)
ut[Sp2 & klipp2] = (255, 255, 255, 255)
tt = T2 & klipp2
ut[tt, :3] = np.where(ok[tt][:, None], kalla[tt], medel)
# fodret: gräddgul krita ur väskan uppifrån
upp = np.asarray(Image.open(CUT / "resvaska-uppifran.png").convert("RGB")).astype(np.int32)
uh, uw, _ = upp.shape
ruta = upp[int(uh * 0.30):int(uh * 0.50), int(uw * 0.18):int(uw * 0.44)]
ruta = np.concatenate([ruta, ruta[:, ::-1]], 1); ruta = np.concatenate([ruta, ruta[::-1]], 0)
kakel = np.tile(ruta, (H2 // ruta.shape[0] + 1, W // ruta.shape[1] + 1, 1))[:H2, :W]
cc = C2 & klipp2
ut[cc, :3] = kakel[cc]
vrid = int(round(skarv.mean())) + N
lock_in = ut
bas, lock = lyft(bas), lyft(lock)
spara(bas, "resvaska-bas.png")
spara(lock, "resvaska-lock-ut.png")
spara(lock_in, "resvaska-lock-in.png")

oppen = lock_in.copy()
a = bas[..., 3:4] / 255
oppen[..., :3] = bas[..., :3] * a + oppen[..., :3] * (1 - a)
oppen[..., 3] = np.maximum(oppen[..., 3], bas[..., 3])
spara(oppen, "resvaska-oppen.png")

json.dump({"ruta": [W, H2], "skarv_y": vrid, "skarv_vanster": round(float(skarv[int(W * .1)])) + N,
           "skarv_hoger": round(float(skarv[int(W * .9)])) + N, "kant_px": w, "stangd_forskjuten_y": N,
           "lager": ["resvaska-lock-in.png", "(saken)", "resvaska-bas.png", "resvaska-lock-ut.png"]},
          open(CUT / "resvaska-delar.json", "w"), ensure_ascii=False, indent=1)
print("skarv", vrid, "kant", w, "handtag", hx.min(), hx.max(), "spänne", kx.min(), kx.max(), ky.min(), ky.max())
