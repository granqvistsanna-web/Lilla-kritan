#!/usr/bin/env python3
"""134, Sanna 29/12 ("polish drawing", "improve drawing"): underlaget till fikapausens två teckningar. Kör före ../../../produktion/kritans-resa/stopp/klipp-london.py.
Skriver ros-stjalk.png (stjälk och två blad, av bladen i ros-1.png), ros-buske.png (rosen utan stjälk, i återblickens buske: som förut),
fisk-form.png och ros-form.png (det kritan ritar först: fisken, blomman) och kritans streck i stopp/london-detaljer.json, mätta ur bilderna."""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
L = Path(__file__).resolve().parent; DET = L.parents[2] / 'produktion/kritans-resa/stopp/london-detaljer.json'
oppna = lambda n: Image.open(L / f'{n}.png').convert('RGBA')
WH = (900, 1200)          # rosens ruta. Lagren: mitt x, y, höjd utslagen, storlek i teckningen (= ROS_LAGER i matt.json)
LAGER = [[450, 600, 1200, 1.0], [450, 350, 690, .84], [454, 346, 482, .88], [454, 333, 286, .98]]
def kurva(p, n=40):
    """Catmull-Rom genom punkterna, tätt samplad"""
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); ut = []
    for i in range(1, len(q) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = q[i - 1:i + 3]
        ut.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return np.vstack([*ut, p[-1:]])
def bana(p, steg=22, sluten=False):
    """punkterna som en mjuk bana, jämnt fördelade var `steg` px"""
    p = np.asarray(p, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; u = np.linspace(0, s[-1], max(3, round(s[-1] / steg) + 1)); q = np.stack([np.interp(u, s, p[:, i]) for i in (0, 1)], 1)
    e = np.vstack([q[-2], q, q[1]]) if sluten else np.vstack([2 * q[0] - q[1], q, 2 * q[-1] - q[-2]])
    return f'M {q[0][0]:.1f} {q[0][1]:.1f}' + ''.join(f' C {b[0] + (c[0] - a[0]) / 6:.1f} {b[1] + (c[1] - a[1]) / 6:.1f} {c[0] - (d[0] - b[0]) / 6:.1f} {c[1] - (d[1] - b[1]) / 6:.1f} {c[0]:.1f} {c[1]:.1f}' for a, b, c, d in zip(e, e[1:], e[2:], e[3:]))
rak = lambda *p: 'M ' + ' L '.join(f'{x} {y}' for x, y in p)
def rand(m, slat=7):
    """maskens ytterkant, sluten och slätad"""
    import cv2
    c = max(cv2.findContours(m.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0].astype(float); c = nd.gaussian_filter1d(c, slat, axis=0, mode='wrap'); return np.vstack([c, c[:1]])

# ---- rosen ----
def stjalken():
    r1 = np.asarray(oppna('ros-1')).copy(); h, w = r1.shape[:2]; yy, xx = np.mgrid[:h, :w]; ax, ay = 291, 222          # bladens fäste; det nedre bladet tas bort
    k = 3; im = Image.new('RGBA', (WH[0] * k, WH[1] * k)); d = ImageDraw.Draw(im)
    mitt = kurva([(454, 520), (450, 700), (440, 880), (450, 1040), (468, 1176)], 60)
    for r, f in ((24, '#4F8F48'), (20, '#6FAE5F')): [d.ellipse([(x - r) * k, (y - r) * k, (x + r) * k, (y + r) * k], fill=f) for x, y in mitt]
    [d.ellipse([(x - 10 - 4) * k, (y - 4) * k, (x - 10 + 4) * k, (y + 4) * k], fill='#93C77C') for x, y in mitt[::1]]          # ljuset längs stjälkens vänstra sida
    im = im.resize(WH, Image.LANCZOS); blad = []
    for sida, fast, skala, vrid in ((-1, (441, 885), 1.16, -4), (1, (447, 1010), 1.16, 6)):
        b = r1.copy(); b[..., 3] = np.where(((xx - ax) * sida > -2) & (yy < ay + 2 + .3 * abs(xx - ax)), b[..., 3], 0); lab, n = nd.label(b[..., 3] > 60); st = nd.sum(b[..., 3] > 60, lab, range(1, n + 1)); b[..., 3] = np.where(nd.binary_dilation(lab == int(np.argmax(st)) + 1, iterations=2), b[..., 3], 0)
        # bladet flyttas så att fästet hamnar i mitten av en stor ruta, skalas och vrids kring det
        B = Image.new('RGBA', (1200, 1200)); B.alpha_composite(Image.fromarray(b), (600 - ax, 600 - ay)); B = B.rotate(vrid, Image.BICUBIC, center=(600, 600)); z = round(1200 * skala); B = B.resize((z, z), Image.LANCZOS)
        ny = Image.new('RGBA', WH); ny.paste(B, (round(fast[0] - z / 2), round(fast[1] - z / 2))); blad.append((np.asarray(ny)[..., 3] > 128, fast, sida)); under = ny.copy(); under.alpha_composite(im); im = under
    im.save(L / 'ros-stjalk.png', optimize=True); return blad, mitt
def pa_plats(namn, i):
    x, y, h, s = LAGER[i]; im = oppna(namn); h = h * s; k = h / im.height; im = im.resize((round(im.width * k), round(h)), Image.LANCZOS); o = (round(x - im.width / 2), round(y - im.height / 2)); return im, o, k
def rosen():
    blad, mitt = stjalken(); hel = np.zeros((WH[1], WH[0]), bool); M = []; O = []
    for i in (1, 2, 3):
        im, o, k = pa_plats(f'ros-{i + 1}', i); R = Image.new('RGBA', WH); R.alpha_composite(im, o); M.append(nd.binary_fill_holes(np.asarray(R)[..., 3] > 128)); O.append((o, k, im.width / k))
    a = np.zeros((WH[1], WH[0], 4), 'uint8'); a[..., 3] = M[0] * 255; Image.fromarray(a).save(L / 'ros-form.png')
    def streck(lag, p, x0, gomd=None):
        """en inre linje, avläst på bilden visad i 390 px (x0: dess vänsterkant), utan det som ligger bakom nästa lager"""
        o, k, w = O[lag]; f = max(w, WHQ[lag]) / 390.; q = kurva([((x - x0) * f * k + o[0], y * f * k + o[1]) for x, y in p])
        if gomd is not None: q = q[[not gomd[min(max(int(y), 0), WH[1] - 1), min(max(int(x), 0), WH[0] - 1)] for x, y in q]]
        return bana(q) if len(q) > 12 and np.hypot(*(q[-1] - q[0])) > 14 else None
    WHQ = [oppna(f'ros-{i}').height for i in (2, 3, 4)]
    g3, g4 = (nd.binary_dilation(m, iterations=3) for m in M[1:])
    ut = [streck(0, p, 400, g3) for p in ([(497, 30), (479, 60), (474, 100), (485, 140), (509, 167)], [(613, 12), (640, 40), (648, 80), (630, 131)], [(763, 112), (740, 97), (700, 92), (665, 103), (630, 131)], [(520, 326), (570, 308), (593, 283)], [(695, 297), (697, 255), (681, 220)])]
    ut += [bana(rand(M[1]), 26, True)] + [streck(1, p, 800, g4) for p in ([(897, 65), (898, 110), (915, 148), (937, 172)], [(1085, 68), (1080, 110), (1053, 157)], [(1141, 245), (1115, 210), (1075, 194)], [(970, 352), (1010, 305), (1019, 262)], [(846, 232), (890, 240), (935, 234)])]
    ut += [bana(rand(M[2]), 22, True)] + [streck(2, p, 1200) for p in ([(1238, 90), (1300, 118), (1380, 165), (1425, 215), (1440, 270), (1446, 312), (1438, 364)], [(1584, 92), (1520, 110), (1450, 142), (1418, 195)], [(1386, 88), (1404, 76), (1436, 84), (1434, 106), (1400, 118), (1350, 108), (1332, 82), (1352, 56), (1408, 45), (1464, 54), (1486, 84), (1470, 104)])]
    # stjälken: två linjer från blomman, och bladen med en mittnerv
    s = mitt[[not M[0][min(int(y), 1199), int(x)] for x, y in mitt]]; n = np.gradient(s, axis=0); n = np.stack([-n[:, 1], n[:, 0]], 1) / np.hypot(*n.T)[:, None]; ut.append(bana(np.vstack([s + 21 * n, (s - 21 * n)[::-1]]), 24))
    for m, (fx, fy), sida in blad: c = rand(m, 6)[:-1]; i = int(np.argmin(np.hypot(c[:, 0] - fx, c[:, 1] - fy))); c = np.roll(c, -i, 0); ut.append(bana(c[np.min(np.hypot(c[:, None, 0] - mitt[None, ::6, 0], c[:, None, 1] - mitt[None, ::6, 1]), axis=1) > 23], 30)); sp = c[int(np.argmax(np.hypot(c[:, 0] - fx, c[:, 1] - fy)))]; f = np.array([fx, fy]); ut.append(bana(kurva([f + .14 * (sp - f), f + .45 * (sp - f) + [0, 8], f + .8 * (sp - f)]), 40))
    return [d for d in ut if d]
def buske():
    """rosen utan stjälk, exakt som före 29/12: sitter i återblickens rosenbuske"""
    ut = Image.new('RGBA', (1060, 900))
    for i, (x, y, h, s) in enumerate([[530, 470, 850, .97], [530, 445, 810, .76], [535, 440, 565, .8], [535, 425, 335, .96]]): im = oppna(f'ros-{i + 1}'); im = im.resize((round(im.width * h * s / im.height), round(h * s)), Image.LANCZOS); ut.alpha_composite(im, (round(x - im.width / 2), round(y - im.height / 2)))
    ut.save(L / 'ros-buske.png', optimize=True)

# ---- fisken: rutan är 1400 × 760 ----
STJART = [[(712, 128), (722, 90), (738, 56)], [(766, 138), (812, 118), (858, 104)]]          # strecken i stjärtfenan, i teckningen och i bilden (klipp-london.py)
def fisken():
    a = np.asarray(oppna('fisk-pommes-fika').resize((1400, 760), Image.LANCZOS)).astype(float); varm = nd.binary_opening((a[..., 0] - a[..., 2] > 60) & (a[..., 3] > 128), iterations=2); lab, n = nd.label(varm); st = nd.sum(varm, lab, range(1, n + 1)); fisk = nd.binary_fill_holes(lab == int(np.argmax(st)) + 1)
    pommes = rand(nd.binary_fill_holes(lab == int(np.argsort(st)[-2]) + 1), 4)
    b = np.zeros((760, 1400, 4), 'uint8'); b[..., 3] = fisk * 255; Image.fromarray(b).save(L / 'fisk-form.png')
    fat = rand(nd.binary_fill_holes(a[..., 3] > 128), 8); fat = fat[:-1]; kvar = np.array([not (fisk[max(int(y) - 14, 0):int(y) + 14, max(int(x) - 14, 0):int(x) + 14].any()) and not (y < 262 and 640 < x < 1262) for x, y in fat]); i = int(np.argmax(~kvar & np.roll(kvar, -1))); fat, kvar = np.roll(fat, -i - 1, 0), np.roll(kvar, -i - 1); lab, n = nd.label(kvar); st = nd.sum(kvar, lab, range(1, n + 1)); fat = fat[lab == int(np.argmax(st)) + 1]; mitt = np.array([700, 330]); fat = fat + 7 * (mitt - fat) / np.hypot(*(mitt - fat).T)[:, None]
    return [bana(pommes, 14, True) + ' Z'], [
        bana(kurva([(172, 326), (252, 346), (336, 384), (385, 434), (404, 480), (390, 530)])), *(bana(kurva(p)) for p in STJART),          # den vikta kanten, och två streck i stjärten
        rak((775, 282), (828, 270), (1042, 420), (1038, 470), (982, 484), (775, 338), (775, 282)), rak((972, 302), (1214, 207), (1258, 232), (1254, 276), (1014, 374), (963, 342), (972, 302)),
        rak((1018, 278), (872, 191), (828, 200), (826, 245), (960, 335)), rak((915, 213), (985, 133), (1040, 142), (1046, 184)), rak((966, 240), (1115, 153), (1165, 168), (1170, 195), (1096, 248)),
        rak((942, 520), (1180, 424), (1228, 448), (1222, 490), (996, 600), (942, 570), (942, 520)), rak((800, 348), (662, 415), (657, 468), (710, 494), (764, 468)), rak((868, 402), (768, 448), (765, 494), (826, 517)), rak((925, 450), (835, 490), (830, 540), (884, 562), (940, 538)),
        rak((1120, 338), (1168, 360), (1168, 410), (1122, 427), (1042, 388)), rak((1208, 302), (1268, 324), (1272, 372), (1216, 398), (1172, 380)), rak((1222, 402), (1286, 428), (1292, 480), (1242, 503), (1228, 492)),
        bana(kurva([(766, 520), (740, 582), (690, 630), (640, 642), (588, 626), (540, 582), (515, 528)])) + ' L 766 520', rak((640, 528), (640, 612)), rak((640, 528), (576, 590)), rak((640, 528), (704, 588)),          # citronen
        bana(fat, 60), bana(kurva([(66, 482), (190, 565), (420, 642), (700, 664), (980, 642), (1210, 566), (1336, 482)]), 60)]          # fatets kant, och listen under den
if __name__ == '__main__':
    buske(); D = json.loads(DET.read_text()); D['ros'], (D['pommes'], D['fisk']) = rosen(), fisken(); DET.write_text(json.dumps(D, indent=1) + '\n'); print({k: len(v) for k, v in D.items()})          # pommes: hela högens form, den lyser gult på "chips"
