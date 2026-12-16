# Seamless panorama tile: crop calm ends, crossfade the end into the start (plain repeat, no mirroring)
import sys, numpy as np
from PIL import Image
src, dst, B = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = np.array(Image.open(src).convert('RGBA')).astype(float)
a = im[..., 3]; H, W = a.shape
ys, xs = np.nonzero(a > 128); y0, y1 = ys.min(), ys.max()
rgb = im[..., :3]
# columns: the white rim makes a column mostly white; skip until column's opaque pixels are <30% white
def vit(x): col = (a[y0:y1, x] > 128); w = (rgb[y0:y1, x].min(1) > 228) & col; return w.sum() / max(1, col.sum())
cc = (a > 128).sum(0); full = cc.max()
xa = next(x for x in range(W) if cc[x] > 0.6 * full) + 75
xb = next(x for x in range(W - 1, 0, -1) if cc[x] > 0.6 * full) - 75
# bottom: drop rows that are mostly white rim
yb = next(y for y in range(y1, 0, -1) if ((rgb[y, xa:xb].min(1) > 228) & (a[y, xa:xb] > 128)).mean() < 0.1) - 30
# busy = reddish / house-coloured pixels per column, to put the crossfade on calm land
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
busy = (((r > g + 25) & (r > 120)) | ((b > g + 15) & (b > 150) & (r > 120))) & (a > 128)
cs = busy[:yb].sum(0)
top = np.array([np.argmax(a[:, x] > 128) for x in range(W)], float)
span = (xb - xa) // 5; best = None
for p in range(xa, xa + span, 8):   # p = start of the fade at the front, q = start of the matching stretch at the back
    for q in range(xb - span - B, xb - B, 8):
        c = 40 * np.abs(top[p:p + B] - top[q:q + B]).mean() + cs[p:p + B].sum() + cs[q:q + B].sum()
        if best is None or c < best[0]: best = (c, p, q)
xa, xb = best[1], best[2] + B
T = im[:yb, xa:xb]; L = T.shape[1] - B
O = T[:, :L].copy(); k = (np.arange(B) / B)[None, :, None]
O[:, :B] = T[:, L:L + B] * (1 - k) + T[:, :B] * k
Image.fromarray(O.clip(0, 255).astype(np.uint8)).save(dst); print(dst, O.shape[1], 'x', O.shape[0], 'crop', xa, xb, 'cost', round(best[0]))
