# 073 (Sanna 2026-12-05 "improve bunny expression", 2:54): två uttryck till på de liggande kaninbilderna, ritade som ogon_vaken.py
# (päls över de slutna bågarna, ögon och mun i kod). titt: nyfiken, större ögon som tittar åt vänster mot kritans teckning och en liten
# rund mun. glad: glada ögonbågar och samma leende (när täcket kommer).
#   python3 avsnitt/073-kaninen-och-stjarnorna-i-boken/kod/kanin_uttryck.py   → kanin-{ligger,tacke}-{titt,glad}.png
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = 'assets/karaktarer/kaninen-kanel/tacke/'
OGON = [(172, 872), (518, 904)]                     # ögonens mitt (ogon_vaken.py)
MUN, KRAM = (315, 1004), (44, 24, 22, 255)          # munnens mitt (mätt: bågen x 248–382, y 973–1031), mörkbrun som bågarna
OGA, VIT, TUNGA = (42, 29, 26, 255), (255, 255, 255, 255), (226, 120, 130, 255)

def tack(b, a, mask_ellipse, farg_fran):
    """lägg pälsens (eller nosens) färg över en ellips med mjuk kant och lite brus"""
    (cx, cy, rx, ry), (fx, fy, fr) = mask_ellipse, farg_fran
    ring = a[fy - fr:fy + fr, fx - fr:fx + fr, :3].reshape(-1, 3); farg = np.median(ring, 0)
    m = Image.new('L', (a.shape[1], a.shape[0]), 0); ImageDraw.Draw(m).ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(float)[..., None] / 255
    brus = np.random.default_rng(cx + cy).normal(0, 6, b.shape[:2] + (1,)).clip(-14, 14)
    return b * (1 - m) + (farg + brus) * m

for namn in ['kanin-ligger', 'kanin-tacke']:
    im = Image.open(D + namn + '.png').convert('RGBA'); a = np.asarray(im).astype(float); b = a[..., :3].copy()
    for cx, cy in OGON: b = tack(b, a, (cx, cy, 84, 60), (cx, cy - 90, 14))        # päls över de slutna bågarna (färgen ovanför ögat)
    utan_mun = tack(b, a, (MUN[0], MUN[1] + 6, 80, 31), (MUN[0], MUN[1] + 52, 10))  # nosens krämvita yta över munbågen (bara titt)
    for hx in (254, 378): utan_mun = tack(utan_mun, a, (hx, 984, 16, 16), (MUN[0], MUN[1] + 52, 10))   # bågens uppåtböjda ändar
    bas = {}
    for k, bb in (('titt', utan_mun), ('glad', b)): bas[k] = np.asarray(im).copy(); bas[k][..., :3] = bb.clip(0, 255).astype(np.uint8)
    for uttryck in ['titt', 'glad']:
        ut = Image.fromarray(bas[uttryck].copy()); d = ImageDraw.Draw(ut)
        if uttryck == 'titt':
            for cx, cy in OGON:
                x, y = cx - 12, cy - 6
                d.ellipse([x - 34, y - 48, x + 34, y + 48], fill=OGA)
                d.ellipse([x - 28, y - 38, x - 4, y - 14], fill=VIT); d.ellipse([x + 6, y + 14, x + 16, y + 24], fill=VIT)
            x, y = MUN[0], MUN[1] + 8; d.ellipse([x - 22, y - 22, x + 22, y + 26], fill=KRAM); d.ellipse([x - 13, y + 4, x + 13, y + 22], fill=TUNGA)
            d.line([(x, MUN[1] - 36), (x, y - 20)], fill=KRAM, width=8)
        else:
            for cx, cy in OGON:
                d.arc([cx - 44, cy - 30, cx + 44, cy + 50], 195, 345, fill=OGA, width=16)   # glada bågar, munnen som förut
        o = np.asarray(ut).copy(); o[..., 3] = np.asarray(im)[..., 3]
        Image.fromarray(o).save(D + f'{namn}-{uttryck}.png'); print(D + f'{namn}-{uttryck}.png')
