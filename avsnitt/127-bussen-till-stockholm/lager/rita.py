#!/usr/bin/env python3
"""Marken i 127, målad i kod: python3 lager/rita.py [namn …] -> <namn>.png här, sedan ../../../produktion/kritans-resa/stopp/klipp-stockholm.py.
Kajen, parkens gräs, bäverns strandhäll och färjans ramp: djuren och hjulen ska stå exakt på formen, så den ritas efter mått. Verktyget är hagens (122, lager/rita.py): inga konturer, två-tre nära toner, svagt kritkorn."""
import sys, importlib.util
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('R', H.parents[1] / '122-bussen-till-hagen/lager/rita.py'); R = importlib.util.module_from_spec(sp); sp.loader.exec_module(R); R.H = H; Duk, oval, band = R.Duk, R.oval, R.band
def kurva(p, n=24):
    """mjuk linje genom punkterna (Catmull-Rom)"""
    p = np.asarray(p, float); q = np.r_[[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]]; u = np.linspace(0, 1, n, endpoint=False)[:, None]; ut = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]): ut.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3))
    return np.r_[np.concatenate(ut), p[-1:]]
STEN = ('#D9D3C7', '#C9C3B8', '#E6E1D6')
def kaj():
    """kajens yta, 1640 px som läggs spegelvänd bredvid sig själv: ljus kantsten närmast vattnet, några få stora hällar"""
    b, h = 1640, 210; d = Duk(b, h, 4); d.form([(-40, 8), (b + 40, 8), (b + 40, h + 40), (-40, h + 40)], STEN[0], STEN[1], ruff=.8); r = np.random.default_rng(5)
    for x, y, w, t in ((170, 74, 250, 26), (560, 66, 210, 22), (980, 78, 270, 27), (1370, 68, 220, 22), (330, 138, 330, 38), (820, 146, 350, 40), (1250, 136, 320, 37)):
        s = .22 * (y - 40); d.form([(x - w / 2 + s, y - t / 2), (x + w / 2, y - t / 2), (x + w / 2 - s, y + t / 2), (x - w / 2, y + t / 2)], '#CFC9BE' if r.random() > .5 else '#DFDACF', ruff=.9, tack=.75)
    d.form([(-40, 4), (b + 40, 4), (b + 40, 30), (-40, 30)], STEN[2], ruff=.8); d.form([(-40, 29), (b + 40, 29), (b + 40, 36), (-40, 36)], '#B7B2AA', ruff=.8, tack=.8); d.spara('kaj')
def park():
    """parkens mjuka gräskulle ovanpå kajen"""
    p = kurva([(-10, 212), (40, 150), (190, 92), (470, 52), (860, 36), (1240, 48), (1530, 88), (1700, 146), (1760, 212)]); d = Duk(1750, 210, 7); d.form(np.r_[p, [(1760, 260), (-10, 260)]], '#A9CC66', '#8FB850', '#BBD97A')
    for x, y, w in ((300, 120, 190), (760, 96, 240), (1180, 128, 220), (1490, 150, 130)): d.form(oval(x, y, w, 15, -2), '#B9D778', ruff=1.2, tack=.6)
    d.spara('park')
"""bäverns häll: höjden över vattenlinjen, i delar av bredden (samma lista läses av stockholm.rs genom klipp-stockholm.py)"""
HALL = [(0, 0), (.08, .34), (.18, .72), (.3, .95), (.45, 1), (.62, .98), (.76, .82), (.88, .46), (1, 0)]
def strand():
    b, h, t = 1100, 230, 90; X = lambda p: [(20 + u * (b - 40), 14 + h * (1 - v) * t / 100 * .9) for u, v in p]; topp = kurva(X(HALL)); d = Duk(b, h + 20, 9); bot = topp[0][1]
    ner = kurva([topp[-1], (b - 90, bot + 24), (b * .7, bot + 36), (b * .45, bot + 32), (b * .2, bot + 36), (80, bot + 22), topp[0]]); d.form(np.r_[topp, ner], '#A9ABAE', '#8C9096', '#BFC0C0')
    for x, y, w, q in ((.42, .2, 190, 17), (.66, .3, 120, 13)): d.form(oval(20 + x * (b - 40), 14 + y * h, w, q, 1), '#C9CAC8', ruff=1.2, tack=.6)
    d.form(kurva([(20 + .5 * (b - 40), 22), (640, 40), (730, 52), (820, 50), (20 + .8 * (b - 40), 60), (780, 34), (690, 20), (590, 14), (20 + .5 * (b - 40), 22)]), '#9DB765', '#87A352', tack=.95); d.spara('strand'); print('bot', bot, 'topp', topp[:, 1].min())
def ramp():
    """färjans landgång från sidan: en tjock ljusgrå skiva med gul kant"""
    d = Duk(620, 60, 11); d.form(kurva([(8, 30), (12, 14), (60, 12), (560, 12), (610, 16), (612, 34), (560, 46), (60, 46), (12, 44), (8, 30)], 8), '#F3C23E', '#DFA92E'); d.form([(16, 10), (606, 10), (606, 22), (16, 22)], '#C3C2BE', ruff=.7); d.spara('ramp')
def stadsstrand():
    """stranden under husen på andra sidan vattnet, 820 px i fönstret (dubbla px här), läggs spegelvänd bredvid sig själv (Sanna 27/12: "houses float in water").
    stadsgront: låg häck och några runda träd bakom husen. stadskaj: gata, ljus kantsten och en stenmur ner i vattnet, framför husens fot"""
    b = 1640; d = Duk(b, 260, 21); G = ('#A3C46A', '#86AC55', '#BBD683'); M = ('#8DB36A', '#749C58', '#A3C67C')
    for x, h, r, t in ((250, 236, 62, M), (520, 184, 46, G), (1330, 250, 66, M), (1500, 190, 48, G)):          # h: trädets höjd, r: kronans mått
        d.form(band((x, 262), (x + 3, 200), (x, 262 - h + r), .24 * r, .18 * r, .9), '#A58B6C', '#8E7659', ruff=.6); y = 262 - h + r
        for dx, dy, rx, ry in ((-.62, .34, .62, .5), (.66, .3, .6, .5), (0, .1, .8, .74), (.08, -.42, .56, .5)): d.form(oval(x + dx * r, y + dy * r, rx * r, ry * r), *t, ruff=1.2)
        d.form(oval(x - .2 * r, y - .3 * r, .34 * r, .16 * r, -10), t[2], ruff=1.3, tack=.7); d.form(oval(x + .4 * r, y + .2 * r, .3 * r, .13 * r, -6), t[2], ruff=1.3, tack=.5)
    d.form(np.r_[kurva([(-40, 196), (90, 186), (230, 204), (400, 190), (560, 178), (730, 200), (900, 188), (1060, 204), (1230, 184), (1400, 200), (1560, 188), (1680, 196)]), [(1680, 300), (-40, 300)]], '#97BC62', '#7FA650', '#AFCF78')
    for x, y, w in ((180, 226, 150), (640, 214, 170), (1120, 230, 160), (1480, 220, 120)): d.form(oval(x, y, w, 11, -1), '#AFCF78', ruff=1.2, tack=.55)
    d.spara('stadsgront')
    d = Duk(b, 100, 23); d.form([(-40, 4), (b + 40, 4), (b + 40, 130), (-40, 130)], '#DDD6C8', ruff=.8); d.form([(-40, 40), (b + 40, 40), (b + 40, 130), (-40, 130)], '#B9B1A4', '#9F988E', ruff=.7); r = np.random.default_rng(9)
    for i, x in enumerate(range(70, b, 188)): w = 128 + 24 * r.random(); y = 62 if i % 2 else 84; d.form([(x - w / 2, y - 8), (x + w / 2, y - 8), (x + w / 2, y + 8), (x - w / 2, y + 8)], '#C8C1B4', ruff=.9, tack=.7)
    d.form([(-40, 32), (b + 40, 32), (b + 40, 44), (-40, 44)], STEN[2], ruff=.7); d.spara('stadskaj')
def bullfat():
    """tre kanelbullar på ett vitt fat i kioskens lucka (Sanna 27/12: "improve the bun, maybe new image where they lay on plate"). Bullen är Flow-bilden bulle-fat.png, fatet målas här"""
    from PIL import Image, ImageFilter
    b, h = 1180, 560; d = Duk(b, h, 31); d.form(oval(590, 520, 210, 26), '#D3DAE0', '#BCC6CF', ruff=.6); d.form(oval(590, 482, 560, 50), '#F7F3EA', '#D5DCE2', ruff=.6); d.form(oval(590, 470, 440, 27), '#E3E6E6', '#EFEDE6', ruff=.6); d.spara('bullfat')
    fat = Image.open(H / 'bullfat.png'); ut = Image.new('RGBA', (fat.width, 640)); ut.alpha_composite(fat, (0, 640 - fat.height)); bu = Image.open(H / 'bulle-fat.png').convert('RGBA'); m = ut.width // 2; y = 640 - fat.height + 46          # bullarnas underkant på fatet
    def lagg(x, bot, w, vand=False):
        q = bu.resize((w, round(bu.height * w / bu.width)), Image.LANCZOS); q = q.transpose(Image.FLIP_LEFT_RIGHT) if vand else q; k = Image.new('L', ut.size); k.paste(q.getchannel('A').point(lambda v: v * 95 // 255), (x - w // 2, bot - q.height + 12)); k = k.filter(ImageFilter.GaussianBlur(9)); al = ut.getchannel('A'); sk = Image.new('RGBA', ut.size, (96, 62, 40, 0)); sk.putalpha(Image.fromarray(np.minimum(np.asarray(k), np.asarray(al)))); ut.alpha_composite(sk); ut.alpha_composite(q, (x - w // 2, bot - q.height))
    lagg(m + 218, y, 480, True); lagg(m - 218, y, 480); lagg(m + 4, y - 150, 480); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H / 'bullfat.png', optimize=True); print('bullfat', ut.size)
TUNNEL = (232, 118, 500)
def tunnel():
    """kullen med tunnelbanetågets tunnel i fikapausen (Sanna 27/12: "Tunnelbanetåget"). 1,5 px per px i fönstret, rälsen ligger vid y 810. Mynningen (mitt, halva bredden, höjden) läses av klipp-stockholm.py"""
    b, h = 860, 780; d = Duk(b, h, 41); m, r, t = TUNNEL; y = 720
    d.form(np.r_[kurva([(4, y + 40), (40, y - 110), (92, 380), (190, 170), (350, 52), (540, 24), (730, 60), (900, 130)]), [(900, y + 40)]], '#8FB85A', '#7AA34A', '#A9CD72')
    d.form(np.r_[kurva([(2, y + 40), (34, y - 90), (84, 440), (170, 256), (310, 140), (450, 116), (610, 140), (750, 120), (900, 180)]), [(900, y + 40)]], '#B98A63', '#A27550', '#C99C74')
    for x, q, w, e in ((590, 250, 80, 17), (730, 380, 60, 15), (520, 470, 60, 16), (690, 590, 90, 18)): d.form(oval(x, q, w, e, -4), '#CFA680', ruff=1.2, tack=.6)
    b_ = lambda u, v: np.r_[[(m - r - u, y + v)], [(m + (r + u) * np.cos(a), y - (t - r * 1.6) - (r * 1.6 + u) * np.sin(a)) for a in np.linspace(np.pi, 0, 40)], [(m + r + u, y + v)]]
    d.form(b_(46, 40), '#D5CFC6', '#BDB6AD', '#E4DFD6', ruff=.8); d.form(b_(0, 40), '#4A4058', '#3B3348', '#574C67', ruff=.6); d.spara('tunnel')
def kiosk_hog():
    """kiosken med högre lucka, så att kafémannen syns till bröstet (Sanna 28/12: "food in kiosk with cafe man or woman"): luckans mitt töjs 170 px. kiosk-rod: samma kiosk i faluröd, där dalahästen säljs i återblicken"""
    from PIL import Image
    a = np.asarray(Image.open(H / 'kiosk.png').convert('RGBA')); bit = a[600:770]; a = np.concatenate([a[:770], bit[::-1], a[770:]]); Image.fromarray(a).save(H / 'kiosk-hog.png', optimize=True); print('kiosk-hog', a.shape)
    f = a.astype(float); r, g, b = f[..., 0], f[..., 1], f[..., 2]; gron = np.clip((g - r - 8) / 14, 0, 1)[..., None]; l = (.3 * r + .55 * g + .15 * b)[..., None] / 255
    rod = np.where(l < .5, np.array([150, 52, 42]) * (.45 + 1.9 * l), np.array([242, 232, 214]) * (.62 + .55 * l)); f[..., :3] = f[..., :3] * (1 - gron) + rod * gron; Image.fromarray(f.clip(0, 255).astype('uint8')).save(H / 'kiosk-rod.png', optimize=True)
def bulle_fat_fika():
    """kanelbullen på ett vitt fat, sett snett uppifrån, i fikapausen (Sanna 28/12: maten på ett fat)"""
    from PIL import Image, ImageFilter
    d = Duk(1000, 800, 33); d.form(oval(500, 430, 484, 352), '#C9D3DB', ruff=.5); d.form(oval(500, 416, 484, 352), '#FAF6EC', '#E6E6E2', '#FFFDF6', ruff=.5); d.form(oval(500, 420, 392, 280), '#DFE3E4', '#EDEBE4', ruff=.5); d.form(oval(500, 428, 384, 270), '#F6F2E8', '#FBF8F0', '#E9E8E3', ruff=.5); d.spara('bulle-fika')
    fat = Image.open(H / 'bulle-fika.png'); bu = Image.open(H / 'bulle.png').convert('RGBA'); w = 660; bu = bu.resize((w, round(bu.height * w / bu.width)), Image.LANCZOS); x, y = (fat.width - w) // 2, 402 - bu.height // 2
    k = Image.new('L', fat.size); k.paste(bu.getchannel('A').point(lambda v: v * 120 // 255), (x + 10, y + 24)); k = k.filter(ImageFilter.GaussianBlur(13)); sk = Image.new('RGBA', fat.size, (110, 74, 48, 0)); sk.putalpha(Image.fromarray(np.minimum(np.asarray(k), np.asarray(fat.getchannel('A'))))); fat.alpha_composite(sk); fat.alpha_composite(bu, (x, y)); fat.save(H / 'bulle-fika.png', optimize=True); print('bulle-fika', fat.size, 'bullen på', x, y, w / 725)
ALLA = dict(kiosk_hog=kiosk_hog, bulle_fat_fika=bulle_fat_fika, kaj=kaj, park=park, strand=strand, ramp=ramp, stadsstrand=stadsstrand, bullfat=bullfat, tunnel=tunnel)
if __name__ == '__main__': [ALLA[n]() for n in sys.argv[1:] or ALLA]
