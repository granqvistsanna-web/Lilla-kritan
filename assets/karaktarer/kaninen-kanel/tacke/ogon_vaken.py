# Vakna ögon på de liggande kaninbilderna (073): päls över de slutna bågarna, runda ögon med glans.
# Bågarna mätta 2026-12-04 (mörka pixlar): vänster x 117–227 y 836–907, höger x 456–580 y 868–940 i kanin-*.png.
#   python3 ogon_vaken.py   → kanin-tacke-vaken.png, kanin-ligger-vaken.png
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
OGON = [((172, 872), 0.0), ((518, 904), 0.09)]   # mitt, lutning (huvudet lutar lite)
for namn in ['kanin-tacke', 'kanin-ligger']:
    im = Image.open(namn + '.png').convert('RGBA'); a = np.asarray(im).astype(float)
    ut = im.copy(); d = ImageDraw.Draw(ut)
    b = a[..., :3].copy()
    for (cx, cy), _ in OGON:
        ring = a[cy - 80:cy + 80, cx - 95:cx + 95, :3].reshape(-1, 3)
        ring = ring[(ring.max(1) > 90) & (ring.max(1) < 200) & (ring[:, 0] > ring[:, 2] + 30)]   # brun päls, inte kind, nos eller båge
        farg = np.median(ring, 0)
        m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse([cx - 82, cy - 56, cx + 82, cy + 38], fill=255)
        m = np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(float)[..., None] / 255
        brus = np.random.default_rng(cx).normal(0, 7, b.shape[:2] + (1,)).clip(-16, 16)
        b = b * (1 - m) + (farg + brus) * m   # pälsen blandas in med en mjuk mask (ingen mörk kant)
    o = np.asarray(im).copy(); o[..., :3] = b.clip(0, 255).astype(np.uint8); ut = Image.fromarray(o); d = ImageDraw.Draw(ut)
    for (cx, cy), _ in OGON:
        d.ellipse([cx - 31, cy - 44, cx + 31, cy + 44], fill=(42, 29, 26, 255))
        d.ellipse([cx - 22, cy - 34, cx + 0, cy - 12], fill=(255, 255, 255, 255))
    al = np.asarray(im)[..., 3]; o = np.asarray(ut).copy(); o[..., 3] = al
    Image.fromarray(o).save(namn + '-vaken.png'); print(namn + '-vaken.png')
