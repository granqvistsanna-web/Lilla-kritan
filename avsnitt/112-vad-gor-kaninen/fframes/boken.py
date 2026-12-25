#!/usr/bin/env python3
"""Den öppna boken sedd utifrån: bilderbokens egen pärm (rekvisita/bilderbok) som framsida till höger, samma pärm utan morot som baksida till vänster, ryggen i mitten.
Ytterkanterna är lite lägre än ryggen, som när boken hålls i ett svagt V. → media/parmarna.png"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
M = Path(__file__).parent / "media"
b = Image.open(M / "bilderbok.png").convert("RGBA")
X0, Y0, X1, Y1 = 99, 23, 573, 664; W, H, R = X1 - X0, Y1 - Y0, 74
def hel(im, r):     # rundade ytterhörn till höger
    m = Image.new("L", (W * 4, H * 4)); ImageDraw.Draw(m).rounded_rectangle([-400, 0, W * 4 - 4, H * 4 - 4], r * 4, fill=255); im.putalpha(m.resize((W, H), Image.LANCZOS)); return im
fram = b.crop((X0, Y0, X1, Y1)).convert("RGB")
bak = fram.copy(); lapp = fram.crop((8, 180, 148, 460)); mask = Image.new("L", lapp.size); ImageDraw.Draw(mask).rectangle([12, 12, 127, 267], fill=255); mask = mask.filter(ImageFilter.GaussianBlur(6))
for x in (140, 235): bak.paste(lapp, (x, 180), mask)     # moroten täcks med pärmens egen yta
fram, bak = hel(fram, 46), hel(bak, 46).transpose(Image.FLIP_LEFT_RIGHT)
rygg = b.crop((34, 60, 97, 620)).convert("RGB").resize((R, H), Image.LANCZOS)
ut = Image.new("RGBA", (2 * W + R, H)); ut.paste(bak, (0, 0)); ut.paste(rygg, (W, 0)); ut.paste(fram, (W + R, 0))
d = ImageDraw.Draw(ut); [d.line([(x, 0), (x, H)], fill=(203, 146, 30, 255), width=5) for x in (W, W + R)]; [d.line([(W, y), (W + R, y)], fill=(203, 146, 30, 255), width=9) for y in (3, H - 4)]
a = np.asarray(ut).astype("f4"); a[..., :3] *= a[..., 3:] / 255; n, B = np.zeros_like(a), a.shape[1]; yy = np.arange(H)
for x in range(B):     # V:t: kolumnerna trycks ihop mot ytterkanterna
    k = max(0, abs(x - B / 2) - R / 2) / W; t, u = 40 * k, H - 1 - 18 * k
    src = (yy - t) / (u - t) * (H - 1)
    for c in range(4): n[:, x, c] = np.interp(src, yy, a[:, x, c], left=0, right=0)
n[..., :3] = np.where(n[..., 3:] > 0, n[..., :3] / np.maximum(n[..., 3:], 1) * 255, 0)
im = Image.fromarray(n.clip(0, 255).astype("uint8")); im.save(M / "parmarna.png"); print(im.size)
