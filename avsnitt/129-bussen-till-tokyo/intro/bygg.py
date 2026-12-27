#!/usr/bin/env python3
"""Introts ikon för Tokyo (129): python3 intro/bygg.py  ->  rod-lykta.png i nalle-flow/intro/media/. Den röda papperslyktan med tunn vit kant, som Köpenhamns hus (126), och varldskarta-tokyo.jpg."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
def karta():
    """Japan i en egen kopia av introts världskarta (den saknar öarna), av kartans egen färg och kant, som Madagaskar (123): tre enkla öar i en båge öster om kusten"""
    from scipy.interpolate import CubicSpline
    from PIL import ImageDraw
    k = np.asarray(Image.open(UT / 'varldskarta.jpg').convert('RGB')).astype(float); H, W = k.shape[:2]; m = Image.new('L', (W, H))
    for P in ([(3644, 740), (3688, 730), (3714, 754), (3694, 784), (3656, 798), (3628, 774)],
              [(3664, 822), (3690, 848), (3688, 890), (3660, 940), (3612, 968), (3560, 976), (3508, 996), (3490, 972), (3530, 938), (3582, 920), (3622, 880), (3640, 830)],
              [(3466, 1014), (3500, 1026), (3500, 1066), (3474, 1100), (3446, 1076), (3444, 1036)]):
        q = CubicSpline(np.arange(len(P) + 1), np.array(P + P[:1], float), bc_type='periodic')(np.linspace(0, len(P), 300)); ImageDraw.Draw(m).polygon([tuple(p) for p in q], fill=255)
    m = np.asarray(m) > 128
    rng = np.random.default_rng(3); brus = nd.gaussian_filter(rng.standard_normal((H, W)), 3); brus /= brus.std()
    ut, inne = nd.distance_transform_edt(~m), nd.distance_transform_edt(m); inne = inne - ut          # inne: minus utanför ön
    mjuk = lambda d, b=1.5: np.clip(d / b + 0.5, 0, 1)[..., None]
    o = k.copy()
    sk = nd.shift(nd.gaussian_filter((ut <= 28).astype(float), 9), (9, 5))[..., None] * 0.3; o *= 1 - sk * np.array([1, .7, .45])          # skugga som kartans
    o = o * (1 - mjuk(28 - ut + brus * 0.25)) + np.array([247, 243, 232]) * mjuk(28 - ut + brus * 0.25)
    land = np.roll(k, (0, int(0.12 * W)), (0, 1))          # fastlandets egen kritfärg
    o = o * (1 - mjuk(inne)) + land * mjuk(inne); kant = mjuk(11 - inne + brus * 0.8) * mjuk(inne); o = o * (1 - kant) + np.array([92, 148, 60]) * kant
    Image.fromarray(o.clip(0, 255).astype('uint8')).save(UT / 'varldskarta-tokyo.jpg', quality=93); print('varldskarta-tokyo.jpg')
karta()
g = Image.open(A / 'lager/rod-lykta.png').convert('RGBA'); g = g.crop(g.getchannel('A').getbbox()); P = 22; w = 900 - 2 * P; g = g.resize((w, round(g.height * w / g.width)), Image.LANCZOS)
f = Image.new('RGBA', (900, g.height + 2 * P)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(10 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / 'rod-lykta.png', optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
