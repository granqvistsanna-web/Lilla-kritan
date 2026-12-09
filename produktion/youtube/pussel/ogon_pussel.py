"""Ögon (och hönans ben) på pusselbilderna i ABC Mix 2 (Sanna 2026-12-09: "add eyes", "need legs and eyes").
Ritar ögon som delfin-ogon.png: mörk oval med vit glans. Fåret har svart ansikte, så det får ett vitt öga runt pupillen."""
import os
from PIL import Image, ImageDraw

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
K = 4  # översampling för mjuka kanter


def oga(im, x, y, r, vitt=0):
    lager = Image.new('RGBA', (im.width * K, im.height * K))
    d = ImageDraw.Draw(lager)
    def oval(cx, cy, rx, ry, f):
        d.ellipse([(cx - rx) * K, (cy - ry) * K, (cx + rx) * K, (cy + ry) * K], fill=f)
    if vitt:
        oval(x, y, vitt, vitt * 1.12, (250, 248, 240, 255))
    oval(x, y, r * 0.88, r, (38, 30, 28, 255))
    oval(x - r * 0.3, y - r * 0.38, r * 0.3, r * 0.3, (255, 255, 255, 255))
    return Image.alpha_composite(im, lager.resize(im.size, Image.LANCZOS))


def gor(fran, till, ogon):
    im = Image.open(os.path.join(REPO, fran)).convert('RGBA')
    for o in ogon:
        im = oga(im, *o)
    im.save(os.path.join(REPO, till))
    print(till)


gor('assets/rekvisita/hona-brun/cut/hona-brun-hel.png', 'assets/rekvisita/hona-brun/cut/hona-brun-pussel.png',
    [(850, 199, 17)])                      # ögat ur hona-brun-rigg.json, benen finns i -hel
gor('assets/rekvisita/far-vitt/cut/far-vitt.png', 'assets/rekvisita/far-vitt/cut/far-vitt-ogon.png',
    [(811, 457, 12, 21)])                  # över den grå pricken


# ABC Mix 1 (Sanna 2026-12-09, mix-abc-a-d 19:51: "add eyes to delfin"): delfinens öga var för litet i pusslet; ett större öga med vit ring över det gamla
gor('assets/rekvisita/delfin/cut/delfin-ogon.png', 'assets/rekvisita/delfin/cut/delfin-ogon-stor.png',
    [(735, 281, 20, 25)])
