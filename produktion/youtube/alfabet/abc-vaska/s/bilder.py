# Bilderna till S (stranden). Körs av ../motor/bygg-media.py s. Källorna ligger i assets/ och ändras inte.
import numpy as np
from PIL import Image
from scipy import ndimage

VASKA = "havsbla"
PLAGG = "simglasogon/cut/simglasogon.png"
SAKER = {"spade": "spade-rod/cut/spade-rod.png", "simring": "badring/cut/badring.png", "vattenkanna": "vattenkanna/cut/vattenkanna.png",
         "sandaler": "sandaler-gula/cut/sandaler-gula.png", "smorgas": "smorgas/cut/smorgas.png"}
BREDD = {"spade": 560, "simring": 600, "vattenkanna": 388, "sandaler": 520, "smorgas": 480}
TON = {"simring": (150, 42, 40), "spade": (150, 48, 34)}      # medelfärgen av rött och vitt blir grå, av rött och gult gulbrun
UTAN_TON = {"smorgas"}                # kanten är redan mörkare
SILUETT = {"simring": "D9534A"}
RITAD = ("sandslott", "sandslott/cut/sandslott.png", 852)
DETALJER = {"sandslott": ["M318 292 Q335 330 345 420 L362 512", "M545 268 L528 400 L515 490", "M402 514 L402 475 Q405 436 434 435 Q465 437 468 475 L468 514",
                          "M118 585 Q160 555 230 560 Q310 550 330 525 Q400 508 460 518 Q490 500 515 490", "M600 508 Q650 525 690 505 L735 500", "M424 132 L432 100 L444 92"]}

K = ROT / "assets/karaktarer/algen-ella/klader"
spara(Image.open(K / "simglasogon/cut/simglasogon-nere.png").convert("RGBA"), "glas-nere.png")
for n in ["sandal-v", "sandal-h", "sandal-v-fram", "sandal-h-fram"]: krymp(R / f"sandaler-gula/cut/{n}.png", f"{n}.png", 360)
krymp(R / "moln/cut/moln-mellan.png", "moln-mellan.png", 420); krymp(R / "moln/cut/moln-liten.png", "moln-liten.png", 300)

def ring():
    """simringen runt magen: samma ring med ett större hål, så att älgen ryms i det. Hålets ellips flyttas ut och röret trycks ihop, vinkel för vinkel.
    Delad på mitten: baksidan ritas bakom älgen och framsidan framför"""
    im = Image.open(R / "badring/cut/badring.png").convert("RGBA"); a = np.asarray(im).astype(float); a[..., :3] *= a[..., 3:] / 255
    al = a[..., 3] > 128; h, w = al.shape; cx, cy = (w - 1) / 2, (h - 1) / 2
    W, H = 1000, 620; hal = [0.72, 0.58]
    hy, hx = np.nonzero(ndimage.binary_fill_holes(al) & ~al); hx0, hy0 = (hx.min() + hx.max()) / 2, (hy.min() + hy.max()) / 2
    gx, gy = np.ptp(hx) / 2, np.ptp(hy) / 2
    yy, xx = np.mgrid[:H, :W]; x, y = (xx - (W - 1) / 2) / (W / 2), (yy - (H - 1) / 2) / (H / 2)
    r, v = np.hypot(x, y), np.arctan2(y, x); c, s = np.cos(v), np.sin(v)
    inre = 1 / np.hypot(c / hal[0], s / hal[1])
    u = (r - inre) / (1 - inre)                                          # 0 vid hålet, 1 ytterst
    ix, iy = hx0 + gx * c / np.hypot(c, s), hy0 + gy * s                 # samma vinkel i källan
    ox, oy = cx + w / 2 * c, cy + h / 2 * s
    sx, sy = ix + (ox - ix) * u, iy + (oy - iy) * u
    ut = np.stack([ndimage.map_coordinates(a[..., i], [sy, sx], order=1, cval=0) for i in range(4)], -1)
    ut[(u < -0.03) | (u > 1.03)] = 0
    ut[..., :3] = np.where(ut[..., 3:] > 0, ut[..., :3] / np.maximum(ut[..., 3:], 1) * 255, 255)
    return tonkant(Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)), (150, 42, 40))
rg = np.asarray(ring())
for namn, rader in [("ring-bak.png", slice(0, 312)), ("ring-fram.png", slice(310, 620))]:
    d = rg.copy(); mask = np.zeros(620, bool); mask[rader] = True; d[~mask] = 0; spara(Image.fromarray(d), namn)

def efter():
    """smörgåsen: biten i filmen, men siluetten är hel (hålet efter tuggan syns i facket). Alla tre på samma duk"""
    import subprocess, sys
    hel = Image.open(R / "smorgas/cut/smorgas.png").convert("RGBA"); hel = hel.resize((round(hel.width * 1000 / hel.height), 1000), Image.LANCZOS)
    H = np.asarray(hel).astype(float); bitar = [np.asarray(Image.open(R / f"smorgas/cut/smorgas-biten-{n}.png").convert("RGBA")).astype(float) for n in (1, 2)]
    def lage(b):      # var den bitna låg i den hela
        inne = ndimage.binary_erosion(b[..., 3] > 200, iterations=30); ys, xs = np.nonzero(inne); ys, xs = ys[::97], xs[::97]
        return min((np.abs(H[(ys + dy).clip(0, 999), (xs + dx).clip(0, H.shape[1] - 1), :3] - b[ys, xs, :3]).mean(), dx, dy) for dx in range(-10, 60) for dy in range(-10, 30))
    k = 480 / 1000
    for b, namn in zip(bitar, ["smorgas.png", "smorgas-2.png"]):
        fel, dx, dy = lage(b); print(namn, "fel", round(fel, 2), dx, dy)
        duk = Image.new("RGBA", hel.size, (255, 255, 255, 0)); duk.paste(Image.fromarray(b.astype(np.uint8)), (dx, dy)); spara(duk.resize((round(hel.width * k), 480), Image.LANCZOS), namn)
    # lappen i helbilden: den andra tuggans hål i helbildens bakgrund (bara det som skiljer tugga 1 och 2)
    A, B = (np.asarray(Image.open(M / n).convert("RGBA"))[..., 3] for n in ("smorgas.png", "smorgas-2.png"))
    hal = ndimage.gaussian_filter(ndimage.binary_dilation((A > 8) & (B < 250), iterations=3).astype(float), 0.7)
    lapp = np.zeros((*A.shape, 4), np.uint8); lapp[..., :3] = (214, 232, 245); lapp[..., 3] = (255 * hal).round(); spara(Image.fromarray(lapp), "smorgas-lapp.png")
    hel.resize((round(hel.width * k), 480), Image.LANCZOS).save(M / "smorgas-hel.png")
    subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(M / "smorgas-hel.png"), str(M / "smorgas-siluett.png"), "--kant", "5"], check=True)
    (M / "smorgas-hel.png").unlink()
