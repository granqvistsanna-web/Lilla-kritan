#!/usr/bin/env python3
"""Hjältebilden till A-mixen: älgen (filmen ABC väska A) och apan med apelsinen (Kritans ABC A) på en varm gul vägg.
Båda är färdiga bilder, inget genereras. Kör: HUVUD=<huvudmappen> uv run --with pillow --with numpy --with scipy hjalte.py"""
import os, subprocess, pathlib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
HAR = pathlib.Path(__file__).resolve().parent
Y = pathlib.Path(os.environ.get('HUVUD', HAR.parents[4])) / 'produktion/youtube/alfabet'
ALG_T, ALG = 124.0, dict(skala=.77, x=1062, y=134)      # tid i filmen, skala från 1920, figurens mitt och överkant i 1280×720
APA = dict(skala=.68, x=722, y=308)

def klipp(im, tal, *rutor):
    """Ytan som hänger ihop med kanten och har bakgrundens färg blir genomskinlig. Bara den största figuren behålls."""
    a = np.asarray(im.convert('RGB')).astype(float)
    bak = np.stack([nd.median_filter(a[..., k], 5) for k in range(3)], -1)
    lik = np.any([np.abs(bak - np.median(bak[r], axis=(0, 1))).max(-1) < tal for r in rutor], axis=0)
    lab, _ = nd.label(lik)
    kant = set(lab[0]) | set(lab[:, 0]) | set(lab[:, -1]) | set(lab[-1])
    fig = ~np.isin(lab, [k for k in kant if k])
    lab, n = nd.label(nd.binary_opening(fig, iterations=3))
    fig = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(fig, lab, range(1, n + 1))))
    alfa = Image.fromarray((nd.binary_erosion(fig, iterations=1, border_value=1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1))
    ut = im.convert('RGBA'); ut.putalpha(alfa)
    return ut.crop(alfa.getbbox())

def lagg(bild, fig, skala, x, y):
    fig = fig.resize((round(fig.width * skala), round(fig.height * skala)), Image.LANCZOS)
    sk = Image.new('RGBA', bild.size); m = Image.new('L', bild.size)
    m.paste(fig.getchannel('A'), (round(x - fig.width / 2) + 5, y + 9))
    sk.paste((90, 55, 20, 255), (0, 0), m.filter(ImageFilter.GaussianBlur(9)).point(lambda v: v * .3))
    bild.alpha_composite(sk)
    lager = Image.new('RGBA', bild.size); lager.paste(fig, (round(x - fig.width / 2), y)); bild.alpha_composite(lager)

if __name__ == '__main__':
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ALG_T), '-i', Y / 'abc-vaska/a/film/abc-vaska-a-klar.mp4', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    ram = Image.frombytes('RGB', (1920, 1080), r)
    alg = klipp(ram.crop((340, 0, 1130, 776)), 26, np.s_[300:600, 720:785])   # från 340: väskan bort, till 776: golvet, benen och madrassen bort
    apa = klipp(Image.open(Y / 'abc-a-recept-3/thumbnail/flow/miniatyr-utan-text.png'), 34, np.s_[100:600, 50:400])
    vagg = Image.open(Y / 'abc-a-recept-3/thumbnail/flow/miniatyr-utan-text-en.png').convert('RGBA').crop((0, 0, 540, 720))
    bild = Image.new('RGBA', (1280, 720))
    bild.paste(vagg.resize((1280, 720), Image.LANCZOS))
    print('älg', alg.size, 'apa', apa.size)
    lagg(bild, alg, **ALG); lagg(bild, apa, **APA)
    bild.convert('RGB').save(HAR / 'miniatyr-utan-text.png')
