#!/usr/bin/env python3
"""Musikbädden till Gissa ljudet v2: ett spår under hela filmen, loopat skarvfritt, på samma låga nivå hela tiden
(Sanna 2026-12-22: "keep music at an even low volume"). SANK=-6 sänker den extra under lätena och rösten.

  python3 musik.py <tyst.txt> <start> <slut> <ut.wav>     tyst.txt: "start slut" per rad, sekunder i filmen
  python3 musik.py --prov                                  räknar om sänkningen och loopen på testdata

Loopen: hela filen om och om igen, eller loop.json bredvid spåret: {"start": s, "slut": s, "xfade": s}.
"""
import json, os, subprocess, sys, wave
from pathlib import Path
import numpy as np

ROT = Path(__file__).resolve().parents[4]
SPAR = Path(os.environ.get('MUSIK') or ROT / 'assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a')   # Sannas val 2026-12-22
SR = 48000
NIVA = float(os.environ.get('NIVA') or -29.5)   # LUFS hela filmen (lätena och rösten ligger kring -14,5; musikinstrument: -33,5)
SANK = float(os.environ.get('SANK') or 0)   # extra dB under lätena och rösten; 0 = jämn nivå
NER, UPP = 0.7, 1.4    # sekunder: sänks klart innan ljudet börjar, stiger långsamt efter
IHOP = 1.8        # kortare luckor än så hålls nere (annars pumpar musiken)
IN, UT = 2.0, 3.0      # tonar in vid introts slut, ut under outrot

def kurva(n, tyst):
    """sänkningen i dB per sampel"""
    ihop = []
    for a, b in sorted(tyst):
        if ihop and a - ihop[-1][1] < IHOP: ihop[-1][1] = max(ihop[-1][1], b)
        else: ihop.append([a, b])
    k = np.zeros(n, np.float32)
    mjuk = lambda m: (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, m))).astype(np.float32)
    for a, b in ihop:
        i0, i1, i2, i3 = (int(x * SR) for x in (a - NER, a, b, b + UPP))
        form = np.concatenate([mjuk(i1 - i0), np.ones(i2 - i1, np.float32), mjuk(i3 - i2)[::-1]])
        lo, hi = max(0, i0), min(n, i0 + len(form))
        if hi > lo: k[lo:hi] = np.maximum(k[lo:hi], form[lo - i0:hi - i0])
    return SANK * k

def slinga(x, n, start=0., slut=None, xfade=0.):
    """x upprepat till n sampel; med xfade tonas slutet över i början (lika effekt)"""
    a, b, f = int(start * SR), int(slut * SR) if slut else len(x), int(xfade * SR)
    ut = np.zeros((n, 2), np.float32); i = 0; varv = 0
    while i < n:
        bit = x[(0 if varv == 0 else a):min(len(x), b + f)].copy()   # första varvet från filens början
        if f and varv: bit[:f] *= np.sin(np.linspace(0, np.pi / 2, f))[:, None]
        if f: m = min(f, len(bit)); bit[-m:] *= np.cos(np.linspace(0, np.pi / 2, m))[:, None]
        m = min(len(bit), n - i); ut[i:i + m] += bit[:m]
        i += b - (0 if varv == 0 else a); varv += 1
    return ut, varv

def prov():
    k = kurva(20 * SR, [(5, 6), (7, 8), (15, 16)]); v = lambda t: float(k[int(t * SR)])
    assert v(0) == 0 and v(12) == 0 and all(abs(v(t) - SANK) < 0.01 for t in (5, 6.5, 7.9, 15.5)) and np.abs(np.diff(k)).max() < 0.001
    x = np.sin(2 * np.pi * 100 * np.arange(SR) / SR)[:, None].repeat(2, 1).astype(np.float32)   # hela perioder: skarven får inte höras
    y, _ = slinga(x, int(3.5 * SR)); assert np.abs(np.diff(y[:, 0])).max() < 0.0132
    print('ok')

if __name__ == '__main__':
    if sys.argv[1:] == ['--prov']: prov(); sys.exit()
    tyst = [tuple(map(float, r.split())) for r in open(sys.argv[1]) if r.strip()]
    start, slut, ut = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
    raa = subprocess.run(['ffmpeg', '-v', 'error', '-i', SPAR, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    x = np.frombuffer(raa, np.float32).reshape(-1, 2)
    m = subprocess.run(['ffmpeg', '-nostats', '-i', SPAR, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lufs = float(m.rsplit('I:', 1)[1].split()[0])
    lj = SPAR.parent / 'loop.json'; loop = json.load(open(lj)) if lj.exists() and not os.environ.get('MUSIK') else {}
    n = int((slut - start) * SR)
    y, varv = slinga(x, n, loop.get('start', 0.), loop.get('slut'), loop.get('xfade', 0.))
    g = 10 ** ((NIVA - lufs + kurva(n, [(a - start, b - start) for a, b in tyst])) / 20)
    for m, r in ((int(IN * SR), np.s_[:]), (int(UT * SR), np.s_[::-1])): m = min(m, n); g[r][:m] *= np.linspace(0, 1, m) ** 1.5
    y *= g[:, None]
    with wave.open(ut, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(np.zeros(int(start * SR) * 2, np.int16).tobytes()); w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    print(f'musik: {SPAR.name} ({len(x) / SR:.1f} s, {lufs} LUFS), {varv} varv, startar en gång vid {start:.1f} s')
