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

RING_WH = (1040, 680)
def ring(k):
    """simringen från runt magen (k = 0) till i handen (k = 1): samma ring, hålets ellips flyttas vinkel för vinkel. Runt magen är hålet så brett att
    älgen ryms, men röret är tjockt som på en uppblåst ring, med ljus ovansida och skugga undertill (Sanna 2026-12-29: "tjockare när den är runt älgen").
    k = 1 har samma form som simring.png. Alla på samma duk, med den vita kanten (3 px + 1 % av höjden i bild)"""
    im = Image.open(R / "badring/cut/badring.png").convert("RGBA"); a = np.asarray(im).astype(float); a[..., :3] *= a[..., 3:] / 255
    al = a[..., 3] > 128; h, w = al.shape; cx, cy = (w - 1) / 2, (h - 1) / 2
    hy, hx = np.nonzero(ndimage.binary_fill_holes(al) & ~al); hx0, hy0 = (hx.min() + hx.max()) / 2, (hy.min() + hy.max()) / 2
    gx, gy = np.ptp(hx) / 2, np.ptp(hy) / 2
    W, H = 1000, round(478 + (1000 * h / w - 478) * k); hal = [0.67 + (2 * gx / w - 0.67) * k, 0.32 + (2 * gy / h - 0.32) * k]
    BW, BH = RING_WH; yy, xx = np.mgrid[:BH, :BW]; x, y = (xx - (BW - 1) / 2) / (W / 2), (yy - (BH - 1) / 2) / (H / 2)
    r, v = np.hypot(x, y), np.arctan2(y, x); c, s = np.cos(v), np.sin(v)
    inre = 1 / np.hypot(c / hal[0], s / hal[1])
    u = (r - inre) / (1 - inre)                                          # 0 vid hålet, 1 ytterst
    ix, iy = hx0 + gx * c, hy0 + gy * s                                  # samma vinkel i källan
    ox, oy = cx + w / 2 * c, cy + h / 2 * s
    sx, sy = ix + (ox - ix) * u, iy + (oy - iy) * u
    ut = np.stack([ndimage.map_coordinates(a[..., i], [sy, sx], order=1, cval=0) for i in range(4)], -1)
    ut[(u < -0.03) | (u > 1.03)] = 0
    ut[..., :3] = np.where(ut[..., 3:] > 0, ut[..., :3] / np.maximum(ut[..., 3:], 1) * 255, 255)
    ut = np.asarray(tonkant(Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)), (150, 42, 40))).astype(float)
    ner = (2 * u - 1) * s                                                # tvärs över röret: -1 överst, 1 underst
    skugga = (0.17 * np.clip((ner - 0.15) / 0.85, 0, 1) ** 1.4 + 0.05 * np.clip(np.abs(2 * u - 1) - 0.5, 0, 1)) * (1 - k)
    ljus = 0.26 * np.exp(-((ner + 0.42) / 0.2) ** 2) * (1 - k)
    ut[..., :3] = ut[..., :3] * (1 - skugga[..., None]); ut[..., :3] += (255 - ut[..., :3]) * ljus[..., None]
    t = ut.clip(0, 255)
    kant = np.clip(9.5 - ndimage.distance_transform_edt(t[..., 3] < 128), 0, 1)      # 9 px i bilden = 6,5 px i filmen
    ta = t[..., 3:] / 255; ka = kant[..., None]; ny = np.concatenate([t[..., :3] * ta + 255 * (1 - ta), 255 * (ta + ka * (1 - ta))], -1)
    return Image.fromarray(ny.round().astype(np.uint8))
RINGSTEG = 6                                                             # mellanstegen ritas hela: ring-1 … ring-6
rg = np.asarray(ring(0))
# skarven: främre halvan fortsätter uppåt och utåt från hålets kant i en mjuk båge, så att kroppen försvinner bakom röret utan hack när ringen gungar
skarv = 340 - 70 * np.clip((np.abs(np.arange(1040) - 519.5) - 325) / 90, 0, 1) ** 0.7
framfor = np.arange(680)[:, None] >= skarv[None]
for namn, mask in [("ring-bak.png", ~ndimage.binary_erosion(framfor, iterations=2)), ("ring-fram.png", framfor)]:
    d = rg.copy(); d[~mask] = 0; spara(Image.fromarray(d), namn)
for i in range(1, RINGSTEG + 1): spara(ring(i / RINGSTEG), f"ring-{i}.png")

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
