#!/usr/bin/env python3
"""Prov (Sanna 2026-12-23): zebran med dagens rigg till vänster och samma delar med mjuk mesh-böj till höger.
  python3 produktion/kritans-resa/mesh-prov/zebra-mesh.py ut.mp4        hela provet
  python3 produktion/kritans-resa/mesh-prov/zebra-mesh.py ut.jpg 4.2 5  stillbilder vid de tiderna
Halsen, benen och svansen är nät av punkter som följer en ryggrad (boj). Huvudet och hovarna är stela. Hovarna räknas mot marken (ben)."""
import subprocess, sys
from multiprocessing import Pool
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from scipy.interpolate import LinearNDInterpolator
from scipy.optimize import least_squares
ROT = Path(__file__).resolve().parents[3]; sys.path.insert(0, str(ROT / 'verktyg'))
from djur_rund_riggtest import Djur, fonster, mjuk

FPS, T0, T1 = 25, 1.8, 11.4                       # samma klocka som riggtestet: vila → går → äter
STEG_T, STOD, A = 1.3, 0.64, 36                   # ett steg i sekunder, andel med hoven i marken, halva steglängden (px)
FART = 2 * A / (STOD * STEG_T)                    # marken rullar lika fort som hoven i marken: inget glid
ga = lambda t: fonster(t, 3.0, 7.4)
_T = np.arange(0, 14, 0.01); _S = np.cumsum([ga(t) for t in _T]) * 0.01 * FART
mark = lambda t: np.interp(t, _T, _S)

def R(a): c, s = np.cos(a), np.sin(a); return np.stack([np.stack([c, -s], -1), np.stack([s, c], -1)], -2)
def runt(a, p, d=(0, 0)): M = np.eye(3); M[:2, :2] = R(np.radians(a)); M[:2, 2] = np.array(p) - M[:2, :2] @ p + d; return M

# hela figuren lite mindre kring fötterna, så att öron och svans får plats i 1024-rutan (vänstra sidan skalas lika mycket i ruta)
LITEN = .9; LIT = np.array([[LITEN, 0, 512 * (1 - LITEN)], [0, LITEN, 960 * (1 - LITEN)], [0, 0, 1]]); cv2.setNumThreads(1)

def boj(P, theta):
    """P: ryggradens punkter (n,2), theta: vinkeln i varje punkt (rad). Ger de böjda punkterna; längden är oförändrad."""
    d = np.einsum('nij,nj->ni', R((theta[1:] + theta[:-1]) / 2), np.diff(P, axis=0))
    return np.vstack([P[:1], P[0] + np.cumsum(d, 0)])

def nat(im, s, P, theta, M):
    """Drar bilden (förmultiplicerad) över nätet. s(pts) = var på ryggraden (0–1) varje punkt sitter; M läggs på efteråt."""
    M = LIT @ M; x0, y0, x1, y1 = Image.fromarray(im[..., 3]).getbbox(); pts = np.stack(np.meshgrid(np.arange(x0 - 16, x1 + 17, 6), np.arange(y0 - 16, y1 + 17, 6)), -1).reshape(-1, 2).astype(float)
    u, n = np.clip(s(pts), 0, 1), np.linspace(0, 1, len(P)); C = boj(P, theta)
    pu, cu = (np.stack([np.interp(u, n, Q[:, i]) for i in (0, 1)], -1) for Q in (P, C))
    ny = cu + np.einsum('nij,nj->ni', R(np.interp(u, n, theta)), pts - pu); ny = ny @ M[:2, :2].T + M[:2, 2]
    a = np.maximum(np.floor(ny.min(0)).astype(int), 0); b = np.minimum(np.ceil(ny.max(0)).astype(int), 1024)
    # viker sig nätet? ytan i varje ruta som har bild (minst 1 = orörd, under 0 = vikt)
    kol = len(np.arange(x0 - 16, x1 + 17, 6)); G, a0 = ny.reshape(-1, kol, 2), pts.astype(int).clip(0, 1023); syns = im[a0[:, 1], a0[:, 0], 3].reshape(-1, kol)[:-1, :-1] > 128
    dx, dy = np.diff(G, axis=1)[:-1] / 6, np.diff(G, axis=0)[:, :-1] / 6; nat.minst = min(getattr(nat, 'minst', 1), (dx[..., 0] * dy[..., 1] - dx[..., 1] * dy[..., 0])[syns].min())
    # kartan räknas var tredje pixel och fylls i linjärt
    m = LinearNDInterpolator(ny, pts)(*np.meshgrid(np.arange(a[0], b[0] + 3, 3), np.arange(a[1], b[1] + 3, 3))).astype(np.float32)
    gx, gy = np.meshgrid(np.arange(b[0] - a[0], dtype=np.float32) / 3, np.arange(b[1] - a[1], dtype=np.float32) / 3); m = np.nan_to_num(cv2.remap(m, gx, gy, cv2.INTER_LINEAR), nan=-99)
    ut = np.zeros_like(im); ut[a[1]:b[1], a[0]:b[0]] = cv2.remap(im, m[..., 0], m[..., 1], cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0)); return ut

stel = lambda im, M: cv2.warpAffine(im, (LIT @ M)[:2], (1024, 1024), flags=cv2.INTER_LINEAR)
def linje(p, a, b): n = np.array([-(b[1] - a[1]), b[0] - a[0]], float); return (p - a) @ n / np.hypot(*n)

# halsen: mellan bogen (BAS) och nacken (NACKE). Allt till vänster om nacken är huvud och stelt.
BAS, NACKE = np.array([[285, 700], [422, 530]], float), np.array([[222, 590], [300, 350]], float)
def halsen(p): b, h = np.maximum(-linje(p, *BAS), 0), np.maximum(linje(p, *NACKE), 0); return b / np.maximum(b + h, 1e-6)
HALS = np.linspace(BAS.T @ [.72, .28], NACKE.T @ [.72, .28], 30)   # närmare strupen än manken: strupen trycks inte ihop
FAS = {'ben-2': 0, 'ben-4': .25, 'ben-1': .5, 'ben-3': .75}   # gång i fyra takter: bak, fram på samma sida, sedan andra sidan
SVANS = np.array([[858, 580], [890, 610], [915, 655], [935, 705], [955, 780]], float)

class Mesh(Djur):
    def __init__(s, *a):
        super().__init__(*a); s.P = {}
        for k, im in s.B.items(): q = np.asarray(im, np.float32); s.P[k] = np.dstack([q[..., :3] * q[..., 3:] / 255, q[..., 3]]).round().astype(np.uint8)

    def ben(s, k, t, KR):
        """Vinklar för höft, knä och hov så att hoven hamnar exakt där steget säger. Frambenets hov viks bakåt, bakbenets framåt."""
        x, y = s.vp[k]; bott = Image.fromarray(s.P[k][..., 3]).getbbox()[3] - 7; P = np.stack([np.full(80, float(x)), np.linspace(y, bott, 80)], -1); L = bott - y
        g = ga(t); f = (t / STEG_T + FAS[k]) % 1; fram = k in ('ben-3', 'ben-4'); u = max(0, (f - STOD) / (1 - STOD))
        mx = A * (1 - 2 * mjuk(u)) if u else A * (2 * f / STOD - 1); lyft = 20 * np.sin(np.pi * u) ** 1.3 * g; slapp = .65 * np.sin(np.pi * u) * g   # i luften hänger hoven med benet, i marken är den plan
        mal = np.array([x + mx * g, bott - lyft]); u_ = np.linspace(0, 1, 80); kna, ank = (np.clip((u_ - a) / (b - a), 0, 1) for a, b in ((.22, .68), (.66, .88)))
        th = lambda v: v[0] + v[1] * kna + (slapp - 1) * (v[0] + v[1]) * ank
        H = KR[:2, :2] @ [x, y] + KR[:2, 2]
        # så nära målet det går; knäet viks bara åt sitt håll
        v = least_squares(lambda v: boj(P, th(v))[-1] - P[0] + H - mal, [.15, -.35] if fram else [-.15, .35], bounds=([-1, -1.6], [1, 0]) if fram else ([-1, 0], [1, 1.6])).x
        s.koll = max(getattr(s, 'koll', 0), np.hypot(*(boj(P, th(v))[-1] - P[0] + H - mal)))
        return nat(s.P[k], lambda p: (p[:, 1] - y) / L, P, th(v), runt(0, (0, 0), H - [x, y]))

    def rita(s, t):
        st = s.lage(t); g = ga(t); at = lambda d: fonster(t - d, 7.3, 11.3, 1.1); w = 2 * np.pi * t / STEG_T
        # kroppen: sjunker lite så att benen räcker, gungar två gånger per steg, bogen sänks när den äter
        KR = runt(0.35 * np.sin(w) * g - 0.7 * at(0), (640, 690), (0, 6 * g + 1.5 * np.cos(2 * w) * g + .2 + at(0)))
        n = np.linspace(0, 1, 30); nick = 2.5 * np.sin(2 * w + .6) * g + 0.6 * st['luta'] * (1 - g)
        tugg = 1.6 * np.sin(t * 2 * np.pi * 1.6) * fonster(t, 8.6, 10.6)
        th = np.radians(-23 * at(0) * np.clip(n / .6, 0, 1) - 17 * at(.16) * np.clip((n - .3) / .7, 0, 1) + (nick + tugg) * n)
        C = boj(HALS, th); HU = np.eye(3); HU[:2, :2] = R(th[-1]); HU[:2, 2] = C[-1] - HU[:2, :2] @ HALS[-1]; HU = KR @ HU
        ut = Image.new('RGBA', (1024, 1024))
        for k in s.R['lager']:
            q = s.P[k]
            if k.startswith('ben'): q = s.ben(k, t, KR)
            elif k == 'svans':
                m = np.linspace(0, 1, 40); S = np.stack([np.interp(m, np.linspace(0, 1, 5), SVANS[:, i]) for i in (0, 1)], -1)
                e = SVANS[-1] - SVANS[0]; q = nat(q, lambda p: (p - SVANS[0]) @ e / (e @ e), S, np.radians(14 * m * np.sin(2 * np.pi * t / 2.2 - 1.8 * m) + 4 * np.sin(2 * np.pi * t / 2.2)), KR)
            elif k == 'body': an = np.eye(3); an[1, 1] = 1 + 0.014 * np.sin(2 * np.pi * t / 2.6); an[1, 2] = 640 * (1 - an[1, 1]); q = stel(q, KR @ an)
            elif k == 'huvud': q = nat(q, halsen, HALS, th, KR)
            else: q = stel(q, HU @ runt(st[k] - 5 * np.sin(2 * w - .5) * g - 10 * (at(0) - at(.25)), s.vp[k]))
            a = q[..., 3:].astype(np.float32); im = Image.fromarray(np.dstack([np.where(a > 0, q[..., :3] * 255. / np.maximum(a, 1), 0).clip(0, 255), a]).astype(np.uint8))
            if k != s.R['lager'][0]:
                sk = s.R['skugga']; a = im.getchannel('A').filter(ImageFilter.GaussianBlur(sk[0])).transform(im.size, Image.AFFINE, (1, 0, -sk[1], 0, 1, -sk[2]))
                a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * sk[3]); sh = Image.new('RGBA', im.size, (70, 40, 15, 0)); sh.putalpha(a); ut.alpha_composite(sh)
            ut.alpha_composite(im)
            if k == 'huvud':                       # ansiktet ritas i vila och följer det stela huvudet
                lag = Image.new('RGBA', (1024, 1024)); s.ansikte(lag, {**st, 'huvud': 0, 'ned': 0, 'gung': 0}, s.vp['huvud']); I = np.linalg.inv(LIT @ HU)
                ut.alpha_composite(lag.transform(lag.size, Image.AFFINE, tuple(I[:2].ravel()), resample=Image.BICUBIC))
        return ut

W, H, SK = 800, 720, 800 / 1024
FONT = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 30)
def ruta(t):
    if not hasattr(ruta, 'd'): z = ROT / 'assets/rekvisita/zebra-fyra'; ruta.d = [Djur(z, 'zebra', 0), Mesh(z, 'zebra', 0)]
    ut = Image.new('RGB', (2 * W, H))
    for j, d in enumerate(ruta.d):
        f = Image.new('RGB', (W, H), (205, 232, 168)); q = ImageDraw.Draw(f); mk = 640; q.rectangle([0, mk - 26, W, H], fill=(186, 214, 150))
        for i in range(-3, 9):                     # små grässtrån på marken: de rullar åt höger när zebran går
            x = i * 170 + (mark(t) * SK) % 170
            for dx in (-7, 0, 7): q.line([x + dx * .4, mk + 34, x + dx, mk + 18], fill=(140, 176, 104), width=4)
        n = W if j else round(W * LITEN); im = d.rita(t).resize((n, n), Image.LANCZOS); f.paste(im, (round((W - n) / 2), mk + 8 - round(960 * n / 1024)), im)
        q.text((24, 20), ['I dag', 'Mesh'][j], font=FONT, fill=(70, 80, 50)); ut.paste(f, (j * W, 0))
    return np.asarray(ut), (getattr(ruta.d[1], 'koll', 0), nat.minst)

if __name__ == '__main__':
    ut, still = sys.argv[1], [float(v) for v in sys.argv[2:]]; ts = still or np.arange(T0, T1, 1 / FPS)
    with Pool(4) as p:
        if still: rs = p.map(ruta, ts); Image.fromarray(np.vstack([r[0] for r in rs])).save(ut, quality=90); print([np.round(r[1], 2).tolist() for r in rs]); sys.exit()
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{2 * W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', ut], stdin=subprocess.PIPE)
        fel, minst = 0, 1
        for b, k in p.imap(ruta, ts): ff.stdin.write(b.tobytes()); fel, minst = max(fel, k[0]), min(minst, k[1])
        ff.stdin.close(); assert ff.wait() == 0; print(ut, f'hovarnas största avstånd från steget: {fel:.1f} px, minsta nätruta: {minst:.2f} (ska vara över 0)')
