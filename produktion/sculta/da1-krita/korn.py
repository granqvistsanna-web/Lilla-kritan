# Kritkorn för DA-1-sakerna i 3D (101 utkast 4, 20/12): sömlöst (periodiskt brus via FFT), ljust (0,8–1), korta snedställda
# kritdrag + papperets fina tand, som kornet i dinons målade textur. Multipliceras med sakens färg i fframes.
import numpy as np
from PIL import Image
N = 1024; rng = np.random.default_rng(101)
fy, fx = np.meshgrid(np.fft.fftfreq(N), np.fft.fftfreq(N), indexing='ij')
def brus(spektrum):
    w = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * spektrum).real
    return (w - w.mean()) / w.std()
r = np.hypot(fx, fy) + 1e-6
# kritdrag: långa längs 35°, smala tvärs
a = np.deg2rad(35); u = fx * np.cos(a) + fy * np.sin(a); v = -fx * np.sin(a) + fy * np.cos(a)
drag = brus(np.exp(-(u / 0.035) ** 2 - (v / 0.22) ** 2))
tand = brus(np.exp(-((r - 0.32) / 0.1) ** 2))          # papperets fina tand
moln = brus(np.exp(-(r / 0.01) ** 2))                    # mjuk ojämnhet i trycket
k = 1 - 0.022 * np.clip(drag, 0, None) - 0.03 * np.abs(tand) - 0.03 * (moln * 0.5 + 0.5)
k = np.clip(k / k.max(), 0.86, 1)
Image.fromarray((k * 255).astype(np.uint8)).save('kritkorn.png')
print(k.min(), k.mean())
