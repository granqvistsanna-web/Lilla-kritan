#!/usr/bin/env python3
"""128, fikapausens saker (python3 lager/rita.py): munken, kringlan och tv-tornet ur Flow-bilderna original/10-munk.jpeg, 11-kringla.jpeg och 12-torn.jpeg (28/12), och lindbladet ritat i kod som en slät kritform (Flow var spärrat 27/12). -> torn-fika.png, munk-fika.png och kringla-fika.png (på ståndets tallrik), lindblad.png"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; r = np.random.default_rng(128)
def beskar(im): return im.crop(im.getchannel('A').getbbox())
def klipp(fil, hal=0, tat=0, bred=1000):          # en sak på ljusblå slät botten (Flow 28/12): bottnen är det som hänger ihop med kanten, plus hål större än `hal` px. Kanten får färgen inifrån
    J = np.asarray(Image.open(H / 'original' / fil).convert('RGB')).astype(float); d = np.linalg.norm(J - np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0), axis=2)
    lab, n = nd.label(d < 38); yta = nd.sum(np.ones_like(d), lab, range(1, n + 1)); ut = np.isin(lab, [lab[0, 0]] + ([1 + q for q in range(n) if yta[q] > hal] if hal else []))
    m = nd.binary_opening(~ut, iterations=3); m = lab_storst(m); m = nd.binary_closing(np.pad(m, 60), iterations=tat)[60:-60, 60:-60] if tat else m; inne = nd.binary_erosion(m, iterations=6); m = nd.binary_erosion(m, iterations=2); _, (y, x) = nd.distance_transform_edt(~inne, return_indices=True)
    rgb = np.where(inne[..., None], J, J[y, x]); im = beskar(Image.fromarray(np.dstack([rgb, np.clip((nd.gaussian_filter(m.astype(float), 1.4) - .5) * 1.8 + .5, 0, 1) * 255]).clip(0, 255).astype(np.uint8)))
    return im.resize((bred, round(im.height * bred / im.width)), Image.LANCZOS) if bred else im
def lab_storst(m): lab, n = nd.label(m); return lab == 1 + int(np.argmax(nd.sum(m, lab, range(1, n + 1))))
def pa_fat(fil, ut, bred, ner, **k):          # saken på ståndets tallrik (nedre delen av fat.png), `bred` px av tallrikens 961 och `ner` px ner bakom kanten: samma bild i fikapausen och på disken
    im = klipp(fil, **k); f = Image.open(H / 'fat.png').convert('RGBA'); t = f.crop((0, 441, f.width, f.height)); m = im.resize((bred, round(bred * im.height / im.width)), Image.LANCZOS)
    b = Image.new('RGBA', (f.width, m.height - ner + t.height)); b.alpha_composite(m, ((f.width - bred) // 2, 0)); b.alpha_composite(t, (0, m.height - ner)); b.save(H / ut, optimize=True); print(ut, b.size, 'saken', m.size)
def munk(): pa_fat('10-munk.jpeg', 'munk-fika.png', 828, 19, tat=30)
def torn():          # tv-tornet (28/12, i stället för lindbladet), utan fat. Antennen, halsen och skaftet görs knubbigare rad för rad, så att kritans linje får plats i dem. Kulan är orörd
    im = klipp('12-torn.jpeg', bred=0); a = np.asarray(im).astype(float); h, w = a.shape[:2]; b = np.array([np.ptp(np.nonzero(r)[0]) if r.any() else 0 for r in a[..., 3] > 128]); kula = np.nonzero(b > .72 * w)[0]; r = w / 2; my = (kula[0] + kula[-1]) / 2; hals = next(y for y in range(h) if b[y] > .25 * w)
    c = np.array([np.nonzero(q)[0].mean() if q.any() else w / 2 for q in a[..., 3] > 128]); p = np.pad(a, ((0, 0), (60, 60), (0, 0))); ut = np.zeros_like(p); x = np.arange(w + 120)
    for y in range(h):
        k = 1. if abs(y - my) < r - 3 else 2.1 if y < hals else 1.45; src = (x - (w / 2 + 60)) / k + c[y] + 60 if k > 1 else x.astype(float)
        al = np.interp(src, x, p[y, :, 3]); ut[y] = np.stack([*[np.interp(src, x, p[y, :, q]) for q in range(3)], al], 1)
    im = beskar(Image.fromarray(ut.clip(0, 255).astype(np.uint8))); im = im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS); im.save(H / 'torn-fika.png', optimize=True); print('torn', im.size)
def kringla(): pa_fat('11-kringla.jpeg', 'kringla-fika.png', 840, 17, hal=3000)
def ligger():          # munken och kringlan liggande på varsitt fat, till kioskens disk (Sanna 28/12: "lay on plates and not stand up")
    for fil, ut in (('13-munk-ligger.jpeg', 'munk-disk.png'), ('14-kringla-ligger.jpeg', 'kringla-disk.png')): im = klipp(fil); im.save(H / ut, optimize=True); print(ut, im.size)
def blad(namn='lindblad', botten=(150, 187, 84), morkt=(112, 152, 62), ljust=(206, 224, 140), skaft=(126, 156, 66)):
    r = np.random.default_rng(128); W, h = 900, 1040; q = lambda s: nd.gaussian_filter(r.normal(0, 1, (h, W)), s); korn = q((1.1, 2.2)); korn /= korn.std(); fl = q(38); fl /= fl.std()
    def bez(p, n=60): t = np.linspace(0, 1, n)[:, None]; p = [np.array(v, float) for v in p]; return (1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * p[1] + 3 * t * t * (1 - t) * p[2] + t ** 3 * p[3]
    v = np.concatenate([bez([(450, 210), (400, 90), (150, 90), (80, 300)]), bez([(80, 300), (20, 520), (210, 780), (450, 985)])]); kontur = np.concatenate([v, np.stack([900 - v[::-1, 0], v[::-1, 1]], 1)])
    def mask(rit, s=1.2): im = Image.new('L', (W * 2, h * 2)); rit(ImageDraw.Draw(im)); return nd.gaussian_filter(np.asarray(im.resize((W, h), Image.LANCZOS)) / 255., s)
    form = mask(lambda d: d.polygon([tuple(2 * p) for p in kontur], fill=255)); stjalk = mask(lambda d: d.line([tuple(2 * p) for p in bez([(450, 215), (452, 150), (462, 90), (486, 30)])], fill=255, width=46, joint='curve'))
    def streck(p, b0, b1):          # ett kritstreck som smalnar av
        pts = bez(p, 600); return lambda d: [d.ellipse([2 * (x - b), 2 * (y - b), 2 * (x + b), 2 * (y + b)], fill=255) for (x, y), b in zip(pts, np.linspace(b0, b1, 600))]
    nerver = [streck([(450, 205), (446, 420), (452, 700), (450, 930)], 11, 4)]
    for y, dx, dy in ((270, 270, -40), (440, 285, 10), (610, 205, 40)):
        for s in (-1, 1): nerver.append(streck([(450, y + 70), (450 + s * dx * .35, y + 45), (450 + s * dx * .7, y + dy + 30), (450 + s * dx, y + dy)], 8, 3))
    nerv = mask(lambda d: [n(d) for n in nerver], 1.); yy, xx = np.indices((h, W)); ljus = np.clip((430 - xx) / 500 + (520 - yy) / 900 + .12 * fl, -1, 1)
    c = np.array(botten, float) + ljus[..., None] * np.array([26, 20, 14.]) + korn[..., None] * 2.6; skugga = np.clip((ljus < -.42) * 1. , 0, 1); skugga = nd.gaussian_filter(skugga, 14) * (korn > -.9); c = c * (1 - .28 * skugga[..., None]) + np.array(morkt, float) * .28 * skugga[..., None]
    n = (nerv * (.82 + .16 * np.clip(korn, -1.5, 1)))[..., None]; c = c * (1 - n) + np.array(ljust, float) * n; st = stjalk * (1 - form); c = c * (1 - st[..., None]) + (np.array(skaft, float) + korn[..., None] * 4) * st[..., None]
    kant = np.clip(np.maximum(form, stjalk) * 1.15 - .06 * (korn > 1.2), 0, 1); im = beskar(Image.fromarray(np.dstack([c, kant * 255]).clip(0, 255).astype(np.uint8))); im.save(H / f'{namn}.png', optimize=True)
if __name__ == '__main__': munk(); torn(); kringla(); ligger(); blad('lindblad', (240, 200, 66), (214, 164, 44), (252, 232, 150), (186, 140, 48))
