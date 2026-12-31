#!/usr/bin/env python3
"""Introts ikon för Australien (138): python3 intro/bygg.py  ->  rosa-sjon.png i nalle-flow/intro/media/. Lagrets rosa sjö (lager/sjo-hel.png) är fyra gånger så bred som hög,
så sjön trycks ihop i sidled till ungefär 2:1 och träden och buskarna på bortre stranden läggs tillbaka i sin egen form. Tunn vit kant som de andra ikonerna, som 141/intro/bygg.py."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
g = Image.open(A / 'lager/sjo-hel.png').convert('RGBA'); a = np.asarray(g); K = 0.58; P = 22
X0, X1 = 1190, 2010                                    # dungen: träden och buskarna
topp = lambda x: int(np.argmax(a[:, x, 3] > 128))      # strandens överkant i en kolumn
y0, y1 = topp(X0 - 12), topp(X1 + 12); kant = np.interp(np.arange(X0, X1), [X0, X1], [y0, y1])
H = g.height; c = a.astype(int); gron = (c[..., 1] > c[..., 0] + 6) & (c[..., 1] > c[..., 2] + 6) & (c[..., 3] > 40)          # bladen, som hänger ner över stranden
inom = np.zeros(a.shape[:2], bool); inom[:, X0:X1] = True; over = inom.copy(); over[:, X0:X1] = np.arange(H)[:, None] < kant[None, :] + 2
dunge = np.where((inom & (over | gron))[..., None], a, 0).astype(np.uint8); sjo = a.copy(); sjo[over] = 0; sjo[inom & gron & ~over, :3] = a[y0 + 30, X0 - 12, :3]   # stranden bakom buskarna
s = Image.fromarray(sjo).resize((round(g.width * K), H), Image.LANCZOS); d = Image.fromarray(dunge).crop((X0, 0, X1, H)); S = 0.8; m = (y0 + y1) / 2
d = d.resize((round(d.width * S), round(H * S)), Image.LANCZOS); s.alpha_composite(d, (round(0.55 * s.width - d.width / 2), round(m * (1 - S)) + 3))          # dungen lite mindre, mitt på bortre stranden
f = Image.new('RGBA', (s.width + 2 * P, s.height + 2 * P)); f.paste(s, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); vit = nd.gaussian_filter(np.clip(9 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, vit) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / 'rosa-sjon.png', optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
