"""Taxens två bilder till riggen (2026-12-22), ur den valda bilden:
  cut/taxen-hel.png  hela taxen utan örat (ur taxen-faceless, det som låg under örat ur taxen-body), vit kant KANT px. Benen, svansen och huvudet
                     böjs i uttryck.html som ett nät (canvas), så att bilden i vila är exakt den valda.
  cut/taxen-ora.png  örat med slät kant, cut/taxen-ora-kant.png samma form i vitt, KANT px större (ligger bakom kroppen).
Kör: python3 assets/karaktarer/taxen/premium/skript/hel.py"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
C = Path(__file__).resolve().parent.parent / 'cut'
KANT = 11   # 3 px + 1 % av höjden (skillen vita-kanter) delat med skalan 0,64
las = lambda n: np.asarray(Image.open(C / f'taxen-{n}.png').convert('RGBA')).astype(float)
hel, kropp, ora = las('faceless'), las('body'), las('ear')
def slat(m, s=5): return nd.gaussian_filter(m.astype(float), s) > 0.5
def mjuk(m, s=0.9): return nd.gaussian_filter(m.astype(float), s)
# örat: största biten, hålen fyllda, slät kant; inget vitt med
om = ora[..., 3] > 128
vit = lambda a: (a[..., :3].min(-1) > 215)
om &= ~nd.binary_dilation(vit(ora) & (ora[..., 3] > 60), iterations=2)
l, n = nd.label(nd.binary_opening(om, iterations=4)); om = l == 1 + np.argmax(nd.sum(om, l, range(1, n + 1)))
om = slat(nd.binary_fill_holes(om), 6)
# hela taxen: under örat (med lite marginal för örats skugga) kroppsbilden
under = mjuk(nd.binary_dilation(om, iterations=16), 4)[..., None]
pa, ph = kropp[..., 3:] / 255, hel[..., 3:] / 255
a = pa * under + ph * (1 - under)
rgb = (kropp[..., :3] * pa * under + hel[..., :3] * ph * (1 - under)) / np.maximum(a, 1e-3)
# färgytan (allt som inte är den vita kanten), sedan en ny jämn kant runt den
farg = (a[..., 0] > 0.5) & ~((rgb.min(-1) > 175))
farg = nd.binary_fill_holes(nd.binary_closing(farg, iterations=3)); l, n = nd.label(farg); farg = l == 1 + np.argmax(nd.sum(farg, l, range(1, n + 1)))
fk = mjuk(slat(farg, 1.6), 0.9)[..., None]
yta = nd.distance_transform_edt(~farg); kant = np.clip(KANT + 0.5 - nd.gaussian_filter(yta, 1.2), 0, 1)[..., None]
# färgen dras ut lite så att kanten mot det vita inte blir grå
ix = nd.distance_transform_edt(~nd.binary_erosion(farg, iterations=1), return_distances=False, return_indices=True); rgb = rgb[ix[0], ix[1]]
hal = nd.binary_fill_holes(kant[..., 0] > 0.5)[..., None]   # den lilla springan mellan bakbenen blir vit
kant = np.maximum(kant, nd.gaussian_filter(hal.astype(float), (0.6, 0.6, 0)) * hal)
ut = np.dstack([rgb * fk + 253 * (1 - fk), 255 * np.maximum(kant, fk)]); Image.fromarray(ut.clip(0, 255).astype('uint8')).save(C / 'taxen-hel.png')
ix = nd.distance_transform_edt(~nd.binary_erosion(om, iterations=2), return_distances=False, return_indices=True)
o = np.dstack([hel[..., :3][ix[0], ix[1]], 255 * mjuk(om)]); Image.fromarray(o.clip(0, 255).astype('uint8')).save(C / 'taxen-ora.png')
ok = np.clip(KANT + 0.5 - nd.distance_transform_edt(~om), 0, 1); Image.fromarray(np.dstack([np.full(om.shape + (3,), 253.), 255 * ok]).astype('uint8')).save(C / 'taxen-ora-kant.png')
