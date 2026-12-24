#!/usr/bin/env python3
"""Skogens bakgrund (111): python3 bakgrund.py  ->  skogen.jpg (ur original/scene-01-v2.jpeg). Samma idé som 110.
Fönstret lägger bilden spegelvänd bredvid sig själv: åsarna trycks ner och ligger plant vid kanterna, och ljuset jämnas i sidled, så att skarven inte syns. Vid horisonten står skog i tre bleka rader."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d
M = Path(__file__).resolve().parent
J = np.asarray(Image.open(M / 'original/scene-01-v2.jpeg').convert('RGB').resize((1640, 923), Image.LANCZOS)).astype(float); H, W = J.shape[:2]
y, x = np.mgrid[:H, :W]; mjuk = lambda a: np.clip(a, 0, 1) ** 2 * (3 - 2 * np.clip(a, 0, 1))
G = gaussian_filter(J, (2, 6, 0))
VL = int(np.median([540 + np.argmax(-np.diff(G[540:620, i, 2])) for i in range(0, W, 10)])); print('markens kant', VL)          # blått försvinner där marken börjar
# åsarna (från rad 430) trycks ihop lika mycket i hela bilden och dras ut i sidled där så att de ligger plant i skarven
kn = np.minimum(np.arange(W), W - 1 - np.arange(W)).astype(float); TOPP = 430; ny = np.full(W, VL - (VL - TOPP) * .5)
R = 260; ut_ = np.where(kn < R, kn * kn / (2 * R) + R / 2, kn); xk = np.where(np.arange(W) < W / 2, ut_, W - 1 - ut_)          # lutning 0 vid kanten
K = J.copy(); fr = np.arange(H, dtype=float)
for i in range(W):
    a = int(xk[i]); b = min(a + 1, W - 1); kol = J[:, a] * (1 - xk[i] % 1) + J[:, b] * (xk[i] % 1)
    q = np.interp(fr, [0, ny[i], VL, H - 1], [0, TOPP, VL, H - 1])
    for c in range(3): K[:, i, c] = np.where(fr < VL + 1, np.interp(q, fr, kol[:, c]), J[:, i, c])
def jamna(K, mask, kant):
    """samma ljus i varje kolumn, tom yta vid kanterna"""
    v = mask > .5; rad = np.array([np.median(K[r][v[r]], 0) if v[r].sum() > 80 else [np.nan] * 3 for r in range(H)]); ok = ~np.isnan(rad[:, 0])
    rad = np.stack([np.interp(np.arange(H), np.nonzero(ok)[0], rad[ok, c]) for c in range(3)], 1); rad = gaussian_filter1d(rad, 5, axis=0, mode='nearest')
    g = lambda a: gaussian_filter1d(a, 110, axis=1, mode='nearest'); lj = (g(K * v[..., None]) + .02 * rad[:, None]) / (g(v.astype(float)) + .02)[..., None]
    fin = np.clip(K - gaussian_filter(K, (6, 6, 0)), -9, 9); u = mjuk((np.minimum(x, W - 1 - x) - 20) / kant)[..., None]
    return (rad[:, None] + fin) * (1 - u) + (K - lj + rad[:, None]) * u
mark = mjuk((y - VL + 1.5) / 3); as_ = mjuk((y - ny[None] + 30) / 45) * (1 - mark); luft = 1 - mark - as_
moln = mjuk((K.min(2) - gaussian_filter1d(np.median(K, 1), 8, axis=0, mode='nearest').min(1)[:, None] - 18) / 30) * (y < 300) * mjuk((np.minimum(x, W - 1 - x) - 40) / 120)
S = jamna(K, luft * (moln < .05), 260); S = S * (1 - moln[..., None]) + K * moln[..., None]
ut = S * luft[..., None] + K * as_[..., None] + jamna(K, mark, 220) * [.93, 1.03, .98] * mark[..., None]
# skogen vid horisonten (Sanna 24/12: "add more forest bg in horisont"): tre rader av våra egna granar och björkar, blekare ju längre bort.
# Ett träd står mitt på varje kant, så att det blir ett helt träd när plattan speglas. Kör klipp.py först (gran, gran-liten, bjork).
bild = Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)).convert('RGBA'); slump = np.random.default_rng(11)
TRAD = {k: Image.open(M / f'{k}.png') for k in ('gran', 'gran-liten', 'bjork')}
def rad(fot, hojder, avstand, ton, mix, bjork):
    """en rad träd: fot (px), höjd från–till, avstånd, tonen de dras mot och hur mycket"""
    n = round(W / avstand)
    for i in list(range(0, n + 1, 2)) + list(range(1, n, 2)):
        kant_ = i in (0, n); xx = i * W / n + (0 if kant_ else slump.uniform(-.28, .28) * avstand); h = slump.uniform(*hojder)
        t = TRAD['gran' if kant_ else slump.choice(['gran', 'gran-liten', 'bjork'], p=[.62 - bjork / 2, .38 - bjork / 2, bjork])]
        t = t.resize((round(t.width * h / t.height * slump.uniform(1, 1.12)), round(h)), Image.LANCZOS)
        if kant_: b = t.width // 2 * 2; t = t.resize((b, t.height)); v = t.crop((0, 0, b // 2, t.height)); t.paste(v.transpose(0), (b // 2, 0))          # symmetriskt vid skarven
        a = np.asarray(t).astype(float); lj = a[..., :3].mean(2, keepdims=True); a[..., :3] = (a[..., :3] * .6 + lj * .4) * (1 - mix) + np.array(ton) * mix
        lag = Image.new('RGBA', bild.size); lag.paste(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), (round(xx - t.width / 2), round(fot + slump.uniform(-2, 3) * (not kant_) - t.height))); bild.alpha_composite(lag)
rad(VL + 2, (62, 92), 38, (164, 203, 194), .84, 0)
rad(VL + 6, (74, 122), 62, (128, 176, 142), .68, .12)
rad(VL + 13, (70, 150), 118, (98, 152, 100), .45, .22)
bild.convert('RGB').save(M / 'skogen.jpg', quality=95)
