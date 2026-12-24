#!/usr/bin/env python3
"""Instrumentens rörliga delar, klippta ur bilderna i assets/rekvisita/gissa-ljudet-musikinstrument/cut/ (orörda), så att de spelas på riktigt
(Sanna 2026-12-24: "improve animations of instrument playing music overall").   python3 bygg.py [piano gitarr …]   -> delar/<sak>/*.png (inte i git)
Trumman, flöjten, triangeln och maracasen har redan de lager som behövs. Hjälpen (poly, mjuk, steg …) är ../../gissa-ljudet-hemma/delar/bygg.py."""
import importlib.util, shutil, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parent; CUT = HAR.parents[4] / 'assets/rekvisita/gissa-ljudet-musikinstrument/cut'
sp = importlib.util.spec_from_file_location('hemma', HAR.parents[1] / 'gissa-ljudet-hemma/delar/bygg.py'); hemma = importlib.util.module_from_spec(sp); sp.loader.exec_module(hemma)
poly, mjuk, steg, rutnat, kantad, fyll, R = hemma.poly, hemma.mjuk, hemma.steg, hemma.rutnat, hemma.kantad, hemma.fyll, hemma.R
rng = np.random.default_rng(7)

def bild(f): return np.asarray(Image.open(CUT / f'{f}.png').convert('RGBA')).astype(np.float32)
def spara(sak, n, x): Image.fromarray(np.asarray(x).clip(0, 255).astype(np.uint8)).save(HAR / sak / f'{n}.png')
def utan_kant(a):
    """(rgb, alfa) utan den vita kanten: kanten är R px bred runt om"""
    d = nd.distance_transform_edt(a[..., 3] > 127); al = np.clip(d - R + .5, 0, 1); inne = d > R + 4
    return fyll(a[..., :3], inne, ~inne), al
def lager(sak, n, rgb, al, kant=True):
    spara(sak, n, np.dstack([rgb, al * 255]))
    if kant: spara(sak, n + '-kant', kantad(np.full(rgb.shape, 255.), al, R))
def flytta(a, sx, sy):
    """remap av premultiplicerad RGBA"""
    p = a.copy(); p[..., :3] *= p[..., 3:] / 255; o = cv2.remap(p, sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT).clip(0, 255); A = np.maximum(o[..., 3:], 1e-3)
    return np.dstack([o[..., :3] * 255 / A, o[..., 3]])
def utan_strangar(fil, sak, strangar, bredd, steg_ut, fri=0):
    """strängarna (raka linjer) bort: färgen kommer steg_ut px från sidan, på närmaste sida; koden ritar dem i stället"""
    a = bild(fil); y, x = rutnat(a[..., 3]); ut = a.copy()
    for p, q in strangar:
        p, q = np.array(p, float), np.array(q, float); L = np.hypot(*(q - p)); e = (q - p) / L; n = np.array([-e[1], e[0]])
        t = (x - p[0]) * e[0] + (y - p[1]) * e[1]; d = (x - p[0]) * n[0] + (y - p[1]) * n[1]; m = (np.abs(d) < bredd) & (t > fri) & (t < L - fri); s = np.where(d >= 0, 1, -1) * steg_ut
        f = cv2.remap(a, (x + n[0] * s).astype(np.float32), (y + n[1] * s).astype(np.float32), cv2.INTER_LINEAR); ut[m, :3] = f[m, :3]
    spara(sak, 'kropp', ut)

def gitarr(): utan_strangar('gitarr', 'gitarr', [((371, 736), (1187, 223)), ((386, 762), (1208, 252)), ((407, 797), (1157, 308))], 8.5, 17, 16)
def fiol(): utan_strangar('fiol-kropp', 'fiol', [((852, 336), (610, 781)), ((869, 345), (636, 791)), ((886, 354), (663, 803))], 6.5, 12)

def trumpet():
    rgb, al = utan_kant(bild('trumpet')); y, x = rutnat(al); kropp = al.copy()
    for i, (cx, cy) in enumerate(((541, 494), (679, 494), (816, 494))):   # knappen och stången; kragen under döljer stångens fot
        m = al * (y < cy) * (np.abs(x - cx) < 69); kropp *= 1 - (m > 0); lager('trumpet', f'ventil-{i}', rgb, m)
    # klockstycket vidgas: 0 = som i bilden, 9 = 9 % högre längst ut, och lite längre
    for n in range(10):
        k = n / 9 * steg(960, 1390, x); sx, sy = x - 22 * k, 578 + (y - 578) / (1 + .10 * k)
        b = flytta(np.dstack([rgb, kropp * 255]), sx, sy); A = b[..., 3] / 255
        spara('trumpet', f'kropp-{n}', b); spara('trumpet', f'kropp-{n}-kant', kantad(np.full(rgb.shape, 255.), A, R))

def dragspel():
    a = bild('dragspel'); rgb = a[..., :3]; y, x = rutnat(a[..., 3]); ren = a.copy()
    for i, (cx, cy) in enumerate(((201, 422), (226, 526), (254, 628), (281, 734))):
        d = np.hypot(x - cx, y - cy); spara('dragspel', f'knapp-{i}', np.dstack([rgb, mjuk(34 - d) * 255])); m = d < 36; ren[m, :3] = rgb[(y[m] - 76).astype(int), (x[m] + 34).astype(int)]
    v, h = np.interp(y, [250, 860], [325, 455]), np.interp(y, [215, 850], [958, 812])   # där bälgen möter gavlarna
    for n in range(23):   # 12 = som i bilden; varje steg flyttar gavlarna 7 px var (utåt högst 70, annars slår de i dukens kant)
        d = (n - 12) * 7.; V, H = v - d, h + d; k = (x - V) / (H - V); spara('dragspel', f'dragspel-{n:02}', flytta(ren, np.where(k < 0, x + d, np.where(k > 1, x - d, v + k * (h - v))), y))

def xylofon():
    rgb, al = utan_kant(bild('xylofon-kropp')); y, x = rutnat(al); g = [(204, 212), (361, 366), (503, 508), (638, 644), (771, 777), (900, 907)]; rest = al.copy()
    for i in range(5):
        l, r = [np.interp(y, [400, 960], [b, a]) for a, b in (g[i], g[i + 1])]; m = al * mjuk(x - l - 1) * mjuk(r - x - 1); ral = (rgb[..., 0] > 195) & (rgb[..., 2] < 120) & (np.abs(rgb[..., 0] - 222) < 25) & (rgb[..., 1] < 185) & ((x < l + 14) | (x > r - 14)) if i != 1 else np.zeros(al.shape, bool)
        m = m * ~ral; rest *= 1 - m; lager('xylofon', f'stav-{i}', rgb, m)
    lager('xylofon', 'rest', rgb, rest)

def piano():
    """de 42 smala tangenterna blir 14 breda i samma färger, annars syns inte vilken som trycks ner; de fem som spelar är egna lager"""
    a = bild('piano'); H, W = a.shape[:2]; S = 4; y, x = rutnat(a[..., 3])
    B, F, U = [(346, 695), (981, 720)], [(297, 726), (962, 757)], [(297, 742), (960, 774)]   # bakkant, framkant, framsidans underkant
    pk = lambda l, u: (l[0][0] + (l[1][0] - l[0][0]) * u, l[0][1] + (l[1][1] - l[0][1]) * u)
    omr = poly(a[..., 3], [B[0], B[1], F[1], U[1], U[0], F[0]]); teal = (a[..., 1] > a[..., 0] + 25)
    korn = cv2.GaussianBlur(rng.normal(size=(H, W)).astype(np.float32), (0, 0), 1.1); korn = (korn / korn.std())[..., None] * 5
    def rita(ytor):
        c, m = np.zeros((H, W, 3), np.float32), np.zeros((H, W), np.float32)
        for p, f in ytor:
            q = np.zeros((H * S // 2, W * S // 2), np.uint8); cv2.fillPoly(q, [np.round(np.array(p) * S / 2 * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); q = cv2.resize(q, (W, H), interpolation=cv2.INTER_AREA) / 255.
            c = c * (1 - q[..., None]) + np.array(f) * q[..., None]; m = np.maximum(m, q)
        A = np.maximum(m, 1e-3)[..., None]; return np.dstack([c / np.maximum(A, .02) + korn, m * 255])
    N = 14; vit = lambda i, g=.05: [([pk(B, (i + g) / N), pk(B, (i + 1 - g) / N), pk(F, (i + 1 - g) / N), pk(F, (i + g) / N)], (255, 243, 219)), ([pk(F, (i + g) / N), pk(F, (i + 1 - g) / N), pk(U, (i + 1 - g) / N), pk(U, (i + g) / N)], (246, 219, 172))]
    spelar = (0, 2, 4, 7, 9); botten = [([B[0], B[1], F[1], U[1], U[0], F[0]], (150, 104, 66))] + [y_ for i in range(N) if i not in spelar for y_ in vit(i)]
    k = rita(botten); ut = a.copy(); w = (np.maximum(omr, cv2.GaussianBlur((nd.binary_dilation(omr > .5, iterations=4) & ~teal).astype(np.float32), (0, 0), .7)) * (k[..., 3] / 255))[..., None]; ut[..., :3] = ut[..., :3] * (1 - w) + k[..., :3] * w; spara('piano', 'kropp', ut)
    for j, i in enumerate(spelar): spara('piano', f'tangent-{j}', rita(vit(i))); spara('piano', f'ton-{j}', rita([(p, f) for p, f in zip((v[0] for v in vit(i)), ((255, 190, 66), (238, 156, 36)))]))
    mm = lambda u, v: tuple(np.array(pk(B, u)) * (1 - v) + np.array(pk(F, u)) * v)
    sv = []
    for i in (0, 1, 3, 4, 5, 7, 8, 10, 11, 12):
        c = (i + 1) / N; b = .021; p = [mm(c - b, -.06), mm(c + b, -.06), mm(c + b, .60), mm(c - b, .60)]; sv += [([(q[0], q[1] + 7) for q in p[2:]] + p[2:][::-1], (28, 38, 44)), (p, (52, 66, 74))]
    spara('piano', 'svarta', rita(sv))

ALLA = dict(piano=piano, gitarr=gitarr, trumpet=trumpet, fiol=fiol, dragspel=dragspel, xylofon=xylofon)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALLA:
        if n in ALLA: shutil.rmtree(HAR / n, ignore_errors=True); (HAR / n).mkdir(); ALLA[n](); print(n)
