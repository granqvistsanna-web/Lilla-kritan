# /// script
# dependencies = ["opencv-python-headless", "numpy"]
# ///
"""Varianter av flygklippet: dinor i dalen och i himlen, och mjukare rörelse. Skriver ett färdigt klipp (1920 × 1080, 30 bilder/s, 6,4 s) som rendera.mjs tar med --flyg.
   uv run varianter.py [dino] [flygdino] [mjuk | stig | flow] [liv] -o flyg/variant-b.mp4 [--rutor mapp]     (bilderna av dinorna: node lager.mjs)
   dino      rosa dinon går uppför kullen mot fruktpalmen. Marken följs i klippet, så att fötterna står still på den
   flygdino  flygdinon flyger över skogen och ovanför titeln
   mjuk      jämna steg (flödesinterpolerade bilder), rörelse från första bilden och ett mjukt stopp i himlen. Utan mjuk: exakt de bilder som rendera.mjs visar i dag
   stig      ett annat klipp (flyg/flygtur-veo-stig.mp4): flygturen följer stigen fram mot fruktpalmen. Bara klippets rena sekund (bild 73–105) används, långsamt; lutningen upp mot himlen görs här, med marken som eget lager
   flow      ett klipp gjort i Google Flow med rosa dinon i startbilden (flyg/flygtur-veo-rosa.mp4): hon går mot fruktpalmen och kameran lyfter mot himlen, allt i klippet
   liv       variant G, ihop med flow flygdino: vind i växterna, glitter i dammen, trollsländan och flygödlans ansikte ur Dinoland 7 (liv.py; bilderna: node lager.mjs g)"""
import subprocess, sys, json, os
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
cv2.setNumThreads(2)
HAR = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[1:]
def flagga(n, d=None):
    if n not in A: return d
    i = A.index(n); v = A[i + 1]; del A[i:i + 2]; return v
UT, RUTOR = flagga('-o'), flagga('--rutor'); DINO, FLYG, MJUK, STIG, FLOW, LIV = (x in A for x in ('dino', 'flygdino', 'mjuk', 'stig', 'flow', 'liv')); KLIPP = f'{HAR}/flyg/flygtur-veo{"-stig" if STIG else "-rosa" if FLOW else ""}.mp4'
if (STIG or FLOW) and DINO: sys.exit('rosa dinons väg är mätt i det första klippet, inte i stig och flow (där går hon redan)')
if LIV and not (FLOW and FLYG): sys.exit('liv är mätt i flow-klippet: uv run varianter.py flow flygdino liv')
if LIV: import liv
W, H, FPS, N = 1920, 1080, 30, 192
kl = lambda x: min(1., max(0., x)); mjukk = lambda x: kl(x) ** 2 * (3 - 2 * kl(x))

# klippets bilder (24/s). Skalas till 1920 med samma filter som rendera.mjs
rå = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', KLIPP, '-vf', f'scale={W}:{H}:flags=lanczos,format=bgr24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE, check=True).stdout
K = np.frombuffer(rå, np.uint8).reshape(-1, H, W, 3)
# tiden i klippet (i dess bildrutor) för bild k i introt
if MJUK:
    # börjar 1,5 s in i klippet, där rörelsen kommit i gång och kantväxterna är färdigtonade (före det tonas de fram som spöken). Samma läge som i dag när titeln kommer (3,2 s),
    # och himlen bromsar in mjukt tills kameran går ner. Slutar vid 6,95 s: där är nederkanten fortfarande persika, som skarven
    ts = [0, 1.3, 2.6, 3.2, 3.9, 4.6, 5.2, 6.4]; ks = [1.5, 3.08, 4.72, 5.5, 6.33, 6.75, 6.92, 6.95]
    fin = np.linspace(0, 6.4, 6401); lut = np.interp(fin, ts, ks); q = np.ones(700) / 700; lut = np.convolve(np.pad(lut, 350, mode='reflect', reflect_type='odd'), q, 'same')[350:-350]
    KT = [float(np.interp(k / FPS, fin, lut)) * 24 for k in range(N)]
elif FLOW: KT = [float(66 + k if k <= 117 else 183 + 8 * (1 - np.exp((117 - k) / 8))) for k in range(N)]   # klippets egna bilder, en per bildruta (1,25 gånger så fort), från 2,75 s. Sista biten är bara himmel och bromsar in
elif STIG: KT = [float(73 + 32 * (lambda u: u + .12 * np.sin(np.pi * u) * (1 - u))(kl(k / FPS / 3.9))) for k in range(N)]
else:
    # ffmpegs fps-filter: närmaste bild efter omräkning av tiden
    TB = [round(j * 3.9 / 6.6 / 24 * FPS) for j in range(int(6.6 * 24 + .999))]; KT = [float(max([j for j, b in enumerate(TB) if b <= min(k, TB[-1])])) for k in range(N)]
def bild(kt):
    kt = min(kt, len(K) - 1.001); i, u = int(kt), kt - int(kt)
    if u < 0.02: return K[i]
    if u > 0.98: return K[i + 1]
    a, b = K[i], K[i + 1]; la, lb = (cv2.cvtColor(cv2.resize(x, (640, 360), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY) for x in (a, b))
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); f, g = (cv2.resize(cv2.GaussianBlur(d.calc(x, y, None), (0, 0), 1.5), (W, H)) * 3 for x, y in ((la, lb), (lb, la)))
    X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    pa = cv2.remap(a, X - u * f[..., 0], Y - u * f[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); pb = cv2.remap(b, X - (1 - u) * g[..., 0], Y - (1 - u) * g[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(pa, 1 - u, pb, u, 0)

# marken: palmens fot och kullen kring den följs från klippets första bild (likformig avbildning 2 × 3 per bildruta i klippet)
def spara():
    g0 = cv2.cvtColor(K[0], cv2.COLOR_BGR2GRAY); x0, y0, w, h = 860, 540, 190, 180; mall = g0[y0:y0 + h, x0:x0 + w]; c = np.array([x0, y0], float); s = 1.; ut = [np.array([[1, 0, 0], [0, 1, 0]], float)]
    for i in range(1, 118):
        g = cv2.cvtColor(K[i], cv2.COLOR_BGR2GRAY); bäst = (-1,)
        for ds in (-.004, 0, .004, .008):
            m = cv2.resize(mall, None, fx=s + ds, fy=s + ds, interpolation=cv2.INTER_LINEAR); xa, ya = max(0, int(c[0]) - 12), max(0, int(c[1]) - 6); r = g[ya:ya + m.shape[0] + 40, xa:xa + m.shape[1] + 24]
            n = min(m.shape[0], r.shape[0])   # foten åker ut nertill: bara stammens övre del jämförs
            if n < 60: continue
            r_ = r[:, :]; m_ = m[:max(60, min(m.shape[0], H - int(c[1]) - 25))]
            if r_.shape[0] < m_.shape[0]: continue
            R = cv2.matchTemplate(r_, m_, cv2.TM_CCOEFF_NORMED); _, v, _, l = cv2.minMaxLoc(R)
            if v > bäst[0]:
                dx = dy = 0.
                if 0 < l[0] < R.shape[1] - 1: a, b_, d = R[l[1], l[0] - 1:l[0] + 2]; dx = (a - d) / (2 * (a - 2 * b_ + d) - 1e-9)
                if 0 < l[1] < R.shape[0] - 1: a, b_, d = R[l[1] - 1:l[1] + 2, l[0]]; dy = (a - d) / (2 * (a - 2 * b_ + d) - 1e-9)
                bäst = (v, xa + l[0] + dx, ya + l[1] + dy, s + ds)
        if bäst[0] < .6: print('spåret slut vid klippets bild', i, bäst); break
        v, cx, cy, s = bäst; c = np.array([cx, cy]); ut.append(np.array([[s, 0, cx - s * x0], [0, s, cy - s * y0]]))
    M = np.array(ut)
    kern = np.array([1, 2, 3, 2, 1]) / 9; P = np.pad(M, ((2, 2), (0, 0), (0, 0)), mode='reflect', reflect_type='odd'); jämn = sum(kern[j] * P[j:j + len(M)] for j in range(5)); jämn[0] = M[0]   # bort med mätbruset, inte rörelsen
    print('marken följd till klippets bild', len(M) - 1, 'skillnad mot mätningen högst', np.abs(M - jämn)[:, :, 2].max().round(2), 'px'); return jämn

def lagg(b, vem, k, A2):   # lägger lager/<vem>/<k>.png (alfa) med avbildningen A2 (bild -> skärm)
    l = cv2.imread(f'{HAR}/lager/{vem}/{k:03d}.png', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; l[..., :3] *= l[..., 3:]
    s = float(np.hypot(A2[0, 0], A2[1, 0])); l = cv2.GaussianBlur(l, (0, 0), max(.01, .45 / s - .35)) if s < .8 else l   # mot flimmer när den krymps
    L = cv2.warpAffine(l, A2, (W, H), flags=cv2.INTER_LINEAR); return b * (1 - L[..., 3:]) + L[..., :3] * 255
D = json.load(open(f'{HAR}/lager/data.json')) if DINO or FLYG else None

# rosa dinons väg: tvärs över kullens framsida mot palmen, svagt uppför, i klippets första bild (längs krönet blev det så brant att hon såg ut att sitta). PXM bildpunkter per meter (hon är 1,57 m)
VAG = np.array([[300, 905], [500, 890], [700, 868], [900, 846]], float); PXM, X0, UT_DINO = 175, 585, 2.95
VX = np.arange(300, 901); VY = np.convolve(np.pad(np.interp(VX, VAG[:, 0], VAG[:, 1]), 40, mode='reflect', reflect_type='odd'), np.ones(81) / 81, 'same')[40:-40]; VS = np.concatenate([[0], np.cumsum(np.hypot(1, np.diff(VY)))])
def rosa(b, k, M):
    d = VS[X0 - 300] + D['rosa']['fart'] * k / FPS * PXM; x = float(np.interp(d, VS, VX)); y = float(np.interp(x, VX, VY)); lut = np.arctan2(np.interp(x + 60, VX, VY) - np.interp(x - 60, VX, VY), 120)   # kullens lutning under kroppen
    ax, ay = D['rosa']['ankare']; s = PXM / D['rosa']['pxm']; c, n = s * np.cos(lut), s * np.sin(lut); P = np.array([[c, -n, x - c * ax + n * ay], [n, c, y - n * ax - c * ay], [0, 0, 1]])
    # skuggan på marken: en mjuk mörkgrön oval under kroppen, som palmens
    m = np.zeros((H, W), np.float32); p = M @ [x - 14, y + 1, 1]; cv2.ellipse(m, (int(p[0] * 16), int(p[1] * 16)), (int(84 * M[0, 0] * 16), int(11 * M[0, 0] * 16)), np.degrees(lut), 0, 360, 1, -1, cv2.LINE_AA, 4) if p[1] < H + 100 else None
    m = cv2.GaussianBlur(m, (0, 0), 5)[..., None] * .5; b = b * (1 - m) + b * m * np.array([.55, .72, .62], np.float32)
    return lagg(b, 'rosa', k, (np.vstack([M, [0, 0, 1]]) @ P)[:2])
# flygdinons bana: tid, x, y (kroppens mitt), bildpunkter per modellhöjd. Kommer in när klippets palmkronor lämnat himlen, är ovanför titeln när bokstäverna sätter sig
F_T, F_X, F_Y, F_S = np.array([[1.85, -190, 345, 190], [2.5, 215, 262, 225], [3.2, 610, 190, 240], [4.2, 1110, 172, 250], [5.2, 1500, 172, 250], [6.4, 1880, 150, 250]]).T
def glatt(t, V):   # mjuk kurva genom punkterna
    f = np.linspace(F_T[0] - .6, F_T[-1] + .6, 2000); v = np.interp(f, F_T, V); lo = f < F_T[0]; hi = f > F_T[-1]; v[lo] = V[0] + (f[lo] - F_T[0]) * (V[1] - V[0]) / (F_T[1] - F_T[0]); v[hi] = V[-1] + (f[hi] - F_T[-1]) * (V[-1] - V[-2]) / (F_T[-1] - F_T[-2])
    n = int(.7 / (f[1] - f[0])) | 1; w = np.hanning(n + 2)[1:-1]; v = np.convolve(np.pad(v, n // 2, mode='reflect', reflect_type='odd'), w / w.sum(), 'valid'); return float(np.interp(t, f, v))
def flygdino(b, k):
    t = k / FPS; x, y, s = (glatt(t, V) for V in (F_X, F_Y, F_S)); s /= D['flyg']['pxm']; ax, ay = D['flyg']['ankare']
    return b if x < -200 else lagg(b, 'flyg-g' if LIV else 'flyg', k, np.array([[s, 0, x - s * ax], [0, s, y - s * ay]]))

SPAR = spara() if DINO else None
LSPAR = liv.spara(K[66:184]) if LIV else None
if STIG:   # himlen: klippets egen (utan marken) går över i det första klippets sluthimmel, som skarven i index.html är gjord för
    las = lambda f: cv2.imread(f'{HAR}/flyg/{f}').astype(np.float32); H0 = K[73].astype(np.float32).copy(); H1 = las('slut-himmel.jpg')
    rad = np.median(H0[:, 1000:1500], axis=1); rad[430:] = rad[425:430].mean(0); t0 = las('start-stig.jpg'); fri = 330; tex = t0[:fri] - cv2.GaussianBlur(t0[:fri], (0, 0), 25); H0 = np.repeat(cv2.GaussianBlur(rad[:, None], (1, 61), 0).reshape(H, 1, 3), W, 1)   # radernas ton, utan träd och kullar
    for y in range(0, H, fri): n = min(fri, H - y); H0[y:y + n] += tex[:n] if (y // fri) % 2 == 0 else tex[::-1][:n]
    skjut = lambda h, d: cv2.warpAffine(h, np.array([[1, 0, 0], [0, 1, d]], float), (W, H), borderMode=cv2.BORDER_REFLECT)
def stig(k):
    t = k / FPS; f = bild(KT[k]); u = mjukk((t - 1.2) / 2.9); dy = 1010 * u
    if u <= 0: return f.astype(np.float32)
    # marken = allt som inte hänger ihop med himlen uppifrån (himlen är ljus och varm, konturerna mörka)
    g = cv2.GaussianBlur(f, (0, 0), 1); m = np.zeros((H + 2, W + 2), np.uint8); ljus = (g[..., 2] > 236) & (g[..., 1] > 160) & (g[..., 0] > 165); m[1:-1, 1:-1] = np.where(ljus, 0, 1); q = np.full((H, W), 0, np.uint8); m[0, 1:-1] = 0
    cv2.floodFill(q, m, (5, 5), 255, flags=4 | (255 << 8)); mark = (m[1:-1, 1:-1] != 255).astype(np.uint8); a = cv2.GaussianBlur(mark.astype(np.float32), (0, 0), .9)[..., None]; a = np.clip(a * 1.6 - .5, 0, 1)
    w = mjukk((t - 1.2) / 2.4); him = skjut(H0, .35 * dy) * (1 - w) + skjut(H1, -260 * (1 - mjukk((t - 1.2) / 4.2))) * w
    himv = mjukk((t - 1.2) / .5); e = cv2.GaussianBlur(cv2.dilate(mark, np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 2)[..., None]
    him = him * himv + (f * (1 - e) + H0 * e) * (1 - himv) if himv < 1 else him   # från klippets egen himmel, utan skarv i tiden. Där marken stod: himmelston, annars syns kullen dubbelt
    M = np.array([[1, 0, 0], [0, 1, dy]], float); a = cv2.warpAffine(a, M, (W, H))[..., None]; L = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REPLICATE).astype(np.float32); return him * (1 - a) + L * a
def tvatta(b, k):   # flow: klippet har en liten vit prick (3,2–4,0 s, på väg upp vid x 1015–1045) och en vit fläck i överkanten (från 4 s, x 895) i himlen. Kritkornet avviker högst 21 från himlens ton, de upp till 230
    h = b[:470]; bas = cv2.resize(cv2.medianBlur(cv2.resize(h, (480, 118), interpolation=cv2.INTER_AREA), 41), (W, 470)).astype(np.float32); d = np.abs(h - bas).max(2); m = np.zeros(d.shape, np.uint8)
    m[:, 985:1075] = d[:, 985:1075] > 22
    if 112 <= k < 122: m[:90, 985:1055] = d[:90, 985:1055] > 11   # prickens sista tunna streck
    if k >= 118: m[:90, 830:960] = d[:90, 830:960] > 15
    m = cv2.GaussianBlur(cv2.dilate(m, np.ones((23, 23), np.uint8)).astype(np.float32), (0, 0), 4)[..., None]; b = b.astype(np.float32); b[:470] = b[:470] * (1 - m) + bas * m; return b
def gor(k):
    b = stig(k) if STIG else bild(KT[k]).astype(np.float32)
    if FLOW and k >= 90: b = tvatta(bild(KT[k]), k)
    if DINO and k / FPS < UT_DINO:
        i = min(KT[k], len(SPAR) - 1.001); j = int(i); b = rosa(b, k, SPAR[j] * (1 - i + j) + SPAR[j + 1] * (i - j))
    if LIV and k <= 117: b = liv.trollslanda(liv.glitter(liv.vind(b, k, LSPAR), k, LSPAR), k, D, lagg)
    if FLYG: b = flygdino(b, k)
    return np.clip(b + .5, 0, 255).astype(np.uint8)
if RUTOR:   # var femte bildruta som jpg, för granskning
    os.makedirs(RUTOR, exist_ok=True); list(ThreadPoolExecutor(3).map(lambda k: cv2.imwrite(f'{RUTOR}/{k:03d}.jpg', gor(k)), range(0, N, 5)))
if UT:
    # samma färgmatris som klippet (smpte170m), utan omräkning
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=smpte170m:out_range=tv,format=yuv420p', '-colorspace', 'smpte170m', '-color_range', 'tv', '-c:v', 'libx264', '-crf', '10', '-preset', 'veryfast', '-threads', '3', UT], stdin=subprocess.PIPE)
    with ThreadPoolExecutor(3) as ex:
        for i in range(0, N, 12):
            for b in ex.map(gor, range(i, min(N, i + 12))): ff.stdin.write(b.tobytes())
    ff.stdin.close(); assert ff.wait() == 0; print('klar', UT)
