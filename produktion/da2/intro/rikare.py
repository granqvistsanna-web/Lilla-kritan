# /// script
# dependencies = ["opencv-python-headless", "numpy"]
# ///
"""De rikare varianterna av flygklippet: H (djup i dalen), I (med flygödlan över dalen) och J (från dammen). Färdigt klipp som varianter.py ger: 1920 × 1080, 30 bilder/s, 6,4 s, himmel från 3,9 s.
   uv run rikare.py h|i|j -o flyg/flygturen-h.mp4 [--rutor mapp]     (startbilderna: rikare_start.py; Flow-klippen: flyg/rikare/veo-*.mp4; figurerna: node lager.mjs, lager.mjs g, lager.mjs flyg-i)"""
import subprocess, sys, json, os
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
cv2.setNumThreads(2)
HAR = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[1:]
def flagga(n):
    if n not in A: return None
    i = A.index(n); v = A[i + 1]; del A[i:i + 2]; return v
UT, RUTOR = flagga('-o'), flagga('--rutor'); V, PUTS = A[0][:1], A[0][1:]; P5 = PUTS == '5'; P4 = PUTS == '4' or P5; P3 = PUTS == '3' or P4   # j2, j3, j4: J med finputsen i puts.py (2 = ljus och kontrast, 3 = dalbilden omljussatt i Flow och kritmoln, 4 = j3 putsad en gång till)
W, H, FPS, N = 1920, 1080, 30, 192
kl = lambda x: min(1., max(0., x)); mjukk = lambda x: kl(x) ** 2 * (3 - 2 * kl(x))
D = json.load(open(f'{HAR}/lager/data.json'))
F_FLYG = [[1.85, -190, 345, 190], [2.5, 215, 262, 225], [3.2, 610, 190, 240], [4.2, 1110, 172, 250], [5.2, 1500, 172, 250], [6.4, 1880, 150, 250]]   # som i F och G
# klipp: från, sista bild med mark, bild i introt då himlen är ren. flyg: lager och bana (tid, x, y, bildpunkter per modellhöjd)
VAR = {
    'h': dict(klipp='veo-h.mp4', fran=92, till=166, flyg='flyg-g', bana=F_FLYG, troll=True),
    'i': dict(klipp='veo-i.mp4', fran=70, till=177, flyg='flyg-i', troll=False,
              bana=[[0, 1680, 1230, 460], [.6, 1590, 860, 380], [1.2, 1420, 560, 305], [1.8, 1240, 360, 255], [2.4, 1150, 250, 235], [3.2, 1190, 195, 240], [4.2, 1340, 172, 250], [5.2, 1530, 172, 250], [6.4, 1790, 150, 250]]),
    'j': dict(klipp='veo-j.mp4', fran=40, till=103, flyg='flyg-g', bana=F_FLYG, troll=False, lyft=(1.25, 2.65)),   # bara himlen ur klippet. Dalen är stillbilden dal-j.jpeg och dinorna går i sina egna lager, så att vassen står still (Sanna 26/12)
}[V]
if P5: VAR['flyg'] = 'flyg-5'   # J5 (Sanna 26/12): J4 med en trollslända som kommer in utifrån (troll-5) och en flygödla som tittar ner på ordet (flyg-5)
TROLLN = 'troll-5' if P5 else 'troll-j'
FRAN, TILL, LYFT = VAR['fran'], VAR['till'], VAR.get('lyft')
rå = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{HAR}/flyg/rikare/{VAR["klipp"]}', '-vf', f'scale={W}:{H}:flags=lanczos,format=bgr24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE, check=True).stdout
K = np.frombuffer(rå, np.uint8).reshape(-1, H, W, 3)
FART = (TILL - FRAN) / 117
def kt(k):
    if LYFT: return min(TILL, FRAN + .8 * k)
    return FRAN + FART * k if k <= 117 else TILL + 8 * (1 - np.exp((117 - k) * FART / 8))
def bild(q):   # klippets bild q, med flödesinterpolerade mellanbilder (som i varianter.py)
    q = min(q, len(K) - 1.001); i, u = int(q), float(q - int(q))
    if u < .02: return K[i]
    if u > .98: return K[i + 1]
    a, b = K[i], K[i + 1]; la, lb = (cv2.cvtColor(cv2.resize(x, (640, 360), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY) for x in (a, b))
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); f, g = (cv2.resize(cv2.GaussianBlur(d.calc(x, y, None), (0, 0), 1.5), (W, H)) * 3 for x, y in ((la, lb), (lb, la)))
    X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    pa = cv2.remap(a, X - u * f[..., 0], Y - u * f[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); pb = cv2.remap(b, X - (1 - u) * g[..., 0], Y - (1 - u) * g[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(pa, 1 - u, pb, u, 0)
def lagg(b, vem, k, x, y, pxm):
    l = cv2.imread(f'{HAR}/lager/{vem}/{k:03d}.png', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; l[..., :3] *= l[..., 3:]; s = pxm / D[vem]['pxm']; ax, ay = D[vem]['ankare']
    if s < .8: l = cv2.GaussianBlur(l, (0, 0), max(.01, .45 / s - .35))
    L = cv2.warpAffine(l, np.array([[s, 0, x - s * ax], [0, s, y - s * ay]]), (W, H)); return b * (1 - L[..., 3:]) + L[..., :3] * 255
def kurva(P):   # mjuka kurvor genom punkterna: x, y och storlek per bild
    P = np.array(P, float); T = P[:, 0]; f = np.linspace(T[0] - .6, T[-1] + .6, 2000); n = int(.7 / (f[1] - f[0])) | 1; w = np.hanning(n + 2)[1:-1]; ut = []
    for V_ in P[:, 1:].T:
        v = np.interp(f, T, V_); lo, hi = f < T[0], f > T[-1]; v[lo] = V_[0] + (f[lo] - T[0]) * (V_[1] - V_[0]) / (T[1] - T[0]); v[hi] = V_[-1] + (f[hi] - T[-1]) * (V_[-1] - V_[-2]) / (T[-1] - T[-2])
        ut.append(np.interp(np.arange(N) / FPS, f, np.convolve(np.pad(v, n // 2, mode='reflect', reflect_type='odd'), w / w.sum(), 'valid')))
    return np.array(ut).T
FLYG = kurva(VAR['bana'])
TROLL = np.array(D['troll']['vag'], float)   # trollsländans bana: som i G
if V == 'j':
    DAL = cv2.resize(cv2.imread(f'{HAR}/flyg/rikare/dal-j{"3" if P3 else ""}.jpeg'), (W, H), interpolation=cv2.INTER_LANCZOS4).astype(np.float32); TROLLJ = np.array(D[TROLLN]['vag'], float)
    # vulkanens rökmoln är nästan himmelsfärgat och måste följa med marken när kameran lyfts
    ROK = np.zeros((H, W), np.uint8); q = DAL[385:480, 1310:1440]; e = cv2.GaussianBlur(np.abs(q - np.median(DAL[385:480, 1180:1300], axis=1, keepdims=True)).max(2), (0, 0), 1.5) > 9
    e = cv2.morphologyEx(e.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)); c, _ = cv2.findContours(e, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(e, [k for k in c if cv2.contourArea(k) > 60], -1, 1, -1); ROK[385:480, 1310:1440] = e
    if PUTS:
        import puts
        if P3:   # masken mäts mot den första dalbilden; mörka fläckar i dammens nederkant (palmkronans spegling, avskuren av bildkanten) målas över
            DAL0 = cv2.resize(cv2.imread(f'{HAR}/flyg/rikare/dal-j.jpeg'), (W, H), interpolation=cv2.INTER_LANCZOS4).astype(np.float32); q = DAL[1000:, 600:1250]
            fl = cv2.dilate((cv2.GaussianBlur(q, (0, 0), 2).sum(2) < np.median(q.sum(2), axis=1, keepdims=True) - 40).astype(np.uint8), np.ones((15, 15), np.uint8)); fl[:25] = 0
            DAL[1000:, 600:1250] = cv2.inpaint(q.astype(np.uint8), fl, 9, cv2.INPAINT_TELEA)
            if P4: DAL = puts.dammkant(DAL)
        MSK = puts.masker(DAL0, ROK, DAL) if P3 else puts.masker(DAL, ROK); MARK = 1 - MSK['himmel']; SPEGEL = puts.spegelkartor(MSK)
        DALG, SPEGELSTYRKA, SOL = (puts.gradera(DAL, MSK), 1., puts.solsken(MSK)) if PUTS == '2' else (DAL, .5, puts.solsken(MSK, .4))
        if P3: k = MSK['mark'][..., None]; lj = 255 * (DAL / 255) ** .88; lj += (lj - lj.mean(2, keepdims=True)) * .06; DALG = DAL + (lj - DAL) * k   # Flows mark är lite mörk för en film för små barn: ljusare, en aning mer färg
        if P4: DALG = puts.gradera4(DALG, MSK, DAL); LJUS = puts.markljus(DALG)
def skugga(b, x, y, rx, ry, mork, farg):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int(x * 8), int(y * 8)), (int(rx * 8), int(ry * 8)), 0, 0, 360, 1, -1, cv2.LINE_AA, 3); m = cv2.GaussianBlur(m, (0, 0), max(3, ry * .45))[..., None] * mork
    return b * (1 - m) + b * m * np.array(farg, np.float32)
def figur(vem, k, x, y, pxm):   # figurens lager i bild (förmultiplicerat), med kantljus mot solen
    l = cv2.imread(f'{HAR}/lager/{vem}/{k:03d}.png', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; s = pxm / D[vem]['pxm']; ax, ay = D[vem]['ankare']; l = puts.kantljus(l, s); l[..., :3] *= l[..., 3:]
    if s < .8: l = cv2.GaussianBlur(l, (0, 0), max(.01, .45 / s - .35))
    return cv2.warpAffine(l, np.array([[s, 0, x - s * ax], [0, s, y - s * ay]]), (W, H))
pa = lambda b, L: b * (1 - L[..., 3:]) + L[..., :3] * 255
def strand2(k):   # som strand, med ett ljus: skuggorna först, sedan dinorna, speglingen i dammen, glittret och trollsländan
    t = k / FPS; b = DALG.copy(); F = []
    for vem, x, y, pxm, fart in (('lilla', 590, 836, 150, .25), ('rosa', 880, 827, 156, .27)):
        x += fart * pxm * t; r = pxm / 175; L = figur(vem, min(k, 95), x, y, pxm)
        if P4: L = puts.i_markens_ljus(L, LJUS, x, y, pxm)
        F.append(L)
        b = puts.slagskugga(skugga(b, x - 14 * r, y + 1, 84 * r, 11 * r, .5, (.55, .72, .62)), L[..., 3], y, MSK)
    for L in F: b = pa(b, L)
    b = puts.spegla(b, SPEGEL, SPEGELSTYRKA)
    if P4: b = puts.spegla_figurer(b, F, SPEGEL)
    b = glitter(b, t); k = min(k, len(TROLLJ) - 1); x, y = TROLLJ[k]
    return pa(skugga(b, x - 25, 985, 62, 8, .42, (.62, .60, .55)), figur(TROLLN, k, x, y, D[TROLLN]['banpxm']))
def strand(k):   # dalen med dinorna som går och trollsländan lågt över vattnet, allt fast i marken
    if PUTS: return strand2(k)
    t = k / FPS; b = DAL.copy()
    for vem, x, y, pxm, fart in (('lilla', 590, 836, 150, .25), ('rosa', 880, 827, 156, .27)):
        x += fart * pxm * t; r = pxm / 175; b = skugga(b, x - 14 * r, y + 1, 84 * r, 11 * r, .5, (.55, .72, .62)); b = lagg(b, vem, min(k, 95), x, y, pxm)
    b = glitter(b, t); k = min(k, len(TROLLJ) - 1); x, y = TROLLJ[k]; b = skugga(b, x - 25, 985, 62, 8, .3, (.72, .66, .55)); return lagg(b, 'troll-j', k, x, y, D['troll-j']['banpxm'])

if LYFT:   # himlen utan mark, som i `stig` i varianter.py: klippets egen himmel går över i sluthimlen, som skarven i index.html är gjord för
    las = lambda f: cv2.imread(f'{HAR}/flyg/{f}').astype(np.float32); H1 = las('slut-himmel.jpg'); F0 = K[FRAN].astype(np.float32)
    rad = np.median(F0[:, 1150:1200], axis=1); rad[430:] = rad[425:430].mean(0); fri = 200; tex = F0[8:fri + 8] - cv2.GaussianBlur(F0[8:fri + 8], (0, 0), 25)
    H0 = np.repeat(cv2.GaussianBlur(rad[:, None], (1, 61), 0).reshape(H, 1, 3), W, 1)
    for y in range(0, H, fri): n = min(fri, H - y); H0[y:y + n] += tex[:n] if (y // fri) % 2 == 0 else tex[::-1][:n]
    if P3: H0 = puts.himmel_utan_mark(DAL, MSK); MOLN = puts.moln_ur(f'{HAR}/flyg/rikare/himmel-moln-j3.jpeg'); MOLN = puts.tre_moln(MOLN) if P4 else MOLN   # j3: dalbildens egen himmel, och kritmoln i sluthimlen
    skjut = lambda h, d: cv2.warpAffine(h, np.array([[1, 0, 0], [0, 1, d]], float), (W, H), borderMode=cv2.BORDER_REFLECT)
def lyft(f, t):
    t0, l = LYFT; u = mjukk((t - t0) / l); dy = 1010 * u; f = f.astype(np.float32)
    if u <= 0: return f + SOL if PUTS else f
    g = cv2.GaussianBlur(np.clip(f, 0, 255).astype(np.uint8), (0, 0), 1); m = np.zeros((H + 2, W + 2), np.uint8); m[1:-1, 1:-1] = ~((g[..., 2] > 236) & (g[..., 1] > 160) & (g[..., 0] > 165)); m[0, 1:-1] = 0
    cv2.floodFill(np.zeros((H, W), np.uint8), m, (5, 5), 255, flags=4 | (255 << 8)); mark = MARK.copy() if PUTS else (m[1:-1, 1:-1] != 255).astype(np.uint8)   # med finputsen: fast mask ur dalbilden
    if V == 'j': mark |= ROK
    a = np.clip(cv2.GaussianBlur(mark.astype(np.float32), (0, 0), .9) * 1.6 - .5, 0, 1)
    w = mjukk((t - t0) / (.8 * l)); him = skjut(H0, .35 * dy) * (1 - w) + skjut(H1, -260 * (1 - mjukk((t - t0) / (l + 1.3)))) * w; hv = mjukk((t - t0) / .6)
    if hv < 1: e = cv2.GaussianBlur(cv2.dilate(mark, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 2)[..., None]; him = him * hv + (f * (1 - e) + H0 * e) * (1 - hv)
    M = np.array([[1, 0, 0], [0, 1, dy]], float); a = cv2.warpAffine(a, M, (W, H))[..., None]
    if PUTS: him = him + cv2.warpAffine(SOL, M, (W, H))
    if P3:   # molnen kommer med sluthimlen, sjunker lite långsammare än den och driver sakta åt höger
        ml = cv2.warpAffine(MOLN, np.array([[1, 0, 7 * (t - 4.5)], [0, 1, -330 * (1 - mjukk((t - t0) / (l + 1.3)))]]), (W, H)) * w; him = him * (1 - ml[..., 3:]) + ml[..., :3] * 255
    return him * (1 - a) + cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REPLICATE) * a

if V == 'j':   # glitter på dammen: korta kritstreck och små blänk, var och en tänds och släcks en gång (samma sorts streck som i liv.py)
    r = np.random.default_rng(5); GL = []
    for i, t0 in enumerate(np.linspace(-.7, 2., 30)):
        for _ in range(300):
            x, y = r.uniform(520, 1840), r.uniform(905, 1050)
            if all(np.hypot((x - q[2]) / 2, (y - q[3]) * 1.5) > 60 for q in GL[-9:]): break
        GL.append((t0, r.uniform(1., 1.4), x, y, i % 4 == 1, r.uniform(20, 46)))
def glitter(b, t):
    a = np.zeros((H, W), np.float32)
    for t0, l, x, y, stj, halv in GL:
        u = (t - t0) / l
        if not 0 < u < 1: continue
        s = np.sin(np.pi * u) ** 2
        if stj:
            y0, x0 = int(y) - 30, int(x) - 30; yy, xx = np.mgrid[y0:min(H, y0 + 60), x0:min(W, x0 + 60)]; q = np.clip((1 - (np.abs(xx - x) / 28) ** .55 - (np.abs(yy - y) / 28) ** .55) * 7, 0, 1) * s; a[y0:y0 + 60, x0:x0 + 60] = np.maximum(a[y0:y0 + 60, x0:x0 + 60], q)
        else:
            for j in range(-9, 9): cv2.line(a, (int((x + j / 9 * halv) * 8), int((y + 3 * np.sin(j / 9 * 2.2 + x)) * 8)), (int((x + (j + 1) / 9 * halv) * 8), int((y + 3 * np.sin((j + 1) / 9 * 2.2 + x)) * 8)), float(s), int(round(3 + 4 * np.cos(j / 9 * 1.5))), cv2.LINE_AA, 3)
    a = cv2.GaussianBlur(a, (0, 0), .8)[..., None] * .85; return b * (1 - a) + np.array([236, 253, 255], np.float32) * a

def gor(k):
    t = k / FPS; b = lyft(strand(k), t) if V == 'j' else bild(kt(k)).astype(np.float32)
    if VAR['troll'] and k < len(TROLL): b = lagg(b, 'troll', k, *TROLL[k], D['troll']['banpxm'])
    x, y, s = FLYG[k]
    if x > -200: b = lagg(b, VAR['flyg'], k, x, y, s)
    return np.clip(b + .5, 0, 255).astype(np.uint8)
if RUTOR: os.makedirs(RUTOR, exist_ok=True); list(ThreadPoolExecutor(3).map(lambda k: cv2.imwrite(f'{RUTOR}/{k:03d}.jpg', gor(k)), range(0, N, 5)))
if UT:
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=smpte170m:out_range=tv,format=yuv420p', '-colorspace', 'smpte170m', '-color_range', 'tv', '-c:v', 'libx264', '-crf', '10', '-preset', 'veryfast', '-threads', '3', UT], stdin=subprocess.PIPE)
    with ThreadPoolExecutor(3) as ex:
        for i in range(0, N, 12):
            for b in ex.map(gor, range(i, min(N, i + 12))): ff.stdin.write(b.tobytes())
    ff.stdin.close(); assert ff.wait() == 0; print('klar', UT)
