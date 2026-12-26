#!/usr/bin/env python3
"""Lägger bilderna i media/, var och en med ett eget mått (fframes blandar ihop lika stora, se format/fframes.md). Kör före cargo build.
Samma sätt som ../../117-raven-och-kaninen-gor-tvartom/fframes/bygg-media.py."""
from pathlib import Path
import shutil
from PIL import Image
H = Path(__file__).parent; R = H / "../../.."; A = R / "assets"; ut = H / "media"; ut.mkdir(exist_ok=True)
UTAN = ("-faceless.png", "-body.png", "-sover.png", "-utan-nasa.png", "-kropp-mask.png")   # masken gömmer rävens ansikte i fframes (117 har den inte heller)
bilder = [(f.name, f) for m in ("algen-ella", "raven-rut", "grisen-greta") for f in sorted((A / f"karaktarer/{m}/premium/cut-krita").glob("*.png")) if not f.name.endswith(UTAN)]
bilder += [(Path(f).name, A / "rekvisita" / f) for f in ("tallrik/cut/tallrik.png", "muggen/cut/muggen.png", "kanelbulle/cut/kanelbulle-v3.png",
    "smafaglar/cut/fagel-kropp-rod-kod.png", "krita-rod/cut/krita-rod-tunn.png")]
bilder += [("papper-textur.png", R / "verktyg/papper-textur.png")]
steg = sorted(((a, b) for a in range(10) for b in range(10)), key=lambda p: (max(p), sum(p))); sedda = set()
for namn, fil in bilder:
    im = Image.open(fil).convert("RGBA")
    a, b = next(s for s in steg if (im.width + s[0], im.height + s[1]) not in sedda)
    ny = Image.new("RGBA", (im.width + a, im.height + b)); ny.paste(im, (a // 2, b // 2)); ny.save(ut / namn); sedda.add(ny.size)
shutil.copyfile(R / "produktion/youtube/sang-intro-v2/fframes/media/fredoka-600.ttf", ut / "fredoka-600.ttf")
print(len(sedda), "bilder, alla med eget mått")
