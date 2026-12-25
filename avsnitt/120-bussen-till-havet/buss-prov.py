#!/usr/bin/env python3
"""Stillbildsprov: bussen under vattnet, utifrån och inifrån: python3 buss-prov.py underlag -> buss-prov.jpg
Bussen och nallen är skillnaden mellan två bilder ur de färdiga filmerna (104 och 108). Bara ett prov, filmen ritar dem på riktigt."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import prov as P
K = Path(sys.argv[1]); H = P.H; L = lambda k: Image.open(H / f'lager/{k}.png'); oppna = lambda f: Image.open(K / f).convert('RGB')
def skillnad(med, utan, tal, ruta, stang=3):
    a, b = (np.asarray(x).astype(int) for x in (med, utan)); m = np.abs(a - b).max(2) > tal; r = np.zeros_like(m); x0, y0, x1, y1 = ruta; r[y0:y1, x0:x1] = 1
    m = nd.binary_closing(m & r, iterations=stang); lab, n = nd.label(nd.binary_opening(m, iterations=2)); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))); return a, nd.binary_fill_holes(m)
def bild(rgb, m): return Image.merge('RGBA', (*Image.fromarray(rgb.astype('uint8')).split(), Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))))
def grund(b, h, s, dy):
    v = Image.open(H / 'lager/havet.jpg').convert('RGBA'); v = v.resize((round(v.width * s), round(v.height * s)), Image.LANCZOS); g = Image.new('RGBA', (b, h))
    for i in range(b // v.width + 2): g.paste(v if i % 2 == 0 else v.transpose(0), (i * v.width, dy))
    return g
def bubblor(g, *t):
    lag = Image.new('RGBA', g.size); d = ImageDraw.Draw(lag)
    for x, y, r in t: d.ellipse((x - r, y - r, x + r, y + r), (255, 255, 255, 60), (255, 255, 255, 200), max(2, r // 5)); d.arc((x - r * .6, y - r * .6, x + r * .6, y + r * .6), 190, 260, (255, 255, 255, 230), max(2, r // 5))
    g.alpha_composite(lag)
KANT = 2.4          # vita kanten i bild, px (Flows var ca 6)
BREDD = {'krabba': 330, 'skoldpadda': 500, 'blackfisk': 460, 'delfin': 640}
def _djur(n): im = P.beskar(P.fri(P.O / f'{n}-a.jpeg')); return P.beskar(P.tunn(im, KANT * im.width / BREDD[n]))
DJUR = {n: _djur(n) for n in BREDD}
P.oga(DJUR['krabba'], (.41, .175), (.605, .175), r=.034); P.mun(DJUR['krabba'], .505, .43, .05); P.oga(DJUR['skoldpadda'], (.115, .29), r=.036)
P.oga(DJUR['blackfisk'], (.42, .3), (.58, .3), r=.034); P.mun(DJUR['blackfisk'], .5, .36, .035); P.oga(DJUR['delfin'], (.18, .42), r=.045)
def ute():
    g = grund(1920, 1080, 1.171, 0); lagg = P.lagg; [lagg(g, L(k), x, f, h=h) for k, x, f, h in (('gras-2', 120, 800, 400), ('gras-1', 210, 815, 330), ('korall-lila', 380, 800, 170), ('korall-orange', 1500, 805, 260), ('korall-rosa', 1700, 815, 400), ('gras-3', 1850, 820, 330))]
    a, m = skillnad(oppna('ute-2.6.png'), oppna('ute-0.png'), 14, (670, 420, 1250, 845), 4); m[:, :] &= True
    y = np.arange(m.shape[0]); hjul = np.zeros_like(m); yy, xx = np.mgrid[:m.shape[0], :m.shape[1]]
    for cx in (799, 1121): hjul |= (xx - cx) ** 2 + (yy - 747) ** 2 < 87 ** 2
    m &= (yy < 735) | hjul                                   # skuggan på savannen hör inte till bussen
    im = np.array(bild(a, m)); rut = np.zeros_like(m)          # rutorna: det som är savann syns igenom som hav
    b = np.asarray(oppna('ute-0.png')).astype(int); rut = (np.abs(a - b).max(2) < 14) & (yy > 490) & (yy < 605) & (xx > 730) & (xx < 1145); im[..., 3] = np.where(nd.binary_opening(rut, iterations=1), 0, im[..., 3])
    sk = Image.new('RGBA', g.size, (150, 120, 70, 0)); ImageDraw.Draw(sk).ellipse((690, 805, 1250, 850), (150, 120, 70, 110)); g.alpha_composite(sk.filter(ImageFilter.GaussianBlur(10)))
    glas = Image.new('RGBA', g.size); d = ImageDraw.Draw(glas)
    for x0, x1 in ((735, 940), (965, 1150)): d.rounded_rectangle((x0, 500, x1, 600), 24, (225, 250, 255, 35)); d.polygon(((x0 + 60, 500), (x0 + 95, 500), (x0 + 55, 600), (x0 + 20, 600)), (255, 255, 255, 80))
    g.alpha_composite(Image.fromarray(im)); klipp = Image.fromarray(((yy > 505) & (yy < 598)).astype('uint8') * 255); kar = Image.new('RGBA', g.size); kar.paste(glas, (0, 0), klipp); g.alpha_composite(kar)
    for x, y, r in ((690, 838, 30), (655, 850, 20), (735, 850, 22)):
        s = Image.new('RGBA', g.size, (250, 236, 200, 0)); ImageDraw.Draw(s).ellipse((x - r * 1.6, y - r * .7, x + r * 1.6, y + r * .7), (250, 236, 200, 210)); g.alpha_composite(s.filter(ImageFilter.GaussianBlur(4)))
    lagg(g, L('sten-rund'), 1400, 905, h=90); lagg(g, L('gras-knippe'), 300, 930, h=150); bubblor(g, (640, 700, 9), (615, 640, 13), (640, 560, 8), (1720, 300, 10), (1735, 240, 7))
    for k, x, y in (('fisk-gul', 1380, 330), ('fisk-bla', 1500, 390)): f = P.beskar(P.tunn(L(k), 1.8 * L(k).width / 90)); P.oga(f, (.17, .42), r=.06); lagg(g, f, x, y, b=90)
    return g
_a, _m = None, None
def nalle():
    global _a, _m
    if _a is None:
        _a, _m = skillnad(oppna('in-med.png'), oppna('in-utan.png'), 16, (60, 250, 830, 1080)); 
    return bild(_a, _m)
def inne(djur, b, x, fot, saker):
    ram = Image.open(H.parents[1] / 'produktion/kritans-resa/stopp/media/buss-fonster-ny.png'); g = Image.new('RGBA', ram.size, '#E8674A'); u = grund(1680, 860, 1.0, -40)
    for k, xx, f, h in saker: P.lagg(u, L(k), xx, f, h=h)
    P.lagg(u, DJUR[djur], x, fot, b=b); bubblor(u, (1490, 250, 10), (1510, 180, 14), (760, 160, 8)); g.paste(u, (120, 110)); g.alpha_composite(ram)
    z = 1.108; w, h_ = round(1920 / z), round(1080 / z); x0 = (1920 - w) // 2; g = g.crop((x0, 60, x0 + w, 60 + h_)).resize((1920, 1080), Image.LANCZOS); g.alpha_composite(nalle()); return g
if __name__ == '__main__':
    S = [('krabba', 330, 1120, 800, (('gras-2', 1520, 760, 420), ('korall-lila', 1400, 770, 180), ('sten-rund', 880, 790, 150))),
         ('skoldpadda', 500, 1130, 500, (('gras-1', 1500, 770, 520), ('gras-3', 1390, 780, 430), ('gras-2', 820, 760, 300))),
         ('blackfisk', 460, 1100, 800, (('sten-lag', 1420, 800, 150), ('korall-orange', 1480, 720, 300))),
         ('delfin', 640, 1120, 470, (('korall-rosa', 1450, 780, 420), ('korall-gul', 1200, 790, 120)))]
    b = [ute()] + [inne(*s) for s in S]; ark = Image.new('RGB', (1920, 1080 + 2 * 550), 'white'); ark.paste(b[0].convert('RGB'), (0, 0))
    for i, x in enumerate(b[1:]): ark.paste(x.convert('RGB').resize((955, 537), Image.LANCZOS), (965 * (i % 2), 1090 + 547 * (i // 2)))
    ark.save(H / 'buss-prov.jpg', quality=90)
