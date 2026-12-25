#!/usr/bin/env python3
"""Rutor som sticker ut: en del som byts ut eller försvinner i enstaka rutor (renderfelet 2026-12-24, zebran med lejonets fot)
syns inte på ett kontaktark. Varje ruta jämförs här med grannarna före och efter, i block om 16 px:

    python3 kolla-rutor.py film.mp4 [--ut mapp] [--grans 10]

En bildpunkt räknas bara där grannarna före och efter är lika (stilla runt om) och rutan skiljer sig från båda: då har något
blinkat till i en enda ruta. Klipp, rörelse och byten som står kvar (ögon som byts
i en ruta) ger noll. Kvar blir renderfel och sådant som verkligen syns i en enda ruta (en snabb borste, en gnista): titta på
bilderna i --ut (rutan före, rutan, rutan efter kring blocket). Flaggade rutor i rad slås ihop: sju eller fler räknas som
rörelse och visas inte. Slutar med 1 om något flaggas. Förhandsvisningen 22:49 gav 39 korta följder vid gräns 10, varav tio rutor
var felet; resten var snabba borstdrag i närbild, blinkningar och kastade borstar. Med --grans 25 blir bara de starka kvar.

Felet kom av att renderaren ritade med flera GPU-kontexter samtidigt (MaxPerformance i main.rs): tre hela renderingar av samma
källa gav 4–15 felritade rutor var, olika varje gång, medan en kontext (OnePipeline) gav exakt samma bild tre gånger. Det säkraste
provet är därför att rendera två gånger och jämföra ruta för ruta; det här skriptet hittar felen i en enda film.
"""
import subprocess, sys, os
from collections import deque
import numpy as np

B, H, BL = 480, 270, 16            # analysstorlek och block (270 → 256 rader räknas, de sista 14 px är golv)
AVST = (1,)                         # 2 hittar också fel som står i två–tre rutor, men mest vanlig rörelse
LANG = 7                            # så många rutor i rad (eller fler) räknas som rörelse
LIKA = 6.                           # så lika (gråsteg) ska grannarna vara för att bildpunkten ska räknas


def las(film):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', film, '-vf', f'scale={B}:{H},format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(B * H)
        if len(b) < B * H: break
        yield np.frombuffer(b, np.uint8).astype(np.float32).reshape(H, B)


def block(d):
    h = H // BL * BL
    m = d[:h].reshape(h // BL, BL, B // BL, BL).mean((1, 3))
    j = int(m.argmax())
    return float(m.flat[j]), (j % (B // BL) * BL, j // (B // BL) * BL)


def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    val = lambda namn, std: sys.argv[sys.argv.index(namn) + 1] if namn in sys.argv else std
    film, ut, grans = a[0], val('--ut', None), float(val('--grans', 10))
    k = max(AVST)
    ring, tal, var = deque(maxlen=2 * k + 1), {n: [] for n in AVST}, {n: [] for n in AVST}
    n = 0
    for f in las(film):
        ring.append(f); n += 1
        if len(ring) < 2 * k + 1: continue
        mitt = ring[k]
        for av in AVST:
            fore, efter = ring[k - av], ring[k + av]
            v, xy = block(np.where(np.abs(fore - efter) < LIKA, np.minimum(np.abs(mitt - fore), np.abs(mitt - efter)), 0.))
            tal[av].append(v); var[av].append(xy)
    fel = {}
    for av in AVST:
        for i, v in enumerate(tal[av]):
            if v >= grans: fel.setdefault(i + k, []).append((av, v, var[av][i]))
    # flaggade rutor intill varandra hör ihop: långa följder är rörelse (tunna saker som far förbi), korta är det som ska ses
    foljd = []
    for r in sorted(fel):
        if foljd and r - foljd[-1][-1] <= 2: foljd[-1].append(r)
        else: foljd.append([r])
    korta = [f for f in foljd if f[-1] - f[0] < LANG]
    print(f'{film}: {n} rutor, {len(korta)} korta följder som sticker ut ({len(foljd) - len(korta)} längre räknas som rörelse)')
    visa = []
    for f in korta:
        r = max(f, key=lambda r: max(e[1] for e in fel[r]))
        av, v, (x, y) = max(fel[r], key=lambda e: e[1])
        visa.append((r, av, x, y))
        print(f'  ruta {f[0]}' + (f'–{f[-1]}' if len(f) > 1 else '') + f' ({r // 30 // 60}:{r / 30 % 60:05.2f}): {v:.0f} i blocket x {x * 4}–{x * 4 + 64}, y {y * 4}–{y * 4 + 64} (i 1920)')
    if ut and fel:
        os.makedirs(ut, exist_ok=True)
        for r, av, x, y in visa[:80]:
            s = 1920 / B   # utsnitt 480 × 270 kring blocket ur filmen i dess egen storlek, tre rutor bredvid varandra
            vf = (f"select='eq(n,{r - av})+eq(n,{r})+eq(n,{r + av})',scale=1920:1080,"
                  f"crop=640:480:{int(min(max(x * s - 288, 0), 1280))}:{int(min(max(y * s - 208, 0), 600))},tile=3x1")
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', film, '-vf', vf, '-frames:v', '1', '-fps_mode', 'passthrough', f'{ut}/{r:05d}-avst{av}.jpg'])
    sys.exit(1 if korta else 0)


if __name__ == '__main__':
    main()
