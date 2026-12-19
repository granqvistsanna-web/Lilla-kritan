"""huvuden/bygg.py: triceratopsens huvud i fler vinklar ur Sannas Flow-ark (huvuden/ark.jpg, 19/12).
Varje vinkel = ett huvud och en krage med pannhornen (en bit), skalade till riggens huvudhöjd, omfärgade till riggens blå,
med 4 px vit kant (tunn_kant), lagda i riggens 1024-ruta så att halsen sitter vid huvudets vridpunkt. Skriver cut/vy-<namn>-{huvud,krage}.png
och vyer.json (ögon, mun och kinder per vinkel). Kör: python3 assets/karaktarer/triceratopsen/huvuden/bygg.py"""
import json, sys, subprocess, numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage
H = Path(__file__).parent; R = H.parent
# vinkel: huvudbit, kragbit, spegla, kragens läge mot huvudet (bråkdel av huvudets bredd/höjd), ansiktet i huvudets bråkdelar
VY = json.load(open(H / 'vyer-spec.json'))
FRAM_H = 498; FRAM_BOTTEN = 770; FRAM_MITT = 390
ref = np.asarray(Image.open(R / 'cut/triceratops-huvud.png').convert('RGB')).reshape(-1, 3)
al = np.asarray(Image.open(R / 'cut/triceratops-huvud.png'))[..., 3].reshape(-1)
hsv = lambda x: np.asarray(Image.fromarray(x.astype(np.uint8).reshape(-1, 1, 3)).convert('HSV')).reshape(-1, 3).astype(float)
def hudfarg(rgb, mask):
    h = hsv(rgb[mask]); h = h[(h[:, 1] > 60) & (h[:, 2] > 120)]; return np.median(h, 0)
MAL = hudfarg(ref, al > 250)
_k = Image.open(R / 'cut/triceratops-ora-1.png'); KRAGE = hudfarg(np.asarray(_k.convert('RGB')).reshape(-1, 3), np.asarray(_k)[..., 3].reshape(-1) > 250)   # kragens mörkare blå
def farga(a, mal=MAL):
    """flyttar bitens blå mot riggens: samma nyans, mättnad och ljushet relativt bitens egen hud"""
    rgb = a[..., :3].reshape(-1, 3).astype(float); m = a[..., 3].reshape(-1) > 250
    bas = hudfarg(rgb, m); h = hsv(rgb); bla = (h[:, 1] > 40) & (abs(h[:, 0] - bas[0]) < 25)
    n = h.copy(); n[bla, 0] = mal[0]; n[bla, 1] = np.clip(h[bla, 1] * mal[1] / bas[1], 0, 255); n[bla, 2] = np.clip(h[bla, 2] * mal[2] / bas[2], 0, 255)
    ut = np.asarray(Image.fromarray(n.astype(np.uint8).reshape(-1, 1, 3), 'HSV').convert('RGB')).reshape(a.shape[:2] + (3,))
    return np.dstack([ut, a[..., 3]]).astype(np.uint8)
def bit(n, spegel):
    im = Image.open(H / f'cut/bit-{n:02d}.png').convert('RGBA')
    return im.transpose(Image.FLIP_LEFT_RIGHT) if spegel else im
def hullar(m):
    """varje horns konvexa hölje (hornen är koner), så att kritkornens fläckar blir ett helt horn"""
    from PIL import ImageDraw
    lab, n = ndimage.label(m); ut = Image.new('L', m.shape[::-1]); d = ImageDraw.Draw(ut)
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i); pts = np.c_[xs, ys]
        pts = pts[np.lexsort((pts[:, 1], pts[:, 0]))]
        kryss = lambda o, a, b: (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
        lo, hi = [], []
        for p in pts:
            while len(lo) > 1 and kryss(lo[-2], lo[-1], p) <= 0: lo.pop()
            lo.append(tuple(p))
        for p in pts[::-1]:
            while len(hi) > 1 and kryss(hi[-2], hi[-1], p) <= 0: hi.pop()
            hi.append(tuple(p))
        d.polygon([tuple(map(int, q)) for q in lo[:-1] + hi[:-1]], fill=255)
    return np.asarray(ut) > 0
ut = {}
for namn, v in VY.items():
    hb, kb = bit(v['huvud'], v.get('spegel')), bit(v['krage'], v.get('spegel'))
    s = FRAM_H * v.get('hojd', 1) / np.ptp(np.nonzero(np.asarray(hb)[..., 3] > 128)[0])
    hb = hb.resize((round(hb.width * s), round(hb.height * s)), Image.LANCZOS); kb = kb.resize((round(kb.width * s * v.get('kskala', 1)), round(kb.height * s * v.get('kskala', 1))), Image.LANCZOS)
    hx, hy = round(FRAM_MITT - hb.width / 2 + v.get('dx', 0) * hb.width), round(FRAM_BOTTEN - hb.height + v.get('dy', 0) * hb.height)
    kx, ky = round(hx + v['kx'] * hb.width - kb.width / 2), round(hy + v['ky'] * hb.height - kb.height / 2)
    for del_, b, x, y in [('huvud', hb, hx, hy), ('krage', kb, kx, ky)]:
        d = Image.new('RGBA', (1024, 1024), (255, 255, 255, 0)); d.paste(b, (x, y), b)
        # bara själva biten: arkets vita klistermärkeskant och grå skugga tas bort (tunn_kant lägger en ny), annars blir de vita bågar runt hakan
        dd = np.asarray(d).copy(); rgb = dd[..., :3].astype(int)
        farg = (dd[..., 3] > 128) & ~((rgb.min(2) > 200) & (rgb.max(2) - rgb.min(2) < 40))
        lab, n = ndimage.label(farg); stor = np.argmax(ndimage.sum(farg, lab, range(1, n + 1))) + 1 if n else 0
        hel = ndimage.binary_fill_holes(lab == stor)   # bara den största biten: lösa streck ur arkets skugga följer inte med
        dd[~hel] = [255, 255, 255, 0]; d = Image.fromarray(dd)
        a = np.asarray(d).copy(); a[a[..., 3] == 0, :3] = 255
        rgb = a[..., :3].astype(int); a[(rgb.min(2) > 205) & (rgb.max(2) - rgb.min(2) < 30), :3] = 255   # arkets grå skugga runt klistermärket blir vit, annars får den egen kant
        a = farga(a, MAL if del_ == 'huvud' else KRAGE)
        if del_ == 'krage':   # pannhornen (gräddvita) blir ett eget lager ovanpå huvudet, annars göms de bakom det
            h = hsv(a[..., :3].reshape(-1, 3)).reshape(a.shape[:2] + (3,)); gradde = (a[..., 3] > 128) & (np.abs(h[..., 0] - KRAGE[0]) > 30) & (h[..., 2] > 70)   # allt som inte är blått: hornen med sin bruna kontur
            gradde = ndimage.binary_opening(gradde, iterations=2); lab, n = ndimage.label(gradde)
            if n: gradde = np.isin(lab, [i + 1 for i, s_ in enumerate(ndimage.sum(gradde, lab, range(1, n + 1))) if s_ > 400])
            hm = ndimage.binary_dilation(hullar(gradde) & ndimage.binary_dilation(gradde, iterations=4), iterations=1)   # hornets hölje men bara nära hornet, ingen krage mellan två horn & (a[..., 3] > 0)   # hela hornet med sin kontur, inte kritkornens fläckar
            # varje pannhorn flyttas så att foten sitter strax ovanför sitt öga (som framhuvudets), lutat mot nosen; bortre hornet lite mindre
            lab, n = ndimage.label(hm); delar = sorted([lab == i + 1 for i in range(n) if (lab == i + 1).sum() > 600], key=lambda m: np.nonzero(m)[1].mean())
            ogon = sorted(v['oga'], key=lambda o: o[0]); hp = v.get('horn_plats') or [[o[0], o[1] - 0.2] for o in ogon]
            if len(hp) < len(delar): hp = hp + [[hp[-1][0] + 0.16, hp[-1][1] - 0.04]]
            ho = np.zeros_like(a); ho[..., :3] = 255
            for j, m in sorted(enumerate(delar), key=lambda t: -t[0] if v.get('bortre_forst') else t[0]):
                ys, xs = np.nonzero(m); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
                bit_ = a[y0:y1, x0:x1].copy(); bit_[~m[y0:y1, x0:x1]] = [255, 255, 255, 0]
                sk = 0.9 if j == (len(delar) - 1 if not v.get('spegel') else 0) and len(delar) > 1 else 1.0
                im_ = Image.fromarray(bit_); im_ = im_.resize((round(im_.width * sk * v.get('hskala', 0.9)), round(im_.height * sk * v.get('hskala', 0.9))), Image.LANCZOS)
                im_ = im_.rotate(v.get('hlut', 12), resample=Image.BICUBIC, expand=True)   # + = toppen mot nosen (vänster)
                fx, fy = hx + hp[min(j, len(hp) - 1)][0] * hb.width, hy + hp[min(j, len(hp) - 1)][1] * hb.height
                t = Image.fromarray(ho); t.alpha_composite(im_, (int(fx - im_.width / 2), int(fy - im_.height * 0.85))); ho = np.asarray(t).copy()
            a = a.copy(); hm = ndimage.binary_dilation(hm, iterations=3) & (a[..., 3] > 0); a[hm] = [255, 255, 255, 0]   # hornen tas ur kragen (de sitter nu på huvudet)
            fh = R / f'cut/vy-{namn}-horn.png'; Image.fromarray(ho).save(fh)
            subprocess.run([sys.executable, str(R.parent.parent.parent / 'verktyg/tunn_kant.py'), '4', str(fh)], check=True, capture_output=True)
        f = R / f'cut/vy-{namn}-{del_}.png'; Image.fromarray(a).save(f)
        subprocess.run([sys.executable, str(R.parent.parent.parent / 'verktyg/tunn_kant.py'), '4', str(f)], check=True, capture_output=True)
    W, Hh = hb.width, hb.height
    P = lambda p: [round(hx + p[0] * W), round(hy + p[1] * Hh)]
    ut[namn] = {'huvud': f'cut/vy-{namn}-huvud.png', 'krage': f'cut/vy-{namn}-krage.png', 'pannhorn': f'cut/vy-{namn}-horn.png',
                'oga': [P(o[:2]) + [round(o[2] * W)] for o in v['oga']], 'mun': P(v['mun'][:2]) + [round(v['mun'][2] * W)],
                'kinder': [P(k[:2]) + [round(k[2] * W)] for k in v['kinder']], 'horn': P(v['horn'])}
json.dump(ut, open(R / 'vyer.json', 'w'), indent=1); print(json.dumps(ut))
