#!/usr/bin/env python3
"""Teckningarna kritan ritar: svamparnas kontur i ett drag (verktyg/kontur.py) och detaljstrecken mätta ur bilden. python3 bilder/konturer.py
Detaljerna är hattens underkant över foten och de största prickarna som ligger helt inne i hatten (två eller tre). teckning.json: per svamp d (konturen), start, mitt och detaljer, i bildens pixlar,
för ritBana([d, ...detaljer]) i verktyg/kritan-ritar.js. teckning-koll.jpg visar strecken över bilderna: de ska ligga på bildens egna linjer."""
import cv2, numpy as np, json, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__))); ROT = '../../../..'
ut, ark = {}, []
for n in (1, 2, 3):
    subprocess.run([sys.executable, f'{ROT}/verktyg/kontur.py', f'svamp{n}.png', f'kontur{n}.json', '--krymp', '5', '--mitt'], check=True, capture_output=True)
    K = json.load(open(f'kontur{n}.json')); b = cv2.imread(f'svamp{n}.png', -1); B, G, R, A = [b[..., i].astype(int) for i in range(4)]; inne = A > 200
    gradde = inne & (R > 195) & (R - B > 18) & (G > 170); h, w = inne.shape
    m, lab, st, c = cv2.connectedComponentsWithStats(gradde.astype(np.uint8))
    stora = sorted(range(1, m), key=lambda i: -st[i][4]); fot = stora[0]   # största gräddvita ytan är foten
    fx, fy, fw, fh = st[fot][:4]; y0 = fy + 3   # hattens underkant: en svag båge över fotens överkant
    det = [f'M{fx - 6} {y0 - 4} Q{fx + fw / 2:.0f} {y0 + 10} {fx + fw + 6} {y0 - 4}']
    ell = []
    dt = cv2.distanceTransform(inne.astype(np.uint8), cv2.DIST_L2, 5)   # bara prickar som ligger helt inne i hatten (kantprickarna är avskurna av konturen)
    hela = [i for i in stora[1:] if dt[int(c[i][1]), int(c[i][0])] > max(st[i][2], st[i][3]) / 2 + 12]
    for i in sorted(hela[:3], key=lambda i: c[i][0]):   # tre prickar, från vänster: en sluten oval i två bågar
        x, y, bw, bh = st[i][:4]; cx, cy, rx, ry = x + bw / 2, y + bh / 2, bw / 2, bh / 2; ell.append((cx, cy, rx, ry))
        det.append(f'M{cx - rx:.0f} {cy:.0f} A{rx:.0f} {ry:.0f} 0 1 1 {cx + rx:.0f} {cy:.0f} A{rx:.0f} {ry:.0f} 0 1 1 {cx - rx:.0f} {cy:.0f}')
    ut[f'svamp{n}'] = {'d': K['d'], 'start': K['start'], 'mitt': K.get('mitt'), 'detaljer': det, 'bild': [w, h]}
    # kontrollbilden: strecken i rött över bilden på vit botten
    koll = (b[..., :3] * (b[..., 3:] / 255.) + 255 * (1 - b[..., 3:] / 255.)).astype(np.uint8)
    tal = [float(v) for v in re.findall(r'-?[\d.]+', K['d'])]; P = np.array(tal).reshape(-1, 2); pkt = [P[0]]; u = np.linspace(0, 1, 8)[1:, None]
    for a in range(1, len(P) - 2, 3): p0, p1, p2, p3 = pkt[-1], P[a], P[a + 1], P[a + 2]; pkt += list((1 - u) ** 3 * p0 + 3 * (1 - u) ** 2 * u * p1 + 3 * (1 - u) * u ** 2 * p2 + u ** 3 * p3)
    cv2.polylines(koll, [np.array(pkt).astype(np.int32)], False, (32, 32, 224), 3, cv2.LINE_AA)
    cv2.polylines(koll, [np.array([[fx - 6 + (fw + 12) * v, y0 - 4 + 28 * v * (1 - v)] for v in np.linspace(0, 1, 20)]).astype(np.int32)], False, (32, 32, 224), 3, cv2.LINE_AA)
    for e in ell: cv2.ellipse(koll, (int(e[0]), int(e[1])), (int(e[2]), int(e[3])), 0, 0, 360, (32, 32, 224), 3, cv2.LINE_AA)
    ark.append(koll)
    os.remove(f'kontur{n}.json')
json.dump(ut, open('teckning.json', 'w'), indent=1)
H = max(a.shape[0] for a in ark); cv2.imwrite('teckning-koll.jpg', cv2.hconcat([cv2.copyMakeBorder(a, H - a.shape[0], 0, 10, 10, cv2.BORDER_CONSTANT, value=(255, 255, 255)) for a in ark]))
print({k: (len(v['d']), len(v['detaljer'])) for k, v in ut.items()})
