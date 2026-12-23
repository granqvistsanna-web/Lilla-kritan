# Utterns delar ur cut/utter.png (Kritans ABC U, Sanna 2026-12-23: "improve mesh animation od utter"). Kör i mappen; cut/utter.png är orörd.
# Fem färgbitar utan vit kant, alla 987 × 585: kroppen (huvud, rygg och svans i ett stycke) och fyra ben. Scenen böjer dem i ett nät och lägger
# den vita kanten runt den färdiga formen, så att kanten är lika bred hela tiden och aldrig syns mellan delarna.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
a = np.asarray(Image.open('cut/utter.png').convert('RGBA')).astype(float); h, w = a.shape[:2]
farg = (a[..., 3] > 128) & (a[..., :3].min(2) < 222); farg = ndimage.binary_fill_holes(ndimage.binary_opening(farg, iterations=2))
lab, n_ = ndimage.label(farg); farg = lab == 1 + np.argmax(ndimage.sum(farg, lab, range(1, n_ + 1)))
yy, xx = np.mgrid[:h, :w].astype(float)
def yta(pts, mjuk=.7):
    m = Image.new('L', (w * 3, h * 3)); ImageDraw.Draw(m).polygon([(x * 3, y * 3) for x, y in pts], fill=255)
    return np.asarray(m.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(mjuk))) / 255.
def krita(x0, y0, x1, y1):                                               # kritstruktur ur bilden, speglad och upprepad
    r = a[y0:y1, x0:x1, :3]; r = np.concatenate([r, r[::-1]]); r = np.concatenate([r, r[:, ::-1]], 1)
    return np.tile(r, (h // r.shape[0] + 1, w // r.shape[1] + 1, 1))[:h, :w]
BRUN, MORK = krita(420, 220, 620, 360), krita(238, 490, 268, 512)
def lagg(under, over, m):                                                # over (rgb) ovanpå under (rgba) där m
    ut = under.copy(); u = under[..., 3] / 255 * (1 - m); A = m + u
    ut[..., :3] = (over * m[..., None] + under[..., :3] * u[..., None]) / np.maximum(A, 1e-6)[..., None]; ut[..., 3] = A * 255; return ut
def kurva(pts, n=14):
    from scipy.interpolate import splprep, splev
    t, _ = splprep(np.array(pts, float).T, s=0, k=min(3, len(pts) - 1)); return list(zip(*splev(np.linspace(0, 1, n * len(pts)), t)))
def linje(bild, pts, bredd, rgb):
    m = Image.new('L', (w * 3, h * 3)); d = ImageDraw.Draw(m); d.line([(x * 3, y * 3) for x, y in pts], fill=255, width=bredd * 3, joint='curve')
    m = np.asarray(m.resize((w, h), Image.LANCZOS)) / 255. * np.clip(np.random.default_rng(3).normal(.92, .1, (h, w)), .5, 1); return lagg(bild, np.ones((h, w, 3)) * rgb, m)
bas = a.copy(); bas[..., 3] = ndimage.gaussian_filter(farg.astype(float), .7) * 255
def ur(m): b = bas.copy(); b[..., 3] *= m; return b
TOM, LIN = np.zeros_like(a), np.array([96., 44, 22])
FF = [(208, 422), (222, 420), (240, 436), (262, 450), (282, 462), (296, 468), (299, 476), (294, 505), (284, 535), (262, 552), (200, 552), (196, 500)]
FB = [(531, 470), (560, 463), (592, 453), (606, 474), (614, 486), (610, 515), (590, 545), (505, 545), (505, 495)]
BF = [(296, 380), (300, 430), (305, 468), (302, 476), (300, 500), (285, 545), (300, 575), (410, 575), (402, 488), (404, 430), (396, 380)]
BB = [(574, 380), (575, 420), (582, 446), (594, 468), (608, 484), (616, 490), (600, 545), (620, 575), (722, 575), (722, 458), (708, 448), (722, 425), (735, 380)]
delar = {}
# de bortre benen, bakom kroppen: lång rot i samma mörka brun
for n, P, rot in (('ff', FF, [(214, 330), (300, 330), (302, 470), (290, 478), (222, 478), (214, 430)]), ('fb', FB, [(536, 350), (612, 350), (612, 480), (600, 490), (545, 490), (538, 472)])):
    b = ur(yta(P) * np.where(yy < 472, a[..., 0] < 128, 1)); delar[n] = lagg(lagg(TOM, MORK, yta(rot, 1)), b[..., :3], b[..., 3] / 255)
# de närmre benen, framför kroppen: roten tonar in i kroppens brun
for n, P, y0, y1 in (('bf', BF, 395, 445), ('bb', BB, 392, 440)): delar[n] = ur(yta(P) * np.clip((yy - y0) / (y1 - y0), 0, 1))
# kroppen: magen är hel där benen satt
v = lambda P, n: ndimage.maximum_filter(yta(P), n)
k = ur((1 - yta(FF)) * (1 - yta(FB)) * (1 - v(BF, 3) * (yy > 425) * (xx > 306)) * (1 - v(BB, 3) * (yy > 395) * (xx < 724)) * (1 - (yy > 488) * (xx < 720)))
MAGE = kurva([(300, 466), (345, 478), (400, 482), (470, 481), (530, 471), (590, 456), (650, 452), (712, 451)])
FYLL = [(306, 380), (752, 360), (744, 395), (728, 430), (716, 452)] + MAGE[::-1]
under = lagg(TOM, BRUN, yta(FYLL))
sk = np.clip((yy - np.interp(xx, *zip(*MAGE)) + 62) / 50, 0, 1) * .3 * yta(FYLL); under = lagg(under, np.ones((h, w, 3)) * LIN, sk * np.clip(np.random.default_rng(5).normal(.9, .25, (h, w)), .3, 1))
under = linje(under, MAGE, 9, LIN)
delar['kropp'] = lagg(under, k[..., :3], k[..., 3] / 255)
for n, b in delar.items(): Image.fromarray(b.clip(0, 255).astype(np.uint8)).save(f'cut/utter-{n}.png', optimize=True)
