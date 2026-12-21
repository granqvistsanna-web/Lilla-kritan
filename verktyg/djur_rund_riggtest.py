#!/usr/bin/env python3
"""Riggtest för djur_rund.py: två djur sida vid sida, 13 s.
  python3 verktyg/djur_rund_riggtest.py <mapp1> <namn1> <mapp2> <namn2> <ut.mp4>
  python3 verktyg/djur_rund_riggtest.py <mapp> <namn> <ut.mp4>          ett djur (lejonet 21/12)
 Vila (andas, blinkar, öron, svans) → går på stället (diagonala benpar
lyfts, kroppen gungar) → äter (huvudet sänks, tuggar) → litet glatt hopp. Läser cut/*.png + <namn>-rigg.json."""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

FPS = 25; T = float(__import__("os").environ.get("RIGG_T", 13)); UT = Path(sys.argv[-1]); ETT = len(sys.argv) == 4
mjuk = lambda u: 0 if u <= 0 else 1 if u >= 1 else u * u * (3 - 2 * u)
def fonster(t, a, b, r=0.5): return mjuk((t - a) / r) * (1 - mjuk((t - (b - r)) / r))
hex_ = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


class Djur:
    def __init__(s, d, n, fas):
        s.d = Path(d); s.R = json.load(open(s.d / f'{n}-rigg.json')); s.fas = fas
        s.B = {k: Image.open(s.d / (s.R['kropp'] if k == 'body' else s.R['delar'][k]['fil'])).convert('RGBA') for k in s.R['lager']}
        s.vp = {k: v['vridpunkt'] for k, v in s.R['delar'].items()}

    def lage(s, t):
        t = t + s.fas
        vila = fonster(t, -1, 3.4); ga = fonster(t, 3.0, 7.4); ata = fonster(t, 7.2, 11.4); hopp = fonster(t, 11.4, 13.5, 0.2)
        st = {'andas': 0.012 * np.sin(t * 2 * np.pi / 2.6), 'svans': 9 * np.sin(t * 2 * np.pi / 1.8) * (1 - 0.5 * ata),
              'ora-1': 5 * np.sin(t * 2.1) * vila - 8 * ata, 'ora-2': -5 * np.sin(t * 2.1 + 1) * vila + 8 * ata}
        # blink: kort, två gånger
        # vila: huvudet lutar lite åt ena hållet, sedan det andra, och blicken glider (ögon, kinder, mun flyttas i huvudet)
        st['luta'] = 6 * np.sin(np.pi * np.clip(t / 3.0, 0, 1) * 2) * vila
        st['blick'] = 0.05 * np.sin(np.pi * np.clip((t - 0.3) / 2.6, 0, 1) * 2) * vila
        st['bl'] = 1 - max(fonster(t, 1.4, 1.62, 0.08), fonster(t, 9.8, 10.02, 0.08))
        # gå: diagonala par lyfts i tur och ordning, kroppen gungar i takt
        f = (t - 3.0) * 2.0
        lyft = lambda p: 26 * max(0, np.sin(np.pi * ((f + p) % 2) / 1)) * ga if ((f + p) % 2) < 1 else 0
        st['ben'] = {'ben-1': -lyft(0), 'ben-4': -lyft(0), 'ben-2': -lyft(1), 'ben-3': -lyft(1)}
        st['gung'] = -6 * abs(np.sin(np.pi * f)) * ga; st['huvud'] = -2.5 * np.sin(np.pi * f) * ga
        # äta: huvudet sänks, lutar 6°, munnen tuggar
        st['ned'] = 46 * ata; st['huvud'] += 6 * ata + st['luta']; st['mun'] = 7 * max(0, np.sin(t * 2 * np.pi * 1.6)) * fonster(t, 7.9, 11.0)
        # hopp: squash, upp, landning
        u = (t - 11.6) / 0.9
        st['hopp'] = -70 * np.sin(np.pi * u) if 0 < u < 1 else 0
        st['sq'] = (0.06 * fonster(t, 11.4, 11.7, 0.12) + 0.05 * fonster(t, 12.5, 12.8, 0.12)) * hopp
        st['gl'] = hopp
        return st

    def rita(s, t):
        st = s.lage(t); ut = Image.new('RGBA', (1024, 1024)); hvp = s.vp['huvud']
        for k in s.R['lager']:
            im = s.B[k]
            if k.startswith('ben') and st['ben'][k]: im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, -st['ben'][k]), resample=Image.BICUBIC)
            if k == 'svans': im = im.rotate(st['svans'], center=tuple(s.vp['svans']), resample=Image.BICUBIC)
            if k == 'body': im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, -st['gung'] * 0.5), resample=Image.BICUBIC)
            if k.startswith('ora') or k == 'huvud':
                if k.startswith('ora'): im = im.rotate(st[k], center=tuple(s.vp[k]), resample=Image.BICUBIC)
                im = im.rotate(-st['huvud'], center=tuple(hvp), resample=Image.BICUBIC, translate=(0, st['ned'] - st['gung'] * 0.5))
            if s.R.get('skugga') and k != s.R['lager'][0]:   # mjuk skugga från delen på det som redan ligger bakom (lejonet 21/12)
                sk = s.R['skugga']; a = im.getchannel('A').filter(ImageFilter.GaussianBlur(sk[0])).transform(im.size, Image.AFFINE, (1, 0, -sk[1], 0, 1, -sk[2]))
                a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * sk[3])
                sh = Image.new('RGBA', im.size, (70, 40, 15, 0)); sh.putalpha(a); ut.alpha_composite(sh)
            ut.alpha_composite(im)
            if k == 'huvud': lag = Image.new('RGBA', (1024, 1024)); s.ansikte(lag, st, hvp); ut.alpha_composite(lag)
        # andas, squash och hopp: hela figuren skalas kring fötterna
        sy = 1 + st['andas'] - st['sq']; sx = 1 + st['sq'] * 0.6
        w, h = round(1024 * sx), round(1024 * sy); im = ut.resize((w, h), Image.BICUBIC)
        out = Image.new('RGBA', (1024, 1024)); out.paste(im, (round(512 - w / 2), round(960 - 960 * sy + st['hopp'])), im)
        return out

    def ansikte(s, ut, st, hvp):
        d = ImageDraw.Draw(ut, 'RGBA'); g = np.radians(st['huvud']); ned = st['ned'] - st['gung'] * 0.5
        bx = st.get('blick', 0) * 1024 * 0.25
        def tr(x, y):
            dx, dy = x + bx - hvp[0], y - hvp[1]
            return hvp[0] + dx * np.cos(g) - dy * np.sin(g), hvp[1] + dx * np.sin(g) + dy * np.cos(g) + ned
        kf = hex_(s.R['kind_farg'])
        for x, y, r in s.R['kinder']:
            x, y = tr(x, y)
            k_ = Image.new('RGBA', (1024, 1024), (*kf, 0)); ImageDraw.Draw(k_).ellipse([x - r * 0.8, y - r * 0.62, x + r * 0.8, y + r * 0.62], fill=(*kf, 170))
            ut.alpha_composite(k_.filter(ImageFilter.GaussianBlur(r * 0.3)))
        for x, y, r in s.R['oga']:
            x, y = tr(x, y); ry = max(1.5, r * 1.12 * st['bl'])
            d.ellipse([x - r, y - ry, x + r, y + ry], fill=(43, 37, 35))
            if st['bl'] > 0.5: d.ellipse([x - r * 0.67, y - r * 0.72, x - r * 0.03, y - r * 0.08], fill=(255, 255, 255, 215))
        mx, my, w = s.R['mun']; o = st['mun']; le = 6 + st['gl'] * 8
        a, b, c = tr(mx - w / 2, my - 3), tr(mx, my + le + o * 1.6), tr(mx + w / 2, my - 3)
        kur = [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]) for u in np.linspace(0, 1, 20)]
        if o > 1: d.polygon(kur, fill=(90, 46, 20))
        d.line(kur, fill=(90, 46, 20), width=5, joint='curve')


djur = [Djur(sys.argv[1], sys.argv[2], 0)] + ([] if ETT else [Djur(sys.argv[3], sys.argv[4], 0.15)])
W, H = 640 * len(djur), 640
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', str(UT)], stdin=subprocess.PIPE)
bg = Image.new('RGB', (W, H), (205, 232, 168)); ImageDraw.Draw(bg).rectangle([0, 600, W, H], fill=(186, 214, 150))
for i in range(int(T * FPS)):
    t = i / FPS; f = bg.copy()
    for j, dj in enumerate(djur):
        im = dj.rita(t).resize((640, 640), Image.LANCZOS); f.paste(im, (j * 640, -10), im)
    ff.stdin.write(f.tobytes())
ff.stdin.close(); ff.wait(); print(UT)
