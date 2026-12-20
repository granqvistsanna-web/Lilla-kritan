"""Mat i trädet v2, förslag 20/12 (inte standard): plattan utan den raka sömmen där 101-världens mark slutar och ängen börjar.
Bandet (en platt mörkare grön remsa, ca rad 1200–1270 av 1620, lite snett) ersätts kolumn för kolumn av en mjuk övergång från
marken ovanför till ängen nedanför. Bäcken rinner då ut i ängen i stället för att ta tvärt slut.
python3 somlos-platta.py   → media/varld-somlos.jpg (läses med PLATTGRON=1)"""
import numpy as np
from PIL import Image
from scipy import ndimage
T = np.asarray(Image.open('media/varld.jpg').convert('RGB')).astype(np.float32)
H, W, _ = T.shape
Y0, Y1 = 1190, 1290
del_ = T[Y0:Y1]
band = (del_[..., 0] > 135) & (del_[..., 0] < 172) & (del_[..., 1] > 180) & (del_[..., 1] < 212)
ut = T.copy(); fore = []
for x in range(W):
    r = np.nonzero(band[:, x])[0]
    fore.append((Y0 + r.min(), Y0 + r.max()) if len(r) > 20 else None)
# kanterna jämnas längs bildens bredd (bandet är en rak, lite sned linje)
xs = np.array([x for x in range(W) if fore[x]]); a = np.array([fore[x][0] for x in xs]); b = np.array([fore[x][1] for x in xs])
pa, pb = np.polyfit(xs, a, 1), np.polyfit(xs, b, 1)
def mark(y, x):
    """markens färg på rad y kring x, utan buskarna (de är mörkare, R < 175)"""
    r = T[y, max(0, x - 120):x + 121]; r = r[r[:, 0] > 175]
    return np.median(r, 0) if len(r) > 10 else np.median(T[y, :][T[y, :, 0] > 175], 0)
M = 34   # övergången börjar och slutar så här långt utanför bandet
ovan = ndimage.uniform_filter1d(np.array([mark(int(np.polyval(pa, x)) - M, x) for x in range(W)]), 61, axis=0)
for x in range(W):
    ya, yb = int(np.polyval(pa, x)) - M, int(np.polyval(pb, x)) + M
    nere = np.median(T[yb:yb + 6, max(0, x - 20):x + 21].reshape(-1, 3), 0)
    u = np.linspace(0, 1, yb - ya)[:, None]; u = u * u * (3 - 2 * u)
    ny = ovan[x] * (1 - u) + nere * u
    # buskarnas mörka nederkant (R < 135, bandet har R ≈ 153) ligger kvar ovanpå, med sin egen genomskinlighet mot den nya marken
    # och bäcken (ljusast, summan över 680) tonas ut över övergångens övre del, så att den rinner ut i ängen i stället för att klippas
    o = T[ya:yb, x]; k = np.clip((150 - o[:, 0]) / 30, 0, 1)
    k = ndimage.gaussian_filter1d(k, 7)   # buskarnas nederkant mjuk som i plattan
    bk = (o.sum(1) > 680).astype(np.float32) * np.clip(1 - np.arange(yb - ya) / M, 0, 1)
    k = np.maximum(k, ndimage.gaussian_filter1d(bk, 4))[:, None]
    ut[ya:yb, x] = ny * (1 - k) + o * k
Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)).save('media/varld-somlos.jpg', quality=92)
print('bandet', np.polyval(pa, [0, W]).round(), np.polyval(pb, [0, W]).round())
