"""Slingan i ett annat tempo, samma tonhöjd, fortfarande skarvfri. uv run --with numpy --with soundfile --with pedalboard python3 tempo.py <in.wav> <ut.wav> <BPM>"""
import sys, numpy as np, soundfile as sf
from pedalboard import time_stretch
x, sr = sf.read(sys.argv[1], always_2d=True); k = float(sys.argv[3]) / float((sys.argv + [64])[4]); n = round(len(x) / k); f = sr // 5; p = 10 * sr
q = round(p * k)   # 10 s av slingan före och efter, så att sträckningen är i gång när slingan börjar
y = time_stretch(np.vstack([x[-q:], x, x[:q]]).T.astype(np.float32), sr, stretch_factor=k, high_quality=True, transient_mode='smooth', retain_phase_continuity=True).T   # Rubber Band
ut = y[p:p + n].copy()
r = np.linspace(0, 1, f)[:, None]; ut[-f:] = ut[-f:] * (1 - r) + y[p - f:p] * r   # sista 0,2 s glider över i det som kommer före början
sf.write(sys.argv[2], ut, sr, subtype='PCM_24'); d = np.abs(np.diff(np.vstack([ut[-sr:], ut[:sr]]), axis=0)).max(1)
print('langd %.3f s, väntat %.3f, sträckt längd %.3f mot %.3f' % (len(ut) / sr, n / sr, len(y) / sr, (len(x) + 2 * q) / k / sr), 'steg i varvet %.4f, största intill %.4f' % (d[sr - 50:sr + 50].max(), d.max()))
