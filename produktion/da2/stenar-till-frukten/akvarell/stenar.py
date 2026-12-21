# Stenarna i akvarell (Sanna 21/12: "try creating watercolor version of bg and assets for this video"): Flow-bilden stenar-flow.jpg
# (Nano Banana 2.1, 0 krediter, flow/stenar-flow-v2.jpg för formerna + palm-flow.jpg för stilen, röd / gul / blå) friläggs som palmen
# i bygg.py (alfa ur avståndet till vitt, färgen räknad tillbaka från papperet), en sten per fil: sten1-rod.png, sten2-gul.png, sten3-bla.png.
# Kritans konturer (verktyg/kontur.py --krymp 14 --mitt) och glansfläckarna som detaljstreck (som flow/glans.py) → stenN-kontur.json.
# Måtten skrivs in under "stenar" i akvarell/matt.json.
#   python3 akvarell/stenar.py   (från scenmappen)
import json, os, subprocess
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(HAR, f)
KONTUR = os.path.join(HAR, '../../../../verktyg/kontur.py')

def klipp(rgb, t0=0.04, t1=0.13):   # samma som bygg.py
    c = rgb.astype(float) / 255.
    d = np.sqrt(((1 - c) ** 2).sum(-1))
    a = np.clip((d - t0) / (t1 - t0), 0, 1)
    fast = ndimage.binary_opening(a > 0.5, iterations=2)
    lab, n = ndimage.label(fast); st = ndimage.sum(fast, lab, range(1, n + 1))
    fast = np.isin(lab, 1 + np.flatnonzero(st > 2000))
    fast = ndimage.binary_fill_holes(fast)                          # glansfläckarna är nästan vita: fyll hela stenen
    nara = ndimage.binary_dilation(fast, iterations=3)
    a = np.where(fast, 1., np.where(nara, a, 0.))
    a = ndimage.gaussian_filter(a, 0.6)
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a]), fast

GLANS = [[(597, 104, 55, 38, 35), (135, 146, 46, 32, -45)],
         [(576, 144, 60, 42, 52), (644, 301, 21, 16, 60)],
         [(579, 165, 78, 50, 62), (145, 668, 84, 45, 60)]]
rgba, mask = klipp(np.asarray(Image.open(P('stenar-flow.jpg')).convert('RGB')))
lab, n = ndimage.label(mask)
delar = sorted(ndimage.find_objects(lab), key=lambda s: (s[0].stop - s[0].start) * (s[1].stop - s[1].start), reverse=True)[:3]
delar = sorted(delar, key=lambda s: s[1].start)   # vänster till höger = låg, mellan, hög
M = json.load(open(P('matt.json'))); M['stenar'] = []
for i, s in enumerate(delar, 1):
    namn = f'sten{i}-{["rod", "gul", "bla"][i - 1]}.png'
    y0, y1, x0, x1 = max(0, s[0].start - 6), s[0].stop + 6, max(0, s[1].start - 6), s[1].stop + 6
    bit = rgba[y0:y1, x0:x1].copy(); egen = ndimage.binary_dilation(lab[y0:y1, x0:x1] == lab[s][lab[s] > 0][0], iterations=4)
    bit[..., 3] *= egen
    # akvarellen blöder lite utanför tuschlinjen (mest i botten): bara det som linjen omsluter, plus linjen själv, blir kvar
    blak = ndimage.binary_closing((bit[..., :3].mean(-1) < 0.5) & (bit[..., 3] > 0.5), iterations=4)
    inne = ndimage.binary_fill_holes(blak)
    bit[..., 3] *= ndimage.gaussian_filter(ndimage.binary_dilation(inne, iterations=2).astype(float), 0.8)
    Image.fromarray((np.clip(bit, 0, 1) * 255).astype(np.uint8)).save(P(namn))
    M['stenar'].append({'fil': namn, 'w': bit.shape[1], 'h': bit.shape[0]})
    k = P(f'sten{i}-kontur.json')
    subprocess.run(['python3', KONTUR, P(namn), k, '--krymp', '14', '--mitt'], check=True, capture_output=True)
    # glansfläckarna: de två stora ljusa ovalerna, mätta för hand i bildens pixlar (mitt x, y, halvaxlar, vinkel i grader, y nedåt).
    # Ljusheten räcker inte: lavyrens ljusa fläckar är lika ljusa som glansen (provat 21/12).
    drag = []
    for cx, cy, ra, rb, ang in GLANS[i - 1]:
        u = np.array([np.cos(np.radians(ang)), np.sin(np.radians(ang))]) * ra
        p0, p1 = (cx - u[0], cy - u[1]), (cx + u[0], cy + u[1])
        drag.append(f'M{p0[0]:.1f} {p0[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p1[0]:.1f} {p1[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p0[0]:.1f} {p0[1]:.1f}')
    K = json.load(open(k)); K['detaljer'] = drag; json.dump(K, open(k, 'w'))
    print(namn, bit.shape[1], bit.shape[0])
json.dump(M, open(P('matt.json'), 'w'), indent=1, ensure_ascii=False)
