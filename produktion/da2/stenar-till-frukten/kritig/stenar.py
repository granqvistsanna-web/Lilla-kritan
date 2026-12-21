# Stenarna i krita (Sanna 21/12: "lets try a subtle crayon texture instead of akvarell"), en kopia av akvarell/stenar.py: Flow-bilden
# stenar-flow.jpg (Nano Banana 2.1, 0 krediter, flow/stenar-flow-v2.jpg för formerna + assets/bakgrunder/angen/angen-v4.png för kritan,
# röd / gul / blå) friläggs som palmen i bygg.py, en sten per fil: sten1-rod.png, sten2-gul.png, sten3-bla.png.
# Kritans konturer (verktyg/kontur.py --krymp 14 --mitt) och glansfläckarna som detaljstreck (som flow/glans.py) → stenN-kontur.json.
# Måtten skrivs in under "stenar" i kritig/matt.json.
#   python3 kritig/stenar.py   (från scenmappen)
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
    # kritan: papperets vita prickar i kanten fick alfa 1 och blev en ljus kant; i ett band på 4 px innanför kanten räknas alfa ur
    # pappret i stället (kanten blir lite bruten, som krita), och vita prickar inne i ytan dras 60 % mot omgivningen (subtilare korn)
    inne = ndimage.binary_erosion(fast, iterations=4)
    a = np.where(inne, 1., np.where(nara, a, 0.))
    w = ndimage.uniform_filter(fast.astype(float), 9) + 1e-6          # medel bara över ytan, inte över det vita utanför
    med = np.dstack([ndimage.uniform_filter(c[..., k] * fast, 9) for k in range(3)]) / w[..., None]
    ljus = fast & (c.mean(-1) > med.mean(-1) + np.where(inne, 0.08, 0.03))
    c = np.where(ljus[..., None], c * 0.4 + med * 0.6, c)
    a = ndimage.gaussian_filter(a, 0.6)
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a]), fast

GLANS = [[(618, 117, 65, 40, 40), (143, 142, 50, 35, -30)],   # mätta för hand i stenN-*.png 21/12 (kritans glans är svag, ljusheten räcker inte)
         [(580, 145, 65, 35, 60), (648, 296, 28, 20, 70)],
         [(590, 165, 80, 45, 62), (653, 326, 32, 22, 70)]]
rgba, mask = klipp(np.asarray(Image.open(P('stenar-flow.jpg')).convert('RGB')))
lab, n = ndimage.label(mask)
delar = sorted(ndimage.find_objects(lab), key=lambda s: (s[0].stop - s[0].start) * (s[1].stop - s[1].start), reverse=True)[:3]
delar = sorted(delar, key=lambda s: s[1].start)   # vänster till höger = låg, mellan, hög
M = json.load(open(P('matt.json'))) if os.path.exists(P('matt.json')) else {}; M['stenar'] = []
for i, s in enumerate(delar, 1):
    namn = f'sten{i}-{["rod", "gul", "bla"][i - 1]}.png'
    y0, y1, x0, x1 = max(0, s[0].start - 6), s[0].stop + 6, max(0, s[1].start - 6), s[1].stop + 6
    bit = rgba[y0:y1, x0:x1].copy(); egen = ndimage.binary_dilation(lab[y0:y1, x0:x1] == lab[s][lab[s] > 0][0], iterations=4)
    bit[..., 3] *= egen
    Image.fromarray((np.clip(bit, 0, 1) * 255).astype(np.uint8)).save(P(namn))
    M['stenar'].append({'fil': namn, 'w': bit.shape[1], 'h': bit.shape[0]})
    k = P(f'sten{i}-kontur.json')
    subprocess.run(['python3', KONTUR, P(namn), k, '--krymp', '14', '--mitt'], check=True, capture_output=True)
    # glansfläckarna: de två stora ljusa ovalerna, mätta för hand i bildens pixlar (mitt x, y, halvaxlar, vinkel i grader, y nedåt).
    # Ljusheten räcker inte: glansen i kritan är svag och kornig (provat 21/12).
    drag = []
    for cx, cy, ra, rb, ang in GLANS[i - 1]:
        u = np.array([np.cos(np.radians(ang)), np.sin(np.radians(ang))]) * ra
        p0, p1 = (cx - u[0], cy - u[1]), (cx + u[0], cy + u[1])
        drag.append(f'M{p0[0]:.1f} {p0[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p1[0]:.1f} {p1[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p0[0]:.1f} {p0[1]:.1f}')
    K = json.load(open(k)); K['detaljer'] = drag; json.dump(K, open(k, 'w'))
    print(namn, bit.shape[1], bit.shape[0])
json.dump(M, open(P('matt.json'), 'w'), indent=1, ensure_ascii=False)
