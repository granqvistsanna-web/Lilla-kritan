#!/usr/bin/env python3
"""Djuren mot en bakgrund i bussfönstret: python3 avsnitt/119-bussen-till-sydpolen/original/fonsterprov.py ut.jpg A.jpeg [B.jpeg …]   (en spalt per bakgrund)"""
import sys, subprocess, io
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; ROT = HAR.parents[1]; sys.path.insert(0, str(HAR)); import rigg
KR = ROT / 'produktion/kritans-resa'
fr = Image.open(KR / 'stopp/media/buss-fonster-ny.png').convert('RGBA')
n = np.asarray(Image.open(io.BytesIO(subprocess.run(['ffmpeg', '-v', 'error', '-ss', '1', '-i', str(KR / 'nalle-flow/klipp/andas.mp4'), '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True, check=True).stdout)).convert('RGB')).astype(float)
al = 1 - np.clip((n[..., 1] - np.maximum(n[..., 0], n[..., 2]) - 25) / 45, 0, 1); n[..., 1] = np.minimum(n[..., 1], np.maximum(n[..., 0], n[..., 2]))
NALLE = Image.fromarray(np.dstack([n, al * 255]).astype(np.uint8)).resize((1600, 900), Image.LANCZOS); d = ImageDraw.Draw(NALLE)
for x in (678, 892): d.ellipse([x - 15, 268, x + 15, 304], fill='#2b2523'); d.ellipse([x - 9, 273, x, 283], fill='white')
D = {k: rigg.docka(k) for k in rigg.DJUR}


def djur(f, namn, st, hojd, x, fot, klipp=None):
    im = D[namn].rita(st); b = im.getbbox(); s = hojd / (b[3] - b[1]); im = im.crop(b).resize((round((b[2] - b[0]) * s), round(hojd)), Image.LANCZOS)
    lag = Image.new('RGBA', f.size); lag.paste(im, (round(x - im.width / 2), round(fot - hojd)))
    if klipp: lag.paste((0, 0, 0, 0), (0, klipp, *f.size))
    else:
        sk = Image.new('RGBA', f.size); ImageDraw.Draw(sk).ellipse([x - im.width * .36, fot - 16, x + im.width * .36, fot + 8], fill=(60, 90, 130, 46)); f.alpha_composite(sk)
    f.alpha_composite(lag)


def ram(f):
    f.alpha_composite(fr); c = NALLE.crop((410, 0, 1180, 780)); f.paste(c, (0, 300), c); return f.convert('RGB')


UT = {'visa': ['vinge-ut', 'vinge-ut-bort'], 'dolj': ['vinge'], 'vinge-ut': 36, 'vinge-ut-bort': 52, 'huvud': -5}
def ruta(bg, nr):
    f = bg.resize((1920, 1080), Image.LANCZOS).convert('RGBA')
    if nr == 0: djur(f, 'albatross', UT, 600, 1080, 860)
    if nr == 1: djur(f, 'sjoelefant', {}, 420, 1260, 880)
    if nr == 2: djur(f, 'albatross', {}, 330, 960, 850); djur(f, 'pingvin', {}, 330, 1330, 880); djur(f, 'pingvin', {}, 200, 1590, 850)
    return ram(f)


if __name__ == '__main__':
    ut, *bgs = sys.argv[1:]; B, H = 1200, 675; W = Image.new('RGB', (len(bgs) * (B + 20) - 20, 3 * (H + 20) - 20), 'white'); typ = ImageFont.truetype(str(KR / 'nalle-flow/intro/media/Fredoka-Bold.ttf'), 60)
    for i, p in enumerate(bgs):
        for nr in range(3): W.paste(ruta(Image.open(p).convert('RGB'), nr).resize((B, H), Image.LANCZOS), (i * (B + 20), nr * (H + 20)))
        if len(bgs) > 1: ImageDraw.Draw(W).text((i * (B + 20) + 90, 80), 'ABCD'[i], fill='#4a3428', font=typ)
    W.save(ut, quality=88)
