"""Bokens paraply (Sanna 2026-12-13: "paraply looks too large, mostly handle too thick"): duken ur ABC:s paraply, knoppen smalare,
skaftet och kroken ritade i kod, hälften så tjocka. Originalet rörs inte. Kör från repots rot; skriver assets/rekvisita/paraply/cut/paraply-bok.png"""
import cv2, numpy as np
S = 'assets/rekvisita/paraply/cut/'; a = cv2.imread(S + 'paraply.png', -1); H, W = a.shape[:2]
# färgytan utan den vita kanten: det vita som hänger ihop med utsidan
vit = ((a[..., :3].min(2) > 222) | (a[..., 3] < 128)).astype(np.uint8)
n, lab = cv2.connectedComponents(vit, connectivity=4); farg = (lab != lab[0, 0]).astype(np.uint8)
farg = cv2.morphologyEx(farg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
rgb = a[..., :3].astype(np.float32)
duk = farg.copy(); duk[532:] = 0; duk[468:, 452:503] = 0; duk[:76] = 0
bage = np.array([[440, 471], [458, 466], [477, 464], [496, 466], [514, 471]], np.int32)   # dukens kant där det gamla skaftet satt
cv2.polylines(rgb, [bage], False, [float(x) for x in a[475, 428, :3]] if vit[475, 428] == 0 else (44, 46, 178), 9, cv2.LINE_AA); cv2.polylines(duk, [bage], False, 1, 9)
BRUN, MORK, K = (70, 126, 186), (48, 94, 150), 4                         # BGR, ur originalet; ritas i 4x
def skaft(tjock, krok):
    m = np.zeros((H * K, W * K), np.uint8); p = lambda *q: np.array([[int(x * K * 8), int(y * K * 8)] for x, y in q], np.int32)
    cv2.polylines(m, [p((477, 440), (477, 840))], False, 255, int(tjock * K), cv2.LINE_AA, 3)
    v = np.linspace(0, np.pi * 1.06, 40); hook = [(477, 800), (477, 852)] + [(443 + 34 * np.cos(x), 856 + 36 * np.sin(x)) for x in v]
    cv2.polylines(m, [p(*hook)], False, 255, int(krok * K), cv2.LINE_AA, 3)
    return cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
yttre, inre = skaft(19, 25), skaft(11, 16)
korn = cv2.GaussianBlur(np.random.default_rng(1).normal(0, 1, (H, W)), (0, 0), 1.4); korn = 1 + 0.025 * korn / korn.std()
ut = np.zeros((H, W, 3), np.float32); ta = np.zeros((H, W), np.float32)
def lagg(f, m):
    global ut, ta
    ut = ut * (1 - m[..., None]) + f * m[..., None]; ta = np.maximum(ta, m)
lagg(np.float32(MORK) * korn[..., None], yttre); lagg(np.float32(BRUN) * korn[..., None], inre)
kn = np.zeros((H, W, 4), np.float32); kn[14:80] = np.dstack([rgb, farg * 255.])[14:80]   # knoppen, 55 % så bred, 75 % så hög
M = np.float32([[.55, 0, 477 * .45], [0, .75, 80 * .25]]); kn = cv2.warpAffine(kn, M, (W, H), flags=cv2.INTER_AREA); kn[:, :452] = 0; kn[:, 502:] = 0
lagg(kn[..., :3], cv2.GaussianBlur((kn[..., 3] > 200).astype(np.float32), (0, 0), .7))
lagg(rgb, cv2.GaussianBlur(cv2.erode(duk, np.ones((2, 2), np.uint8)).astype(np.float32), (0, 0), .7))
rim = cv2.dilate((ta > .5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19)))   # vit kant 9 px = 1 % av höjden
rim = cv2.GaussianBlur(rim.astype(np.float32), (0, 0), 1.2); rim = np.clip((rim - .5) * 2 + .5, 0, 1)
bild = ut + np.float32((250, 253, 255)) * (1 - ta[..., None])
cv2.imwrite(S + 'paraply-bok.png', np.dstack([np.clip(bild, 0, 255), rim * 255]).astype(np.uint8))
v = cv2.imread(S + 'paraply-bok.png', -1); m = v[..., 3:] / 255.; v = v[..., :3] * m + np.float32((200, 170, 120)) * (1 - m)
g = a[..., 3:] / 255.; g = a[..., :3] * g + np.float32((200, 170, 120)) * (1 - g); v_ = v
# konturen: duken i ett drag, sedan sömmarna, skaftet och kroken
import json, subprocess
cv2.imwrite('/tmp/duk.png', np.dstack([a[..., :3], duk * 255])); subprocess.run(['python3', 'verktyg/kontur.py', '/tmp/duk.png', '/tmp/duk.json', '--krymp', '3'], check=True)
j = json.load(open('/tmp/duk.json')); j['detaljer'] = ['M470 84 C400 190 372 330 370 512', 'M484 84 C552 190 584 330 584 512', 'M452 86 C310 160 200 330 189 506', 'M502 86 C644 160 756 330 766 506',
    'M477 468 L477 852 C477 902 409 902 409 850']
json.dump(j, open(S + 'paraply-bok-kontur.json', 'w'), indent=1)
k = np.full((H, W, 3), 245, np.uint8)
import re
def prov(d):
    t = re.findall(r'[MLC]|-?[0-9.]+', d); pk = []; i = 0; c = None; nu = None
    while i < len(t):
        if t[i] in 'MLC': c = t[i]; i += 1; continue
        n = 6 if c == 'C' else 2; v = list(map(float, t[i:i + n])); i += n
        if c == 'C': P = np.array([nu, v[:2], v[2:4], v[4:]]); pk += [((1-u)**3*P[0]+3*(1-u)**2*u*P[1]+3*(1-u)*u*u*P[2]+u**3*P[3]) for u in np.linspace(0, 1, 9)]
        else: pk.append(np.array(v))
        nu = v[-2:]
    cv2.polylines(k, [np.int32(pk)], False, (40, 50, 74), 8, cv2.LINE_AA)
for d in [j['d'], *j['detaljer']]: prov(d)
cv2.imwrite('avsnitt/078-raven-och-paraplyet-i-boken/grind5/paraply-jamforelse.jpg', np.hstack([g, v_, k]).astype(np.uint8))
