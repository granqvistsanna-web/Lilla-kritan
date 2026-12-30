#!/usr/bin/env python3
"""Riggtest (138): dockorna i filmens rörelser. python3 dockor/prov-poser.py -> dockor/poser.jpg och dockor/riggtest.mp4 (6 s, 12 bilder/s)
Koalan kramar stammen, tuggar och somnar. Näbbdjuret går och vickar näbben. Kängurun hoppar, sedan tittar ungen upp. Kängurun lutar framåt med hela kroppen i hoppet."""
import json, math, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw
import bygg as B
H = Path(__file__).resolve().parent; L = H.parent / 'lager'; DL = B.T.DL; N = 1024; mjuk = lambda t: (lambda x: x * x * (3 - 2 * x))(min(max(t, 0), 1)); FPS, T = 12, 6
def lagren(n, st, val, dy=None, klipp=None):
    """dockans utvalda delar: siluetterna först, sedan bitarna. dy = {del: förflyttning i y}"""
    s = DL.Docka(H / n, n); D = s.R['delar']; ut = Image.new('RGBA', (N, N))
    for kant in ('kant-', ''):
        for k in val:
            im = Image.open(H / n / f'cut/{n}-{kant}{k}.png').convert('RGBA')
            for f in (k, s.R['kopplad'].get(k)):
                if f and st.get(f): im = im.rotate(st[f], center=D[f]['vridpunkt'], resample=Image.BICUBIC)
            if dy and dy.get(k): im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, -dy[k]), resample=Image.BICUBIC)
            if klipp and k in dy: v = im.getchannel('A'); v.paste(0, (0, round(klipp), N, N)); im.putalpha(v)          # ungen syns bara ovanför pungens kant
            ut.alpha_composite(im)
            if not kant and k == s.R['ansikte_pa']: ut = ansikte(s, ut, st)
    return ut
def ansikte(s, ut, st):
    lag = Image.new('RGBA', ut.size); r = s.ansikte(lag, st); lag = r if r is not None else lag; k = s.R['ansikte_pa']
    if st.get(k): lag = lag.rotate(st[k], center=s.R['delar'][k]['vridpunkt'], resample=Image.BICUBIC)
    ut.alpha_composite(lag); return ut
def koala(t):
    sov = mjuk((t - 3) / 1.2); st = {'huvud': 1.5 * math.sin(t * 5) * (1 - sov) + 7 * sov, 'arm': 2 * sov, 'bl': 0 if sov > .5 else 1}; p = json.loads((H / 'koala/punkter.json').read_text()); b = p['stam_h'][0] - p['stam_v'][0]; S = lagren('koala', st, ['arm-bort', 'ben-bort']); stam = Image.open(L / 'stam.png').convert('RGBA').resize((round(b), N)); S.alpha_composite(stam, (round(p['stam_v'][0]), 0)); S.alpha_composite(lagren('koala', st, ['ora-bort', 'kropp', 'ben', 'huvud', 'arm'])); return S
def nabbdjur(t):
    g = 11 * math.sin(t * 2 * math.pi) * (1 - mjuk((t - 3) / .5)); v = mjuk((t - 3.4) / .3); st = {'ben-fram': g, 'ben-bak': -g, 'ben-fram-bort': -g, 'ben-bak-bort': g, 'svans': 5 * math.sin(t * 3), 'huvud': 6 * math.sin((t - 3.4) * 6) * v, 'bl': 0 if 2.4 < t < 2.55 else 1}; return lagren('nabbdjur', st, json.loads((H / 'nabbdjur/nabbdjur-rigg.json').read_text())['lager'])
def kanguru(t):
    f = t % 1; i = t < 3; h = math.sin(math.pi * min(f / .6, 1)) if i else 0; upp = mjuk((t - 3.6) / .8); st = {'ben': 26 * h, 'ben-bort': 26 * h, 'svans': -9 * h, 'arm': -8 * h, 'huvud': 4 * h}
    p = json.loads((H / 'kanguru/punkter.json').read_text()); S = lagren('kanguru', st, json.loads((H / 'kanguru/kanguru-rigg.json').read_text())['lager'], {'unge': 170 * (1 - upp)}, p['pungkant'][1])
    if upp > .75: x, y = p['ungoga']; y += 170 * (1 - upp); d = ImageDraw.Draw(S); d.ellipse([x - 8, y - 9, x + 8, y + 9], fill='#2B2523'); d.ellipse([x - 5, y - 6, x, y - 1], fill='white')
    ut = Image.new('RGBA', (1180, 1180)); ut.paste(S, (78, 150)); return ut.rotate(8 * h, center=(498, 850), translate=(0, -round(95 * h)), resample=Image.BICUBIC)
def bild(t):
    U = Image.new('RGB', (1920, 640), '#cfe3ea')
    for i, f in enumerate((koala, nabbdjur, kanguru)): b = f(t).resize((620, 620), Image.LANCZOS); U.paste(b, (10 + 640 * i, 10), b)
    return U
def ram(i): return bild(i / FPS).tobytes()
if __name__ == '__main__':
    tider = (.3, 1.25, 2.3, 4.0, 5.5) if 'snabb' not in sys.argv else (1.25, 5.5); A = Image.new('RGB', (1920, 640 * len(tider)))
    with ProcessPoolExecutor(5) as P:
        for i, b in enumerate(P.map(bild, tider)): A.paste(b, (0, 640 * i))
        A.save(H / 'poser.jpg', quality=90)
        if 'snabb' not in sys.argv:
            f = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x640', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', str(H / 'riggtest.mp4')], stdin=subprocess.PIPE)
            for b in P.map(ram, range(FPS * T)): f.stdin.write(b)
            f.stdin.close(); f.wait()
