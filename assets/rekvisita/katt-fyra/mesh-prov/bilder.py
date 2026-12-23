"""Kattens lager till mesh-provet (2026-12-23), ur den godkända katten i ../cut, speglad så att den tittar åt höger.
Varje lager blir två bilder: <lager>.png (färgen utan vit kant) och <lager>-kant.png (samma form i vitt, KANT px större).
katt.html ritar alla kanter först och färgen sedan, så att den vita kanten bara syns runt hela katten.
Kör: python3 assets/rekvisita/katt-fyra/mesh-prov/bilder.py"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sys.path.insert(0, str(H.parents[3] / 'verktyg'))
from tunn_kant import fyllning
KANT, LINJE, KRAM = 10, (190, 119, 66), (247, 232, 203)
mjuk = lambda m, s=0.8: nd.gaussian_filter(m.astype(float), s)

def spara(namn, rgb, mask, hel=True):
    ix = nd.distance_transform_edt(~(nd.binary_erosion(mask, iterations=1) & hel), return_distances=False, return_indices=True)
    rgb = rgb[ix[0], ix[1]]   # färgen dras ut, så att kanten inte blir grå
    Image.fromarray(np.dstack([rgb, 255 * mjuk(mask)]).clip(0, 255).astype('uint8')).save(H / f'{namn}.png')
    k = np.clip(KANT + 0.5 - nd.gaussian_filter(nd.distance_transform_edt(~mask), 1.2), 0, 1)
    Image.fromarray(np.dstack([np.full(mask.shape + (3,), 253.), 255 * k]).astype('uint8')).save(H / f'{namn}-kant.png')

bild = {}
for ut, fil in (('kropp', 'body'), ('svans', 'svans'), ('huvud', 'huvud')):
    a = np.asarray(Image.open(H.parent / 'cut' / f'katt-{fil}.png').convert('RGBA'))[:, ::-1].copy()
    m = nd.binary_fill_holes(fyllning(a)); l, n = nd.label(m); m = l == 1 + np.argmax(nd.sum(m, l, range(1, n + 1)))
    rgb = bild[ut] = a[..., :3].astype(float); hel = nd.binary_erosion(a[..., 3] > 250, iterations=1)
    # kritkanten har luckor där delarna låg på varandra: rita den hela vägen runt, bara där den saknas (ljusare än linjen)
    d = nd.distance_transform_edt(m); w = np.clip(5.5 - d, 0, 1) * mjuk((rgb[..., 1] > 135) & m, 1.5)
    spara(ut, rgb * (1 - w[..., None]) + np.array(LINJE) * w[..., None], m, hel)

# benen (vy 6 i 076: raka, brun kritkant, oval gräddfärgad tass), fyllda med kroppens egen krita
krita = bild['kropp'][615:765, 310:380]; krita = np.concatenate([krita, krita[::-1]])
krita = np.concatenate([krita, krita[:, ::-1]], 1)
TOPP, GOLV, Q = 730, 919, 4
def ben(namn, fotter, b, ton):
    yta = np.tile(krita, (6, 8, 1))[40:1064, 25:1049] * ton
    korn = (yta / yta.mean((0, 1))).mean(-1, keepdims=True)
    def form(rita):
        im = Image.new('L', (1024 * Q,) * 2); g = ImageDraw.Draw(im); [rita(g, x) for x in fotter]
        return np.asarray(im.resize((1024, 1024), Image.LANCZOS)).astype(float)[..., None] / 255
    q = lambda *v: [round(a * Q) for a in v]
    skaft = lambda s: lambda g, x: g.polygon(q(x - b - 5 + s, TOPP, x + b + 5 - s, TOPP, x + b - s, GOLV - 20, x - b + s, GOLV - 20), fill=255)
    tass = lambda s: lambda g, x: g.ellipse(q(x - b - 3 + s, GOLV - 42 + s, x + b + 9 - s, GOLV - s), fill=255)
    S0, S1, T0, T1 = form(skaft(0)), form(skaft(5)), form(tass(0)), form(tass(5)); linje = np.array(LINJE) * ton * korn
    rgb = linje * (1 - S1) + yta * S1; rgb = rgb * (1 - T0) + linje * T0; rgb = rgb * (1 - T1) + np.array(KRAM) * (0.5 + 0.5 * ton) * (1 + 0.4 * (korn - 1)) * T1
    spara(namn, rgb, np.maximum(S0, T0)[..., 0] > 0.5)
ben('ben-bort', (338, 652), 31, 0.88)
ben('ben-nara', (404, 722), 34, 1.0)
