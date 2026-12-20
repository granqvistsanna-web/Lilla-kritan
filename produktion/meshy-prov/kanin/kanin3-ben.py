# Öron- och svansben för kanin 3 (som katt-ben.py). Meshy gav bara kroppen ben.
# Kör: node kanin3-diag.mjs diag.json (sidan serverad på 8813, repo-node), sedan python3 kanin3-ben.py diag.json
# Avståndet längs ytan (Dijkstra på den svetsade ytan) från öronens spetsar och svanstofsens bakersta punkt; skriver kanin3-ben.json.
# Öronen är ca 30 cm längs ytan till huvudet: tre ben (rot 26 cm, mitt 17 cm, spets 8 cm), inblandat i huvudet 22–28 cm.
# Svansen är en tofs, ca 7 cm djup: fyra korta ben, roten i höften, inblandad till 9 cm.
import json, sys, heapq, numpy as np
d = json.load(open(sys.argv[1])); V = np.array(d['V']); I = np.array(d['index']).reshape(-1, 3); n = len(V)
key = {}; rep = np.zeros(n, int)
for i, p in enumerate(np.round(V, 4)): rep[i] = key.setdefault(tuple(p), i)
adj = {}
for tri in I:
    a, b, c = rep[tri]
    for u, v in ((a, b), (b, c), (c, a)):
        if u != v: w = float(np.linalg.norm(V[u] - V[v])); adj.setdefault(u, []).append((v, w)); adj.setdefault(v, []).append((u, w))
def dij(src, lim):
    D = {src: 0.0}; h = [(0, src)]
    while h:
        dd, u = heapq.heappop(h)
        if dd > D[u]: continue
        for v, w in adj.get(u, []):
            if dd + w < D.get(v, 9) and dd + w < lim: D[v] = dd + w; heapq.heappush(h, (D[v], v))
    return np.array([D.get(rep[i], np.inf) for i in range(n)])
ss = lambda e0, e1, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - e0) / (e1 - e0), 0, 1))
band = lambda D, a, b: V[(D >= a) & (D < b)].mean(0).round(4).tolist()
ben, vikt = [], {}
for side, namn in [(1, 'oraV'), (-1, 'oraH')]:
    c = np.where(V[:, 0] * side > 0.02)[0]; D = dij(rep[c[np.argmax(V[c, 1])]], 0.35); D[V[:, 1] < 0.6] = np.inf
    # tre ben i rad (Sanna 20/12: "we need some rigs in ears"): roten vid 26 cm, mitten 17 cm, spetsen 8 cm, så att örat kan böjas och flaxa
    spets = band(D, 0, 0.02)
    ben.append(dict(namn=namn, foralder='Head', p=band(D, 0.25, 0.27), spets=spets))
    ben.append(dict(namn=namn + '1', foralder=namn, p=band(D, 0.16, 0.18), spets=spets))
    ben.append(dict(namn=namn + '2', foralder=namn + '1', p=band(D, 0.07, 0.09), spets=spets))
    M = [0.215, 0.125, 0.04]; K = [namn, namn + '1', namn + '2']   # mitten av varje bens bit: vikterna blandas mellan dem
    for i in np.where(D < 0.28)[0]:
        x = D[i]
        if x >= M[0]: w = 1 - ss(0.22, 0.28, x); vikt[int(i)] = [namn, round(float(w), 3), 'Head', round(float(1 - w), 3)]
        elif x < M[2]: vikt[int(i)] = [K[2], 1.0, 'Head', 0.0]
        else:
            k = 0 if x >= M[1] else 1; f = (M[k] - x) / (M[k] - M[k + 1])
            vikt[int(i)] = [K[k], round(float(1 - f), 3), K[k + 1], round(float(f), 3)]
i0 = int(np.argmin(V[:, 2])); D = dij(rep[i0], 0.2); D[V[:, 2] > -0.06] = np.inf
L, mid = [0.07, 0.05, 0.03, 0.015], [0.06, 0.04, 0.022, 0.008]
for k, dk in enumerate(L): ben.append(dict(namn=f'svans{k}', foralder='Hips' if k == 0 else f'svans{k-1}', p=band(D, dk - 0.005, dk + 0.005)))
ben[-1]['spets'] = band(D, 0, 0.006)
for i in np.where(D < 0.09)[0]:
    x = D[i]
    if x >= 0.07: w = 1 - ss(0.07, 0.09, x); vikt[int(i)] = ['svans0', round(float(w), 3), 'Hips', round(float(1 - w), 3)]
    elif x >= mid[0]: vikt[int(i)] = ['svans0', 1.0, 'Hips', 0.0]
    elif x < mid[3]: vikt[int(i)] = ['svans3', 1.0, 'Hips', 0.0]
    else:
        k = next(k for k in range(3) if mid[k + 1] <= x < mid[k]); f = (mid[k] - x) / (mid[k] - mid[k + 1])
        vikt[int(i)] = [f'svans{k}', round(1 - f, 3), f'svans{k+1}', round(f, 3)]
# morrhåren (Sanna 20/12: "no outlines for morrhår"): sex egna öar i nätet, små (under 200 hörn), vid munnen
par = list(range(n))
def rot(x):
    while par[x] != x: par[x] = par[par[x]]; x = par[x]
    return x
for tri in I:
    a, b, c = rep[tri]; par[rot(a)] = rot(b); par[rot(b)] = rot(c)
oar = {}
for i in range(n): oar.setdefault(rot(rep[i]), []).append(i)
morrhar = sorted(i for o in oar.values() if len(o) < 200 and abs(V[o, 0]).mean() > 0.05 and V[o, 2].min() > 0.12 for i in o)
# varje morrhår som rot, mitt och spets (hörnen närmast, mitt emellan och längst ut från ansiktets mitt), för 2D-strecken i sidan
strak = []
for o in oar.values():
    if len(o) < 200 and abs(V[o, 0]).mean() > 0.05 and V[o, 2].min() > 0.12:
        o = np.array(o); ax = abs(V[o, 0]); r0, sp = o[np.argmin(ax)], o[np.argmax(ax)]; mx = (ax.min() + ax.max()) / 2; mi = o[np.argmin(abs(ax - mx))]
        strak.append([int(r0), int(mi), int(sp)])
# nosen: en egen ö mitt fram (Sanna 20/12: "remove outline of nose")
nosen = sorted(i for o in oar.values() if len(o) < 200 and abs(V[o, 0]).mean() < 0.03 and V[o, 2].min() > 0.12 for i in o)
json.dump(dict(om='Öron- och svansben för kanin 3, räknade längs ytan från spetsarna (kanin3-ben.py). p i bindrummet. vikter: hörn → [ben, vikt, ben, vikt].', ben=ben, vikter=vikt, morrhar=morrhar, strak=strak, nosen=nosen), open('kanin3-ben.json', 'w'))
print(len(vikt), 'hörn,', len(ben), 'ben,', len(morrhar), 'morrhår'); [print(b['namn'], b['p'], b.get('spets')) for b in ben]
