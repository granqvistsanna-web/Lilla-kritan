# Stammens textur med prickar för djup (Sanna 20/12: "some speckles to tree trunk for some depth"):
# 101:s bark.png (ljushet) + mjuka mörkare prickar och några ljusa, sömlöst (prickarna går runt kanterna).
# python3 prickar.py ../../../../avsnitt/101-var-ar-mamma/utkast-5/modeller/bark.png stam.png
import sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
bark = np.asarray(Image.open(sys.argv[1]).convert("L")).astype(float)
N = bark.shape[0]
r = random.Random(4)
mork = Image.new("L", (N, N), 0); ljus = Image.new("L", (N, N), 0)
dm, dl = ImageDraw.Draw(mork), ImageDraw.Draw(ljus)
def prick(d, x, y, rad, v):
    for ox in (-N, 0, N):
        for oy in (-N, 0, N):
            d.ellipse([x + ox - rad, y + oy - rad * 0.8, x + ox + rad, y + oy + rad * 0.8], fill=v)
for _ in range(260):
    prick(dm, r.uniform(0, N), r.uniform(0, N), r.uniform(4, 11), int(r.uniform(120, 255)))
for _ in range(90):
    prick(dl, r.uniform(0, N), r.uniform(0, N), r.uniform(3, 7), int(r.uniform(120, 255)))
mork = np.asarray(mork.filter(ImageFilter.GaussianBlur(2.2))).astype(float) / 255
ljus = np.asarray(ljus.filter(ImageFilter.GaussianBlur(1.8))).astype(float) / 255
ut = bark * (1 - 0.28 * mork) + (255 - bark) * 0.6 * ljus
Image.fromarray(np.clip(ut, 150, 255).round().astype(np.uint8)).save(sys.argv[2])
print(sys.argv[2], ut.min().round(), ut.max().round(), ut.mean().round(1))
