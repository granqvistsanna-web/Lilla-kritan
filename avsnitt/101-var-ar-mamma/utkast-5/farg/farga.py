# Flyttar figurens huvudfärg (pixlar nära dess ton) mot en ny ton, mättnad och ljushet; fläckar, buk och plattor i andra toner står kvar.
import sys, numpy as np
from PIL import Image
src, ut, h0, dh, ks, lyft = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:7])
im = Image.open(src).convert('RGB'); hsv = np.asarray(im.convert('HSV')).astype(float)
H, Sv, V = hsv[..., 0] / 255 * 360, hsv[..., 1] / 255, hsv[..., 2] / 255
d = (H - h0 + 180) % 360 - 180
w = np.clip(1 - (np.abs(d) - 22) / 18, 0, 1) * np.clip((Sv - 0.12) / 0.1, 0, 1)
H2 = (H + dh * w) % 360; S2 = Sv * (1 + (ks - 1) * w); V2 = V + (1 - V) * lyft * w
out = np.stack([H2 / 360 * 255, np.clip(S2, 0, 1) * 255, np.clip(V2, 0, 1) * 255], -1).round().astype(np.uint8)
Image.fromarray(out, 'HSV').convert('RGB').save(ut)
