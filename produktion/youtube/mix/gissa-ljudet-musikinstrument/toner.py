#!/usr/bin/env python3
"""Instrumentljuden av fria inspelningar: enstaka toner ur Versilian Studios bibliotek VCSL och VSCO 2 CE (båda CC0), och gitarren och
dragspelet ur ElevenLabs (kallor/). Fraserna är egna, ingen känd melodi. ljud.py --toner kör den.   python3 toner.py <utmapp>
Tonerna hämtas från GitHub till ~/.cache/lk-toner första gången (ca 60 MB)."""
import subprocess as sp, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
SR = 48000; HAR = Path(__file__).resolve().parent; CACHE = Path.home() / '.cache/lk-toner'
V = 'https://raw.githubusercontent.com/sgossner/VCSL/master/'; O = 'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/'
P = V + 'Chordophones/Zithers/Grand Piano, Steinway B/Sus/JHPiano_Sus_Close_%s_vl3_rr1.wav'
F = V + 'Aerophones/Edge-blown Aerophones/Baroque Soprano Recorder/Sustain/SopRecorder_Sus_%s_rr1_Main.wav'
T = O + 'Brass/Trumpet/sus/Sum_SHTrumpet_sus_%s_v1_rr1.wav'; S = O + 'Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_%s_p.wav'
D = V + 'Membranophones/Struck Membranophones/Tom 1/Stick/TomH_HitS_%s_Mid.wav'; M = V + 'Idiophones/Struck Idiophones/Shaker, Large/LShaker_%s_Mid.wav'
# sak: (längd, [(start, källa, halvtoner upp, tonlängd, hoppa in i filen, anslag dB)]); tonlängd None = klinga ut
SAKER = {
    'trumma': (2.0, [(0, D % 'v3_rr1', 0, None, 0, 0), (.55, D % 'v3_rr2', 0, None, 0, 0), (1.1, D % 'v4_rr1', 0, None, 0, 1)]),
    'piano': (2.5, [(0, P % 'C4', 0, .42, 0, 0), (.36, P % 'E4', 0, .42, 0, 0), (.72, P % 'F#4', 1, .42, 0, 0), (1.08, P % 'C5', 0, .42, 0, 0), (1.44, P % 'E5', 0, 1.0, 0, 1)]),
    'trumpet': (1.9, [(0, T % 'G3', 0, .25, 0, 0), (.32, T % 'A#3', 1, .25, 0, 0), (.64, T % 'D4', 0, 1.0, 0, 0)]),
    'flojt': (2.5, [(0, F % 'C4', 0, .5, 0, 0), (.54, F % 'D4', 0, .5, 0, 0), (1.08, F % 'E4', 1, .5, 0, 0), (1.62, F % 'F#4', 1, .75, 0, 0)]),
    'fiol': (2.4, [(0, S % 'A4', 0, 1.2, 1.9, 0), (1.25, S % 'C5', 1, .36, .7, 0), (1.65, S % 'E5', 0, .55, 1.0, 0)]),
    'triangel': (2.4, [(0, V + 'Idiophones/Struck Idiophones/Triangles/Triangle3_Hit_v1_rr1_Mid.wav', 0, None, 0, 0)]),
    'maracas': (1.9, [(t, M % k, 0, None, 0, d) for t, k, d in ((0, 'Shake1D_rr2', 0), (.42, 'Shake1D_rr3', 0), (.84, 'Shake1D_rr2', 0), (1.01, 'Shake1U_rr4', -2), (1.18, 'Shake1D_rr3', 0), (1.35, 'Shake1U_rr1', -1))]),
    'gitarr': (5.0, [(0, 'gitarr-elevenlabs.mp3', 0, 1.05, 0, -2), (1.1, 'gitarr-elevenlabs.mp3', 0, 1.05, 0, -1), (2.2, 'gitarr-elevenlabs.mp3', 0, None, 0, 0)]),   # plonk, plonk, plooonk
    'dragspel': (4.75, [(0, 'dragspel-elevenlabs.mp3', 0, None, 0, 0)]),   # en hel liten fras
}
JAMNA = {'trumma': .35, 'triangel': .6}
def fil(k):
    if not k.startswith('http'): return HAR / 'kallor' / k
    f = CACHE / k.rsplit('/', 1)[1]
    if not f.exists():
        a, b = k.split('/master/'); d = urllib.request.urlopen(a + '/master/' + urllib.parse.quote(b), timeout=60).read(); assert d[:4] == b'RIFF', k
        CACHE.mkdir(parents=True, exist_ok=True); f.write_bytes(d)
    return f
def ton(k, halv, lang, hopp, db):
    x = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', fil(k), '-af', f'aresample={SR},asetrate={SR * 2 ** (halv / 12):.0f},aresample={SR}', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).copy()
    e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, 'same')); x = x[int(hopp * SR) if hopp else max(0, int(np.argmax(e > .15 * e.max())) - int(.004 * SR)):]
    if lang: x = x[:int((lang + .12) * SR)]; x[-int(.12 * SR):] *= np.cos(np.linspace(0, np.pi / 2, int(.12 * SR))) ** 2
    i = int((.05 if hopp else .003) * SR); x[:i] *= np.linspace(0, 1, i)
    return x / np.sqrt(np.mean(x[:int(.25 * SR)] ** 2)) * 10 ** (db / 20)   # tonerna jämnstarka
if __name__ == '__main__':
    with ThreadPoolExecutor(6) as p: list(p.map(fil, {t[1] for _, r in SAKER.values() for t in r}))
    for n, (langd, rad) in SAKER.items():
        ut = np.zeros(int(langd * SR), np.float32)
        for t, k, halv, lang, hopp, db in rad:
            a = int((t + .02) * SR); x = ton(k, halv, lang, hopp, db)[:len(ut) - a]; ut[a:a + len(x)] += x
        if n in JAMNA:   # det korta anslaget tas ner så att klangen hörs
            e = np.array([abs(ut[max(0, i - 480):i + 480]).max() for i in range(0, len(ut), 48)]); e = np.interp(np.arange(len(ut)), np.arange(len(e)) * 48, e) / e.max()
            ut *= np.maximum(e, .02) ** -JAMNA[n]
        ut *= .5 / abs(ut).max()
        sp.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', f'{sys.argv[1]}/{n}.wav'], input=ut.tobytes(), check=True)
