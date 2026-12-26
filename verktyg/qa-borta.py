#!/usr/bin/env python3
"""Letar efter figurer och saker som försvinner ur bilden och kommer tillbaka, eller dyker upp strax efter ett klipp.

fframes (Skia på Metal) kan hoppa över en figur i en bildruta när datorn är överlastad ("Compilation took longer" i loggen),
utan att renderingen faller (Sanna 2026-12-26). qa-blixt.py ser bara ensamma rutor där hela bilden ändras; den här ser en del av
bilden, i 1–45 rutor. Träffarna är misstankar: titta på bilderna (--bilder MAPP), blinkningar och saker som ska poppa upp kan synas här.

  python3 verktyg/qa-borta.py FILM [FILM …] [--bilder MAPP]"""
import os, re, subprocess, sys
import numpy as np

W, H, YTA, MAX = 240, 135, 0.004, 45   # YTA: minsta del av bilden (0,4 %), MAX: längsta frånvaro i rutor


def las(film):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-hwaccel", "videotoolbox", "-i", film, "-an", "-vf", f"scale={W}:{H}:flags=area,format=gray",
                          "-fps_mode", "passthrough", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    a = np.frombuffer(p.stdout.read(), np.uint8).reshape(-1, H, W)
    if p.wait() or not len(a): raise SystemExit(f"{film}: ffmpeg kunde inte läsa filmen")
    return a.astype(np.int16)


def klump(m):
    """Den största sammanhängande delen (grovt, i rutor om 5 px) som andel av bilden: brus och tunna kanter faller bort."""
    g = m.reshape(H // 5, 5, W // 5, 5).mean((1, 3)) > 0.4
    kvar, bast = {tuple(x) for x in np.argwhere(g)}, 0
    while kvar:
        hog, n = [kvar.pop()], 0
        while hog:
            y, x = hog.pop(); n += 1
            for q in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if q in kvar: kvar.remove(q); hog.append(q)
        bast = max(bast, n)
    return bast / g.size


def leta(a):
    byte = [0.0] + [float((np.abs(a[i] - a[i - 1]) > 22).mean()) for i in range(1, len(a))]
    klipp = [0] + [i for i, b in enumerate(byte) if b > 0.45]
    ut, ater = [], set()
    for i in range(1, len(a)):
        if i in ater or not YTA <= byte[i] <= 0.45: continue
        m = np.abs(a[i] - a[i - 1]) > 22
        k = klump(m)
        if k < YTA: continue
        fore = a[i - 1][m]
        for j in range(i + 1, min(i + MAX, len(a) - 1) + 1):
            if byte[j] < YTA / 2: continue
            nu, forra = np.abs(a[j][m] - fore), np.abs(a[j - 1][m] - fore)
            if (nu < 11).mean() > 0.8 and (forra > 18).mean() > 0.7:
                ut.append((i, j - i, k, "borta")); ater.add(j); break
        else:
            n = i - max(x for x in klipp if x <= i)
            if 1 <= n <= 12 and k > 0.01 and byte[i] > 4 * max(byte[i - 1] if n > 1 else 0, byte[min(i + 1, len(a) - 1)], 0.001):
                ut.append((i, n, k, "sent efter klipp"))
    return ut


if __name__ == "__main__":
    arg = sys.argv[1:]; ut = None
    if "--bilder" in arg: k = arg.index("--bilder"); ut = arg[k + 1]; del arg[k:k + 2]; os.makedirs(ut, exist_ok=True)
    for f in arg:
        r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(",").split("/")
        fps = int(r[0]) / int(r[1]); a = las(f); t = leta(a)
        print(f"{f}: {len(a)} rutor, {len(t)} misstänkta", flush=True)
        for i, n, k, vad in t:
            s = i / fps; print(f"   {int(s // 60)}:{s % 60:05.2f} ruta {i}, {n} rutor, {k * 100:.1f} % av bilden, {vad}")
            if ut:   # före, under, efter
                e = i + n if vad == "borta" else i
                namn = re.sub(r"\W+", "-", os.path.basename(f)[:-4])
                fran = max(0, (i - 60) / fps)   # nära sökning, men räkna rutor från början av klippet
                rutor = "+".join(f"between(t\\,{x / fps - 0.4 / fps:.4f}\\,{x / fps + 0.4 / fps:.4f})" for x in dict.fromkeys((i - 1, i, e)))
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{fran:.3f}", "-copyts", "-i", f, "-vf", f"select='{rutor}',scale=480:-1,tile=3x1", "-frames:v", "1", "-q:v", "4", "-strict", "-1", f"{ut}/{namn}-{i:06d}-{vad[:4]}.jpg"])
