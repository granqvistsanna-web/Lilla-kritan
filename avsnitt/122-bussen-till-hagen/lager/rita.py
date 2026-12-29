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
        im = Image.fromarray(q.clip(0, 255).astype('uint8')); ruta = im.getchannel('A').point(lambda v: 255 * (v > 6)).getbbox(); im = im.crop(ruta); im.save(H / f'{namn}.png', optimize=True); print(namn, im.size, round(im.width / im.height, 3)); return ruta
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
# ---- fikapausens maskros och traktor (Sanna 29/12: "gräs is too boring", "change damm to a fordon or specific flower") ----
def fran(p, r): return [[round(float(x - r[0]), 1), round(float(y - r[1]), 1)] for x, y in p]
def maskros():
    """maskrosen med vita fröbollen. Varje frö är en egen liten bild, så att de kan flyga: maskros (alla frön), maskros-kal (fröna som sitter kvar) och maskros-fro (ett frö, rakt upp)"""
    B, HO, C, R0 = 900, 980, np.array([450., 315.]), 285; MJ = '#F7F3E6'
    def fro(d, c, v, L):
        """skaftet inifrån och ut, frökornet längst in och en vid fluffig solfjäder ytterst"""
        a = math.radians(v); u = np.array([math.sin(a), -math.cos(a)]); r = lambda g, l: c + u * l + np.array([u[1], -u[0]]) * g
        d.form(band(r(0, 30), r(0, .6 * L), r(0, L - 34), 7, 6, .95), '#E9DFC2', ruff=.4)
        d.form(oval(*r(0, L - 14), 62, 32, v), '#FFFFFF', ruff=1.4, tack=.5)
        for g in (-66, 66, -46, 46, -23, 23, 0): t = r(g, L + 18 - g * g * .0075); d.form(band(r(0, L - 50), (r(g * .4, L - 24) + t) / 2, t, 10, 19, .5), '#FFFFFF' if g else '#FFFDF4', MJ, ruff=.7)
        d.form(oval(*r(0, 34), 7, 17, v), '#A9764A', ruff=.4)
    FRON = [(k * 360 / 16 + 4, R0) for k in range(16)] + [(k * 360 / 10 + 15, 186) for k in range(10)]; KVAR = {8, 9, 7, 20, 21}          # KVAR: sitter kvar nedåt när resten har flugit
    def rita(namn, vilka, boll):
        d = Duk(B, HO, 21); stjalk = band((430, HO + 10), (408, 720), (C[0], C[1] + 10), 40, 27, .98)
        def blad(sida, L, h, ton):          # tandat maskrosblad: en båge med tre stora uddar åt marken på var sida
            u = np.linspace(0, 1, 73); mx = 430 + sida * L * u; my = HO - 15 - h * np.sin(np.pi * u * .62); w = np.interp(u, [0, .2, .6, .86, 1], [18, 34, 62, 58, 2]) * (.5 + .5 * np.sin(np.pi * ((u * 4) % 1) ** 1.5) ** .7) * np.where(u > .88, np.sqrt(np.clip((1 - u) / .12, 0, 1)), 1)
            w[-1] = 2; p = np.r_[np.c_[mx, my - w], np.c_[mx - sida * 22, my + w][::-1]]; d.form(p, ton[0], ton[2], ton[1], 0, 1.); n = np.c_[mx - sida * 8, my][8:64]; d.form(np.r_[n - (0, 4), n[::-1] + (0, 4)], '#C9E08F', ruff=.8, tack=.8); return n[::11]
        nerver = [blad(-1, 400, 250, MORK), blad(1, 420, 215, MORK)]; d.form(stjalk, '#A9CF66', '#86B34C', '#BBDB7C', 90, .8); blad(-1, 270, 95, GRAS); blad(1, 290, 80, GRAS)
        if boll: d.form(oval(*C, R0 - 20, R0 - 20), '#FFFFFF', ruff=.6, tack=.45)
        for i in vilka: fro(d, C, *FRON[i])
        d.form(oval(*C, 47, 44), '#B9CF74', '#93B056', '#CFE08F', ruff=.7)
        return d.spara(namn), nerver
    ruta, nerver = rita('maskros', sorted(range(26), key=lambda i: FRON[i][1]), True); r2 = rita('maskros-kal', sorted(KVAR, key=lambda i: FRON[i][1]), False)[0]
    # samma ruta för båda, så att bytet inte syns
    im = Image.open(H / 'maskros-kal.png'); ny = Image.new('RGBA', (ruta[2] - ruta[0], ruta[3] - ruta[1])); ny.paste(im, (r2[0] - ruta[0], r2[1] - ruta[1])); ny.save(H / 'maskros-kal.png', optimize=True)
    d = Duk(130, 330, 22); fro(d, np.array([65., 305.]), 0, R0); r3 = d.spara('maskros-fro')
    ut = lambda v, L, g=0: C + np.array([math.sin(math.radians(v)), -math.cos(math.radians(v))]) * L + np.array([math.cos(math.radians(v)), math.sin(math.radians(v))]) * g
    streck = [fran(oval(*C, 47, 44, -90, 25), ruta)] + [fran([ut(v, 52), ut(v, L - 40), ut(v, L - 22, -34), ut(v, L - 40), ut(v, L - 8), ut(v, L - 40), ut(v, L - 22, 34)], ruta) for v, L in FRON[:16:2]]
    streck += [fran(n, ruta) for n in nerver]
    return dict(mitt=fran([C], ruta)[0], fro_fot=[65 - r3[0], 305 - r3[1]], fron=[[round(v % 360, 1), round(L / R0, 3)] for i, (v, L) in enumerate(FRON) if i not in KVAR], streck=streck)
def traktor():
    """den gröna traktorn ur Gissa siluetten, blå och utan vit kant (som 108:s lager/traktor.py), med en hövagn i samma stil. traktor (allt), traktor-kal (utan hjul) och tre hjul för sig, så att de rullar"""
    from PIL import ImageFilter; import colorsys
    G = H.parents[2] / 'assets/rekvisita/gissa-siluett/cut'; X, Y, LINJE = 560, 20, '#4A3A30'
    def las(n):
        a = np.asarray(Image.open(G / f'traktor-{n}.png').convert('RGBA')).astype(float).copy(); mx, mn = a[..., :3].max(2), a[..., :3].min(2)
        if n == 'kropp':
            a[nd.binary_dilation((mn > 205) & (mx - mn < 45), iterations=3), 3] = 0; yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
            for cx, cy, r in ((336, 577, 199), (884.5, 644.5, 130)): q = np.hypot(xx - cx, yy - cy); gra = mx - mn < 30; a[(q > r - 6) & (q < r + 14) & (mx < 125) & gra, 3] = 0; a[(q <= r - 6) & (gra | (mx > 200)), 3] = 0
            l, k = nd.label(a[..., 3] > 60); sz = nd.sum(a[..., 3] > 60, l, range(1, k + 1)); a[np.isin(l, [i + 1 for i, v in enumerate(sz) if v < 1500]), 3] = 0
        hsv = np.asarray(Image.fromarray(a[..., :3].astype('uint8')).convert('HSV')).astype(float).copy(); gron = (hsv[..., 0] > 60) & (hsv[..., 0] < 125) & (hsv[..., 1] > 40); gul = (hsv[..., 0] > 20) & (hsv[..., 0] < 50) & (hsv[..., 1] > 90)
        hsv[..., 0][gron] = 149; hsv[..., 1][gron] = (hsv[..., 1][gron] * 1.35).clip(0, 255); hsv[..., 2][gron] = (hsv[..., 2][gron] * 1.3).clip(0, 255); hsv[..., 1][gul] *= .42
        return Image.fromarray(np.dstack([np.asarray(Image.fromarray(hsv.astype('uint8'), 'HSV').convert('RGB')), a[..., 3]]).astype('uint8'))
    kropp, h1, h2 = map(las, ('kropp', 'hjul-1', 'hjul-2')); W, HO = 1640, 840
    def kant(d, p, farg, sk=None, lj=None, v=0, w=5):          # samma mörka linje som traktorn har
        p = np.asarray(p, float); q = np.roll(p, -1, 0) - np.roll(p, 1, 0); q /= np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-6); yta = (np.roll(p, -1, 0)[:, 0] * p[:, 1] - np.roll(p, -1, 0)[:, 1] * p[:, 0]).sum(); no = np.c_[q[:, 1], -q[:, 0]] * (1 if yta < 0 else -1)
        d.form(p + no * w, LINJE, ruff=.4); d.form(p, farg, sk, lj, v, .5)
    t = np.linspace(np.pi, 2 * np.pi, 90); HO_TOPP = lambda k=1.: np.c_[330 + 285 * k * np.cos(t), 470 + (270 * k + 13 * np.abs(np.sin(5.5 * t))) * np.sin(t)]
    d = Duk(W, HO, 23)
    kant(d, rund(560, 655, 330, 26, 12), '#8C8C88')                                          # dragstången
    kant(d, np.r_[HO_TOPP(), [[615, 520], [45, 520]]], '#F2C552', '#DDA638', '#F9DC85', 60)          # höet
    ho = [((95, 440), (190, 330), (300, 300)), ((180, 470), (290, 380), (420, 370)), ((330, 262), (420, 262), (505, 330)), ((400, 450), (490, 400), (575, 430)), ((235, 270), (190, 300), (150, 350))]
    for p in ho: d.form(band(*p, 11, 7, .6), '#C98F2C', ruff=1.2, tack=.8)
    for a, b in (((60, 455), (22, 400)), ((600, 440), (640, 392)), ((250, 232), (225, 178)), ((430, 228), (462, 176))): d.form(band(a, (np.array(a) + b) / 2 + 6, b, 12, 7, .5), '#E5B144', ruff=.8)          # strån som sticker ut
    kant(d, rund(20, 480, 620, 170, 16), '#C98A55', '#B27443', '#DBA06B', 0)
    for y in (536, 594): d.form(rund(26, y, 608, 6, 3), '#93603A', ruff=.6)
    for x in (110, 510): kant(d, rund(x, 474, 40, 182, 10), '#B87A48', '#A2683B', '#CB9058', 90, 4)
    HJ = [(330, 690, 112)]; dh = Duk(260, 260, 24); dh.form(oval(130, 130, 113, 113), '#3D3D3B', ruff=.4); dh.form(oval(130, 130, 107, 107), '#5A5A57', ruff=.4); dh.form(oval(130, 130, 63, 63), '#3D3D3B', ruff=.3); dh.form(oval(130, 130, 58, 58), '#F3E3B8', '#E5CF99', ruff=.4)
    for v in range(0, 180, 60): a = math.radians(v); dx, dy = 50 * math.cos(a), 50 * math.sin(a); dh.form(band((130 - dx, 130 - dy), (130, 130), (130 + dx, 130 + dy), 9, 9, .97), '#C7AE77', ruff=.3)
    dh.form(oval(130, 130, 15, 15), '#8E7A52', ruff=.3); r = dh.spara('traktor-hjul-3'); h3 = Image.open(H / 'traktor-hjul-3.png')
    d.spara('traktor-kal'); al = d.a[..., 3:]; q = np.dstack([d.a[..., :3] * al, al * 255]).reshape(HO, SS, W, SS, 4).mean((1, 3)); z = q[..., 3:] / 255; q[..., :3] /= np.maximum(z, 1e-4); vagn = Image.fromarray(q.clip(0, 255).astype('uint8'))
    bas = Image.new('RGBA', (W, HO)); bas.alpha_composite(kropp, (X, Y)) if X + kropp.width <= W else bas.alpha_composite(kropp.crop((0, 0, W - X, min(kropp.height, HO - Y))), (X, Y)); full = Image.new('RGBA', (W, HO)); full.alpha_composite(vagn); full.alpha_composite(bas); kal = full.copy(); hjul = []
    for n, im in (('1', h1), ('2', h2)):
        b = im.getchannel('A').getbbox(); im = im.crop(b); im.save(H / f'traktor-hjul-{n}.png', optimize=True); x, y = b[0] + X, b[1] + Y; full.alpha_composite(im, (x, y)); hjul.append([x + im.width / 2, y + im.height / 2, im.width, im.height])
    y3 = hjul[0][1] + hjul[0][3] / 2 - h3.height / 2; full.alpha_composite(h3, (round(330 - h3.width / 2), round(y3 - h3.height / 2))); hjul.append([330, round(y3), h3.width, h3.height])
    ruta = full.getchannel('A').point(lambda v: 255 * (v > 6)).getbbox(); full.crop(ruta).save(H / 'traktor.png', optimize=True); kal.crop(ruta).save(H / 'traktor-kal.png', optimize=True); print('traktor', full.crop(ruta).size)
    return dict(hjul=[[round(a - ruta[0], 1), round(b - ruta[1], 1), c, e] for a, b, c, e in hjul], ho=[fran(p, ruta) for p in ho], ruta=list(ruta), vagn=[X, Y])
def fikat():
    import json; json.dump(dict(maskros=maskros(), traktor=traktor()), open(H / 'fika-detaljer.json', 'w'))
ALLT = dict(fikat=fikat, gras=gras, gras_blom=gras_blom, tuvor=tuvor, klover=klover, buske=buske, damm=damm, vass=vass, nackros=nackros, stangsel=stangsel)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALLT: ALLT[n]()
    if not sys.argv[1:] or {'damm', 'vass', 'nackros'} & set(sys.argv[1:]): import klipp; klipp.fika()
