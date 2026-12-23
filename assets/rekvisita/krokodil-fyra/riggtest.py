#!/usr/bin/env python3
"""Krokodilens riggtest: det den gör i 110 (stock i vattnet, blinkar, går upp, lägger sig, blundar, blinkar hej då).
  python3 assets/rekvisita/krokodil-fyra/riggtest.py ut.mp4      (STILL=ark.jpg ger bara ett kontaktark)"""
import os, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
H_ = Path(__file__).resolve().parent; sys.path.insert(0, str(H_.parents[2] / 'verktyg'))
from djur_rund_riggtest import Djur, mjuk, fonster
FPS, T, W, H, TOPP = 25, 13, 1280, 640, 160
YTA, KANT = 455, 690                    # vattenytan, strandkanten
ram = lambda t, a, b: mjuk((t - a) / (b - a))
VIK = {'ben-1': -55, 'ben-2': -58, 'ben-3': -72, 'ben-4': -72}   # benen viks framåt när den ligger


class Krokodil(Djur):
    def lage(s, t):
        ga = fonster(t, 3.6, 7.6, 0.4); ligg = ram(t, 7.8, 9.0); f = (t - 3.6) * 1.6
        lyft = lambda p: 16 * max(0, np.sin(np.pi * (f + p))) * ga
        sving = lambda p: 11 * np.cos(np.pi * (f + p)) * ga
        fas = {'ben-1': 0, 'ben-4': 0, 'ben-2': 1, 'ben-3': 1}
        st = {'andas': 0.008 * np.sin(t * 2 * np.pi / 3), 'sq': 0, 'hopp': 0, 'gl': 0, 'mun': 0, 'blick': 0,
              'gung': -4 * abs(np.sin(np.pi * f)) * ga, 'ner': 58 * ligg, 'ned': 58 * ligg + 42 * ligg, 'huvud': -1.5 * np.sin(np.pi * f) * ga - 5 * fonster(t, 2.3, 3.8) - 3 * ligg,
              'ben': {k: -lyft(p) for k, p in fas.items()}, 'vrid': {k: sving(p) + VIK[k] * ligg for k, p in fas.items()}}
        # stocken: ögat är stängt till 1,2 s. Blinkar 1,9. Blundar 9,4–11,4 och blinkar hej då 12,2
        st['bl'] = ram(t, 1.2, 1.4) * (1 - fonster(t, 1.9, 2.15, 0.1)) * (1 - ram(t, 9.4, 9.9) + ram(t, 11.4, 11.7)) * (1 - fonster(t, 12.2, 12.45, 0.1))
        s.x = 745 - 715 * mjuk((t - 3.6) / 4.0); s.y = 40 * (1 - ram(t, 2.4, 3.2) * 0.35) * (1 - ram(t, 4.0, 6.4)); return st

    def rita(s, t):
        st = s.lage(t); s.lage_, ut = st, Image.new('RGBA', (1024, 1024)); hvp = s.vp['huvud']; B, vp = s.B, s.vp
        # benen vrids och flyttas med kroppen före lagren, resten gör Djur.rita
        s.B = dict(B)
        for k in st['vrid']:
            s.B[k] = B[k].rotate(st['vrid'][k], center=tuple(vp[k]), resample=Image.BICUBIC, translate=(0, round(st['ner'])))
        s.B['body'] = B['body'].transform((1024, 1024), Image.AFFINE, (1, 0, 0, 0, 1, -st['ner']), resample=Image.BICUBIC)
        org = s.lage; s.lage = lambda _: st
        try: return super().rita(t)
        finally: s.B, s.lage = B, org

    def ansikte(s, ut, st, hvp):
        if st['bl'] > 0.12: return super().ansikte(ut, st, hvp)
        oga = s.R['oga']; s.R['oga'] = []; super().ansikte(ut, st, hvp); s.R['oga'] = oga   # blundar: en mjuk båge
        g = np.radians(st['huvud']); d = ImageDraw.Draw(ut)
        for x, y, r in oga:
            p = []
            for u in np.linspace(-1, 1, 16):
                dx, dy = x + u * r * 1.35 - hvp[0], y + r * 0.55 * (1 - u * u) - hvp[1]
                p.append((hvp[0] + dx * np.cos(g) - dy * np.sin(g), hvp[1] + dx * np.sin(g) + dy * np.cos(g) + st['ned'] - st['gung'] * 0.5))
            d.line(p, fill=(43, 37, 35), width=5, joint='curve')


kr = Krokodil(H_, 'krokodil', 0)
bg = Image.new('RGB', (W, H), (250, 226, 150)); d = ImageDraw.Draw(bg); d.rectangle([0, 430, W, H], fill=(236, 205, 138)); d.polygon([(KANT + 50, YTA - 14), (W, YTA - 14), (W, H), (KANT - 50, H)], fill=(150, 168, 128))
vat = Image.new('RGBA', (W, H)); ImageDraw.Draw(vat).polygon([(KANT + 58, YTA), (W, YTA), (W, H), (KANT - 30, H)], fill=(132, 156, 118, 255))


def bild(t):
    f = bg.copy(); im = kr.rita(t).resize((640, 640), Image.LANCZOS); f.paste(im, (round(kr.x), round(kr.y)), im); f.paste(vat, (0, 0), vat); return f.crop((0, TOPP, W, H))


def rutor(i): return bild(i / FPS).tobytes()


if __name__ != '__main__': pass
elif os.environ.get('STILL'):
    ts = [0.5, 1.6, 3.2, 4.6, 5.4, 6.2, 7.0, 8.4, 10.5]; ark = Image.new('RGB', (1920, 720))
    for i, t in enumerate(ts): ark.paste(bild(t).resize((640, 240)), (i % 3 * 640, i // 3 * 240))
    ark.save(os.environ['STILL'], quality=90)
else:
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H - TOPP}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', sys.argv[1]], stdin=subprocess.PIPE)
    from multiprocessing import Pool
    with Pool(4) as p:
        for f in p.imap(rutor, range(T * FPS), 8): ff.stdin.write(f)
    ff.stdin.close(); ff.wait()
