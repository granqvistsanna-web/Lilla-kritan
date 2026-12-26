#!/usr/bin/env python3
"""Hagens växter, damm och staket (122), målade i kod: python3 rita.py [namn …] -> <namn>.png här, sedan ../../../produktion/kritans-resa/stopp/klipp-hagen.py.
Sanna 2026-12-26: "some assets look a bit too intricate … mostly flower assets, could be a bit more clean and simple". Ersätter Flow-lagren ur original/vaxter-2, damm-2 och stangsel-2.
Reglerna: få stora former, inga konturer, två-tre nära toner, svagt kritkorn, EN sorts blomma (fem runda blad, gul mitt) och runda rosa klöverbollar. Färgerna är de slutliga (inget TON i klipp-hagen.py)."""
import sys, math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; SS = 2
GRAS = ('#8DC04C', '#A8D160', '#6FA83F'); BUSKE = ('#4E9C5C', '#69B26A', '#3E8450'); VASS = ('#74AE4C', '#8CC25A', '#5C9646')
VIT, VITSKUGGA, GUL = '#FFFAEE', '#EFE3CC', '#F6BD3C'; ROSA = ('#F093A9', '#F8B5C3', '#DF7A94'); TRA = ('#DDBE92', '#EBD2AB', '#C5A377')
def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
class Duk:
    def __init__(s, b, h, fro=1): s.b, s.h = b, h; s.a = np.zeros((h * SS, b * SS, 4)); s.r = np.random.default_rng(fro)
    def brus(s, form, sig): n = nd.gaussian_filter(s.r.normal(0, 1, form), sig); return n / (n.std() + 1e-9)
    def form(s, p, farg, skugga=None, ljus=None, vinkel=90, ruff=1., tack=1., torr=0.):
        """en form (punkter i px) med kritig kant. skugga/ljus: tonen nertill/upptill. torr: hur mycket papperet lyser igenom (kritdrag)"""
        p = np.asarray(p, float) * SS; m = 14; x0, y0 = np.floor(p.min(0)).astype(int) - m; x1, y1 = np.ceil(p.max(0)).astype(int) + m
        im = Image.new('L', (x1 - x0, y1 - y0)); ImageDraw.Draw(im).polygon([tuple(q) for q in p - (x0, y0)], fill=255); f = (y1 - y0, x1 - x0)
        k = nd.gaussian_filter(np.asarray(im) / 255., 2.2) + ruff * (.075 * s.brus(f, 1.5) + .06 * s.brus(f, 5)); k = np.clip((k - .5) * 2.4 + .5, 0, 1)
        k *= nd.gaussian_filter(np.asarray(im) / 255., 3) > .12
        y = np.linspace(0, 1, f[0])[:, None]; rg = np.ones((*f, 3)) * rgb(farg); lag = .07 * s.brus(f, 26)
        if skugga: w = np.clip((y - .5 + lag) / .5, 0, 1); w = (w * w * (3 - 2 * w))[..., None] * .8; rg = rg * (1 - w) + rgb(skugga) * w
        if ljus: w = np.clip((.5 - y + lag) / .5, 0, 1); w = (w * w * (3 - 2 * w))[..., None] * .8; rg = rg * (1 - w) + rgb(ljus) * w
        a = math.radians(vinkel); sig = (1.2 + 9 * abs(math.sin(a)), 1.2 + 9 * abs(math.cos(a))); rg += (s.brus(f, sig) * 2.6 + s.brus(f, .9) * 2.2)[..., None]          # kritans drag och papperets korn
        prick = np.clip(s.brus(f, 1.3) - 2.5, 0, 1)[..., None] * .35; rg = rg * (1 - prick) + 255 * prick
        if torr: k = k * np.clip(.5 + (s.brus(f, sig) + .5 * s.brus(f, 1.4)) * .5 + (1 - torr), 0, 1)
        X0, Y0, X1, Y1 = max(x0, 0), max(y0, 0), min(x1, s.b * SS), min(y1, s.h * SS)
        if X1 <= X0 or Y1 <= Y0: return
        c = np.s_[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]; d = s.a[Y0:Y1, X0:X1]; k = (k * tack)[c][..., None]; ut = k + d[..., 3:] * (1 - k)
        d[..., :3] = (rg[c] * k + d[..., :3] * d[..., 3:] * (1 - k)) / np.maximum(ut, 1e-6); d[..., 3:] = ut
    def spara(s, namn, rot=0.):
        a = s.a.copy()
        if rot: t = np.clip((s.h * SS - 1 - np.arange(s.h * SS)) / (rot * s.h * SS), 0, 1); a[..., 3] *= (t * t * (3 - 2 * t))[:, None]          # växer ur gräset
        al = a[..., 3:]; q = np.dstack([a[..., :3] * al, al * 255]).clip(0, 255); q = q.reshape(s.h, SS, s.b, SS, 4).mean((1, 3)); al = q[..., 3:] / 255; q[..., :3] /= np.maximum(al, 1e-4)
        im = Image.fromarray(q.clip(0, 255).astype('uint8')); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 6)).getbbox()); im.save(H / f'{namn}.png', optimize=True); print(namn, im.size, round(im.width / im.height, 3))
def oval(x, y, rx, ry, v=0, n=72): t = np.linspace(0, 2 * np.pi, n, endpoint=False); c, s = math.cos(math.radians(v)), math.sin(math.radians(v)); X, Y = rx * np.cos(t), ry * np.sin(t); return np.c_[x + X * c - Y * s, y + X * s + Y * c]
def band(p0, p1, p2, w0, w1, spets=.5, n=44):
    """ett mjukt band längs en båge: bredden w0 nere, w1 uppe, med rund spets (spets = var den börjar smalna)"""
    u = np.linspace(0, 1, n)[:, None]; p0, p1, p2 = map(np.array, (p0, p1, p2)); c = (1 - u) ** 2 * p0 + 2 * u * (1 - u) * p1 + u * u * p2; d = 2 * (1 - u) * (p1 - p0) + 2 * u * (p2 - p1); d /= np.linalg.norm(d, axis=1, keepdims=True); no = np.c_[-d[:, 1], d[:, 0]]
    w = w0 + (w1 - w0) * u; v = np.clip((u - spets) / (1 - spets), 0, 1); w = w * np.sqrt(np.clip(1 - v ** 2.2, 0, 1)) / 2; return np.r_[c + no * w, (c - no * w)[::-1]]
def stra(d, x, topp, bot, w, ton):
    """ett brett strå från (x, bot) till topp"""
    tx, ty = topp; m = (x + (tx - x) * .12, bot + (ty - bot) * .72); d.form(band((x, bot + 10), m, (tx, ty), w, w * .74, .22), ton[0], ton[2], ton[1], 80)
def blomma(d, x, y, r, v=0):
    for i in range(5): a = math.radians(v + 72 * i - 90); d.form(oval(x + .56 * r * math.cos(a), y + .56 * r * math.sin(a), .47 * r, .4 * r, v + 72 * i - 90), VIT, ruff=.7)
    for i in range(5): a = math.radians(v + 72 * i - 54); d.form(band((x + .2 * r * math.cos(a), y + .2 * r * math.sin(a)), (x + .4 * r * math.cos(a), y + .4 * r * math.sin(a)), (x + .56 * r * math.cos(a), y + .56 * r * math.sin(a)), .09 * r, .05 * r, .2), VITSKUGGA, ruff=.5, tack=.9)
    d.form(oval(x, y, .27 * r, .26 * r), GUL, '#E8A52C', ruff=.6)
def stjalk(d, x0, y0, x1, y1, w, ton=GRAS): d.form(band((x0, y0), ((x0 + x1) / 2 + .12 * (x1 - x0), (y0 + y1) / 2), (x1, y1), w, w * .8, .9), ton[2], ruff=.6)
MORK = ('#7BB044', '#8FC152', '#649C3B')
def gras_stran(d, k=1.):
    """sju breda strån: tre bakom i djupare ton, fyra framför"""
    B = 600
    for x, t, w in ((330, (215, 70), 104), (520, (640, 40), 112), (440, (425, 150), 110)): stra(d, x, t, B, w, MORK)
    for x, t, w in ((250, (40, 235), 112), (610, (815, 210), 116), (350, (300, 215), 124), (520, (560, 180), 128)): stra(d, x, t, B, w, GRAS)
    for x, t, w in ((205, (95, 420), 96), (655, (765, 400), 98)): stra(d, x, t, B, w, MORK)
def gras():
    for namn, rot in (('gras', .07), ('gras-fika', 0)): d = Duk(860, 600, 3); gras_stran(d); d.spara(namn, rot)
def gras_blom():
    d = Duk(860, 640, 4); d.a = np.zeros_like(d.a); B = 640
    for x, t, w in ((330, (250, 190), 104), (540, (610, 170), 110)): stra(d, x, t, B, w, MORK)
    stjalk(d, 360, B, 205, 135, 15); stjalk(d, 470, B, 455, 100, 15); stjalk(d, 560, B, 690, 165, 15)
    for x, t, w in ((250, (45, 330), 112), (610, (815, 310), 116), (375, (330, 300), 136), (500, (560, 285), 134)): stra(d, x, t, B, w, GRAS)
    for x, t, w in ((205, (95, 480), 96), (655, (765, 465), 98)): stra(d, x, t, B, w, MORK)
    blomma(d, 205, 125, 88, -8); blomma(d, 455, 96, 94, 10); blomma(d, 692, 160, 84, 26); d.spara('gras-blom', .07)
def tuvor():
    d = Duk(760, 390, 5); B = 390
    for x, t, w in ((300, (240, 170), 92), (470, (520, 160), 96)): stra(d, x, t, B, w, MORK)
    stjalk(d, 330, B, 245, 95, 14); stjalk(d, 450, B, 545, 125, 14)
    for x, t, w in ((210, (40, 250), 98), (560, (725, 240), 98), (338, (325, 205), 116), (438, (455, 215), 116)): stra(d, x, t, B, w, GRAS)
    blomma(d, 245, 88, 82, -6); blomma(d, 548, 116, 78, 18); d.spara('tuva-blom', .08)
    d = Duk(520, 280, 6); B = 280
    for x, t, w in ((215, (165, 60), 84), (310, (355, 70), 84)): stra(d, x, t, B, w, MORK)
    for x, t, w in ((160, (30, 155), 84), (360, (490, 150), 84), (262, (258, 25), 96)): stra(d, x, t, B, w, GRAS)
    d.spara('tuva-lag', .09)
def klover():
    d = Duk(610, 550, 7); B = 550
    for x0, x1, y, r in ((250, 130, 175, 74), (310, 320, 95, 84), (365, 490, 200, 72)):
        stjalk(d, x0, B, x1, y, 17); d.form(oval(x1, y, r, r * .92), *ROSA[:1], ROSA[2], ROSA[1], 90, 1.2)
        d.form(oval(x1 - .12 * r, y - .34 * r, .5 * r, .3 * r, -14), '#FBC6D1', ruff=1.6, tack=.55, torr=.45)
    for x, y, v, s in ((190, 455, 14, 1), (425, 465, -16, 1)):
        for i in (-1, 1, 0): d.form(oval(x + i * 47 * s, y - (32 if i == 0 else 0), 43 * s, 38 * s, v), GRAS[0], GRAS[2], GRAS[1])
        stjalk(d, 310 + (x - 310) * .45, B + 6, x, y + 22, 14)
    d.spara('klover', .06)
def kupol(x, y, rx, ry, bot, v=0): t = np.linspace(np.pi, 2 * np.pi, 50); return np.r_[np.c_[x + rx * np.cos(t), y + ry * np.sin(t)], [[x + rx * 1.0, bot - 40], [x + rx * .9, bot], [x - rx * .9, bot], [x - rx * 1.0, bot - 40]]]
def buske(blommor=True):
    """tre stora kupoler och fyra lägre framför, blank yta, fem blommor långt ifrån varandra"""
    b, h = 1440, 905; d = Duk(b, h, 8); BAK, FRAM = ('#4A9758', '#3E8450', '#62AB67'), ('#4F9E5C', '#3B804D', '#74B971')
    for x, y, rx, ry in ((325, 560, 285, 290), (1115, 550, 285, 285), (720, 460, 420, 445)): d.form(oval(x, y, rx, ry), BAK[0], BAK[1], BAK[2], 25, 1.6)
    d.form([[120, 600], [1320, 600], [1330, h], [110, h]], BAK[1], None, None, 25, 1.)
    for x, y, rx, ry in ((210, 760, 200, 190), (1240, 765, 192, 182), (830, 800, 330, 215), (510, 790, 300, 235), (1050, 820, 250, 170)): d.form(oval(x, y, rx, ry), *FRAM, 25, 1.6)
    for p in (((450, 215), (540, 95), (690, 68)), ((505, 285), (575, 190), (685, 160)), ((105, 505), (150, 370), (270, 318))): d.form(band(*p, 20, 16, .6), '#93CD86', ruff=1.4, tack=.6, torr=.55)          # få breda kritdrag
    for x, y, r, v in ((870, 245, 76, 8), (330, 470, 70, -12), (1160, 440, 72, 20), (545, 700, 70, 0), (985, 745, 66, 30)) if blommor else (): blomma(d, x, y, r, v)
    d.spara('buske' if blommor else 'buske-ren', .05)
    if blommor: buske(False)          # utan blommor: bakom det blommande gräset, så att blommor inte hamnar på blommor
def damm():
    b, h = 1780, 590; d = Duk(b, h, 9); t = np.linspace(0, 2 * np.pi, 160, endpoint=False); sup = lambda v, p=.86: np.sign(v) * np.abs(v) ** p
    d.form(np.c_[890 + 884 * sup(np.cos(t)), 305 + np.where(np.sin(t) < 0, 262, 200) * sup(np.sin(t))], '#86B94E', None, '#9CCB5C', 0, 1.4)
    d.form(np.c_[890 + 872 * sup(np.cos(t)), 335 + 243 * sup(np.sin(t))], '#97D0EC', '#83C3E6', '#B2DFF3', 0, 1.2)
    for p in (((330, 245), (560, 200), (800, 222)), ((1010, 440), (1240, 455), (1450, 395))): d.form(band(*p, 13, 9, .5), '#DDF3FB', ruff=1.2, tack=.75, torr=.4)
    for x, y, rx, ry in ((300, 112, 92, 58), (452, 84, 128, 80), (1390, 96, 118, 74)): d.form(oval(x, y, rx, ry)[:, :], '#DDCFB9', '#B3A189', '#F3EBDB', 10, .9)
    d.spara('damm')
def vass():
    d = Duk(490, 740, 10); B = 740
    for x, t, w in ((250, (120, 330), 54), (300, (405, 300), 56)): stra(d, x, t, B, w, ('#66A047', '#79B252', '#558C41'))
    for x0, x1, y, L in ((230, 105, 170, 150), (265, 270, 100, 165), (300, 415, 215, 140)):
        stjalk(d, x0, B, x1, y, 15, VASS); v = math.degrees(math.atan2(x1 - x0, 560)) * .8; d.form(oval(x1, y, 32, L / 2, v), '#A9693F', '#8F5533', '#BE7E51', 90)
    for x, t, w in ((200, (25, 470), 58), (330, (470, 450), 58)): stra(d, x, t, B, w, VASS)
    d.spara('vass', .06)
def nackros():
    d = Duk(610, 330, 11); t = np.linspace(math.radians(200), math.radians(200 + 334), 90); d.form(np.r_[[[300, 210]], np.c_[300 + 292 * np.cos(t), 215 + 108 * np.sin(t)]], '#7DB54B', '#669F40', '#93C75B', 10, 1.2)
    x, y = 390, 195
    for v, L, w, c in ((-60, 128, 70, (ROSA[2], '#F093A9', '#D56F8A')), (60, 128, 70, (ROSA[2], '#F093A9', '#D56F8A')), (-32, 150, 84, ROSA), (32, 150, 84, ROSA), (0, 150, 92, ('#F8B5C3', '#FCD0D9', ROSA[0]))): a = math.radians(v); d.form(band((x, y + 12), (x + .5 * L * math.sin(a), y - .42 * L * math.cos(a)), (x + L * math.sin(a), y - L * math.cos(a)), w * .55, w * 1.15, .15), c[0], c[2], c[1])
    d.form(oval(x, y + 6, 62, 20), ROSA[2], '#5F963B', None, 0); d.spara('nackros')
def rund(x, y, b, h, r): t = np.linspace(0, np.pi / 2, 10); q = []; [q.extend(np.c_[cx + r * np.cos(t + a), cy + r * np.sin(t + a)]) for cx, cy, a in ((x + b - r, y + h - r, 0), (x + r, y + h - r, np.pi / 2), (x + r, y + r, np.pi), (x + b - r, y + r, 1.5 * np.pi))]; return np.array(q)
STOLPE, FACK, HOJD = 64, 620, 330
def fack(d, x, i):
    """ett fack: två runda slanor bakom stolparna, nästan vågräta"""
    for y, l in ((82, (6, -5, 4, -4)[i % 4]), (198, (-4, 5, -5, 4)[i % 4])):
        p = rund(x + 14, y, FACK + STOLPE - 28, 48, 22); p[:, 1] += l * (p[:, 0] - x - FACK / 2) / FACK * 2; d.form(p, TRA[0], TRA[2], TRA[1], 0)
def stolpe(d, x, i): dy = (0, 8, 3, 10, 2)[i % 5]; d.form(rund(x, 6 + dy, STOLPE, HOJD + 40 - dy, 28), '#D3B184', '#B8956A', '#E6CBA1', 90)
def stangsel():
    """stangsel: fyra fack. stangsel-kort: ett fack; ställs två eller tre i rad med stolparna ovanpå varandra (KORT_STEG i hagen.rs = FACK / bilden bredd)"""
    for namn, n in (('stangsel', 4), ('stangsel-kort', 1)):
        d = Duk(n * FACK + STOLPE + 8, HOJD, 12)
        for i in range(n): fack(d, 4 + i * FACK, i)
        for i in range(n + 1): stolpe(d, 4 + i * FACK, i if n > 1 else 0)
        d.spara(namn, .05)
ALLT = dict(gras=gras, gras_blom=gras_blom, tuvor=tuvor, klover=klover, buske=buske, damm=damm, vass=vass, nackros=nackros, stangsel=stangsel)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALLT: ALLT[n]()
    if not sys.argv[1:] or {'damm', 'vass', 'nackros'} & set(sys.argv[1:]): import klipp; klipp.fika()
