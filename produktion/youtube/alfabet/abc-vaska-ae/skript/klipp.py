#!/usr/bin/env python3
"""Sakerna till ABC väska Ä, med verktygen ur abc-vaska-d/skript/klipp.py: teckningen hittas på färgen, Flows egen kant tas bort och en ny
vit kant på 1 % av höjden läggs på. T är den valda tagningen.
  artpase       påsen
  artskida      den tomma öppna skidan med 0–3 ärtor i (artskida-oppen-0…3, samma ruta), och en lös ärta (arta). Ärtorna är den lösa ärtan
                ur bilden med tre ärtor, lagd i öppningen bakom skidans framvägg
  appelkaka     kakan hel (appelkaka) och med 1–3 tuggor (appelkaka-1…3, samma ruta som den hela)
  docka         dockan med ögon, mun och kinder, och med älgens hatt (docka-hatt): hatten är samma bild som älgens plagg

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-ae/skript/klipp.py [sak …]
"""
import math, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "abc-vaska-d/skript"))
from klipp import R, las, farg, storst, ut, spara
bara = sys.argv[1:]
T = {"artpase": 1, "artskida-oppen": 1, "artskida-oppen-tom": 1}
hel = lambda a, gra=22, k=1: storst(farg(a, gra), k)
bild = lambda mapp, namn=None: las(f"{mapp}/original/{namn or mapp}-{T[namn or mapp]}.jpeg")
def samma_ruta(bilder, namn):      # alla i den förstas ruta, så att de kan bytas mot varandra i filmen
    ruta = bilder[0].getbbox()
    for im, n in zip(bilder, namn): im = im.crop(ruta); im.save(R / n); print(n, im.size)

def artpase(): a = bild("artpase"); spara(ut(a, hel(a))[0], "artpase/cut/artpase.png")

ARTOR = [0.23, 0.5, 0.77]      # ärtornas mitt längs öppningen, från vänster
def artskida():
    a = bild("artskida", "artskida-oppen"); lab, _ = ndimage.label(hel(a, k=2)); arta = min((1, 2), key=lambda i: (lab == i).sum()); am = lab == arta
    spara(ut(a, am)[0], "artskida/cut/arta.png")
    y, x = np.nonzero(am); d0 = x.max() - x.min() + 1; ren = np.dstack([a, 255 * ndimage.gaussian_filter(ndimage.binary_erosion(am, iterations=2).astype(float), 1.)])[y.min():y.max() + 1, x.min():x.max() + 1]
    t = bild("artskida", "artskida-oppen-tom"); tm = hel(t)
    # öppningen: det mörkare gröna inne i skidan. Ärtorna syns bara där, så framväggen skymmer deras nedre del
    g = ndimage.gaussian_filter(t[..., 1], 2); inne = storst(ndimage.binary_opening(tm & (g < 0.5 * (np.percentile(g[tm], 15) + np.percentile(g[tm], 80))) & ndimage.binary_erosion(tm, iterations=14), iterations=6))
    iy, ix = np.nonzero(inne); x0, x1 = ix.min(), ix.max(); print("öppningen", x0, x1, iy.min(), iy.max())
    d = round(0.25 * (x1 - x0)); pea = np.asarray(Image.fromarray(ren.round().clip(0, 255).astype(np.uint8)).resize((d, d), Image.LANCZOS)).astype(float)
    klipp = ndimage.gaussian_filter(inne.astype(float), 1.2); ut_bilder = []
    for n in range(4):
        s = t.copy()
        for u in ARTOR[:n]:
            cx = round(x0 + u * (x1 - x0)); kol = np.nonzero(inne[:, cx])[0]; cy = kol.max() - round(0.10 * d); px, py = cx - d // 2, cy - d // 2
            al = pea[..., 3:] / 255 * klipp[py:py + d, px:px + d, None]; s[py:py + d, px:px + d] = s[py:py + d, px:px + d] * (1 - al) + pea[..., :3] * al
        ut_bilder.append(ut(s, tm)[0])
    samma_ruta(ut_bilder, [f"artskida/cut/artskida-oppen-{n}.png" for n in range(4)])

TUGGOR = [(-128, 0.1), (-24, 0.11), (190, 0.13)]      # vinkeln från kakans mitt (grader, 0 höger, −90 upp) och tuggans radie i andel av bredden
def appelkaka():
    a = las("appelkaka/appelkaka.jpeg"); m = hel(a); y, x = np.nonzero(m); cx, cy, w = x.mean(), y.mean(), x.max() - x.min(); yy, xx = np.mgrid[:m.shape[0], :m.shape[1]]
    def kant(v):      # kakans kant i riktningen v
        si, co = math.sin(math.radians(v)), math.cos(math.radians(v)); r = 0
        while m[round(cy + (r + 1) * si), round(cx + (r + 1) * co)]: r += 1
        return cx + r * co, cy + r * si
    bilder, kvar = [ut(a, m)[0]], m.copy()
    for v, rr in TUGGOR:
        r = rr * w
        for dv in (-13, 0, 13):      # tre tänder
            px, py = kant(v + dv); kvar = kvar & ((xx - px) ** 2 + (yy - py) ** 2 > (r * (1.0 if dv == 0 else 0.82)) ** 2)
        kvar = storst(ndimage.binary_opening(kvar, iterations=3)); bilder.append(ut(a, kvar, kant=bilder[0].height * 0.01)[0])
    samma_ruta(bilder, ["appelkaka/cut/appelkaka.png", *[f"appelkaka/cut/appelkaka-{n}.png" for n in (1, 2, 3)]])

def docka():
    d = Image.open(R / "docka/cut/docka.png").convert("RGBA"); S = 4; lager = Image.new("RGBA", (d.width * S, d.height * S), (0, 0, 0, 0)); p = ImageDraw.Draw(lager)
    al = np.asarray(d)[..., 3] > 128; hud = np.asarray(d)[..., :3].astype(int); ansikte = al & (np.abs(hud - [246, 178, 138]).sum(2) < 90); ansikte[: int(0.1 * d.height)] = False; ansikte[int(0.47 * d.height):] = False
    y, x = np.nonzero(storst(ndimage.binary_opening(ansikte, iterations=4))); cx, r = (x.min() + x.max()) / 2, (x.max() - x.min()) / 2; oy = y.min() + 0.52 * (y.max() - y.min()); print("ansiktet", cx, r, y.min(), y.max())
    ell = lambda x, y, rx, ry, f: p.ellipse([S * (x - rx), S * (y - ry), S * (x + rx), S * (y + ry)], fill=f)
    for sg in (-1, 1):
        ell(cx + sg * 0.62 * r, oy + 0.24 * r, 0.16 * r, 0.10 * r, (240, 120, 120, 150)); ell(cx + sg * 0.36 * r, oy, 0.095 * r, 0.105 * r, (35, 26, 22, 255)); ell(cx + sg * 0.36 * r - 0.03 * r, oy - 0.04 * r, 0.035 * r, 0.035 * r, (255, 255, 255, 255))
    p.arc([S * (cx - 0.17 * r), S * (oy + 0.02 * r), S * (cx + 0.17 * r), S * (oy + 0.30 * r)], 20, 160, fill=(35, 26, 22, 255), width=round(S * 0.045 * r))
    d.alpha_composite(lager.resize(d.size, Image.LANCZOS))
    # hatten: älgens plagg, förminskat. Det gröna (utan fjädern) är 0,8 av huvudets bredd, och brättet ligger strax över ögonen
    h = Image.open(R.parent / "karaktarer/algen-ella/klader/aventyrarhatt/cut/aventyrarhatt.png").convert("RGBA"); ha = np.asarray(h).astype(int); gron = (ha[..., 1] - ha[..., 0] > 22) & (ha[..., 1] - ha[..., 2] > 22) & (ha[..., 3] > 128); gy, gx = np.nonzero(gron)
    k = 0.8 * 2 * r / (gx.max() - gx.min()); h = h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS); hx, hy = round(cx - k * (gx.min() + gx.max()) / 2), round(oy - 0.34 * r - k * gy.max()); upp = max(0, -hy) + 4; vid = max(0, hx + h.width - d.width) + 4
    ny = Image.new("RGBA", (d.width + vid, d.height + upp), (0, 0, 0, 0)); ny.alpha_composite(d, (0, upp)); ny.alpha_composite(h, (hx, hy + upp)); spara(ny, "docka/cut/docka-hatt.png")

for f in (artpase, artskida, appelkaka, docka):
    if not bara or f.__name__ in bara: f()
