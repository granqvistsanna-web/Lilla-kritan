"""Livet i variant G (varianter.py flow flygdino liv): svag vind i växterna, glitter i dammen och trollsländan, ovanpå det färdiga Flow-klippet.
Kameran följs i klippet område för område (LK + likformig avbildning mot första bilden), så att vinden och glittret sitter fast i dalen. Allt är mätt i klippets första bild (bild 66), 1920 × 1080."""
import cv2, numpy as np
W, H, Q = 1920, 1080, 4   # Q: fälten räknas i kvarts storlek, de är mjuka
kl = lambda x: np.clip(x, 0, 1); mj = lambda x: kl(x) ** 2 * (3 - 2 * kl(x))
OMR = {'frukt': (680, 215, 1150, 540), 'palmer': (20, 430, 640, 700), 'damm': (1200, 590, 1650, 880), 'grotta': (1650, 300, 1915, 780)}
# växterna: område, x-mitt, halv bredd, rotens y (står still), toppens y, kronans mitt y, kronans radie, sidovajning px, bladens vipp px, period s, fas
VAXT = [('frukt', 915, 235, 720, 225, 340, 230, 7, 6, 3.4, 0.0), ('palmer', 118, 95, 690, 505, 600, 95, 4, 3.5, 2.7, 1.3), ('palmer', 278, 125, 690, 430, 560, 125, 5, 4, 3.0, 2.4), ('palmer', 520, 115, 720, 455, 555, 115, 5.5, 4.5, 2.8, 4.0)]
VASS = (1195, 1655, 785, 600, 6, 2.4)       # x0, x1, rot, topp, px, period: en våg som går genom vassen
GRAS = (1765, 2000, 335, 450, 3.5, 2.9)     # gräset på grottan hänger: fästet uppåt, topparna nedåt
DAMM = np.array([[1262, 807], [1310, 797], [1595, 791], [1520, 832], [1452, 870], [1345, 846]], float)

def spara(K0):   # K0: klippets bilder från introts första. Ger område -> avbildning per bild (första bilden -> bild k), så långt området syns
    G = [cv2.cvtColor(b, cv2.COLOR_BGR2GRAY) for b in K0]; ut = {}
    for n, (x0, y0, x1, y1) in OMR.items():
        m = np.zeros((H, W), np.uint8); m[y0:y1, x0:x1] = 255; m[rosa(K0[0]) > .01] = 0; p0 = cv2.goodFeaturesToTrack(G[0], 400, .01, 6, mask=m); M = [np.array([[1, 0, 0], [0, 1, 0]], float)]
        for g in G[1:]:
            p, st, _ = cv2.calcOpticalFlowPyrLK(G[0], g, p0, cv2.transform(p0, M[-1]).astype(np.float32), winSize=(31, 31), maxLevel=2, flags=cv2.OPTFLOW_USE_INITIAL_FLOW)
            ok = (st[:, 0] == 1) & (p[:, 0, 1] < H - 10) & (p[:, 0, 0] > 3) & (p[:, 0, 0] < W - 4)
            if ok.sum() < 12: break
            A, inl = cv2.estimateAffinePartial2D(p0[ok], p[ok], ransacReprojThreshold=2.5)
            if A is None or inl.sum() < 10: break
            M.append(A)
        M = np.array(M); P = np.pad(M, ((2, 2), (0, 0), (0, 0)), mode='reflect', reflect_type='odd'); ut[n] = sum(v / 9 * P[j:j + len(M)] for j, v in enumerate((1, 2, 3, 2, 1))); print('följd', n, len(M), 'bilder')
    return ut

def rosa(b):   # rosa dinon, 0–1 i bildens storlek med mjuk kant: vinden rör henne aldrig
    h = cv2.cvtColor(b, cv2.COLOR_BGR2HSV); m = ((h[..., 0] > 160) & (h[..., 1] > 105)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8)))
    ut = np.zeros((H, W), np.float32)
    for i in range(1, n):
        if st[i, 4] > 6000: ut[lab == i] = 1   # druvorna är mindre
    return cv2.GaussianBlur(cv2.dilate(ut, np.ones((25, 25), np.uint8)), (0, 0), 8)

Y, X = np.mgrid[0:H:Q, 0:W:Q].astype(np.float32)
def vind(b, k, T):
    t = k / 30; dx = np.zeros_like(X); dy = np.zeros_like(X); w_ = lambda per, fas=0.: 2 * np.pi * t / per + fas
    ref = {n: (lambda I: (I[0, 0] * X + I[0, 1] * Y + I[0, 2], I[1, 0] * X + I[1, 1] * Y + I[1, 2]))(cv2.invertAffineTransform(T[n][k])) for n in OMR if k < len(T[n])}   # bildpunkten i första bilden
    for n, cx, bx, rot, topp, ky, R, A, V, per, fas in VAXT:
        if n not in ref: continue
        x, y = ref[n]; s = T[n][k][0, 0]; r = np.hypot(x - cx, y - ky) / R
        ram = (1 - mj((np.abs(x - cx) - bx) / 70)) * mj((y - topp + 90) / 80)            # mjukt ut i himlen och kullen runt trädet
        upp = kl((rot - y) / (rot - topp)) ** 1.7                                        # rötterna står still
        dx += s * A * ram * upp * (np.sin(w_(per, fas)) + .3 * np.sin(w_(per * .57, fas * 2)))
        dy += s * V * ram * kl(r) ** 1.6 * (1 - mj((y - ky) / (R * .9))) * np.sin(w_(per * .8, fas + 1) + (x - cx) / R * 1.8)   # bladspetsarna vippar, var sida i sin takt
    if 'damm' in ref:
        x, y = ref['damm']; x0, x1, rot, topp, A, per = VASS; dx += A * mj((x - x0 + 40) / 40) * (1 - mj((x - x1) / 25)) * mj((y - topp + 50) / 45) * kl((rot - y) / (rot - topp)) ** 1.4 * np.sin(w_(per) - (x - x0) / 95)
    if 'grotta' in ref:
        x, y = ref['grotta']; x0, x1, rot, topp, A, per = GRAS; dx += A * mj((x - x0 + 30) / 60) * kl((y - rot) / (topp - rot)) ** 1.5 * (1 - mj((y - topp) / 40)) * np.sin(w_(per, 2) - (x - x0) / 120)
    if not (np.abs(dx).max() > .05 or np.abs(dy).max() > .05): return b
    fri = 1 - rosa(np.clip(b, 0, 255).astype(np.uint8)); dx, dy = (cv2.resize(d, (W, H), interpolation=cv2.INTER_LINEAR) * fri for d in (dx, dy))
    # cv2.resize räknar rutornas mitt: skillnaden (1,5 px) är betydelselös i de mjuka fälten
    XX, YY = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); ut = cv2.remap(b, XX - dx, YY - dy, cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    a = kl((np.abs(dx) + np.abs(dy)) * 8)[..., None]; return b * (1 - a) + ut * a

# glittret: korta vågräta kritstreck och några små fyruddiga blänk, i första bildens dammen, tre gånger så stort. Vart och ett tänds och släcks mjukt en gång
S3, X0, Y0, BW, BH = 3, 1240, 770, 400, 120
def _glitter():
    r = np.random.default_rng(7); korn = cv2.GaussianBlur(r.random((BH * S3, BW * S3)).astype(np.float32), (0, 0), 2.2); korn = (korn - korn.mean()) / korn.std(); korn = kl(1.05 + .55 * korn)   # vaxkritans luckor
    ut = []; tider = np.linspace(-.7, 2.1, 24); lagda = []
    for i, t0 in enumerate(tider):
        stj = i % 4 == 1
        for _ in range(500):
            p = np.array([r.uniform(1275, 1580), r.uniform(796, 862)]); marg = 13 if stj else 9; halv = 13 if stj else r.uniform(13, 27)
            if min(cv2.pointPolygonTest(DAMM.astype(np.float32), (float(p[0] + d), float(p[1])), True) for d in (-halv, 0, halv)) > marg * .45 and all(np.hypot((p[0] - q[0]) / 1.6, (p[1] - q[1]) * 1.6) > 24 for q in lagda[-7:]): break
        else: continue
        lagda.append(p); m = np.zeros((BH * S3, BW * S3), np.float32); c = (p - (X0, Y0)) * S3
        if stj:
            L = 18 * S3; yy, xx = np.mgrid[0:BH * S3, 0:BW * S3]; u, v = np.abs(xx - c[0]) / L, np.abs(yy - c[1]) / L; m = kl((1 - (u ** .55 + v ** .55)) * 7).astype(np.float32)   # fyra smala uddar
        else:
            q = np.array([[c[0] + s * halv * S3, c[1] + 3 * np.sin(s * 2.2 + i)] for s in np.linspace(-1, 1, 24)])
            for j in range(23): cv2.line(m, tuple(int(v * 16) for v in q[j]), tuple(int(v * 16) for v in q[j + 1]), 1., int(round(S3 * (2 + 3.4 * np.sin(np.pi * (j + .5) / 23)))), cv2.LINE_AA, 4)
        ut.append((t0, r.uniform(1.0, 1.4), cv2.GaussianBlur(m * (korn if not stj else .35 + .65 * korn), (0, 0), 1.2)))
    return ut
GLITTER = _glitter(); LJUS = np.array([236, 253, 255], np.float32)   # varmvitt (BGR)
def glitter(b, k, T):
    if k >= len(T['damm']): return b
    t = k / 30; a = np.zeros((BH * S3, BW * S3), np.float32)
    for t0, l, m in GLITTER:
        u = (t - t0) / l
        if 0 < u < 1: a = np.maximum(a, m * np.sin(np.pi * u) ** 2)
    A = T['damm'][k] @ np.array([[1 / S3, 0, X0], [0, 1 / S3, Y0], [0, 0, 1]]); a = cv2.warpAffine(a, A, (W, H), flags=cv2.INTER_AREA)[..., None] * .92; return b * (1 - a) + LJUS * a

def trollslanda(b, k, D, lagg):
    D = D['troll']
    if k >= len(D['vag']): return b
    s = D['banpxm'] / D['pxm']; (x, y), (ax, ay) = D['vag'][k], D['ankare']; return lagg(b, 'troll', k, np.array([[s, 0, x - s * ax], [0, s, y - s * ay]]))
