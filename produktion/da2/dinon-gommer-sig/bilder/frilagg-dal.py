#!/usr/bin/env python3
"""Växterna för &dal (Skogsbrynet), omritade i Google Flow i skogsväggens stil: python3 bilder/frilagg-dal.py
Varje bild passas in i den gamla bildens duk (samma pixelmått, fot, topp och bredd), så att gömposerna, konturerna och nerverna i film.js stämmer. Skriver också hur väl siluetterna täcker varandra."""
exec(open(__file__.replace('-dal', '')).read().split('ut = {}')[0].replace('__file__', repr(__file__)))   # fri() och klipp()
def kant(al): ys, xs = np.nonzero(al > 128); return xs.min(), xs.max(), ys.min(), ys.max()
def passa(ny, gammal, k=1.0):   # minsta rutan runt siluetten läggs på den gamla, sedan finjusteras skala och läge mot störst överlapp
    g = cv2.imread(gammal, -1); H, W = g.shape[:2]; ga = g[..., 3]; a, b, c, d = kant(ga); e, f, h, i = kant(ny[..., 3])
    from scipy.optimize import minimize
    q = 4; G = cv2.resize(ga, (W // q, H // q), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; N = cv2.GaussianBlur(ny[..., 3], (0, 0), 2).astype(np.float32) / 255
    M = lambda p, s: np.float32([[p[0] * s, 0, p[2] * s], [0, p[1] * s, p[3] * s]])
    def fel(p): u = cv2.warpAffine(N, M(p, 1 / q), (W // q, H // q), flags=cv2.INTER_AREA); return 1 - np.minimum(u, G).sum() / np.maximum(u, G).sum()
    sx, sy = (b - a) / (f - e), (d - c) / (i - h); p0 = np.array([sx, sy, a - e * sx, c - h * sy]); r = minimize(fel, p0, method='Nelder-Mead', options=dict(initial_simplex=[p0] + [p0 + v for v in np.diag([.02, .02, 12, 12])], maxiter=400, xatol=1e-4))
    f32 = ny.astype(np.float32); f32[..., :3] *= f32[..., 3:] / 255; u = cv2.warpAffine(f32, M(r.x, k), (round(W * k), round(H * k)), flags=cv2.INTER_AREA if r.x[0] * k < 1 else cv2.INTER_CUBIC); al = u[..., 3:]; u[..., :3] = np.where(al > 1, u[..., :3] * 255 / np.maximum(al, 1), 90)
    print(gammal, 'överlapp', round(1 - r.fun, 3), 'skala', r.x[:2].round(3)); return u.clip(0, 255).astype(np.uint8)
def lyft(n, gammal, k=0.6):   # där den nya bilden är mörkare än den gamla (linjen, skuggorna mellan bladen) blandas den gamla in: annars blev jättebusken nästan svart i närbilderna 23.1 och 24.4
    g = cv2.imread(gammal, -1).astype(np.float32); n = n.astype(np.float32); L = lambda a: a[..., :3] @ np.float32([.114, .587, .299]); w = k * np.clip((L(g) - L(n)) / 25, 0, 1) * (g[..., 3] > 200)
    n[..., :3] += (g[..., :3] - n[..., :3]) * w[..., None]; return n.clip(0, 255).astype(np.uint8)
def tona(n, stam=0.0):   # ljusgrå prickar i kanten (rester av den vita bakgrunden) och, med stam, stammens svarta linje går mot en mörkare ton av färgen intill
    n = n.astype(np.float32); f = n[..., :3]; L = f @ np.float32([.114, .587, .299]); farg = f.max(2) - f.min(2); d = cv2.distanceTransform((n[..., 3] > 60).astype(np.uint8), cv2.DIST_L2, 5)
    bra = ((farg > 32) & (L > 65) & (n[..., 3] > 200)).astype(np.float32); G = lambda a: cv2.GaussianBlur(a, (0, 0), 14); q = G(bra); mal = 0.6 * G(f * bra[..., None]) / np.maximum(q, .02)[..., None]
    w = np.clip((18 - d) / 5, 0, 1) * np.clip((38 - farg) / 12, 0, 1) * np.clip((L - 60) / 30, 0, 1)
    if stam: w = np.maximum(w, stam * np.clip((120 - L) / 50, 0, 1) * (mal[..., 2] > 1.15 * mal[..., 1]))
    n[..., :3] += (mal - f) * (w * (q > .04))[..., None]; return n.clip(0, 255).astype(np.uint8)
p = passa(fri('dunge', 'palm-dal.jpg', 1), '../../stenar-till-frukten/kritig/palm-utan-klase-utan-gras.png', 1.4)   # 'dunge' = vita gluggar mellan bladen bort
st = (p[..., 2] > 1.12 * p[..., 1].astype(float)); p[..., :3] = np.where(st[..., None], p[..., :3] * [0.86, 0.89, 0.92], p[..., :3]); cv2.imwrite('palm-dal.png', tona(p, 0.6))   # stammen något mörkare, mot skogens stammar och den gula dinon
for n in ['busk1', 'busk2', 'busk3']:
    if os.path.exists(f'original/{n}-dal.jpg'): cv2.imwrite(f'{n}-dal.png', tona(lyft(passa(fri(n, f'{n}-dal.jpg', 1), f'{n}.png'), f'{n}.png')))
if os.path.exists('original/lov-dal.jpg'):   # de sex löven i samma ordning som i frilagg.py
    b = fri('lov', 'lov-dal.jpg', 1); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8)); q = b.shape[1] / (1376 * 1.5); L = sorted([i for i in range(1, n) if st[i][4] > 5000], key=lambda i: (round(c[i][1] / q / 300), c[i][0]))
    for j, i in enumerate(L): k = b.copy(); k[lab != i] = 0; cv2.imwrite(f'lov{j+1}-dal.png', passa(klipp(k), f'lov{j+1}.png'))
