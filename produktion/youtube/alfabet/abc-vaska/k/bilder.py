# Bilderna till K (sova i skogen). Körs av ../motor/bygg-media.py k. Källorna ligger i assets/ och ändras inte.
import json, re
import numpy as np
from PIL import Image
from scipy import ndimage

VASKA = "gul"
PLAGG = "pannlampa/cut/pannlampa-1.png"
SAKER = {"karta": "karta/cut/karta.png", "korv": "korv/cut/korv.png", "talt": "talt/cut/talt.png", "klocka": "vackarklocka/cut/vackarklocka.png", "kudde": "kudde/cut/kudde-v2.png"}
BREDD = {"talt": 900, "kudde": 700}      # tältet slår upp sig, och älgen sover på kudden
UTAN_TON = {"korv", "talt", "klocka", "kudde"}      # har redan en mörkare linje i sin egen färg
VITKANT = {"karta": 8}
SILUETT = {"klocka": "C8503F", "karta": "A8752A"}      # röd som klockan, inte som ringklockorna
RITAD = ("koja", "koja/cut/koja.png", 1200)
# öppningens båge, grenens ytterkant och löven: detaljstrecken som redan är ritade för kojan, i 1200 px bredd (bilden är 2027)
DETALJER = {"koja": [re.sub(r"[\d.]+", lambda x: f"{float(x[0]) * 1200 / 2027:.1f}", d) for d in json.load(open(R / "koja/cut/koja-kontur.json"))["detaljer"]]}

def tunnare(im, andel):
    """den vita kanten tunnare: så mycket som andel av största måttet skalas av utifrån (kudden: 2,7 % kant blir 1,8 %, som de andra sakerna)"""
    a = np.asarray(im).astype(float); d = ndimage.distance_transform_edt(a[..., 3] > 128)
    a[..., 3] = 255 * np.clip(d - andel * max(im.size) + 0.5, 0, 1); im = Image.fromarray(a.round().astype(np.uint8)); return im.crop(im.getbbox())
def vit_kant(im, px):
    """en vit kant runt en bild som saknar den (granen är klippt utan)"""
    ny = Image.new("RGBA", (im.width + 2 * px + 4, im.height + 2 * px + 4), (255, 255, 255, 0)); ny.paste(im, (px + 2, px + 2))
    a = np.asarray(ny).astype(float); al = a[..., 3:] / 255
    ut = np.clip(px + 0.5 - ndimage.distance_transform_edt(a[..., 3] <= 128), 0, 1)
    a[..., :3] = a[..., :3] * al + 255 * (1 - al); a[..., 3] = np.maximum(a[..., 3], 255 * ut); return Image.fromarray(a.round().astype(np.uint8))

krymp(R / "talt/cut/talt-pase.png", "pase.png", 420)
krymp(R / "golvkudde/cut/golvkudde.png", "golvkudde.png", 1000)      # madrassen älgen sover på, samma som i 109 (Sanna 2026-12-26: "use the madrass bed kudde")
krymp(R / "stubbe/cut/stubbe.png", "stubbe.png", 420)
krymp(R / "manen/cut/manen.png", "mane.png", 300)
for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300)]: krymp(R / src, namn, b)
gran = Image.open(ROT / "produktion/kritans-resa/stopp/media/skog-gran.png").convert("RGBA"); gran = gran.crop(gran.getbbox())
gran = gran.resize((640, round(gran.height * 640 / gran.width)), Image.LANCZOS)
spara(vit_kant(gran, 11), "gran.png")
f = Image.open(R / "dunfjader/cut/dunfjader.png").convert("RGBA"); f = f.crop(f.getbbox()); f = f.resize((300, round(f.height * 300 / f.width)), Image.LANCZOS)
spara(tonkant(f), "fjader.png")
# nallen (Sanna 2026-12-29: "maybe älgen has a nalle in one video", "använd nalle v2 and add eyes"): v2-nallen med tunn kant (som 016, 053 och 070),
# och kodansiktet ur produktion/youtube/shorts/godnatt/nalle-v2.js inbakat i bilden, så att den har ögon också i älgens famn. Klippt till bildens kant: fötterna nederst
from PIL import ImageDraw
n = Image.open(R / "nalle/cut/nalle-v2-ljus-tunn.png").convert("RGBA")
K = 3; a = Image.new("RGBA", (n.width * K, n.height * K)); d = ImageDraw.Draw(a)
ell = lambda x, y, rx, ry, f, **o: d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=f, **o)
for x in (306, 544): ell(x, 304, 28, 17, (236, 143, 150, 204))                                        # kinderna
ell(425, 314, 70, 52, "#F1DFC1"); ell(425, 300, 20, 14, "#3a1d12")                                    # nosfläcken och nosen
d.line([(425 * K, 312 * K), (425 * K, 326 * K)], fill="#3a2a22", width=5 * K)
for x, k in ((352, 1.), (498, 0.92)):                                                                 # ögonen: ovala, med glans
    ell(x, 246, 19 * k, 26, "#140c08", outline="#f3e6d6", width=3 * K); ell(x - 6 * k, 236, 7 * k, 7, "#ffffff")
for x0 in (403, 425):                                                                                 # leendet: två små bågar
    pk = [((1 - u) ** 2 * x0 + 2 * u * (1 - u) * (x0 + 11) + u * u * (x0 + 22), (1 - u) ** 2 * y0 + 2 * u * (1 - u) * 344 + u * u * y1)
          for u in [i / 12 for i in range(13)] for y0, y1 in [((332, 334) if x0 == 403 else (334, 332))]]
    d.line([(x * K, y * K) for x, y in pk], fill="#3a2a22", width=5 * K, joint="curve")
    for x, y in (pk[0], pk[-1]): ell(x, y, 2.5, 2.5, "#3a2a22")
n.alpha_composite(a.resize(n.size, Image.LANCZOS)); n = n.crop(n.getbbox())
spara(n.resize((400, round(n.height * 400 / n.width)), Image.LANCZOS), "nalle.png")

def efter():
    im = tunnare(Image.open(R / "kudde/cut/kudde-v2.png").convert("RGBA"), 0.009); im = im.resize((700, round(im.height * 700 / im.width)), Image.LANCZOS)
    spara(im, "kudde.png")
    import subprocess, sys
    subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(M / "kudde.png"), str(M / "kudde-siluett.png"), "--kant", "8"], check=True)
