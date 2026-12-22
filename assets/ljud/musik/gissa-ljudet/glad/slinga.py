"""Hela tagningen (80 takter) till en skarvfri slinga: jämn nivå per 8 takter, diskanten ner ca 4 dB, −20 LUFS. Sedan ../lugn/tempo.py.
uv run --with numpy --with soundfile --with scipy --with pyloudnorm python3 slinga.py <tagning.wav> <ut.wav> <s per takt>   (48 kHz stereo)"""
import sys, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import butter, sosfiltfilt
x, SR = sf.read(sys.argv[1], always_2d=True); T = int(float(sys.argv[3]) * SR); n = 80 * T; c = int(.04 * SR)   # c: strax före första slaget
x = x - .4 * sosfiltfilt(butter(1, 1800, output='sos', btype='high', fs=SR), x, axis=0)
m = pl.Meter(SR); g = np.array([-20 - m.integrated_loudness(x[k * T:(k + 8) * T]) for k in range(0, 80, 8)]); mitt = (np.arange(-1, 11) * 8 + 4) * T
x = np.vstack([x, np.zeros((c, 2))]); ut = x[c:c + n] * 10 ** (np.interp(np.arange(n), mitt, np.r_[g[-1], g, g[0]]) / 20)[:, None]
r = np.linspace(0, 1, c)[:, None]; ut[-c:] = ut[-c:] * (1 - r) + x[:c] * r * 10 ** (g[0] / 20)
ut *= 10 ** ((-20 - m.integrated_loudness(ut)) / 20); sf.write(sys.argv[2], ut, SR, subtype='PCM_24')
print('langd', n / SR, 'topp %.1f' % (20 * np.log10(abs(ut).max())), 'nivå per del (dB)', np.round(g, 1))
