#!/usr/bin/env python3
"""Drakprovet 2 (141), valt av Sanna 30/12: draken på kajen med slottskullen bakom lågan (Sanna 30/12:
"put the castle hill behind the flame"). Samma drake och samma form på lågan som i lagan.py, plus sken runt
lågan, varmt ljus på draken och stenen, skimmer i vattnet, gnistor, en glimt i metallen och rök som stiger.
uv run --with pillow --with numpy --with scipy python prov/lagan-2.py [--hel] [--skugga] [--still]
  ->  prov/drake-slott-halv.mp4 och stillbilderna drake-slott-halv-glimt/-eld/-rok.jpg
--hel     helbilden (rad 43: slottet på kullen, draken nedanför) i stället för halvbilden (rad 45)
--skugga  kullens sida mot oss i skugga, så att lågan syns starkare (prov, ändrar inte lagret)
Platsen är de godkända lagren (flod, husrad, slott) uppställda som i prov/platser.py. Bussen är inte med."""
import subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd

H = Path(__file__).resolve().parent; L = H.parent / 'lager'; R = H.parents[2]
HEL, SKUGGSIDA = '--hel' in sys.argv, '--skugga' in sys.argv
NAMN = 'drake-slott-' + ('hel' if HEL else 'halv') + ('-skugga' if SKUGGSIDA else '')
B, HO, FPS, T = 1920, 1080, 25, 7.2
Z, KX, KY = (1, 0, 0) if HEL else (1.34, 420, 240)      # kamerans zoom och övre vänstra hörn, i helbildens mått
S = .88 * Z; F = S / 1.18                                # draken i bild mot Flow-bilden; F = allt annat mot första provet
DRAKE, SLOTT, KAJ = (1420, 1000), (900, 645, 660), 640   # drakens mitt och fot, slottets mitt, fot och höjd, husens fot
LAGOR = ((1.5, 1.0), (4.0, .72))                         # start i s, storlek
FARGER = ((1, (240, 120, 48)), (.68, (250, 172, 60)), (.38, (255, 226, 140)), (.17, (255, 247, 212)))
SKEN, LJUS, GNISTA = np.array([255, 190, 110.]), np.array([255, 198, 112.]), np.array([255, 222, 130.])
VIT, UNDER, GLANS = (253, 251, 247), (186, 199, 217), np.array([255, 253, 238.])
mjuk = lambda x: (lambda x: x * x * (3 - 2 * x))(np.clip(x, 0, 1))
suddig = lambda g, r: g.filter(ImageFilter.GaussianBlur(r))
bild = lambda n: Image.open(L / n).convert('RGBA')

rng = np.random.default_rng(4); korn = [nd.zoom(rng.random((HO // 2, B // 2)), 2, order=1) for _ in range(3)]; GN = rng.random((5, 4))
def kant(g, i, r=4):
    """Kritig kant: masken suddas och trösklas mot kornet, som lågan i lagan.py."""
    return np.clip((np.asarray(suddig(g, max(1.5, r * F))) / 255 - .5 + .5 * (korn[i // 4 % 3] - .5)) * 2.6 + .5, 0, 1)
def mask(rita):
    g = Image.new('L', (B, HO)); rita(ImageDraw.Draw(g)); return g
def lagg(scen, im, x, fot, h=None):
    """Lägger en bild i scenen. x = mitt, fot = nederkant, h = höjd, allt i helbildens mått. Ger hörnet i bild."""
    if h: k = h * Z / im.height; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    pos = (round((x - KX) * Z - im.width / 2), round((fot - KY) * Z) - im.height)
    lag = Image.new('RGBA', scen.size); lag.paste(im, pos); scen.alpha_composite(lag); return pos

# platsen: floden, husraden på andra sidan och slottet på sin kulle, bakom drakens huvud och låga
f = Image.open(L / 'flod.jpg').convert('RGB'); k = max(B / f.width, HO / f.height) * Z
f = f.resize((round(f.width * k), round(f.height * k)), Image.LANCZOS); x0, y0 = round(KX * Z), f.height - round(HO * Z) + round(KY * Z)
bg = f.crop((x0, y0, x0 + B, y0 + HO)).convert('RGBA')
hus = bild('husrad.png'); w = round(hus.width * 250 / hus.height) - 4
for x in range(200 - w, B + w, w): lagg(bg, hus, x + w // 2, KAJ, 250)
slott = bild('slott.png')
if SKUGGSIDA:      # bara kullen (det gröna under muren), inte slottet
    a = np.asarray(slott).astype(float); gron = (a[..., 1] > a[..., 0] + 10) & (a[..., 3] > 250); gron[:650] = False
    gron = nd.gaussian_filter(gron.astype(float), 3)[..., None]; ner = np.clip((np.arange(a.shape[0]) - 671) / 259, 0, 1)[:, None, None]      # 0 vid krönet, 1 vid foten
    a[..., :3] *= 1 - gron * (1 - (np.array([.84, .9, .88]) * (1 - ner) + np.array([.56, .7, .76]) * ner))
    slott = Image.fromarray(a.astype('uint8'))
lagg(bg, slott, *SLOTT)

# draken på sin plats, mätt ur Flow-bilden som i lagan.py
dr = bild('drake.png'); J = np.asarray(Image.open(L / 'original/drake.jpeg').convert('RGB')).astype(float)
ys, xs = np.nonzero(nd.binary_opening(np.linalg.norm(J - J[4, 4], axis=2) > 30, iterations=3)); X0, Y0 = xs.min(), ys.min()
s = S * (xs.max() - X0) / dr.width; dr = dr.resize((round(dr.width * s), round(dr.height * s)), Image.LANCZOS)
PX, PY = round((DRAKE[0] - KX) * Z - dr.width / 2), round((DRAKE[1] - KY) * Z) - dr.height; FOT = PY + dr.height
assert PX >= 0 and PY >= 0 and PX + dr.width <= B and FOT <= HO, 'draken ska vara helt i bild'
sk = Image.new('RGBA', bg.size); ImageDraw.Draw(sk).ellipse([PX - 6 * F, FOT - 80 * F, PX + dr.width + 10 * F, FOT + 13 * F], fill=(70, 60, 70, 90))
bg.alpha_composite(suddig(sk, 10 * F)); bg.alpha_composite(dr, (PX, PY)); lagg(bg, bild('mur.png'), 2420, 1010, 230)
grund = np.asarray(bg.convert('RGB')).astype(float)
P = lambda ix, iy: np.array([PX + (ix - X0) * S, PY + (iy - Y0) * S])          # punkt i Flow-bilden -> i filmen
MUN, NOS, PANNA = P(424, 266), P(340, 226), P(468, 150)
VATTEN = [(y - KY) * Z for y in (664, 694, 730, 772)]                          # fyra rader i floden, i bild

# drakens masker i sin egen ruta: var ljuset tar, och åt vilket håll kanten vetter
d = np.asarray(dr).astype(float) / 255; DA = d[..., 3]; RUTA = (slice(PY, FOT), slice(PX, PX + dr.width))
LUM = np.clip((d[..., :3] @ [.2126, .7152, .0722] - .55) / .25, 0, 1)                # de ljusa kritstrecken tar mest ljus
GRON = nd.gaussian_filter(DA * (d[..., 1] > d[..., 0] + .03), 2)                      # draken utan stenen
ab = nd.gaussian_filter(DA, 22 * F); gy, gx = np.gradient(ab); q = np.hypot(gx, gy) + 1e-6
NX, NY, RIM = -gx / q, -gy / q, np.clip((1 - ab) * 2.4, 0, 1) * DA                    # kantens riktning utåt, och hur nära kanten
YY, XX = np.mgrid[PY:FOT, PX:PX + dr.width].astype(float)

def laga(t, st):
    """t 0–1,1 s. Samma form som i lagan.py, med en ljus kärna till. Ger lagren, styrkan 0–1 och lågans mitt."""
    vaxt = mjuk(t / .28); slapp = mjuk((t - .72) / .38); g = st * F; lang = 290 * g * vaxt
    u = np.linspace(0, 1, 70); v = slapp * .55 + (1 - slapp * .55) * u
    cx = MUN[0] - lang * v; cy = MUN[1] - lang * (.34 * v ** 2.2 - .05 * v) + 7 * g * np.sin(5 * v - 13 * t) * v
    n = (np.gradient(cy), -np.gradient(cx)); q = np.hypot(*n) + 1e-6; ut = []
    for k, farg in FARGER:
        w = u if k == 1 else np.clip(u / (.62 + .38 * k), 0, 1)
        r = 62 * g * vaxt * (1 - slapp) ** .8 * k * (np.sin(np.pi * w ** 1.25) ** 1.15 + .16 * (1 - w))
        r = r * (1 + .07 * np.sin(11 * v - 17 * t) * v) * (1 + .16 * np.sin(9 * v - 15 * t + k) * v)
        ut.append((np.r_[np.c_[cx + n[0] / q * r, cy + n[1] / q * r], np.c_[cx - n[0] / q * r, cy - n[1] / q * r][::-1]], farg))
    return ut, vaxt * (1 - slapp) * st ** .5 * (1 + .06 * np.sin(23 * t)), (cx[30], cy[30])

def glimt(bild, t):
    """Ett ljust band glider en gång över metallen, med en liten stjärna i pannan när det går förbi."""
    f = (t - .2) / .85
    if not 0 < f < 1: return bild
    qq = ((XX - PX) * .8 + (YY - PY) * .6) / F; pos = -70 + (qq.max() + 140) * mjuk(f)
    a = ((.55 * np.exp(-((qq - pos) / 70) ** 2) + .6 * np.exp(-((qq - pos) / 22) ** 2) + .45 * np.exp(-((qq - pos + 96) / 10) ** 2)) * GRON * (.45 + .55 * LUM) * .9 * np.sin(np.pi * f) ** .5).clip(0, .92)[..., None]
    bild[RUTA] = bild[RUTA] * (1 - a) + GLANS * a
    sa = np.exp(-((pos - ((PANNA[0] - PX) * .8 + (PANNA[1] - PY) * .6) / F) / 80) ** 2); x, y = PANNA; l, b = 46 * sa * F, 2.6 * F
    if l > 3:
        g = mask(lambda d: (d.ellipse([x - l, y - b, x + l, y + b], fill=255), d.ellipse([x - b, y - l, x + b, y + l], fill=255), d.ellipse([x - 6 * F, y - 6 * F, x + 6 * F, y + 6 * F], fill=255)))
        a = (np.asarray(suddig(g, 1.6 * F)) / 255 * sa)[..., None]; bild = bild * (1 - a) + GLANS * a
    return bild

def eld(bild, tt, st, i):
    lager, I, c = laga(tt, st); g = st * F; form = lambda pol: mask(lambda d: d.polygon([(float(x), float(y)) for x, y in pol], fill=255))
    # sken: lågans form suddad stort, som en varm ton över det som ligger bakom och bredvid
    m = form(lager[0][0]).resize((B // 4, HO // 4), Image.BILINEAR)
    sken = np.asarray(Image.blend(suddig(m, 8 * F), suddig(m, 24 * F), .5).resize((B, HO), Image.BICUBIC)).astype(float) / 255
    a = (.6 * (1 - np.exp(-sken * 5.5)))[..., None]; bild = bild * (1 - a) + SKEN * a
    # skimmer i vattnet under lågan: några korta, varma streck som vickar lite
    m = mask(lambda d: [d.ellipse([c[0] + (ox - w / 2 + 6 * np.sin(7 * tt + j)) * F, y - 3 * F, c[0] + (ox + w / 2 + 6 * np.sin(7 * tt + j)) * F, y + 3 * F], fill=round(255 * I))
                        for j, (y, (ox, w)) in enumerate(zip(VATTEN, ((10, 250), (-40, 170), (25, 210), (-20, 140))))])
    a = (np.asarray(suddig(m, 2.5 * F)) / 255 * .34)[..., None]; bild = bild * (1 - a) + SKEN * a
    # ljus på draken och stenen: mest på kanten som vetter mot lågan, lite på de ljusa strecken, avtar med avståndet
    dx, dy = c[0] - XX, c[1] - YY; dd = np.hypot(dx, dy) + 1e-6
    a = I * np.exp(-(dd / (380 * g)) ** 2) * (.2 + RIM * np.clip((NX * dx + NY * dy) / dd, 0, 1) + .45 * LUM) * DA
    a = np.clip(a * .62, 0, .72)[..., None]; bild[RUTA] = bild[RUTA] * (1 - a) + LJUS * a
    for pol, farg in lager:
        a = kant(form(pol), i)[..., None]; bild = bild * (1 - a) + np.array(farg) * (1 + .05 * (korn[0][..., None] - .5)) * a
    # fem gnistor som lossnar från spetsen och stiger
    def gnistor(d):
        for k in range(5):
            ald = tt - (.42 + .1 * k)
            if 0 < ald < .75:
                x = MUN[0] - (290 * (.62 + .4 * GN[k, 0]) + (20 + 30 * GN[k, 2]) * ald) * g; y = MUN[1] - (290 * (.3 + .16 * GN[k, 1]) + (70 + 50 * GN[k, 3]) * ald) * g
                r = (3.2 + 2.4 * GN[k, 0]) * g; d.ellipse([x - r, y - r, x + r, y + r], fill=round(255 * np.sin(np.pi * ald / .75)))
    a = (np.asarray(suddig(mask(gnistor), 1.2 * F)) / 255)[..., None]
    return bild * (1 - a) + GNISTA * a

def rok(bild, tt, st, i):
    """Tre runda puffar efter varandra. De börjar framför nosen och stiger snett uppåt, fria från huvudet."""
    for j in range(3):
        p = (tt - .9 - .38 * j) / 1.35
        if not 0 < p < 1: continue
        e = p ** .85; ut = mjuk((p - .62) / .38); g = st * F; r = (9 + 25 * mjuk(p / .7)) * g * (1 - .2 * ut); al = min(1, p / .12) * (1 - ut) * .95
        cx = NOS[0] - (92 * e + 8 * np.sin(3 * p + 2 * j)) * g; cy = NOS[1] - 225 * e * g
        for (ox, oy), farg in (((.16, .24), UNDER), ((0, 0), VIT)):          # en blågrå undersida, sedan det vita
            m = mask(lambda d: [d.ellipse([cx + (dx + ox - k) * r, cy + (dy + oy - k) * r, cx + (dx + ox + k) * r, cy + (dy + oy + k) * r], fill=255)
                                for dx, dy, k in ((0, 0, 1), (-.72, .28, .62), (.7, .3, .6))])
            a = kant(m, i, 3)[..., None] * al; bild = bild * (1 - a) + np.array(farg) * a
    return bild

def rita(t):
    i = round(t * FPS); bild = glimt(grund.copy(), t)
    for t0, st in LAGOR:
        if 0 < t - t0 < 1.1: bild = eld(bild, t - t0, st, i)
        bild = rok(bild, t - t0, st, i)
    return bild.clip(0, 255).astype('uint8')

STILLA = (('glimt', .56), ('eld', LAGOR[0][0] + .5), ('rok', LAGOR[0][0] + 2.1))
if '--still' in sys.argv:
    for n, t in STILLA: Image.fromarray(rita(t)).save(H / f'{NAMN}-{n}.jpg', quality=93)
    sys.exit()
E = R / 'assets/ljud/effekter'; ut = H / f'{NAMN}.mp4'; t1, t2 = (round(t0 * 1000) for t0, _ in LAGOR)
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B}x{HO}', '-r', str(FPS), '-i', '-', '-i', E / 'dinon-pust/dinon-pust-1.m4a', '-i', E / 'moln-puff/moln-puff-1.m4a', '-filter_complex',
    f'[1]lowpass=2500,asplit[a][b];[2]lowpass=1800,asplit[c][d];[a]volume=-1dB,adelay={t1}:all=1[a1];[c]volume=-1dB,adelay={t1}:all=1[c1];[b]volume=-6dB,adelay={t2}:all=1[b1];[d]volume=-6dB,adelay={t2}:all=1[d1];[a1][b1][c1][d1]amix=4:normalize=0,apad=whole_dur={T}[ljud]',
    '-map', '0:v', '-map', '[ljud]', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-t', str(T), '-movflags', '+faststart', ut], stdin=subprocess.PIPE)
for i in range(round(T * FPS)):
    r = rita(i / FPS); p.stdin.write(r.tobytes())
    for n, t in STILLA:
        if i == round(t * FPS): Image.fromarray(r).save(H / f'{NAMN}-{n}.jpg', quality=93)
p.stdin.close(); print(p.wait(), ut.name)
