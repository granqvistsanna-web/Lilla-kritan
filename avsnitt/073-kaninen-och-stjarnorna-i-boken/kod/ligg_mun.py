# 073 Fix 7 (Sanna 2026-12-06 "make mouth animated"): en lapp av nosens krämvita yta utan munnen, för de liggande kaninbilderna.
# Scenen lägger lappen över bilden (alla uttryck, munnen sitter på samma ställe) och ritar munnen i kod (boken.js, liggMun).
#   python3 avsnitt/073-kaninen-och-stjarnorna-i-boken/kod/ligg_mun.py   → tacke/rigg/kanin-{ligger,tacke}-munlapp.png
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = 'assets/karaktarer/kaninen-kanel/tacke/'
BOX = (200, 950, 430, 1062)                          # lappens ruta i bilden (boken.js: MUNLAPP)
os.makedirs(D + 'rigg', exist_ok=True)
for namn in ['kanin-ligger', 'kanin-tacke']:
    a = np.asarray(Image.open(D + namn + '.png').convert('RGBA')).astype(float)
    farg = np.median(a[1050:1066, 300:326, :3].reshape(-1, 3), 0)      # nosens krämvita under munnen
    m = Image.new('L', (a.shape[1], a.shape[0]), 0); d = ImageDraw.Draw(m)
    d.ellipse([313 - 86, 1012 - 34, 313 + 86, 1012 + 34], fill=255)    # bågarna och stjälken under nosen (nosen slutar vid y 972)
    for hx, hy in ((252, 986), (380, 1002)): d.ellipse([hx - 17, hy - 17, hx + 17, hy + 17], fill=255)   # bågarnas ändar
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(float)[..., None] / 255
    brus = np.random.default_rng(7).normal(0, 6, a.shape[:2] + (1,)).clip(-14, 14)
    x0, y0, x1, y1 = BOX
    rgb = (farg + brus)[y0:y1, x0:x1].clip(0, 255)
    ut = np.zeros((y1 - y0, x1 - x0, 4), np.uint8); ut[..., :3] = rgb.astype(np.uint8); ut[..., 3] = (m[y0:y1, x0:x1, 0] * 255).astype(np.uint8)
    Image.fromarray(ut).save(D + f'rigg/{namn}-munlapp.png'); print(D + f'rigg/{namn}-munlapp.png')
