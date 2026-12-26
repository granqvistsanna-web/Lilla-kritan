#!/usr/bin/env python3
"""Kritsiluett: en sak eller ett djur som en enfärgad kritteckning, där barnet gissar på formen (skill: kritsiluett).

Sakens egen färg som en enda krita, med bildens ljusa och mörka partier som svag skuggning (fläckar, man, öron, vinge), sneda kritdrag,
papperskorn och en tät, lite ojämn kontur. Vald av Sanna 2026-12-22 bland sex varianter. MÅTTEN HÄR ÄR LÅSTA: ändra dem inte per
film, då ser siluetterna olika ut. Enda valet per sak är färgen (FARG, annars räknas den ur bilden).

  python3 verktyg/kritsiluett.py in.png ut.png [--farg A8683E] [--kant 12]

in.png: transparent botten, ingen suddig skugga. --kant: så många px vit klistermärkeskant som skalas bort först.
ut.png: samma duk och samma plats, så att den ligger exakt på färgbilden.
"""
import argparse, colorsys, sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
from scipy import ndimage as nd

# en mjuk kritton per sak, aldrig svart (Sanna: "black is a bit harsh"). Vita saker får en dämpad blå, annars syns de inte på papperet.
FARG = dict(ko='6B7FA3', gris='D9808F', far='8E8377', hast='A8683E', hona='B5523B', anka='D9A02E', katt='D98A3D', hund='B98A5A', groda='5E9E4E',
            mus='7F8796', bi='C9932B', uggla='8A6242', traktor='4E9A52', bil='CC4B3E', buss='4A7FB8', tag='3F7A5C', bat='C4574A', flygplan='6F8FB5', cykel='C9564B',
            orm='6E9E4A', flodhast='8F7396', valross='9C6248', helikopter='D3A02F', brandbil='C7402F', raket='8690A3', grashoppa='6FA83F')
SKUGGA = 0.16  # hur mycket detaljerna syns: svagt, så att det varken är för lätt eller för svårt att gissa (Sanna: "egen färg svag skuggning")

def kritsiluett(al, rgb, farg, skugga=SKUGGA, fro=3):
    """siluetten som en krita ritat den: tät kontur, sneda kritdrag, papperskorn och lite ojämn kant (Sanna 2026-12-22)"""
    H, W = al.shape; g = np.random.default_rng(fro); n = int(1.5 * max(H, W))
    norm = lambda x: (x - x.mean()) / x.std()
    vrid = lambda x: nd.rotate(x, 38, reshape=False, order=1, mode='wrap')[(n - H) // 2:(n - H) // 2 + H, (n - W) // 2:(n - W) // 2 + W]
    drag = norm(vrid(nd.gaussian_filter(g.normal(size=(n, n)), (3.2, 70), mode='wrap')))      # breda kritdrag
    fina = norm(vrid(nd.gaussian_filter(g.normal(size=(n, n)), (1.1, 28), mode='wrap')))      # tunna repor
    korn = norm(nd.gaussian_filter(g.normal(size=(H, W)), 1.1)); vag = norm(nd.gaussian_filter(g.normal(size=(H, W)), 7))
    djup = nd.distance_transform_edt(al > .5) - nd.distance_transform_edt(al <= .5) + 1.3 * vag + .9 * korn
    form = np.clip(djup + .5, 0, 1); kontur = np.clip(1 - (djup - 9) / 5, 0, 1)                # konturen är tätare än fyllningen
    tack = 1.75 + .5 * drag + .42 * fina + .62 * korn + 1.5 * kontur
    A = form * np.clip(tack / .9, .12, 1)
    L = cv2.GaussianBlur(rgb.astype(np.float32).mean(-1), (0, 0), 2.2); lo, hi = np.percentile(L[al > .5], [3, 97])
    ton = np.clip((L - lo) / max(hi - lo, 40), 0, 1) - .62                                      # bildens ljusa och mörka partier
    ton = np.where(ton < 0, ton * 1.15, ton * .75) * skugga - .16 * kontur * (ton > -.3) + np.clip(.035 * drag + .025 * fina, -.07, .1)
    c = np.array([int(farg[i:i + 2], 16) for i in (0, 2, 4)], float)
    f = np.where(ton[..., None] < 0, c * (1 + 1.25 * ton[..., None]), c + (255 - c) * ton[..., None] * .9)
    return np.dstack([f, A * 255]).clip(0, 255).astype(np.uint8)

def farg_for(namn, rgb, al):
    """färgen ur FARG, annars sakens vanligaste färg gjord till en mellanmörk kritton"""
    if namn in FARG: return FARG[namn]
    p = rgb[al > .5].astype(np.uint8); k = (p // 32) @ np.array([64, 8, 1]); c = np.median(p[k == np.bincount(k).argmax()], 0) / 255
    h, l, s = colorsys.rgb_to_hls(*c)
    if s < .18 or l > .93: return FARG['ko'] if l > .8 else FARG['mus']
    return ''.join(f'{round(v * 255):02X}' for v in colorsys.hls_to_rgb(h, min(max(l, .4), .58), min(s, .62)))

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('fil'); p.add_argument('ut'); p.add_argument('--farg'); p.add_argument('--kant', type=float, default=0)
    o = p.parse_args(); a = np.asarray(Image.open(o.fil).convert('RGBA')).astype(np.float32); al = a[..., 3] / 255
    if al.min() > .5: sys.exit('Bilden har ingen transparent botten: frilägg den först.')
    if o.kant: al = np.clip(nd.distance_transform_edt(al > .5) - o.kant + .5, 0, 1)
    farg = (o.farg or farg_for(Path(o.fil).stem, a[..., :3], al)).lstrip('#')
    # kritdragen är mätta för en sak på ca 750 px: större och mindre bilder ritas i den storleken och skalas tillbaka
    ys, xs = np.nonzero(al > .5); q = 750 / ((np.ptp(xs) + np.ptp(ys)) / 2); q = 1 if .8 < q < 1.25 else q; H, W = al.shape; st = (round(W * q), round(H * q))
    if q != 1: a, al = cv2.resize(a, st, interpolation=cv2.INTER_AREA if q < 1 else cv2.INTER_CUBIC), cv2.resize(al.astype(np.float32), st)
    ut = Image.fromarray(kritsiluett(al, a[..., :3], farg)); (ut if q == 1 else ut.resize((W, H), Image.LANCZOS)).save(o.ut, optimize=True); print(f'{o.ut}: färg #{farg}')
