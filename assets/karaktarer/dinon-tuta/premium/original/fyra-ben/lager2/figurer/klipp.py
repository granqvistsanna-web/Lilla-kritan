# Klipper DA-1-familjens egna lager (syskon-1, syskon-2, mamma) ur Flow-tagningarna i <id>/original/ och lägger dem
# i hjältens koordinater (1344×756, samma som ../kropp.png). Lyft och kantrensning är samma som ../lyft.py.
#   python3 klipp.py            alla figurer
#   python3 klipp.py mamma      en figur
# VAL: vilken tagning per del, och hur den läggs: s = skala (sx, sy), till = [x, y] dit delens fästpunkt ska,
# fran = fästpunkten i tagningen ('vk' = halsens framkant mitt på halsen + magens underkant, räknas ur bilden).
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage
W, H = 1344, 756

def lyft(fil):
    a = np.asarray(Image.open(fil).convert('RGB')); ai = a.astype(int)
    m = ndimage.binary_fill_holes((ai.max(2) - ai.min(2)) > 30)
    m = ndimage.binary_opening(m, iterations=2); m = ndimage.binary_dilation(m, iterations=1)
    l, n = ndimage.label(m); m = l == (np.argmax(ndimage.sum(m, l, range(1, n + 1))) + 1)
    return a, m

def rgba(a, m):
    # ren kant utan vit bård (som ../lyft.py): alfa i kantbandet ur avståndet till papperets vita, vitt räknas bort ur färgen
    m = ndimage.binary_dilation(m, iterations=1); band = m & ~ndimage.binary_erosion(m, iterations=4)
    af = a.astype(float); vit = np.median(af[~ndimage.binary_dilation(m, iterations=6)], axis=0)
    al = np.where(m, 1.0, 0.0); al[band] = np.clip((vit.min() - af.min(2)) / 95.0, 0, 1)[band]
    al = ndimage.gaussian_filter(al, 0.35) * m
    ut = af.copy(); k = np.maximum(al, 1e-3)[..., None]
    ut[band] = np.clip((af[band] - (1 - k[band]) * vit) / k[band], 0, 255)
    return np.dstack([ut, al * 255]).astype(np.uint8)

def lagg(bild, sx, sy, fran, till):
    """skalar delen och lägger fästpunkten fran (i tagningen) på till (i hjältens ruta)"""
    im = Image.fromarray(bild); b = im.resize((round(im.width * sx), round(im.height * sy)), Image.LANCZOS)
    ut = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ut.alpha_composite(b, (0, 0)) if False else None
    ut.paste(b, (round(till[0] - fran[0] * sx), round(till[1] - fran[1] * sy)))
    return np.array(ut)
