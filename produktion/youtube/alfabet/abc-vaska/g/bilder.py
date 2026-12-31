# Bilderna till G (Älgen ska till parken). Körs av ../motor/bygg-media.py g. Källorna ligger i assets/ och ändras inte.
import json, tempfile
import numpy as np
from PIL import Image
from pathlib import Path
TMP = Path(tempfile.gettempdir())
def tmp(im, namn): f = TMP / f"abc-g-{namn}.png"; im.save(f); return f
oppna = lambda f: Image.open(ROT / f).convert("RGBA")

# grävskopan i delar som rör sig (kaross med hjul, bommen, stickan, skopan), alla i samma ruta (760 bred) och med samma mörka linje.
# Armen är en enda bild: den delas i armbågen (529, 49), så att den kan räta ut sig. Den hela bilden byggs av samma delar
from PIL import ImageDraw
_d = {n: oppna(f"assets/rekvisita/gravskopa/cut/{n}.png") for n in ("kaross", "arm", "skopa", "hjul-1", "hjul-2")}
_bas = _d["kaross"].copy(); _bas.alpha_composite(_d["hjul-1"]); _bas.alpha_composite(_d["hjul-2"])
_h = _bas.copy(); _h.alpha_composite(_d["arm"]); _h.alpha_composite(_d["skopa"]); _x0, _y0, _x1, _y1 = _h.getbbox(); _x0 -= 16; _y0 -= 16; _x1 += 16; _y1 += 16; _wh = (760, round(760 * (_y1 - _y0) / (_x1 - _x0)))
_lit = lambda im: im.crop((_x0, _y0, _x1, _y1)).resize(_wh, Image.LANCZOS)
def armdel(vanster):
    a = np.asarray(_lit(_d["arm"])).copy(); y, x = np.mgrid[:a.shape[0], :a.shape[1]]; (px, py), (qx, qy), r = ((397, 293), (529, 50), 46) if vanster else ((529, 50), (687, 275), 41)
    u = np.clip(((x - px) * (qx - px) + (y - py) * (qy - py)) / ((qx - px) ** 2 + (qy - py) ** 2), 0, 1)
    a[..., 3] = np.where(np.hypot(x - px - u * (qx - px), y - py - u * (qy - py)) < r, a[..., 3], 0); return Image.fromarray(a)      # allt nära linjen mellan delens två tappar
def kantad(im, linje=6, vit=5):
    """teckningen utan sin gamla vita kant, en mörk linje i egen ton utanpå och en ny vit kant: lika på alla delar, även där armen är delad"""
    from scipy import ndimage
    a = np.pad(np.asarray(im).astype(np.float32), ((12, 12), (12, 12), (0, 0))); form = (a[..., 3] > 128) & (a[..., :3].min(-1) < 225); form = ndimage.binary_closing(form, iterations=2)
    d = ndimage.distance_transform_edt(~form); inre = ndimage.binary_erosion(form, iterations=2); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); rgb = a[iy, ix, :3]
    k = np.clip(1 - d, 0, 1)[..., None]; t = np.clip(linje + 0.5 - d, 0, 1)[..., None]; v = np.clip(linje + vit + 0.5 - d, 0, 1)
    ut = 255 * (1 - t) + np.array([139, 74, 33.]) * t; ut = ut * (1 - k) + rgb * k; return Image.fromarray(np.dstack([ut, 255 * v]).round().clip(0, 255).astype(np.uint8)[12:-12, 12:-12])
def gul(im):
    """den orangegula plåten blir klargul (gul är också ett ord på G, Sanna 2026-12-30). Hjulen, skopan och linjen rörs inte"""
    a = np.asarray(im).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]; k = np.clip((r - b - 70) / 50, 0, 1) * np.clip((g - 110) / 30, 0, 1)
    a[..., 1] = g + k * (np.minimum(g * 1.155, 226) - g); a[..., 0] = r + k * (np.minimum(r * 1.045, 255) - r); a[..., 2] = b * (1 - 0.45 * k); return Image.fromarray(a.round().clip(0, 255).astype(np.uint8))
_d = {n: gul(im) if n in ("kaross", "arm") else im for n, im in _d.items()}; _bas = gul(_bas)
GRAV = {"bas": kantad(_lit(_bas)), "sticka": kantad(armdel(False)), "bom": kantad(armdel(True)), "skopa": kantad(_lit(_d["skopa"]))}
_hel = Image.new("RGBA", _wh)
for n in ("bas", "sticka", "bom", "skopa"): _hel.alpha_composite(GRAV[n])

# gungan: ramen fast och en bred röd sits i mitten, med måtten ur 109 Vad gör älgen? (alg.rs, GUNGA). Delarna för sig, och hel till kritan
_g = Image.open(ROT / "avsnitt/109-vad-gor-algen/fframes/media/gungstallning.png").convert("RGBA")
def ram():
    a = np.asarray(_g).copy(); a[189:1010, 417:1400, 3] = 0; a[169:189, 417:1400] = a[178, 400]; x = np.arange(462, 1352); a[152:169, x] = a[152:169, 345 + np.abs((x - 462) % 220 - 110)]; return Image.fromarray(a)
def bit(x0, y0, x1, y1): return _g.crop((x0, y0, x1, y1))
def smal(im, px=9):      # den gräddvita kanten smalnas av, annars blir den bred när sitsen dras ut
    from scipy import ndimage
    a = np.asarray(im).copy(); al = np.pad(a[..., 3], ((0, 0), (1, 1)))
    a[..., 3] = np.minimum(a[..., 3], ndimage.grey_erosion(al, size=(1, 2 * px + 1))[:, 1:-1]); return Image.fromarray(a)
RAM, REP, SITS = ram(), smal(bit(459, 170, 519, 801)), bit(419, 800, 849, 1010)
def hel_gunga():
    im = Image.new("RGBA", _g.size); im.alpha_composite(RAM)
    rep = REP.resize((102, 657), Image.LANCZOS)
    for x in (608.85, 1213.29): im.alpha_composite(rep, (round(x - 51), 170))
    s = SITS.resize((round(430 * 2.07), round(210 * 1.5)), Image.LANCZOS); im.alpha_composite(s, (round(909 + (419 - 634) * 2.07), round(985 + (800 - 906) * 1.5))); return im

VASKA = "chokladbrun"
PLAGG = "keps/cut/keps.png"
SAKER = {"gurka": "gurka/cut/gurka.png", "gaffel": "gaffel/cut/gaffel.png", "hangmatta": "hangmatta/cut/hangmatta.png", "gravskopa": tmp(_hel, "gravskopa"), "glasogon": "glasogon/cut/glasogon.png"}
BREDD = {"gurka": 760, "gaffel": 760, "hangmatta": 1000, "gravskopa": 760, "glasogon": 760}
UTAN_TON = {"gravskopa", "gurka", "glasogon", "gaffel", "hangmatta"}
RITAD = ("gunga", tmp(hel_gunga(), "gunga"), 1300)
DETALJER = {}

for src, namn, b in [("ek/cut/ek-stor.png", "ek.png", 1100), ("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300),
                     ("blomgrupper/cut/lag-gul.png", "blom-gul.png", 330), ("blomgrupper/cut/flack-rosa.png", "blom-rosa.png", 420),
                     ("moln/cut/moln-mellan.png", "moln-mellan.png", 514), ("moln/cut/moln-liten.png", "moln-liten.png", 404)]: krymp(R / src, namn, b)
def efter():
    for n, im in GRAV.items(): spara(im, f"gravskopa-{n}.png")
    # hornen med en mörkare linje i egen färg, så att de syns mot den ljusa väggen (Sanna 2026-12-30). Bara i G: riggens bilder är orörda
    from scipy import ndimage
    for n in ("ella-horn-l", "ella-horn-r"):
        a = np.asarray(Image.open(M / f"{n}.png").convert("RGBA")).astype(np.float32); horn = ndimage.binary_opening((a[..., 3] > 128) & (a[..., 2] < 214), iterations=1); horn = ndimage.binary_fill_holes(ndimage.binary_closing(horn, iterations=3))
        ut = ndimage.gaussian_filter(np.clip(5.4 - np.abs(ndimage.distance_transform_edt(horn) - 3.) * 1.7, 0, 1) * horn, .7)[..., None]
        a[..., :3] = a[..., :3] * (1 - ut) + np.array([171, 122, 66.]) * ut; spara(Image.fromarray(a.round().clip(0, 255).astype(np.uint8)), f"{n}.png")
    # hängmattans framsida: allt nedanför den främre kanten. Älgen sitter bakom den
    im = Image.open(M / "hangmatta.png").convert("RGBA"); a = np.asarray(im).copy(); y, x = np.mgrid[:im.height, :im.width]; k = im.width / 1732; u = (x / k - 866) / 800
    kant = k * (660 - 232 * np.abs(u) ** 2.1); a[..., 3] = (a[..., 3] * np.clip(y - kant, 0, 1)).astype(np.uint8); spara(Image.fromarray(a), "hangmatta-fram.png")
    spara(RAM, "gung-ram.png"); spara(REP, "gung-rep.png"); spara(SITS, "gung-sits.png")
