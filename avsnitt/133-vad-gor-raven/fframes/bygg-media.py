#!/usr/bin/env python3
"""Lägger bilderna i media/, var och en med ett eget mått (fframes blandar ihop lika stora, se format/fframes.md). Kör före cargo build, efter
oron.py (rävens öron), node ../grepp/bygg.mjs --marken (klistermärkena) och python3 vaggen.py. Samma sätt som ../../125-algen-dukar-till-fika/fframes/bygg-media.py."""
from pathlib import Path
import shutil
from PIL import Image, ImageDraw
H = Path(__file__).parent; R = H / "../../.."; A = R / "assets"; ut = H / "media"; ut.mkdir(exist_ok=True)
UTAN = ("-faceless.png", "rut-body.png", "-sover.png", "-utan-nasa.png", "-kropp-mask.png", "ludde-tail.png")   # lammets svans görs av svans.py
bilder = [(f.name, f) for m in ("raven-rut", "lammet-ludde") for f in sorted((A / f"karaktarer/{m}/premium/cut-krita").glob("*.png")) if not f.name.endswith(UTAN)]
bilder = [(n, H / "oron/krita" / n if n.startswith("rut-ear-") else f) for n, f in bilder]   # rävens hela öron, av oron.py
bilder += [(Path(f).name, A / "rekvisita" / f) for f in ("stubbe/cut/stubbe.png", "stock-abc/cut/stock-abc.png", "kotte/cut/kotte-v2-premium.png", "tunnelkulle/cut/tunnel-bak.png", "tunnelkulle/cut/tunnel-fram.png")]
bilder += [("papper-textur.png", R / "verktyg/papper-textur.png")] + [(f"marke-{i}.png", H / f"marke-{i}.png") for i in range(1, 10)]
steg = sorted(((a, b) for a in range(12) for b in range(12)), key=lambda p: (max(p), sum(p))); sedda = set()
for namn, fil in bilder:
    im = Image.open(fil).convert("RGBA")
    if namn.startswith("marke-"):   # rund, så att kullen följer märkets kant
        im = im.resize((600, 600), Image.LANCZOS); m = Image.new("L", (1200, 1200)); ImageDraw.Draw(m).ellipse([4, 4, 1196, 1196], fill=255)
        im = Image.composite(im, Image.new("RGBA", im.size, (255, 255, 255, 0)), m.resize(im.size, Image.LANCZOS))
    a, b = next(s for s in steg if (im.width + s[0], im.height + s[1]) not in sedda)
    ny = Image.new("RGBA", (im.width + a, im.height + b)); ny.paste(im, (a // 2, b // 2)); ny.save(ut / namn); sedda.add(ny.size)
shutil.copyfile(R / "produktion/youtube/sang-intro-v2/fframes/media/fredoka-600.ttf", ut / "fredoka-600.ttf")
print(len(sedda), "bilder, alla med eget mått")
