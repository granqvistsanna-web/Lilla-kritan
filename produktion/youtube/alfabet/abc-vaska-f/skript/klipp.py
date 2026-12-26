#!/usr/bin/env python3
"""Sakerna till ABC väska F ur Flow-bilderna, med verktygen ur abc-vaska-d/skript/klipp.py. Delar som rör sig i filmen blir egna filer:
  fiskespo     spo (upprätt, spetsen uppåt: skivas och böjs i koden), flottor, fiskespo (ihop, som i väskan)
  flytvast     flytvast
  bat-trabat   bat, bat-fram (skrovet och relingen närmast oss, framför älgen)
  ficklampa    ficklampa
  flaska-brev  flaska (med brevet), flaska-tom, kork, flaska-utan-kork (tom, till när korken far)
  flotte       flotte

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless produktion/youtube/alfabet/abc-vaska-f/skript/klipp.py
"""
import sys, json
from pathlib import Path
import numpy as np, cv2
from PIL import Image, ImageDraw
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "abc-vaska-d/skript"))
from klipp import R, las, farg, storst, ut, spara
yy, xx = np.mgrid[:1024, :1024]; pol = lambda P: (lambda im: (ImageDraw.Draw(im).polygon([(x * 1024 / 550, y * 1024 / 550) for x, y in P], fill=255), np.asarray(im) > 0)[1])(Image.new("L", (1024, 1024)))      # punkter i 550-px-arket
def flytande(a):      # allt som inte är vitt innanför Flows gråa klipplinje: till det som har vita ytor
    m = storst(ndimage.binary_fill_holes(farg(a)), 2); return m
a = las("fiskespo/original/fiskespo-2.jpeg"); lab, n = ndimage.label(storst(farg(a) | ((abs(xx - 760) < 190) & (abs(yy - 690) < 190) & (np.hypot(xx - 757, yy - 681) < 178)), 2)); v, h = sorted((1, 2), key=lambda i: np.nonzero(lab == i)[1].mean())
spo = ut(a, lab == v, 9)[0]; spara(ut(a, lab == h, 7)[0], "fiskespo/cut/flottor.png"); s = spara(spo.rotate(34.5, expand=True, resample=Image.BICUBIC), "fiskespo/cut/spo.png")
fl = Image.open(R / "fiskespo/cut/flottor.png"); fl = fl.resize((round(fl.width * .62), round(fl.height * .62)), Image.LANCZOS)
ark = Image.new("RGBA", (1100, 900)); sn = spo.crop(spo.getbbox()); ark.alpha_composite(sn, (0, 0)); L = Image.new("RGBA", (2200, 1800)); d = ImageDraw.Draw(L); x0, y0 = 2 * (sn.width - 24), 2 * 42; d.line([(x0, y0), (x0 + 4, y0 + 500)], fill=(255, 255, 255, 255), width=26); d.line([(x0, y0), (x0 + 4, y0 + 500)], fill=(70, 96, 128, 255), width=10)
ark.alpha_composite(L.resize((1100, 900), Image.LANCZOS)); ark.alpha_composite(fl, (sn.width - 24 - fl.width // 2, 280)); spara(ark.transpose(Image.FLIP_LEFT_RIGHT), "fiskespo/cut/fiskespo.png")      # spetsen uppåt vänster: från älgens ansikte när den hålls upp
a = las("flytvast/original/flytvast-1.jpeg"); spara(ut(a, storst(farg(a)))[0], "flytvast/cut/flytvast.png")
a = las("ficklampa/original/ficklampa-2.jpeg"); m = storst(farg(a, 9)); spara(ut(a, m)[0].transpose(Image.FLIP_LEFT_RIGHT), "ficklampa/cut/ficklampa.png")      # glaset åt vänster: älgen lyser framåt när den går mot väskan
a = las("flotte/original/flotte-2.jpeg"); spara(ut(a, storst(farg(a, 18)))[0], "flotte/cut/flotte.png")
# båten: relingen närmast oss och skrovet framför älgen
a = las("bat-trabat/original/bat-trabat-1.jpeg"); m = storst(farg(a, 9)); im, p = ut(a, m, 8); box = im.getbbox(); im.crop(box).save(R / "bat-trabat/cut/bat.png")
over = pol([(1100 - 1100, 0), (550, 0), (550, 232), (497, 238), (400, 240), (300, 234), (200, 222), (130, 208), (95, 198), (86, 180), (0, 180)]); f, q = ut(a, m & ~over, 8); f = np.asarray(f).copy(); o = np.pad(over, q); f[..., 3] = np.where(ndimage.binary_erosion(o, iterations=2), 0, f[..., 3]); Image.fromarray(f).crop(box).save(R / "bat-trabat/cut/bat-fram.png"); print("bat", box)
# flaskan: brevet målas bort, och korken för sig
a = las("flaska-brev/original/flaska-brev-1.jpeg"); m = storst(farg(a, 9)); hel, p = ut(a, m, 8); box = hel.getbbox(); hel.crop(box).save(R / "flaska-brev/cut/flaska.png")
brev = ndimage.binary_dilation(pol([(320, 230), (390, 275), (398, 312), (355, 372), (300, 415), (262, 462), (182, 418), (180, 388), (250, 318)]), iterations=16)
S = 1024 / 550; TEAL = (92, 166, 184)
def mala(a, hal):      # lagar glaset mjukt efter färgen runt om
    s = cv2.resize(a.astype("uint8"), (256, 256), interpolation=cv2.INTER_AREA); hs = cv2.dilate(cv2.resize(hal.astype("uint8"), (256, 256)), np.ones((3, 3))); f = cv2.resize(cv2.GaussianBlur(cv2.inpaint(s, hs, 5, cv2.INPAINT_TELEA), (0, 0), 3), (1024, 1024), interpolation=cv2.INTER_CUBIC).astype(float)
    k = ndimage.gaussian_filter(ndimage.binary_dilation(hal, iterations=3).astype(float), 3)[..., None]; return a * (1 - k) + f * k
ring = lambda cx, cy, rx, ry, w: abs(np.hypot((xx / S - cx) / rx, (yy / S - cy) / ry) - 1) * min(rx, ry) < w      # en ellipslinje, i 550-px-arkets mått
t = mala(a, brev & ndimage.binary_erosion(m, iterations=14)); t = np.where((ring(273, 447, 68, 17, 1.0) & ndimage.binary_dilation(brev, iterations=30))[..., None], TEAL, t); ut(t, m, 8)[0].crop(box).save(R / "flaska-brev/cut/flaska-tom.png")
# korken: den övre delens trä speglat ner över glasets linjer
korkp = ndimage.gaussian_filter(pol([(216, 73), (226, 63), (275, 59), (325, 63), (335, 73), (331, 110), (321, 176), (311, 184), (240, 184), (230, 176), (220, 110)]).astype(float), 4) > .5; b = a.copy(); gr = round(112 * S); h0 = round(100 * S)
for y in range(gr, round(190 * S)): q = (y - gr) % (2 * (gr - h0)); b[y] = a[gr - q if q < gr - h0 else h0 + (q - (gr - h0))]
b[korkp & ~ndimage.binary_erosion(korkp, iterations=4) & (yy > 80 * S)] = (150, 98, 54); K, q = ut(b, korkp, 7); kb = K.getbbox(); K.crop(kb).save(R / "flaska-brev/cut/kork.png")
# flaskan utan kork: halsen i glasets färg med en öppning upptill
u = t.copy(); hals = ndimage.binary_dilation(korkp, iterations=4) & (yy > 116 * S); u[hals] = (184, 223, 232); u[hals & (abs(yy - 163 * S) < 4.5)] = TEAL; opp = np.hypot((xx / S - 275) / 66, (yy / S - 124) / 8) < 1; u[opp] = (142, 200, 214); u[ring(275, 124, 66, 8, 1.5)] = TEAL
U = ut(u, storst(ndimage.gaussian_filter(((m & (yy > 124 * S)) | opp).astype(float), 1.5) > .5), 8)[0]; U.crop(box).save(R / "flaska-brev/cut/flaska-utan-kork.png"); json.dump({"flaska": [box[2] - box[0], box[3] - box[1]], "kork": [kb[0] - q - box[0] + p, kb[1] - q - box[1] + p, kb[2] - kb[0], kb[3] - kb[1]]}, open(R / "flaska-brev/cut/flaska.json", "w")); print(open(R / "flaska-brev/cut/flaska.json").read())
