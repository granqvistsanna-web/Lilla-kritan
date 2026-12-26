#!/usr/bin/env python3
"""Stillbildsprov för ABC väska T: hatten på riggens älg med ansikte på riggens mått, och sakerna bredvid varandra på den lila väggen.
  uv run --with pillow --with numpy .../prov/provbild.py hatt [tagning]     → hatt-prov.jpg
  uv run --with pillow --with numpy .../prov/provbild.py saker             → saker-prov.jpg (i handens storlek, och siluetterna under)
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw
HAR = Path(__file__).resolve().parent; ROT = HAR.parents[4]
ELLA = ROT / "assets/karaktarer/algen-ella"; R = ROT / "assets/rekvisita"
VAGG, GOLV = "#E9DFF5", "#F5F0FB"

def algen(tagning, glad=False, luta=0., lyft=0.):
    """älgen i riggens ruta i dubbel upplösning. Ögon (404/614, 360), ögonbryn y 308, mun y 470 (kritan::ella)"""
    im = Image.open(ELLA / "premium/ella-faceless.png").convert("RGBA").resize((2048, 2048), Image.LANCZOS)
    d = ImageDraw.Draw(im); br = "#2B1710"
    for x in (404, 614):
        d.ellipse([2 * (x - 25), 2 * (360 - 27), 2 * (x + 25), 2 * (360 + 27)], fill=br); d.ellipse([2 * (x - 15), 2 * 340, 2 * (x + 1), 2 * 356], fill="white")
        d.arc([2 * (x - 18), 2 * 302, 2 * (x + 18), 2 * 322], 200, 340, fill=br, width=12)
    if glad: d.chord([2 * 466, 2 * 420, 2 * 556, 2 * 512], 0, 180, fill=br)
    else: d.arc([2 * 476, 2 * 440, 2 * 546, 2 * 486], 20, 160, fill=br, width=13)
    j = json.load(open(ELLA / f"klader/kalashatt/cut/kalashatt-{tagning}.json"))
    lag = Image.new("RGBA", im.size); hel = luta or lyft
    h = Image.open(ELLA / f"klader/kalashatt/cut/kalashatt-{'hel-' if hel else ''}{tagning}.png"); r = j["rigg_ruta_hel" if hel else "rigg_ruta"]
    lag.alpha_composite(h, (round(2 * r[0]), max(0, round(2 * (r[1] - lyft)))))
    if luta: lag = lag.rotate(-luta, Image.BICUBIC, center=(2 * j["fot"][0], 2 * (j["fot"][1] - lyft)))
    im.alpha_composite(lag); return im

if sys.argv[1] == "hatt":
    t = sys.argv[2:] or ["1"]
    varianter = [algen(n) for n in t] + [algen(t[0], glad=True, luta=14), algen(t[0], glad=True, lyft=70)]
    b = Image.new("RGB", (760 * len(varianter), 800), VAGG); ImageDraw.Draw(b).rectangle([0, 690, b.width, 800], fill=GOLV)
    for i, v in enumerate(varianter): v = v.resize((760, 760), Image.LANCZOS); b.paste(v, (760 * i, 20), v)
    b.save(HAR / "hatt-prov.jpg", quality=90)
else:
    # bredden i handen ca 220–260 px i helbilden (TING i packa-b)
    S = [("tulpan-gul/cut/tulpan-gul-v2.png", 260), ("troja/cut/troja.png", 300), ("kaka-abc/cut/kaka-abc.png", 240), ("tag-rott-abc/cut/tag-rott.png", 290),
         ("tuta/cut/tuta-rullad.png", 230), ("tarta/cut/tarta.png", 330), ("tuta/cut/tuta-utrullad.png", 620)]
    b = Image.new("RGB", (2500, 860), VAGG); ImageDraw.Draw(b).rectangle([0, 430, 2500, 860], fill=GOLV); x = 30
    for f, s in S:
        im = Image.open(R / f).convert("RGBA"); k = s / max(im.size); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        b.paste(im, (x, 215 - im.height // 2), im)
        sil = HAR / f"siluett-{Path(f).stem}.png"
        if sil.exists(): q = Image.open(sil).convert("RGBA").resize(im.size, Image.LANCZOS); b.paste(q, (x, 645 - im.height // 2), q)
        x += im.width + 40
    b.save(HAR / "saker-prov.jpg", quality=90)
