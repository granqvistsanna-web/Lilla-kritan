#!/usr/bin/env python3
"""Provbilder av platserna (141): lagren och dockorna hopsatta för hand, för att se storlek och färg ihop. Inte filmens scener. python3 prov/platser.py -> prov/platser.jpg"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = Path(__file__).resolve().parents[1]; L = R / 'lager'; W, HH = 1920, 1080
def bild(n): return Image.open(L / f'{n}.png').convert('RGBA')
def botten(n): i = Image.open(L / n).convert('RGBA'); k = max(W / i.width, HH / i.height); i = i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS); return i.crop((0, i.height - HH, W, i.height))
def satt(S, i, x, y, h, skugga=True, spegla=False):
    """x = mitt, y = foten, h = höjd"""
    i = bild(i) if isinstance(i, str) else i; i = i.transpose(Image.FLIP_LEFT_RIGHT) if spegla else i; i = i.resize((round(i.width * h / i.height), h), Image.LANCZOS)
    if skugga: s = Image.new('RGBA', S.size); ImageDraw.Draw(s).ellipse([x - i.width * .46, y - 10, x + i.width * .46, y + 12], fill=(40, 60, 40, 70)); S.alpha_composite(s.filter(ImageFilter.GaussianBlur(8)))
    p = Image.new('RGBA', S.size); p.paste(i, (round(x - i.width / 2), y - i.height)); S.alpha_composite(p)
def docka(n):
    p = Image.new('RGBA', (1024, 1024)); g = R / 'dockor' / n; rig = json.loads((g / f'{n}-rigg.json').read_text())
    for kant in ('kant-', ''):
        for k in rig['lager']: p.alpha_composite(Image.open(g / f'cut/{n}-{kant}{k}.png').convert('RGBA'))
    x, y, r = rig['oga'][0][:3]; d = ImageDraw.Draw(p); d.ellipse([x - r, y - 1.12 * r, x + r, y + 1.12 * r], fill='#2B2523'); d.ellipse([x - .67 * r, y - .72 * r, x - .03 * r, y - .08 * r], fill='white'); return p.crop(p.getbbox())
def gata(S, y, h, dx=0):
    b = bild('husrad'); w = round(b.width * h / b.height) - 4
    for x in range(dx - w, W + w, w): satt(S, 'husrad', x + w // 2, y, h, False)
def stad():
    S = botten('polen.jpg'); gata(S, 760, 520, 300); S.alpha_composite(Image.new('RGBA', S.size, (214, 232, 240, 70))); gata(S, 860, 640); ImageDraw.Draw(S).rectangle([0, 860, W, HH], fill='#d8c7b0'); return S
def ang():
    S = botten('polen.jpg'); satt(S, 'bo-stolpe', 1640, 800, 330); satt(S, 'tag', 330, 735, 60, False) if (L / 'tag.png').exists() else 0; satt(S, 'vallmo-remsa', 420, 860, 150, False); satt(S, docka('stork'), 1000, 960, 660); satt(S, 'gras-lagt', 1390, 990, 260); satt(S, 'gras-hogt', 500, 1070, 380); satt(S, 'vallmo-remsa', 1500, 1090, 190, False); return S
def by():
    S = botten('polen.jpg'); satt(S, 'grannhus', 1560, 830, 400); satt(S, 'appeltrad', 250, 900, 560); satt(S, 'malat-hus', 880, 930, 640); satt(S, 'buske', 1500, 1000, 190); satt(S, 'vallmo-remsa', 400, 1080, 190, False); return S
def skog():
    S = botten('polen.jpg'); [satt(S, 'granar-fjarran', x, 780, 330, False) for x in (250, 950, 1650)]; satt(S, 'gran-1', 210, 900, 860); satt(S, 'gran-2', 1700, 900, 800); satt(S, docka('visent'), 960, 960, 560); satt(S, 'gran-liten-1', 420, 1010, 330); satt(S, 'gran-liten-2', 1500, 1010, 360); satt(S, 'ormbunke', 1180, 1050, 170); return S
def kaj():
    S = botten('flod.jpg'); b = 640; gata(S, b, 250, 200); satt(S, 'slott', 720, b + 5, 560, False); satt(S, 'drake', 1420, 1000, 520); satt(S, 'mur', 1790, 1010, 230, False); return S
def kiosken():
    S = stad(); k = Image.new('RGBA', (1921, 1378)); a = np.asarray(bild('kiosk')).astype(int); m = (np.abs(a[..., :3] - [102, 64, 38]).sum(2) < 60) & (a[..., 3] > 200); yy, xx = np.nonzero(m); x0, x1, y0, y1 = (int(np.percentile(v, p)) for v, p in ((xx, 3), (xx, 97), (yy, 3), (yy, 97)))
    k.alpha_composite(bild('kiosk')); man = Image.open(R.parent / '130-bussen-till-washington/lager/kafeman.png').convert('RGBA'); man = man.crop(man.getbbox()); h = 1150; man = man.resize((round(man.width * h / man.height), h), Image.LANCZOS); lag = Image.new('RGBA', k.size); lag.paste(man, (round(x0 + (x1 - x0) * .3 - man.width / 2), y0 + 5), man); v = np.asarray(lag).copy(); v[y1 + 14:, :, 3] = 0; k.alpha_composite(Image.fromarray(v))
    f = bild('pierogi-fat'); f = f.resize((560, round(560 * f.height / f.width)), Image.LANCZOS); k.alpha_composite(f, (round(x0 + (x1 - x0) * .73 - 280), y1 + 100 - f.height)); satt(S, k, 960, 1010, 900); return S
def fika(namn, farg, h):
    S = Image.new('RGBA', (W, HH), farg)
    for i, n in enumerate(namn): satt(S, n, round(W * (i + .5) / len(namn)), 540 + h // 2, h, False)
    return S
def fonstret():
    k = np.asarray(bild('fonster-krans')); f = k[40:60, 40:-40][k[40:60, 40:-40, 3] > 250]; S = Image.new('RGBA', (W, HH), tuple(int(v) for v in np.median(f, 0)[:3]) + (255,)); print('vägg', S.getpixel((0, 0))); satt(S, 'fonster-krans', 960, 1070, 1060, False); [satt(S, n, x, 760, 560, False) for n, x in (('lucka-v', 200), ('lucka-h', 1720))]; return S
if __name__ == '__main__':
    P = [stad(), kiosken(), ang(), by(), fonstret(), skog(), kaj(), fika(['pierogi-hel', 'pierogi-fat'], '#d9584d', 430), fika(['tupp-bas', 'tupp'], '#5d8f63', 840)]; b = 640; h = 360; U = Image.new('RGB', (3 * b + 20, 3 * h + 20), 'white')
    for i, p in enumerate(P): U.paste(p.convert('RGB').resize((b, h), Image.LANCZOS), (i % 3 * (b + 10), i // 3 * (h + 10)))
    U.save(R / 'prov/platser.jpg', quality=93); print(U.size)
