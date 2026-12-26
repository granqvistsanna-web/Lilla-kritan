#!/usr/bin/env python3
"""123: lägger ön Madagaskar i en egen kopia av introts världskarta (media/varldskarta-madagaskar.jpg), av kartans egen färg och kant. python3 bygg.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
M = Path(__file__).resolve().parents[3] / 'produktion/kritans-resa/nalle-flow/intro/media'
k = np.asarray(Image.open(M / 'varldskarta.jpg').convert('RGB')).astype(float); H, W = k.shape[:2]
CX, CY = 0.628 * W, 0.70 * H          # öster om Afrikas kust
P = [(38, -205), (72, -190), (84, -140), (70, -70), (52, 10), (34, 90), (8, 165), (-32, 192), (-66, 165), (-74, 105), (-54, 40), (-62, -25), (-46, -85), (-8, -135)]          # öns form, px från mitten
Pp = np.array(P + P[:2], float); t = np.arange(len(P) + 1); tt = np.linspace(0, len(P), 400)
from scipy.interpolate import CubicSpline
kurva = CubicSpline(np.arange(len(P) + 1), np.array(P + P[:1], float), bc_type='periodic')(tt) + (CX, CY)
m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon([tuple(p) for p in kurva], fill=255); m = np.asarray(m) > 128
rng = np.random.default_rng(3); brus = nd.gaussian_filter(rng.standard_normal((H, W)), 3); brus /= brus.std()
ut, inne = nd.distance_transform_edt(~m), nd.distance_transform_edt(m); inne = inne - ut          # inne: minus utanför ön
mjuk = lambda d, b=1.5: np.clip(d / b + 0.5, 0, 1)[..., None]
o = k.copy()
sk = nd.shift(nd.gaussian_filter((ut <= 38).astype(float), 9), (9, 5))[..., None] * 0.3; o *= 1 - sk * np.array([1, .7, .45])          # skugga som kartans
o = o * (1 - mjuk(38 - ut + brus * 0.25)) + np.array([247, 243, 232]) * mjuk(38 - ut + brus * 0.25)
land = np.roll(k, (int(CY - 0.62 * H), int(CX - 0.545 * W)), (0, 1))          # Afrikas egen kritfärg
o = o * (1 - mjuk(inne)) + land * mjuk(inne); kant = mjuk(14 - inne + brus * 0.8) * mjuk(inne); o = o * (1 - kant) + np.array([92, 148, 60]) * kant
Image.fromarray(o.clip(0, 255).astype('uint8')).save(M / 'varldskarta-madagaskar.jpg', quality=93)
