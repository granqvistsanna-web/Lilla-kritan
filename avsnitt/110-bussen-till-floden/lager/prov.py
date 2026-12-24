#!/usr/bin/env python3
"""Lagren i fönstret som ett kontaktark: python3 prov.py  ->  ../lager-prov.jpg (skarven mellan bakgrundens plattor ligger vid x 1640 i den översta bilden)"""
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; B = Image.open(H / 'floden.jpg'); L = lambda k: Image.open(H / f'{k}.png').convert('RGBA')
OF = Image.open(H.parents[2] / 'produktion/kritans-resa/stopp/media/flod-o.png').convert('RGBA')
def grund(b, s=0):
    g = Image.new('RGB', (b, 830))
    for i in range(b // 1640 + 3): g.paste(B if i % 2 == 0 else B.transpose(0), (i * 1640 - s, -40))
    return g
def sak(g, k, x, y, h, im=None):
    i = im or L(k); i = i.resize((round(i.width * h / i.height), round(h)), Image.LANCZOS); g.paste(i, (round(x - i.width / 2), round(y - h)), i)
a = grund(3280)
b = grund(1640, 420); sak(b, 'trad', 300, 796, 700); sak(b, 'buske', 760, 796, 330); sak(b, 'sten', 1080, 800, 90)
for x, h in ((1260, 560), (1390, 500), (1500, 600)): sak(b, 'vass', x, 800, h)
c = grund(1640, 900); sak(c, 'o', 380, 640, 110, OF); sak(c, 'lerpol', 620, 812, 100); [sak(c, 'vass', x, 692, h) for x, h in ((1180, 240), (1290, 210))]
ark = Image.new('RGB', (1640, 415 + 2 * 420 - 5), 'white'); ark.paste(a.resize((1640, 415)), (0, 0))
ark.paste(b.resize((816, 413)), (0, 420)); ark.paste(c.resize((816, 413)), (824, 420))
for i, k in enumerate(('vass', 'lerpol', 'o')):
    p = Image.new('RGB', (541, 415), ('#6CB8EE', '#EE6C5F', '#A78BD9')[i]); im = L(k); im.thumbnail((440, 350)); p.paste(im, ((541 - im.width) // 2, (415 - im.height) // 2), im); ark.paste(p, (i * 549, 840))
ark.save(H.parent / 'lager-prov.jpg', quality=92)
