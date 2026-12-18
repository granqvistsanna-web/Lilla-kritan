"""hel.py <mapp> <namn>: hela figuren i vila med ansiktet (som djur_rund.py:s prov), beskuren -> cut/<namn>-hel.png"""
import sys, json, numpy as np
from PIL import Image, ImageDraw
from pathlib import Path
m, n = Path(sys.argv[1]), sys.argv[2]
R = json.load(open(m / f'{n}-rigg.json'))
ut = Image.new('RGBA', (1024, 1024))
hex_ = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
for k in R['lager']:
    f = R['kropp'] if k == 'body' else R['delar'][k]['fil']
    ut.alpha_composite(Image.open(m / f).convert('RGBA'))
    if k == 'huvud':
        d = ImageDraw.Draw(ut, 'RGBA'); kf = hex_(R['kind_farg'])
        for x, y, r in R['kinder']:
            for i in range(12, 0, -1):
                q = r * i / 12; L = Image.new('RGBA', ut.size); ImageDraw.Draw(L).ellipse([x - q, y - q * 0.8, x + q, y + q * 0.8], fill=(*kf, 22)); ut.alpha_composite(L)
        d = ImageDraw.Draw(ut)
        for x, y, r in R['oga']:
            d.ellipse([x - r, y - r * 1.12, x + r, y + r * 1.12], fill=(43, 37, 35))
            d.ellipse([x - r * 0.67, y - r * 0.72, x - r * 0.03, y - r * 0.08], fill=(255, 255, 255))
        mx, my, w = R['mun']; a, b, c = (mx - w / 2, my - 3), (mx, my + 6), (mx + w / 2, my - 3)
        kur = [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]) for u in np.linspace(0, 1, 20)]
        d.line(kur, fill=(90, 46, 20), width=5, joint='curve')
b = ut.getbbox(); ut.crop(b).save(m / 'cut' / f'{n}-hel.png', optimize=True)
print(n, 'hel', ut.crop(b).size, 'ruta', b, 'ögon', R['oga'])
