#!/usr/bin/env python3
"""Stillbildsprov: bussen i havet vid revväggen, utifrån och inifrån: python3 buss-prov.py underlag -> buss-prov.jpg
Djup i tre plan: bleka rev långt bort (med dis), det färgrika mellanplanet (revväggen, korallgrupperna, gömställena) och stora mjuka former nära kameran i hörnen.
Bussen och nallen är skillnaden mellan två bilder ur de färdiga filmerna (104 och 108). Bara ett prov, filmen ritar dem på riktigt."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from scipy import ndimage as nd
import prov as P
K = Path(sys.argv[1]); H = P.H; oppna = lambda f: Image.open(K / f).convert('RGB')
_L = {}
def L(k):
    if k not in _L: _L[k] = Image.open(H / f'lager/{k}.png').convert('RGBA')
    return _L[k]
def skillnad(med, utan, tal, ruta, stang=3):
    a, b = (np.asarray(x).astype(int) for x in (med, utan)); m = np.abs(a - b).max(2) > tal; r = np.zeros_like(m); x0, y0, x1, y1 = ruta; r[y0:y1, x0:x1] = 1
    m = nd.binary_closing(m & r, iterations=stang); lab, n = nd.label(nd.binary_opening(m, iterations=2)); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))); return a, nd.binary_fill_holes(m)
def bild(rgb, m): return Image.merge('RGBA', (*Image.fromarray(rgb.astype('uint8')).split(), Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))))
def _rad(fil, b, h, s, dy, dx):
    v = Image.open(H / f'lager/{fil}').convert('RGBA'); v = v.resize((round(v.width * s), round(v.height * s)), Image.LANCZOS); g = Image.new('RGBA', (b, h))
    for i in range((b + dx) // v.width + 2): g.paste(v if i % 2 == 0 else v.transpose(0), (i * v.width - dx, dy))
    return g
def grund(b, h, s, dy, hor, dx=0, fs=1.0):
    """vattnet, de bleka reven långt bort och sanden framför dem. Bakgrunden ligger spegelvänd bredvid sig själv, som i filmen."""
    g = _rad('havet.jpg', b, h, s, dy, dx); fjarran(g, hor, dx // 3, fs); g.alpha_composite(_rad('havet-sand.png', b, h, s, dy, dx)); return g
VATTEN = (140, 216, 216)          # vattnets ton vid horisonten: det som är långt bort dras mot den (dis)
def dis(im, t, a=1.0, farg=VATTEN):
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; r[..., 3] *= a; return Image.fromarray(r.clip(0, 255).astype('uint8'))
def stor(im, b=None, h=None, spegla=False):
    s = (b / im.width) if b else h / im.height; im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS); return im.transpose(0) if spegla else im
def skugga(g, x, fot, b, styrka=70):
    """mjuk kontaktskugga på sanden, varm och aldrig grå"""
    s = Image.new('RGBA', g.size, (150, 105, 55, 0)); ImageDraw.Draw(s).ellipse((x - b * .5, fot - b * .045 - 4, x + b * .5, fot + b * .055 + 4), (150, 105, 55, styrka)); g.alpha_composite(s.filter(ImageFilter.GaussianBlur(max(4, b * .035))))
def stall(g, k, x, fot, h=None, b=None, spegla=False, t=0, sk=70, sjunk=.02):
    """en sak på sanden: skuggan först, sedan saken, nedsänkt lite i sanden så att den inte svävar"""
    im = stor(L(k) if isinstance(k, str) else k, b, h, spegla)
    if sk: skugga(g, x, fot, im.width * .92, sk)
    if t: im = dis(im, t)
    g.alpha_composite(im, (round(x - im.width / 2), round(fot - im.height * (1 - sjunk)))); return im
def nara(g, k, x, fot, h, spegla=False, sudd=2.2):
    """stor mjuk form nära kameran: lite djupare färg, lite oskarp, ingen skugga"""
    if not (H / f'lager/{k}.png').exists(): return
    im = stor(L(k), h=h, spegla=spegla); im = ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(1.08)).enhance(.9); pad = Image.new('RGBA', (im.width + 24, im.height + 24)); pad.paste(im, (12, 12)); pad = pad.filter(ImageFilter.GaussianBlur(sudd))
    g.alpha_composite(pad, (round(x - pad.width / 2), round(fot - pad.height)))
def fjarran(g, y, dx=0, s=1.0):
    """två rader bleka rev vid horisonten, den bortre blekast och högst upp. Foten står under sandens kant, sanden läggs över efteråt."""
    for k, dy, hojd, t, steg, start in (('fjarran-1', 26, 190, .74, 1900, 300), ('fjarran-2', 44, 200, .52, 2300, 1500)):
        im = dis(stor(L(k), h=round(hojd * s)), t, farg=(104, 198, 203))
        for i, x in enumerate(range(round(start * s) - dx - round(steg * s), g.width + im.width, round(steg * s))): g.alpha_composite(im if i % 2 == 0 else im.transpose(0), (x - im.width // 2, round(y + dy * s - im.height)))
def bubblor(g, *t):
    """få och små, med svag kant (Sanna 25/12: vita linjer ska synas lite)"""
    lag = Image.new('RGBA', g.size); d = ImageDraw.Draw(lag)
    for x, y, r in t: d.ellipse((x - r, y - r, x + r, y + r), (255, 255, 255, 46), (255, 255, 255, 120), max(1, r // 6)); d.arc((x - r * .55, y - r * .55, x + r * .55, y + r * .55), 195, 255, (255, 255, 255, 150), max(1, r // 6))
    g.alpha_composite(lag)
KANT = 2.4          # vita kanten i bild, px (Flows var ca 6)
BREDD = {'krabba': 330, 'skoldpadda': 500, 'blackfisk': 460, 'delfin': 640}
def _djur(n): im = P.beskar(P.fri(P.O / f'{n}-a.jpeg')); return P.beskar(P.tunn(im, KANT * im.width / BREDD[n]))
DJUR = {n: _djur(n) for n in BREDD}
P.oga(DJUR['krabba'], (.41, .175), (.605, .175), r=.034); P.mun(DJUR['krabba'], .505, .43, .05); P.oga(DJUR['skoldpadda'], (.115, .29), r=.036)
P.oga(DJUR['blackfisk'], (.42, .3), (.58, .3), r=.034); P.mun(DJUR['blackfisk'], .5, .36, .035); P.oga(DJUR['delfin'], (.18, .42), r=.045)
def bussen(mal, dx=0):
    """bussen lyft ur savannens film, med havet genom rutorna, svagt glas och sandmoln vid hjulen. dx flyttar den i sidled (minus = åt vänster)."""
    g = Image.new('RGBA', mal.size)
    a, m = skillnad(oppna('ute-2.6.png'), oppna('ute-0.png'), 14, (670, 420, 1250, 845), 4); yy, xx = np.mgrid[:m.shape[0], :m.shape[1]]; hjul = np.zeros_like(m)
    for cx in (799, 1121): hjul |= (xx - cx) ** 2 + (yy - 747) ** 2 < 87 ** 2
    m &= (yy < 735) | hjul                                   # skuggan på savannen hör inte till bussen
    im = np.array(bild(a, m)); b = np.asarray(oppna('ute-0.png')).astype(int)          # rutorna: det som är savann syns igenom som hav
    rut = (np.abs(a - b).max(2) < 14) & (yy > 490) & (yy < 605) & (xx > 730) & (xx < 1145); im[..., 3] = np.where(nd.binary_opening(rut, iterations=1), 0, im[..., 3])
    skugga(g, 960, 836, 600, 120)
    glas = Image.new('RGBA', g.size); d = ImageDraw.Draw(glas)
    for x0, x1 in ((735, 940), (965, 1150)): d.rounded_rectangle((x0, 500, x1, 600), 24, (225, 250, 255, 35)); d.polygon(((x0 + 60, 500), (x0 + 95, 500), (x0 + 55, 600), (x0 + 20, 600)), (255, 255, 255, 46))
    g.alpha_composite(Image.fromarray(im)); klipp = Image.fromarray(((yy > 505) & (yy < 598)).astype('uint8') * 255); kar = Image.new('RGBA', g.size); kar.paste(glas, (0, 0), klipp); g.alpha_composite(kar)
    for x, y, r in ((690, 838, 30), (655, 850, 20), (735, 850, 22)):
        s = Image.new('RGBA', g.size, (246, 222, 170, 0)); ImageDraw.Draw(s).ellipse((x - r * 1.6, y - r * .7, x + r * 1.6, y + r * .7), (246, 222, 170, 150)); g.alpha_composite(s.filter(ImageFilter.GaussianBlur(6)))
    mal.alpha_composite(g.crop((max(-dx, 0), 0, g.width - max(dx, 0), g.height)), (max(dx, 0), 0))
def ute():
    """vägen in: bussen har stannat på sanden framför revväggen. Inga djur och inga fiskar (manus)."""
    g = grund(1920, 1080, UTE_S, UTE_DY, UTE_HOR)
    for a in UTE_BAK: stall(g, *a[:3], **a[3])
    bussen(g, UTE_BUSS)
    for a in UTE_FRAM: stall(g, *a[:3], **a[3])
    for a in UTE_NARA: nara(g, *a[:3], **a[3])
    bubblor(g, *((x + UTE_BUSS, y, r) for x, y, r in ((640, 700, 8), (618, 645, 11), (642, 580, 7))), (1180, 250, 8), (1196, 200, 6)); return g
_a, _m = None, None
def nalle():
    global _a, _m
    if _a is None: _a, _m = skillnad(oppna('in-med.png'), oppna('in-utan.png'), 16, (60, 250, 830, 1080))
    return bild(_a, _m)
def inne(djur, b, x, fot, bak, fram=(), nar=(), dx=0, bub=((1490, 250, 9), (1512, 190, 12), (770, 170, 7))):
    """ett stopp genom rutan: bak = bakom djuret, fram = framför det, nar = nära kameran (utanför rutan, bakom träramen)"""
    ram = Image.open(H.parents[1] / 'produktion/kritans-resa/stopp/media/buss-fonster-ny.png'); g = Image.new('RGBA', ram.size, '#E8674A'); u = grund(1680, 860, INNE_S, INNE_DY, INNE_HOR, dx, .9)
    for a in bak: stall(u, *a[:3], **a[3])
    if fot > 700: skugga(u, x, fot - 6, b * .8, 80)          # djur på sanden får skugga, de som simmar får ingen
    P.lagg(u, DJUR[djur], x, fot, b=b)
    for a in fram: stall(u, *a[:3], **a[3])
    for a in nar: nara(u, *a[:3], **a[3])
    bubblor(u, *bub); g.paste(u, (120, 110)); g.alpha_composite(ram)
    z = 1.108; w, h_ = round(1920 / z), round(1080 / z); x0 = (1920 - w) // 2; g = g.crop((x0, 60, x0 + w, 60 + h_)).resize((1920, 1080), Image.LANCZOS); g.alpha_composite(nalle()); return g
# ---- platserna. Varje sak: (lager, x, fot, {h eller b, spegla, t = dis 0–1, sk = skuggans styrka}). Ordningen är bakifrån och fram.
UTE_S, UTE_DY, UTE_HOR = .76, -70, 728
UTE_BUSS = -170          # bussen står till vänster om mitten, med öppet vatten över sig och revväggen framför sig
UTE_BAK = [('revvagg', 1900, 796, dict(h=760, t=.04, sk=60, spegla=True)),                     # revväggen till höger, den branta sidan mot bussen, resten går ut ur bild
           ('grupp-liten', 1010, 772, dict(h=90, t=.30, sk=30)),                               # liten grupp längre bort
           ('gras-hogt', 120, 800, dict(h=400)), ('korall-rosa', 282, 812, dict(h=330)), ('svamp-gul', 175, 830, dict(h=150)), ('korall-kupol', 385, 836, dict(h=70))]          # tät grupp till vänster: högt, mellan, litet
UTE_FRAM = [('grupp-mellan', 1345, 930, dict(h=200, spegla=True)), ('sten-rund', 1120, 950, dict(h=64)), ('gras-knippe', 470, 945, dict(h=120))]
UTE_NARA = [('fram-gras-teal', 30, 1170, dict(h=400)), ('fram-kupol', 215, 1150, dict(h=165)), ('fram-gras-gron', 1880, 1160, dict(h=390))]          # stora mjuka former i nedre hörnen, till stor del utanför bild
INNE_S, INNE_DY, INNE_HOR = .66, -84, 606
STOPP = [  # (djur, bredd, x, fot, {bak, fram, nar})
    ('krabba', 330, 1060, 800, dict(bak=[('grupp-liten', 820, 648, dict(h=80, t=.32, sk=25)), ('grupp-stor', 1545, 705, dict(h=310, t=.06)), ('gras-1', 1440, 770, dict(h=330)), ('sten-rund', 1350, 802, dict(h=200))],
                                    fram=[('korall-kupol', 1500, 830, dict(h=75))], nar=[('fram-gras-teal', 1660, 930, dict(h=330, spegla=True))])),
    ('skoldpadda', 500, 1080, 500, dict(bak=[('grupp-mellan', 800, 655, dict(h=110, t=.30, sk=25)), ('gras-1', 1560, 760, dict(h=470, spegla=True)), ('gras-hogt', 1440, 800, dict(h=600)), ('gras-2', 1300, 800, dict(h=300))],
                                        fram=[('grupp-liten', 1250, 835, dict(h=120)), ('svamp-gul', 930, 800, dict(h=110))], nar=[('fram-kupol', 1600, 925, dict(h=170))])),
    ('blackfisk', 460, 1040, 800, dict(bak=[('revvagg', 1960, 700, dict(h=560, t=.14, sk=40, spegla=True)), ('sten-lag', 1400, 812, dict(b=400))],
                                       fram=[('gras-knippe', 1610, 842, dict(h=120))], nar=[('fram-gras-gron', 1650, 900, dict(h=330))])),
    ('delfin', 640, 1090, 470, dict(bak=[('revvagg', 880, 650, dict(h=170, t=.36, sk=20, spegla=True)), ('gras-2', 1660, 790, dict(h=300)), ('korall-rosa', 1560, 780, dict(h=480)), ('korall-orange', 1400, 805, dict(h=250))],
                                    fram=[('korall-kupol', 1560, 825, dict(h=80)), ('sten-rund', 960, 815, dict(h=60))], nar=[('fram-gras-teal', 1650, 900, dict(h=330, spegla=True))])),
]
if __name__ == '__main__':
    b = [ute()] + [inne(*s[:4], **s[4]) for s in STOPP]; ark = Image.new('RGB', (1920, 1080 + (2 * 550 if STOPP else 0)), 'white'); ark.paste(b[0].convert('RGB'), (0, 0))
    for i, x in enumerate(b[1:]): ark.paste(x.convert('RGB').resize((955, 537), Image.LANCZOS), (965 * (i % 2), 1090 + 547 * (i // 2)))
    ark.save(H / (sys.argv[2] if len(sys.argv) > 2 else 'buss-prov.jpg'), quality=90)
