#!/usr/bin/env python3
"""Byter [rad NN] i en YouTube-text mot tiden då repliken hörs i den färdiga filmen, och skriver in filmens längd.

  python3 verktyg/youtube-kapitel.py avsnitt/NNN-namn/de/youtube.md <film.mp4> assets/ljud/roster/<röstmapp> [--skriv]

Varje röstfil söks i filmens ljud (korrelation), så intron och ändrade pauser räknas med. Utan --skriv visas bara resultatet.
Finns inga platshållare jämförs kapitlens tider med närmaste replik (mer än 1 s ifrån flaggas).
Vad som sägs där står bredvid: läs att det är samma sak som kapitlet, en granne kan ligga nära.
Ett kapitel närmare än 10 s från det förra flaggas (YouTube kräver 10 s): slå ihop två för hand."""
import sys, re, glob, os, subprocess
import numpy as np
SR = 4000
nr = lambda f: re.match(r'stege-\d+|[^-.]+', f)[0]   # 08-kritan-ritar -> 08
a = [x for x in sys.argv[1:] if not x.startswith('--')]
if len(a) != 3: sys.exit(__doc__)
md, film, mapp = a
def ljud(f):
    return np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout, np.int16).astype(np.float32)
x = ljud(film); N = 1 << int(np.ceil(np.log2(len(x) + SR * 12))); X = np.fft.rfft(x, N); cs = np.concatenate([[0], np.cumsum(x ** 2, dtype=np.float64)])
TID = {}
for r in sorted(glob.glob(mapp + '/*.mp3') + glob.glob(mapp + '/*.m4a')):
    v = ljud(r)[:SR * 8]
    if len(v) < 800: continue
    c = np.fft.irfft(X * np.conj(np.fft.rfft(v, N)), N)[:len(x) - len(v)]
    q = c / (np.sqrt(np.maximum(cs[len(v):len(v) + len(c)] - cs[:len(c)], 1)) * np.linalg.norm(v)); h = q.max()
    i = int(np.argmax(q >= max(.6, .9 * h))) if h > .6 else int(q.argmax())   # första gången repliken hörs
    i += int(q[i:i + 400].argmax()); TID[nr(os.path.basename(r))] = ((i + np.argmax(np.abs(v) > .08 * np.abs(v).max())) / SR, float(q[i]))
if not TID: sys.exit('inga röstfiler i '+mapp)
ROST = os.path.join(os.path.dirname(md), 'rost.txt')
SAGT = {nr(l): re.sub(r'\[.*?\]', '', l.split(None, 1)[1]).strip() for l in open(ROST) if re.match(r'\w+-\S+\s+\S', l)} if os.path.exists(ROST) else {}
ms = lambda s: f'{int(s) // 60}:{int(s) % 60:02d}'
s = open(md).read(); L = len(x) / SR; fel = 0; forra = 0
print(f'filmen: {L:.1f} s ({ms(round(L))})')
def byt(m):
    global fel
    t, q = TID.get(m[1], (None, 0))
    if t is None or q < .5: print(f'  FEL [rad {m[1]}]: hittades inte i filmen'); fel += 1; return m[0]
    return ms(t)
hade = '[rad' in re.sub(r'`\[rad.*?`', '', s)
s = re.sub(r'(?m)^\[rad ([\w-]+)\]', byt, s)
for m in re.finditer(r'(?m)^(\d+):(\d\d) (.+)$', s):
    t = int(m[1]) * 60 + int(m[2]); n = min(TID, key=lambda k: abs(TID[k][0] - t) if TID[k][1] >= .5 else 1e9); d = t - TID[n][0]
    print(f'  {m[1]}:{m[2]} {m[3]}   [rad {n} {TID[n][0]:.1f}: ' + SAGT.get(n, '') + ']' + ('  FEL: under 10 s' if t and t - forra < 10 else '') + ('  FEL: ingen replik här' if t and not hade and abs(d) > 1 else ''))
    forra = t
if L - forra < 10: print('  FEL: sista kapitlet är kortare än 10 s')
if '--skriv' in sys.argv and not fel:
    s = re.sub(r'\((?:inte färdig|ca |längd)[^)]*\)', f'({ms(round(L))})', s, count=1)
    s = re.sub(r'(?m)^(?:\*\*Kapitlen saknar tider:\*\*|Kapitlen är räknade ur filmens tidsdata).*$', 'Kapitlen är uppmätta i den färdiga filmens ljud (`verktyg/youtube-kapitel.py`), avrundat nedåt. Kör om ifall filmen klipps om.', s)
    open(md, 'w').write(s); print('skrivet:', md)
