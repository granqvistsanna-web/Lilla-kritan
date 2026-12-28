#!/usr/bin/env python3
"""Lägger bilderna i media/, var och en med ett eget mått (fframes blandar ihop lika stora, se format/fframes.md). Kör före cargo build.
Samma sätt som avsnitt/125-algen-dukar-till-fika/fframes/bygg-media.py."""
from pathlib import Path
import shutil
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[3]; A = R / "assets"; ut = H / "media"; ut.mkdir(exist_ok=True)
UTAN = ("-faceless.png", "-body.png", "-sover.png", "-utan-nasa.png", "-kropp-mask.png")
bilder = [(f.name, f) for m in ("algen-ella",) for f in sorted((A / f"karaktarer/{m}/premium/cut-krita").glob("*.png")) if not f.name.endswith(UTAN)]
bilder += [(Path(f).name, A / "rekvisita" / f) for f in ("applet-rott/cut/applet-rott-v3-tunn.png", "appelskrutt/cut/appelskrutt.png", "krita-rod/cut/krita-rod-tunn.png")]
bilder += [("papper-textur.png", R / "verktyg/papper-textur.png")]
steg = sorted(((a, b) for a in range(10) for b in range(10)), key=lambda p: (max(p), sum(p))); sedda = set()
for namn, fil in bilder:
    im = Image.open(fil).convert("RGBA")
    if namn == "appelskrutt.png": im = im.resize((506, 839))   # 1678 px hög klipps av den vita kantens filter
    a, b = next(s for s in steg if (im.width + s[0], im.height + s[1]) not in sedda)
    ny = Image.new("RGBA", (im.width + a, im.height + b)); ny.paste(im, (a // 2, b // 2)); ny.save(ut / namn); sedda.add(ny.size)
shutil.copyfile(R / "produktion/youtube/sang-intro-v2/fframes/media/fredoka-600.ttf", ut / "fredoka-600.ttf")
shutil.copyfile(A / "rekvisita/applet-rott/cut/applet-rott-v3-kontur.json", H / "src/applet-kontur.json")
print(len(sedda), "bilder, alla med eget mått")
