"""Fogar tagning 3 (glesast) och tagning 2 (mer variation) på taktstrecken till en slinga på 80 takter = 256 s.
uv run --with numpy --with soundfile --with scipy --with pyloudnorm python3 satt-ihop.py <gles.wav> <varierad.wav> <utmapp>   (wav 48 kHz stereo)"""
import sys, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import butter, sosfiltfilt
SR, TAKT, FAS, X = 48000, 153600, int(.055 * 48000), int(.12 * 48000)   # 3,2 s per takt, första slaget 0,055 s, överblandning 120 ms
FORM = [('a', 0, 16), ('b', 64, 88), ('a', 16, 32), ('b', 16, 40)]       # tagning, från takt, till takt
ljud = {k: sf.read(p, always_2d=True)[0] for k, p in zip('ab', sys.argv[1:3])}
bas = butter(2, 110, output='sos', btype='low', fs=SR)
ljud['a'] = ljud['a'] - .5 * sosfiltfilt(bas, ljud['a'], axis=0)          # basen i a ner ca 6 dB under 110 Hz
m = pl.Meter(SR)
n = sum(t - f for _, f, t in FORM) * TAKT; ut = np.zeros((n, 2)); pos = 0
upp = np.sin(np.linspace(0, np.pi / 2, X))[:, None]
for k, f, t in FORM:   # varje del börjar X före taktettan och tonar in medan förra tonar ut; allt läggs cirkulärt
    a, b = FAS + f * TAKT - X - 480, FAS + t * TAKT - 480
    d = ljud[k][max(a, 0):b]; d = np.vstack([np.zeros((max(-a, 0), 2)), d]); d = np.vstack([d, np.zeros((b - a - len(d), 2))])
    d *= 10 ** ((-20 - m.integrated_loudness(d)) / 20); d[:X] *= upp; d[-X:] *= upp[::-1]
    i = (np.arange(len(d)) + pos - X) % n; ut[i] += d; pos += (t - f) * TAKT
ut *= 10 ** ((-20 - m.integrated_loudness(ut)) / 20)
sf.write(sys.argv[3] + '/bad.wav', ut, SR, subtype='PCM_24')
sf.write(sys.argv[3] + '/prov.wav', np.resize(ut, (12 * 60 * SR, 2)), SR, subtype='PCM_24')
print('langd', n / SR, 'topp dBFS %.1f' % (20 * np.log10(abs(ut).max())), 'fogar s', np.cumsum([t - f for _, f, t in FORM]) * 3.2)
