#!/usr/bin/env python3
"""Havets bilder på kontaktark: python3 prov.py [a|b för delfinen] -> djur-prov.jpg, lager-prov.jpg, havet-prov.jpg. Grovt urklipp bara för provet, inte till filmen."""
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'; L = H / 'lager/original'
def fri(p, tal=26, krymp=1):
    """bort med den enfärgade bottnen (allt som hänger ihop med kanten)"""
    im = Image.open(p).convert('RGB'); a = np.asarray(im).astype(int); bg = np.median(np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3)]), 0)
    lab, _ = nd.label(np.abs(a - bg).max(2) < tal); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); kant.discard(0)
    m = nd.binary_erosion(~np.isin(lab, list(kant)), iterations=krymp)
    return Image.merge('RGBA', (*im.split(), Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))))
def tunn(im, k, styrka=.8, r=10):
    """Sanna 25/12: "make white lines less noticeable". Kanten utåt blir k px (bildens egna px) och lite genomskinlig, kanterna mellan delarna får färgen bredvid (r = drygt halva Flows kant)."""
    a = np.pad(np.asarray(im).astype(float), ((r + 4,) * 2, (r + 4,) * 2, (0, 0))); full = (a[..., 3] > 128) & (a[..., :3].min(2) < 222); full = nd.binary_opening(full, iterations=2)
    d = nd.distance_transform_edt(~full); stangd = nd.distance_transform_edt(d <= r) > r; hel = full | stangd          # stängning med cirkel: bara de smala kanterna mellan delarna fylls
    inre = nd.binary_erosion(full, iterations=2); _, (y, x) = nd.distance_transform_edt(~inre, return_indices=True); rgb = np.where((hel & (a[..., :3].min(2) > 200) & ~full)[..., None], a[y, x, :3], a[..., :3])
    u = nd.distance_transform_edt(~hel); rand = np.clip(k + .5 - u, 0, 1) * styrka; f = nd.gaussian_filter(hel.astype(float), .8); f = np.where(hel, np.maximum(f, .5), f) ; al = f + (1 - f) * rand
    rgb = np.where(hel[..., None], rgb, 255); return Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype('uint8'))
def bitar(p, n, **k):
    """de n största sakerna på arket, från vänster (eller uppifrån)"""
    im = fri(p, **k); lab, c = nd.label(np.asarray(im)[..., 3] > 120); st = nd.sum(np.ones_like(lab), lab, range(1, c + 1)); ut = []
    for i in np.argsort(st)[::-1][:n]:
        s = nd.find_objects(lab)[i]; b = im.copy(); al = np.asarray(im)[..., 3] * nd.binary_dilation(lab == i + 1, iterations=2); b.putalpha(Image.fromarray(al.astype('uint8'))); ut.append((s[1].start, s[0].start, b.crop((s[1].start, s[0].start, s[1].stop, s[0].stop))))
    return ut
def oga(im, *pkt, r=.03):
    d = ImageDraw.Draw(im); R = r * im.height
    for x, y in pkt:
        x *= im.width; y *= im.height; d.ellipse((x - R, y - R * 1.2, x + R, y + R * 1.2), '#2b2523'); d.ellipse((x - R * .1, y - R * .8, x + R * .6, y - R * .1), 'white')
    return im
def mun(im, x, y, b):
    x *= im.width; y *= im.height; b *= im.width; ImageDraw.Draw(im).arc((x - b, y - b * .7, x + b, y + b * .7), 25, 155, '#4a3330', max(3, im.height // 90)); return im
def lagg(g, im, x, fot, b=None, h=None):
    s = (b / im.width) if b else h / im.height; im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); g.alpha_composite(im, (round(x - im.width / 2), round(fot - im.height)))
def beskar(im): return im.crop(im.getbbox())
F = lambda s: ImageFont.truetype(str(next(iter(sorted(H.parents[1].glob('assets/**/Fredoka*.ttf'))), '/System/Library/Fonts/Helvetica.ttc')), s)
def ark(rader, ut, b=690, h=500):
    o = Image.new('RGB', (150 + 2 * (b + 10), len(rader) * (h + 10)), 'white'); d = ImageDraw.Draw(o)
    for r, (namn, f) in enumerate(rader):
        for c, p in enumerate(f):
            x = Image.open(p).convert('RGB'); x.thumbnail((b, h)); o.paste(x, (150 + c * (b + 10), r * (h + 10))); d.text((165 + c * (b + 10), r * (h + 10) + 6), 'AB'[c], '#333', F(44))
        d.text((8, r * (h + 10) + 20), namn, '#333', F(23))
    o.save(H / ut, quality=90)
if __name__ == '__main__':
    par = lambda d, n: [d / f'{n}-{v}.jpeg' for v in 'ab']
    ark([(n, par(O, f)) for n, f in (('Krabban', 'krabba'), ('Sköldpaddan', 'skoldpadda'), ('Bläckfisken', 'blackfisk'), ('Delfinen', 'delfin'))], 'djur-prov.jpg')
    ark([('Vattnet', par(L, 'vatten')), ('Korallerna', par(L, 'koraller')), ('Sjögräset\noch stenarna', par(L, 'sjogras-stenar')), ('Fiskarna', par(O, 'fiskar')), ('Snäckan', par(O, 'snacka')), ('Vågen', par(O, 'vag'))], 'lager-prov.jpg')
    g = Image.open(L / 'vatten-b.jpeg').convert('RGBA').resize((1920, 1072), Image.LANCZOS)
    ko = [b for *_, b in sorted(bitar(L / 'koraller-a.jpeg', 4, tal=22), key=lambda t: t[0])]; sj = [b for *_, b in sorted(bitar(L / 'sjogras-stenar-a.jpeg', 6, tal=34, krymp=2), key=lambda t: t[0])]
    fi = [b for *_, b in sorted(bitar(O / 'fiskar-b.jpeg', 2), key=lambda t: t[1])]
    kr, sk, bl, de, sn = (beskar(fri(O / f'{n}.jpeg')) for n in ('krabba-a', 'skoldpadda-a', 'blackfisk-a', 'delfin-' + (sys.argv[1] if len(sys.argv) > 1 else 'a'), 'snacka-a'))
    oga(kr, (.41, .175), (.605, .175), r=.034); mun(kr, .505, .43, .05); oga(sk, (.115, .29), r=.036); oga(bl, (.42, .3), (.58, .3), r=.034); mun(bl, .5, .36, .035); oga(de, (.19, .47), r=.045)
    for f in fi: oga(f, (.17, .42), r=.06)
    for i, x, h in ((0, 90, 430), (1, 175, 380), (2, 1840, 450), (0, 1770, 380)): lagg(g, sj[i], x, 830, h=h)
    lagg(g, ko[1], 1540, 850, h=330); lagg(g, ko[0], 1330, 850, h=430); lagg(g, ko[3], 300, 840, h=190); lagg(g, ko[2], 1700, 880, h=120); lagg(g, sj[3], 740, 830, h=130); lagg(g, sj[4], 250, 930, h=120)
    lagg(g, de, 1000, 370, b=620); lagg(g, sk, 420, 600, b=470); lagg(g, bl, 1000, 960, b=440); lagg(g, kr, 560, 1000, b=300); lagg(g, sn, 1420, 1000, b=110); lagg(g, fi[0], 1500, 400, b=95); lagg(g, fi[1], 1620, 480, b=95)
    g.convert('RGB').save(H / 'havet-prov.jpg', quality=92)
