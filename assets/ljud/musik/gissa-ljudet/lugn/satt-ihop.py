"""Sätter ihop den lugna slingan ur tagning 3: de lugnaste delarna, jämn nivå, mjukare diskant. 92 takter = 345 s, loopas från 0 till slutet.
uv run --with numpy --with soundfile --with scipy --with pyloudnorm python3 satt-ihop.py <tagning-3.wav> <ut.wav> <fas s>   (48 kHz stereo)"""
import sys, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import butter, sosfiltfilt
SR, TAKT, FAS, X = 48000, 180000, int(float(sys.argv[3]) * 48000), int(.25 * 48000)   # 3,75 s per takt, 250 ms överblandning före taktettan
FORM = [(0, 36, 0), (48, 56, 0), (88, 104, -2), (16, 32, 0), (72, 88, -2)]            # från takt, till takt, dB (delarna med mest rörelse svagare)   # takt 36–40 klingar bara ut, används inte
x = sf.read(sys.argv[1], always_2d=True)[0]
x -= .4 * sosfiltfilt(butter(1, 1800, output='sos', btype='high', fs=SR), x, axis=0)   # diskanten ner ca 4 dB
m = pl.Meter(SR); n = sum(t - f for f, t, _ in FORM) * TAKT; ut = np.zeros((n, 2)); pos = 0
upp = np.sin(np.linspace(0, np.pi / 2, X))[:, None]
def jamn(f, t):   # varje 8-taktersdel till samma nivå, förstärkningen glider mellan delarna
    c = np.arange(f, t, 8); g = [-20 - m.integrated_loudness(x[FAS + k * TAKT:FAS + (k + 8) * TAKT]) for k in c]
    return c, np.array(g)
for f, t, db in FORM:   # varje del börjar X före taktettan och tonar in medan förra tonar ut; allt läggs cirkulärt
    a, b = FAS + f * TAKT - X - 480, FAS + t * TAKT - 480
    d = x[max(a, 0):b]; d = np.vstack([np.zeros((b - a - len(d), 2)), d]).copy()
    c, g = jamn(f, t); d *= 10 ** ((np.interp(np.arange(a, b), FAS + (c + 4) * TAKT, g) + db) / 20)[:, None]
    d[:X] *= upp; d[-X:] *= upp[::-1]
    np.add.at(ut, (np.arange(len(d)) + pos - X) % n, d); pos += (t - f) * TAKT
ut *= 10 ** ((-20 - m.integrated_loudness(ut)) / 20)
sf.write(sys.argv[2], ut, SR, subtype='PCM_24')
fog = np.r_[0, np.cumsum([t - f for f, t, _ in FORM])[:-1]] * TAKT
print('langd', n / SR, 'topp %.1f dBFS' % (20 * np.log10(abs(ut).max())))
for q in fog:   # nivån takten före och efter, och största provsteget i fogen
    r = np.roll(ut, n // 2 - q, axis=0); h = n // 2; v = lambda z: 20 * np.log10(np.sqrt((z ** 2).mean()))
    print('fog %.1f s: före %.1f efter %.1f dB, steg %.4f' % (q / SR, v(r[h - TAKT:h - X]), v(r[h:h + TAKT]), abs(np.diff(r[h - X:h + 480], axis=0)).max()))
