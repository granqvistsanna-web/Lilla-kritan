#!/usr/bin/env python3
"""Provbilden: älgen med glasögonen uppe och nere, med ögon och ögonbryn på riggens mått. Skriver simglasogon-prov.jpg i ABC väska S.
  uv run --with pillow assets/karaktarer/algen-ella/klader/simglasogon/skript/prov.py
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw
HAR = Path(__file__).resolve().parents[1]
ROT = HAR.parents[4]
S = 2
def ansikte(im, bryn):
    d = ImageDraw.Draw(im)
    for x, y in ((404, 360), (614, 360)):
        d.ellipse([S * (x - 17), S * (y - 26), S * (x + 17), S * (y + 26)], fill=(43, 29, 26))
        if bryn: d.arc([S * (x - 16), S * (y - 58), S * (x + 16), S * (y - 38)], 200, 340, fill=(43, 29, 26), width=8)
    d.arc([S * 470, S * 455, S * 548, S * 505], 20, 160, fill=(43, 29, 26), width=9)
ark = Image.new("RGB", (2000, 1000), (214, 232, 245))
for i, namn in enumerate(["simglasogon", "simglasogon-nere"]):
    im = Image.open(HAR.parent / "algen-utan-ansikte.png").convert("RGB").resize((2048, 2048), Image.LANCZOS)
    g = Image.open(HAR / f"cut/{namn}.png"); x, y, _, _ = json.load(open(HAR / f"cut/{namn}.json"))["rigg_ruta"]
    im.paste(g, (round(S * x), round(S * y)), g)
    ansikte(im, not i)
    ark.paste(im.crop((300, 100, 1748, 1548)).resize((980, 980), Image.LANCZOS), (10 + i * 1000, 10))
ark.save(ROT / "produktion/youtube/alfabet/abc-vaska-s/simglasogon-prov.jpg", quality=92)
