"""Zebrans streck till ABC Z, spårade ur zebbe-faceless.png (riggens 1024-ruta) -> zebran-streck.json: konturen, ränderna (sicksack inuti varje rand), öronen och mulen.
  python3 produktion/youtube/alfabet/abc-z-recept-3/zebran-streck.py   (från repots rot)"""
import json, subprocess, numpy as np, cv2, os
from PIL import Image
H = os.path.dirname(__file__); F = 'assets/karaktarer/zebran-zebbe/premium/cut-tunn/zebbe-faceless.png'
im = Image.open(F).convert('RGBA'); a = np.array(im).astype(int)
# kroppen är gräddvit och räknas som vitt av kontur-bild.py: formen är alfan, indragen till innanför den vita kanten
alfa = (a[..., 3] > 128).astype('uint8'); alfa = cv2.erode(alfa, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17)))
Image.fromarray(np.dstack([a[..., :3], alfa * 255]).astype('uint8'), 'RGBA').save('/tmp/zebbe-yta.png')
subprocess.run(['python3', 'verktyg/kontur.py', '/tmp/zebbe-yta.png', f'{H}/zebran-kontur.json', '--krymp', '2'], check=True)
mork = ((a[..., :3].max(axis=2) < 110) & (a[..., 3] > 200)).astype('uint8')
mork = cv2.morphologyEx(cv2.morphologyEx(mork, cv2.MORPH_CLOSE, np.ones((9, 9))), cv2.MORPH_OPEN, np.ones((5, 5)))
n, lab, st, ce = cv2.connectedComponentsWithStats(mork); rand = []
for i in range(1, n):
    if st[i, 4] < 700: continue
    p = np.argwhere(lab == i)[:, ::-1].astype(float); m = p.mean(0); u = np.linalg.svd(p - m, full_matrices=False)[2][0]; v = np.array([-u[1], u[0]])
    s, w = (p - m) @ u, (p - m) @ v; pts = []; steg = 15
    for k, x in enumerate(np.arange(s.min() + 5, s.max() - 3, steg)):
        q = w[abs(s - x) < 2.5]
        if len(q): lo, hi = q.min() + 5, q.max() - 5; mm = (lo + hi) / 2; y = (hi if k % 2 else lo) if hi > lo else mm; pts.append(m + x * u + y * v)
    if len(pts) > 1: rand.append((m, st[i, 4], pts))
    print(i, ce[i].round(), st[i, 4])
def ordna(R):   # manen och pannan först, sedan ner längs höger sida och upp längs vänster
    topp = [r for r in R if r[0][1] < 300]; h = [r for r in R if r[0][1] >= 300 and r[0][0] > 512]; v = [r for r in R if r[0][1] >= 300 and r[0][0] <= 512]
    return sorted(topp, key=lambda r: r[0][0]), sorted(h, key=lambda r: r[0][1]) + sorted(v, key=lambda r: -r[0][1])
def bana(R): return ' '.join('M' + ' L'.join(f'{x:.0f} {y:.0f}' for x, y in p) for _, _, p in R)
t, r = ordna(rand); json.dump({'man': bana(t), 'rander': bana(r)}, open(f'{H}/zebran-streck.json', 'w'))
