"""omfarga.py kalla.png ark.jpeg ut.png : färga svansen i arkets kroppsfärg (nyans och mättnad, ljushet relativt)."""
import sys, numpy as np, colorsys
from PIL import Image
from scipy import ndimage
src, ark, ut = sys.argv[1:4]
a = np.asarray(Image.open(src).convert('RGBA')).astype(float) / 255
J = np.asarray(Image.open(ark).convert('RGB')).astype(float) / 255
# arkets kroppsfärg: medianen i mitten av största biten (kroppen, uppe till vänster)
h_, w_ = J.shape[:2]; mitt = J[int(h_*0.30):int(h_*0.42), int(w_*0.28):int(w_*0.36)].reshape(-1, 3)
mal = np.median(mitt, 0)
hsv_ = lambda x: np.asarray(Image.fromarray((np.clip(x,0,1)*255).astype(np.uint8)).convert('HSV')).astype(float)/255
hsv = hsv_(a[..., :3]); mh = hsv_(np.tile(mal,(2,2,1)))[0, 0]
mattad = hsv[..., 1] > 0.25
bas = np.median(hsv[mattad & (hsv[..., 2] > 0.7)], 0)
n = hsv.copy()
n[..., 0] = np.where(mattad, mh[0], hsv[..., 0])
n[..., 1] = np.where(mattad, np.clip(hsv[..., 1] * mh[1] / bas[1], 0, 1), hsv[..., 1])
n[..., 2] = np.where(mattad, np.clip(hsv[..., 2] * mh[2] / bas[2], 0, 1), hsv[..., 2])
# mjuk övergång mot vita kanten
w = np.clip((hsv[..., 1] - 0.12) / 0.13, 0, 1)[..., None]
rgb = np.asarray(Image.fromarray((np.clip(n,0,1)*255).astype(np.uint8), mode="HSV").convert('RGB')).astype(float)/255 * w + a[..., :3] * (1 - w)
Image.fromarray((np.dstack([rgb, a[..., 3:]]) * 255).astype(np.uint8)).save(ut)
print(ut, 'mål', (mal * 255).astype(int), 'bas hsv', bas.round(2))
