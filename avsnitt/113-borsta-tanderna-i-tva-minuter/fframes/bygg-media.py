#!/usr/bin/env python3
"""media/ → media-matt/: samma bilder, men varje bild får ett eget mått. fframes 1.5.0 skiljer bilder i sin cache på minnesadress +
bredd + höjd, så två lika stora bilder kan byta plats i enstaka rutor eller en hel körning (alligatorns gula tandborste blev
zebrans korall 2026-12-25, även med OnePipeline). Se format/fframes.md. Kör om när något i media/ ändras, före cargo build.

Riggen ritar bilderna i en fast ruta på 1024, så de genomskinliga raderna läggs lika på båda sidor: då flyttas inget, bilden
krymper högst 0,5 %. Kropparna kommer först och får minst.
    python3 bygg-media.py                   media/ → media-matt/ (113)
    python3 bygg-media.py media-bondgard    media-bondgard/ → media-bondgard-matt/ (116)
"""
from pathlib import Path
import shutil, sys
from PIL import Image

har = Path(__file__).parent
inn = sys.argv[1] if len(sys.argv) > 1 else "media"
ut = har / f"{inn}-matt"
ut.mkdir(exist_ok=True)
STEG = sorted(((a, b) for a in range(8) for b in range(8)), key=lambda p: (max(p), sum(p)))
sedda = set()
filer = sorted((har / inn).iterdir(), key=lambda f: ("body" not in f.name, "nos" not in f.name, f.name))
for f in filer:
    if f.suffix != ".png":
        if f.suffix == ".ttf": shutil.copyfile(f, ut / f.name)
        continue
    im = Image.open(f).convert("RGBA")
    w, h = im.size
    a, b = next(s for s in STEG if (w + s[0], h + s[1]) not in sedda)
    sedda.add((w + a, h + b))
    ny = Image.new("RGBA", (w + a, h + b), (0, 0, 0, 0))
    ny.paste(im, (a // 2, b // 2))
    ny.save(ut / f.name)
print(len(sedda), "bilder, alla med eget mått")
