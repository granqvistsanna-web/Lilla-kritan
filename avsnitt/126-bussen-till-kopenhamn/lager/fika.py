#!/usr/bin/env python3
"""126, fikapausens saker (python3 lager/fika.py), ur Flow-bilderna original/16-wienerbrod.jpeg, 17-prastkrage.jpeg och 18-kvarn.jpeg (28/12):
-> wiener-fika.png (på ett fat ritat här), krage-fika.png, kvarnhus.png, vingar.png (navet mitt i en kvadrat) och kvarn-fika.png (huset med vingarna, till teckningen)."""
from pathlib import Path
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
def beskar(im): return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox())
def klipp(fil, hal=0, grans=38, ruta=None):          # saken på slät ljusblå botten: botten är det som hänger ihop med kanten, plus hål större än `hal` px. Kanten får färgen inifrån (som 128, lager/rita.py)
    J = np.asarray(Image.open(H / 'original' / fil).convert('RGB')).astype(float); J = J if ruta is None else J[:, int(ruta[0] * J.shape[1]):int(ruta[1] * J.shape[1])]
    d = np.linalg.norm(J - np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0), axis=2); lab, n = nd.label(d < grans); yta = nd.sum(np.ones_like(d), lab, range(1, n + 1)); kant = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    ut = np.isin(lab, list(kant) + ([1 + q for q in range(n) if yta[q] > hal] if hal else [])); m = nd.binary_opening(~ut, iterations=2); lab, n = nd.label(m); m = lab == 1 + int(np.argmax(nd.sum(m, lab, range(1, n + 1))))
    inne = nd.binary_erosion(m, iterations=5); m = nd.binary_erosion(m, iterations=2); _, (y, x) = nd.distance_transform_edt(~inne, return_indices=True); rgb = np.where(inne[..., None], J, J[y, x])
    return beskar(Image.fromarray(np.dstack([rgb, np.clip((nd.gaussian_filter(m.astype(float), 1.4) - .5) * 1.8 + .5, 0, 1) * 255]).clip(0, 255).astype(np.uint8)))
def bredd(im, b): return im.resize((b, round(im.height * b / im.width)), Image.LANCZOS)
def hojd(im, h): return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
def fat(b, h, fot):          # ett runt fat snett uppifrån, i samma toner som kioskens (fat-wiener.png): foten, kanten, spegeln
    r = np.random.default_rng(126); S = 2; W, HH = b * S, (h + fot) * S; yy, xx = np.indices((HH, W)).astype(float); cx, cy = W / 2, h * S / 2
    e = lambda kx, ky, dy=0: np.hypot((xx - cx) / (W / 2 * kx), (yy - cy - dy * S) / (h * S / 2 * ky)); korn = nd.gaussian_filter(r.normal(0, 1, (HH, W)), (1.4, 2.4)); korn /= korn.std()
    c = np.zeros((HH, W, 3)) + (221, 208, 184); under = np.any([e(1, 1, d) < 1 for d in np.linspace(0, fot * .7, 24)], 0); c += (np.clip((xx - cx) / W, -.5, .5) * -24)[..., None]
    topp = e(1, 1) < 1; c[topp] = (247, 239, 222); ring = np.abs(e(.93, .92) - 1) < .008; inre = e(.93, .92) < 1; c[inre] = (240, 230, 212); c[ring] = (212, 199, 176); c += korn[..., None] * 2.2; a = (topp | under).astype(float)
    return Image.fromarray(np.dstack([c, nd.gaussian_filter(a, 1.2) * 255]).clip(0, 255).astype(np.uint8)).resize((b, h + fot), Image.LANCZOS)
def skugga(im, a, s): m = nd.gaussian_filter(np.asarray(im.getchannel('A')) / 255., s) * a * 255; o = np.zeros((*m.shape, 4), np.uint8); o[..., :3] = (120, 88, 56); o[..., 3] = m; return Image.fromarray(o)
def wiener():
    b = bredd(klipp('16-wienerbrod.jpeg'), 780); f = fat(1000, 380, 62); ner = 250; W = Image.new('RGBA', (1000, b.height + f.height - ner)); W.alpha_composite(f, (0, b.height - ner)); x = 110; y = 0
    s = Image.new('RGBA', W.size); s.alpha_composite(b, (x + 6, y + 14)); s = skugga(s, .45, 9); a = np.asarray(s).copy(); fm = Image.new('L', W.size); fm.paste(f.getchannel('A'), (0, b.height - ner)); a[..., 3] = (a[..., 3] * (np.asarray(fm) / 255.)).astype(np.uint8); W.alpha_composite(Image.fromarray(a)); W.alpha_composite(b, (x, y)); form = Image.new('L', W.size); form.paste(b.getchannel('A'), (x, y)); form.crop(W.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox()).save(H / 'wiener-form.png', optimize=True)          # bara brödet: kritan ritar det först och fatet sedan (Sanna 29/12: "make drawing more clear")
    W = beskar(W); W.save(H / 'wiener-fika.png', optimize=True); print('wiener', W.size)
def krage(): im = hojd(klipp('17-prastkrage.jpeg', hal=60, grans=30), 1000); im.save(H / 'krage-fika.png', optimize=True); print('krage', im.size)
def matt(fil, ruta, racke=None):          # tunna galler: genomskinligheten räknas ur färgens avstånd till botten, och bottens färg dras bort ur kanterna. Hål fylls överallt utom i gallret (racke: radernas del av höjden)
    J = np.asarray(Image.open(H / 'original' / fil).convert('RGB')).astype(float); J = J[:, int(ruta[0] * J.shape[1]):int(ruta[1] * J.shape[1])]; bg = nd.gaussian_filter(np.broadcast_to(np.median(J[:20].reshape(-1, 3), 0), J.shape), (0, 0, 0)); d = np.linalg.norm(J - bg, axis=2)
    lab, n = nd.label(d > 22); m = lab == 1 + int(np.argmax(nd.sum(d > 22, lab, range(1, n + 1)))); y0, y1 = np.nonzero(m.any(1))[0][[0, -1]]; hel = nd.binary_fill_holes(m); yy = (np.indices(m.shape)[0] - y0) / (y1 - y0)
    if racke: m = np.where((yy > racke[0]) & (yy < racke[1]), m, hel)
    a = np.clip((d - 12) / 46, 0, 1) * nd.binary_dilation(m, iterations=2); a = np.where(nd.binary_erosion(m, iterations=2) if racke else a > .97, 1., a); rgb = (J - (1 - a[..., None]) * bg) / np.maximum(a, .15)[..., None]
    return beskar(Image.fromarray(np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8)))
def kvarn():
    hus = matt('18-kvarn.jpeg', (0, DELA), (.655, .84)); hus.save(H / 'kvarnhus.png', optimize=True); v = matt('18-kvarn.jpeg', (DELA, 1))
    # navet: den bruna knoppen i mitten
    a = np.asarray(v).astype(float); brun = nd.binary_opening((a[..., 3] > 200) & (a[..., 0] - a[..., 2] > 60) & (a[..., 2] < 120), iterations=5); ny, nx = nd.center_of_mass(brun); yy, xx = np.nonzero(a[..., 3] > 60); r = round(max(np.hypot(xx - nx, yy - ny))) + 4
    q = Image.new('RGBA', (2 * r, 2 * r)); q.paste(v, (round(r - nx), round(r - ny))); q.save(H / 'vingar.png', optimize=True); print('kvarnhus', hus.size, 'vingar', q.size, 'navet', nx / v.width, ny / v.height)
    d = round(NAV[2] * hus.height); nx, ny = NAV[0] * hus.width, NAV[1] * hus.height; w = max(d, hus.width) + 4; topp = max(0, round(d / 2 - ny)) + 2; K = Image.new('RGBA', (w, topp + hus.height)); K.alpha_composite(hus, (round(w / 2 - nx), topp)); K.alpha_composite(q.resize((d, d), Image.LANCZOS), (round(w / 2 - d / 2), round(topp + ny - d / 2)))
    x0, y0, x1, y1 = K.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox(); K = K.crop((x0, y0, x1, y1)); K.save(H / 'kvarn-fika.png', optimize=True); TAL = dict(NAV=NAV, KVARN_HUS=[(w / 2 - nx + hus.width / 2 - x0) / K.width, hus.height / K.height]); (H / 'kvarn.json').write_text(json.dumps(TAL)); print('kvarn', K.size, TAL)
DELA = .47; NAV = [.5, .1, .95]          # navets plats på huset (del av bredd och höjd) och vingarnas spann (del av husets höjd)
if __name__ == '__main__':
    import sys
    [globals()[n]() for n in sys.argv[1:] or ('wiener', 'krage', 'kvarn')]
