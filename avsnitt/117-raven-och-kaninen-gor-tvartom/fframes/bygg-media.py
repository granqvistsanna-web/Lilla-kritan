#!/usr/bin/env python3
"""Lägger bilderna i media/, var och en med ett eget mått (fframes blandar ihop lika stora, se format/fframes.md). Kör före cargo build."""
from pathlib import Path
import shutil
from PIL import Image
H = Path(__file__).parent; R = H / "../../.."; A = R / "assets"; ut = H / "media"; ut.mkdir(exist_ok=True)
DELAR = "arm-l arm-r arm-l-fram arm-r-fram arm-l-klapp arm-r-klapp body-tom ear-l ear-r leg-l leg-r mage nos tail".split()
bilder = [(f"{n}-{d}.png", A / f"karaktarer/{m}/premium/cut-krita/{n}-{d}.png", None) for m, n in [("raven-rut", "rut"), ("kaninen-kanel", "kanel")] for d in DELAR]
bilder += [("rut-sover.png", A / "karaktarer/raven-rut/premium/cut-tunn/rut-sover.png", None), ("papper-textur.png", R / "verktyg/papper-textur.png", None)]
bilder += [(Path(f).name, A / "rekvisita" / f, r) for f, r in [("mossa-oronhal/cut/mossa-oronhal-rund.png", None), ("kista/cut/kista-kropp.png", None), ("kista/cut/kista-lock.png", None),
    ("klossar/cut/kloss-fyrkant.png", None), ("klossar/cut/kloss-trekant.png", None), ("golvkudde/cut/golvkudde.png", None),
    ("bokstavsvagn/cut/vagn.png", (0, 0, 1865, 935)),   # kort dragstång
    ("bokstavsvagn/cut/hjul-fram.png", (1165, 482, 1574, 891)), ("bokstavsvagn/cut/hjul-bak.png", (226, 484, 635, 893))]]   # hjulets mitt är bildens mitt
steg = sorted(((a, b) for a in range(8) for b in range(8)), key=lambda p: (max(p), sum(p))); sedda = set()
for namn, fil, ruta in bilder:
    im = Image.open(fil).convert("RGBA"); im = im.crop(ruta) if ruta else im
    a, b = next(s for s in steg if (im.width + s[0], im.height + s[1]) not in sedda)
    ny = Image.new("RGBA", (im.width + a, im.height + b)); ny.paste(im, (a // 2, b // 2)); ny.save(ut / namn); sedda.add(ny.size)
shutil.copyfile(R / "produktion/youtube/sang-intro-v2/fframes/media/fredoka-600.ttf", ut / "fredoka-600.ttf")
print(len(sedda), "bilder, alla med eget mått")
