#!/usr/bin/env python3
"""Skogens lager med djuren som ett kontaktark: python3 prov.py  ->  ../lager-prov.jpg. Rutorna är fönstret (1640 × 830) i de fyra stoppen och slutbilden."""
import sys
from functools import lru_cache
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent)); import riggtest as R
BG = Image.open(H / 'skogen.jpg'); L = lru_cache(None)(lambda k: Image.open(H / f'{k}.png').convert('RGBA')); MARK = 770
def grund(b, s=0):
    g = Image.new('RGBA', (b, 830))
    for i in range(b // 1640 + 3): g.paste(BG if i % 2 == 0 else BG.transpose(0), (i * 1640 - s, -40))
    return g
def lagg(g, im, x, fot, h, v=0):
    """im med höjden h, mitten på x och foten på fot"""
    im = im.resize((round(im.width * h / im.height), round(h)), Image.LANCZOS)
    if v: im = im.rotate(v, expand=True, resample=Image.BICUBIC)
    lag = Image.new('RGBA', g.size); lag.paste(im, (round(x - im.width / 2), round(fot - im.height))); g.alpha_composite(lag)
sak = lambda g, k, x, fot, h, v=0: lagg(g, L(k), x, fot, h, v)
def djur(im): return im.crop(im.getbbox())
ALG = djur(R.ALG.rita({})); HARE = djur(R.HARE.rita({})); UGGLA = djur(R.UGGLA.rita({})); EKORRE = djur(R.EKORRE.rita({'arm': -10, 'arm-bort': 8}))
IGEL = djur(R.igel_bild(R.igelkott(0)[0], 1)); KOTTE = R.KOTTE
def lovrad(g, x, fot, b, n=9, h=92):
    """lövhögens främre del: en rad lösa löv, så att de kan glida av var för sig"""
    for i in range(n):          # lägre framför nosen, så att ansiktet syns
        nos = .1 < i / (n - 1) < .45; sak(g, f'lov-{1 + (i * 3) % 4}', x - b / 2 + b * i / (n - 1), fot + 14 * nos - (i % 3) * 13 * (not nos), h * (.72 if nos else 1), (-62, 48, -28, 75)[i % 4])
def bakom(g, *t):
    for k, x, h in t: sak(g, k, x, 556 + h * .06, h)
def stopp1():
    g = grund(1640); bakom(g, ('bjork', 190, 250), ('gran', 420, 210), ('gran', 1330, 230)); sak(g, 'gran', 1420, MARK - 20, 900); sak(g, 'gran-liten', 150, MARK - 40, 260); sak(g, 'blabarsris', 1180, MARK + 40, 130)
    R.skugga(g, 800, MARK, 300); lagg(g, ALG, 800, MARK + 6, 640); R.skugga(g, 375, MARK + 40, 80); lagg(g, HARE, 375, MARK + 46, 230); return g
def stopp2():
    g = grund(1640, 500); bakom(g, ('gran', 220, 230), ('gran', 620, 190), ('bjork', 1500, 240)); sak(g, 'bjork', 1190, MARK - 30, 1000); sak(g, 'stubbe', 270, MARK, 210)
    sak(g, 'lovhog', 880, MARK + 6, 390); lagg(g, IGEL, 850, MARK + 10, 300); lovrad(g, 870, MARK + 40, 560); sak(g, 'lov-1', 900, MARK - 262, 62, 70); return g
def stopp3():
    g = grund(1640, 900); bakom(g, ('gran', 160, 240), ('bjork', 380, 220), ('gran', 1560, 220)); t = L('ugglans-trad'); h = UGGLETRAD['h']; lagg(g, t, UGGLETRAD['x'], UGGLETRAD['fot'], h)
    lagg(g, UGGLA, UGGLETRAD['ux'], UGGLETRAD['uy'], 340); sak(g, 'mossa', 260, MARK + 30, 110); return g
UGGLETRAD = dict(x=1250, fot=850, h=900, ux=545, uy=456)
def stopp4():
    g = grund(1640, 1240); bakom(g, ('gran', 200, 230), ('bjork', 1480, 230)); sak(g, 'gran', 1130, MARK - 10, 1250)
    sak(g, 'gren', 720, 800, 290); lagg(g, EKORRE, 640, 536, 360); lagg(g, KOTTE, 540, 392, 78); sak(g, 'grankant', 820, 170, 330); return g
def slutet():
    g = grund(1640, 300); bakom(g, ('gran', 90, 230), ('bjork', 1560, 230)); sak(g, 'bjork', 250, MARK - 60, 620); sak(g, 'gren', 1060, 545, 88); sak(g, 'gren', 1425, 345, 88); sak(g, 'gran', 1250, MARK - 20, 1000)          # grenarna kommer fram bakom granen
    lagg(g, UGGLA, 955, 498, 190); lagg(g, EKORRE, 1510, 268, 190)
    R.skugga(g, 560, MARK, 220); lagg(g, ALG, 560, MARK + 4, 470); R.skugga(g, 300, MARK + 34, 55); lagg(g, HARE, 300, MARK + 40, 165); sak(g, 'mossa', 975, MARK + 50, 100); lagg(g, IGEL, 965, MARK + 16, 145); return g
if __name__ == '__main__':
    a = grund(3280); [sak(a, k, x, y, h) for k, x, y, h in (('gran', 260, 640, 470), ('bjork', 560, 660, 480), ('gran-liten', 830, 700, 220), ('stubbe', 1120, 740, 150), ('gran', 1500, 640, 560), ('blabarsris', 1800, 740, 120), ('bjork', 2160, 660, 520), ('lovhog', 2480, 750, 200), ('gran', 2900, 640, 500))]
    ark = Image.new('RGB', (1640, 415 + 2 * 421 + 4 + 380), 'white'); ark.paste(a.convert('RGB').resize((1640, 415)), (0, 0))
    for i, f in enumerate((stopp1, stopp2, stopp3, stopp4)): ark.paste(f().convert('RGB').resize((816, 413), Image.LANCZOS), (824 * (i % 2), 421 + 421 * (i // 2)))
    for i, k in enumerate(('stubbe', 'blabarsris', 'lovhog')):
        p = Image.new('RGBA', (541, 380), ('#6CB8EE', '#F6C35B', '#A78BD9')[i])
        if k == 'stubbe': sak(p, k, 270, 350, 260); m = L('mossa'); lagg(p, m.resize((m.width, m.height // 2)), 272, 146, 88)
        else: sak(p, k, 270, 340, 270)
        ark.paste(p.convert('RGB'), (i * 549, 1263))
    slutet().convert('RGB').save(H.parent / 'slutbild-prov.jpg', quality=92)
    ark.save(H.parent / 'lager-prov.jpg', quality=92)
