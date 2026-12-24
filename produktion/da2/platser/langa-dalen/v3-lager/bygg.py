#!/usr/bin/env python3
"""Lagren till den långa dalen med Dinoland 1:s horisont (Sanna 24/12: "too many levels and miss the old horisont").
himmel.jpg (bara himmel, ur Dinoland 1:s bakgrund), band.png (kullar och träd ovanför horisontlinjen, fyra Flow-bilder i rad, genomskinlig himmel),
band-vind.png (var träden rör sig) och band.json (måtten). Flow-bilderna har filmens färger; sidan lägger på samma filter (&ljus), så det räknas bort här.
Kör: python3 bygg.py"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
P = Path(__file__).parent; KRITIG = P / '../../../stenar-till-frukten/kritig'; las = lambda f: np.asarray(Image.open(f).convert('RGB'), float)
def utan_filter(a):   # baklänges: brightness(1.02), contrast(1.05), saturate(1.08)
    a = (a / 1.02 - 127.5) / 1.05 + 127.5; g = (a * [0.2126, 0.7152, 0.0722]).sum(-1, keepdims=True); return np.clip(g + (a - g) / 1.08, 0, 255)
if __name__ == '__main__':
    # himlen: bakgrundens rader ovanför kullarna och träden, dragna ner till horisonten
    b = Image.open(KRITIG / 'bakgrund.jpg').convert('RGB'); HOR = json.loads((KRITIG / 'matt.json').read_text())['horisont']; TOPP = round(HOR * 0.70)
    him = np.asarray(b.crop((0, 0, b.width, TOPP)).resize((b.width, HOR), Image.LANCZOS), float); u = np.clip((np.linspace(0, 1, HOR) - .35) / .5, 0, 1)[:, None, None]; u = u * u * (3 - 2 * u) * .7
    Image.fromarray((him * (1 - u) + np.array([254, 236, 208]) * u).astype(np.uint8)).save(P / 'himmel.jpg', quality=95)   # krämvit närmast kullarna, som i filmen
    # bandet: ordningen så att lika trädgrupper inte står intill varandra; skarven där kullarna är som lägst nära kanten
    ut = None; TON = 28; FRI = {1: (287, 2838), 3: (60, 2868), 2: (60, 2919), 4: (60, 3011)}   # skarven läggs där bara kullen syns, inte genom ett träd, och där de två kullarna är lika höga
    for k in (1, 3, 2, 4):
        a = las(P / f'../forlaga/band/2k/band-{k}.jpg'); h, w, _ = a.shape
        kol = a[:, w // 2 - 200:w // 2 + 200].mean(1); s = kol[..., 0] - kol[..., 2]   # horisonten: där ängen börjar (rött minus blått hoppar upp)
        y0 = next(y for y in range(int(h * .47), int(h * .56)) if a[y:y + 6, :, 2].mean() < 122 and a[y:y + 6, :, 1].mean() > 165); top = y0 - round(h * .19); c = a[top:y0 - 2]
        himmel = np.median(c[:6], axis=0).mean(0); alfa = np.clip((226 - c[..., 0]) / 34, 0, 1)
        # små kritkorn inne i kullen är inte hål
        ljus = Image.fromarray((alfa * 255).astype(np.uint8)); tat = np.asarray(ljus.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7)), float) / 255
        alfa = np.maximum(alfa, tat); f = np.where(alfa[..., None] > .02, (c - himmel * (1 - alfa[..., None])) / np.maximum(alfa[..., None], .02), c)
        rgba = np.dstack([utan_filter(np.clip(f, 0, 255)), alfa * 255]); hojd = (alfa > .5).sum(0)
        v, e = FRI[k]
        if ut is not None: bak = (ut[..., 3] > 128).sum(0)[-TON:]; v = min(range(60, 330), key=lambda q: np.abs(hojd[q:q + TON] - bak).sum()); print('  skarv, höjdskillnad', round(float(np.abs(hojd[v:v + TON] - bak).mean()), 1))
        print('band', k, 'horisont', round(y0 / h, 4), 'kant', v, e, 'höjd vid kanten', hojd[v], hojd[e]); d = rgba[:, v:e]
        if ut is None: ut = d
        else:
            t = np.linspace(0, 1, TON)[None, :, None]; A, B = ut[:, -TON:], d[:, :TON]; aa = A[..., 3:] * (1 - t) + B[..., 3:] * t
            ut = np.hstack([ut[:, :-TON], np.dstack([(A[..., :3] * A[..., 3:] * (1 - t) + B[..., :3] * B[..., 3:] * t) / np.maximum(aa, 1), aa]), d[:, TON:]])
    m = Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)); m.save(P / 'band.png')
    # vinden: träden (gulgröna och bruna) rör sig, kullarna (blågröna) och foten vid linjen står still
    g = np.clip((ut[..., 1] - ut[..., 2] - 26) / 30, 0, 1) * (ut[..., 3] > 128); y = np.linspace(1, 0, ut.shape[0])[:, None]; g = g * np.clip((y - .22) / .3, 0, 1)
    vi = Image.fromarray((g * 255).astype(np.uint8)).resize((m.width // 4, m.height // 4), Image.BOX).filter(ImageFilter.GaussianBlur(5)); vi.point(lambda q: min(255, int(q * 1.6))).save(P / 'band-vind.png')
    (P / 'band.json').write_text(json.dumps({'w': m.width, 'h': m.height, 'bild': 3168})); print(m.size)
