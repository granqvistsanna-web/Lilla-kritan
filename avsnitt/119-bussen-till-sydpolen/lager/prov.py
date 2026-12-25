#!/usr/bin/env python3
"""De fyra platserna i bussfönstret: python3 lager/prov.py  ->  lager-prov.jpg. Lägena är utgångsläget för scenerna."""
import sys
from pathlib import Path
from PIL import Image
M = Path(__file__).resolve().parent; sys.path.insert(0, str(M.parent / 'original'))
from fonsterprov import djur, ram, UT
B = {p.stem[4:]: Image.open(p).convert('RGBA') for p in M.glob('syd-*.png')}; BG = Image.open(M / 'syd.jpg').convert('RGBA')


def sak(f, namn, bredd, x, fot, hojd=None):
    im = B[namn]; im = im.resize((bredd, hojd or round(im.height * bredd / im.width)), Image.LANCZOS); lag = Image.new('RGBA', f.size); lag.paste(im, (round(x - bredd / 2), round(fot - im.height))); f.alpha_composite(lag)


def isblock(f):               # stopp 1: istapparna hänger på ett isblock
    sak(f, 'block-2', 150, 1130, 706); sak(f, 'block-1', 560, 1490, 830); sak(f, 'istappar', 600, 1490, 798, 372); djur(f, 'albatross', {}, 330, 960, 890)
def snon(f):                  # stopp 2: sjöelefanten bakom snöhögen, grottan långt borta
    sak(f, 'block-2', 170, 850, 712); sak(f, 'grotta', 330, 1620, 712); djur(f, 'sjoelefant', {}, 420, 1230, 880); sak(f, 'driva-lag', 520, 1600, 960)
def havet(f):                 # stopp 3
    sak(f, 'block-2', 170, 860, 690); sak(f, 'hav', 1960, 960, 1130, 480); djur(f, 'spackhuggare', {'huvud': -4}, 560, 1260, 900, 800); 
    from PIL import ImageDraw
    lag = Image.new('RGBA', f.size); d = ImageDraw.Draw(lag)
    for k in range(2): d.arc([1260 - 200 - 50 * k, 784 - 6 * k, 1240 + 200 + 50 * k, 818 + 10 * k], 0, 180, fill=(214, 235, 248, 200 - 70 * k), width=6)
    f.alpha_composite(lag)
def viken(f):                 # stopp 4: viken bakom, iskanten framför
    sak(f, 'grotta', 300, 1590, 694); sak(f, 'block-2', 130, 830, 690); sak(f, 'vik', 1120, 1290, 890, 215); sak(f, 'iskant', 1300, 1290, 1020, 190)
    djur(f, 'pingvin', {'huvud': 8}, 330, 960, 882); djur(f, 'pingvin', {'vinge': 25, 'vinge-bort': -20}, 300, 1240, 878); djur(f, 'pingvin', {}, 200, 1470, 876)


W = Image.new('RGB', (2420, 1370), 'white')
for i, s in enumerate((isblock, snon, havet, viken)): f = BG.copy(); s(f); W.paste(ram(f).resize((1200, 675), Image.LANCZOS), (i % 2 * 1220, i // 2 * 695))
W.save(M.parent / 'lager-prov.jpg', quality=90)
