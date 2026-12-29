#!/usr/bin/env python3
"""Drakprovet (141): klipper draken ur Flows botten och ritar 5,8 s med två lågor i kod.
uv run --with pillow --with numpy --with scipy python prov/lagan.py  ->  prov/drake-prov.mp4 och prov/drake-stillbild.jpg
Floden är Londons (134), bara som plats till provet."""
import importlib.util, subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; L = H.parent / 'lager'; A = H.parents[1]; R = A.parent
sp = importlib.util.spec_from_file_location('K', A / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K)
K.H, K.O, K.KONTUR = L, L / 'original', 5; K.lager('drake.jpeg', 16, ['drake'], hal=10 ** 9)
B, HO, FPS, T = 1920, 1080, 25, 5.8
S = 1.18                                    # draken i bild mot Flow-bilden
dr = Image.open(L / 'drake.png').convert('RGBA')
J = np.asarray(Image.open(L / 'original/drake.jpeg').convert('RGB')).astype(float); m = np.linalg.norm(J - J[4, 4], axis=2) > 30
m = nd.binary_opening(m, iterations=3); ys, xs = np.nonzero(m); X0, Y0 = xs.min(), ys.min()          # urklippets hörn i Flow-bilden
s = S * (xs.max() - X0) / dr.width; dr = dr.resize((round(dr.width * s), round(dr.height * s)), Image.LANCZOS)
PX, PY = 640, 985 - dr.height; MUN = (PX + (424 - X0) * S, PY + (266 - Y0) * S)
bg = Image.open(A / '134-bussen-till-london/lager/flod.jpg').convert('RGB'); bg = bg.resize((B, round(bg.height * B / bg.width)), Image.LANCZOS).crop((0, 0, B, HO)).convert('RGBA')
sk = Image.new('RGBA', bg.size); ImageDraw.Draw(sk).ellipse([PX - 6, 905, PX + dr.width + 10, 998], fill=(70, 60, 70, 90)); bg.alpha_composite(sk.filter(ImageFilter.GaussianBlur(10))); bg.alpha_composite(dr, (PX, PY))
rng = np.random.default_rng(4); korn = [nd.zoom(rng.random((HO // 2, B // 2)), 2, order=1) for _ in range(3)]
mjuk = lambda x: (lambda x: x * x * (3 - 2 * x))(np.clip(x, 0, 1))
def laga(t, storlek):
    """t 0–1,1 s. Växer ur munnen, står och fladdrar mjukt, släpper och krymper. Går åt vänster och lite uppåt."""
    vaxt = mjuk(t / .28); slapp = mjuk((t - .72) / .38); lang = 290 * storlek * vaxt; u = np.linspace(0, 1, 70); a, b = slapp * .55, 1.0
    v = a + (b - a) * u; cx = MUN[0] - lang * v * 1.0; cy = MUN[1] - lang * (.34 * v ** 2.2 - .05 * v) + 7 * storlek * np.sin(5 * v - 13 * t) * v
    ut = []
    for k, farg in ((1, (240, 120, 48)), (.68, (250, 172, 60)), (.38, (255, 226, 140))):
        w = u if k == 1 else np.clip(u / (.62 + .38 * k), 0, 1); r = 62 * storlek * vaxt * (1 - slapp) ** .8 * k * (np.sin(np.pi * w ** 1.25) ** 1.15 + .16 * (1 - w))
        r *= 1 + .07 * np.sin(11 * v - 17 * t) * v; r = r * (1 + .16 * np.sin(9 * v - 15 * t + k) * v); n = (np.gradient(cy), -np.gradient(cx)); q = np.hypot(*n) + 1e-6
        ut.append((np.r_[np.c_[cx + n[0] / q * r, cy + n[1] / q * r], np.c_[cx - n[0] / q * r, cy - n[1] / q * r][::-1]], farg))
    return ut
def rita(bild, t, i):
    for t0, st in ((.9, 1), (3.4, .72)):
        if 0 < t - t0 < 1.1:
            for pol, farg in laga(t - t0, st):
                g = Image.new('L', (B, HO)); z = [(float(x), float(y)) for x, y in pol]; ImageDraw.Draw(g).polygon(z, fill=255); a = np.asarray(g.filter(ImageFilter.GaussianBlur(4))) / 255
                a = np.clip((a - .5 + .5 * (korn[i // 4 % 3] - .5)) * 2.6 + .5, 0, 1); bild = bild * (1 - a[..., None]) + np.array(farg) * (1 + .05 * (korn[0][..., None] - .5)) * a[..., None]
        p = (t - t0 - .95) / 1.15          # en liten rökpuff efteråt
        if 0 < p < 1:
            g = Image.new('L', (B, HO)); d = ImageDraw.Draw(g)
            for dx, dy, r in ((0, -9, 24), (-27, 4, 17), (25, 3, 18)):
                x, y, r = MUN[0] - 118 - 26 * p + dx * st, MUN[1] - 62 - 95 * p + dy * st, r * st * (.6 + .8 * p); d.ellipse([x - r, y - r, x + r, y + r], fill=255)
            a = np.asarray(g.filter(ImageFilter.GaussianBlur(3)))[..., None] / 255 * 1.0 * np.sin(np.pi * p) ** .7; bild = bild * (1 - a) + np.array([252, 251, 250]) * a
    return bild
import sys
if '--still' in sys.argv:          # tre rutor bredvid varandra, utan film
    g = np.asarray(bg.convert('RGB')).astype(float); Image.fromarray(np.concatenate([rita(g.copy(), t, round(t * FPS)).clip(0, 255).astype('uint8')[250:1050, 380:1180] for t in (1.4, 2.15, 2.5)], 1)).save(sys.argv[-1]); sys.exit()
grund = np.asarray(bg.convert('RGB')).astype(float); E = R / 'assets/ljud/effekter'; ut = H / 'drake-prov.mp4'
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B}x{HO}', '-r', str(FPS), '-i', '-', '-i', E / 'dinon-pust/dinon-pust-1.m4a', '-i', E / 'moln-puff/moln-puff-1.m4a', '-filter_complex',
    '[1]lowpass=2500,asplit[a][b];[2]lowpass=1800,asplit[c][d];[a]volume=-1dB,adelay=900:all=1[a1];[c]volume=-1dB,adelay=900:all=1[c1];[b]volume=-6dB,adelay=3400:all=1[b1];[d]volume=-6dB,adelay=3400:all=1[d1];[a1][b1][c1][d1]amix=4:normalize=0,apad=whole_dur=%g[ljud]' % T,
    '-map', '0:v', '-map', '[ljud]', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-t', str(T), '-movflags', '+faststart', ut], stdin=subprocess.PIPE)
for i in range(round(T * FPS)):
    r = rita(grund.copy(), i / FPS, i).clip(0, 255).astype('uint8'); p.stdin.write(r.tobytes())
    if i == round(1.4 * FPS): Image.fromarray(r).save(H / 'drake-stillbild.jpg', quality=93)
p.stdin.close(); print(p.wait(), MUN, dr.size)
