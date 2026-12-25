#!/usr/bin/env python3
"""Bilderna till Packa väskan B: kopierar och krymper urklippen till media/, gör siluetterna (verktyg/kritsiluett.py),
lappen med B:et, konturerna till kritan (verktyg/kontur.py) och mäter väskans fack. Skriver data/matt.json.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless produktion/youtube/alfabet/packa-b/fframes/bygg-media.py
"""
import colorsys, json, shutil, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[4]
M, D = HAR / "media", HAR / "data"
R = ROT / "assets/rekvisita"
matt = {}

def krymp(src, namn, bredd):
    im = Image.open(src).convert("RGBA")
    if im.width > bredd: im = im.resize((bredd, round(im.height * bredd / im.width)), Image.LANCZOS)
    im.save(M / namn); matt[namn] = list(im.size); return im

# älgen, kritan, papperet, typsnittet: som i 109
for f in (ROT / "avsnitt/109-vad-gor-algen/fframes/media").glob("ella-*.png"): shutil.copy(f, M / f.name)
for f in ["papper-textur.png", "fredoka-600.ttf"]: shutil.copy(ROT / "avsnitt/109-vad-gor-algen/fframes/media" / f, M / f)
shutil.copy(R / "krita-rod/cut/krita-rod-tunn.png", M / "krita-rod-tunn.png")
shutil.copy(R / "strumpor/cut/strumpa-bla-1-tunn.png", M / "strumpa.png")   # flyger förbi när älgen letar
shutil.copy(R / "strumpor/cut/strumpa-rosa-1.png", M / "strumpa-rosa.png")

# hatten (älgens plagg för picknicken), älgen under filten, och picknickplatsen
# hatten: rester av älgens vita kant runt kullen och vid brättet tas bort (vitt som hänger ihop med det genomskinliga utanför)
hatt = np.asarray(Image.open(ROT / "assets/karaktarer/algen-ella/klader/stratthatt/cut/stratthatt.png").convert("RGBA")).copy()
vitt = (hatt[..., :3].min(-1) > 205) & (hatt[..., :3].max(-1) - hatt[..., :3].min(-1) < 40)
ute, _ = ndimage.label(vitt | (hatt[..., 3] < 128))
bort = np.isin(ute, np.unique(ute[hatt[..., 3] < 128])) & vitt
hatt[ndimage.binary_dilation(bort, iterations=1) & (bort | (hatt[..., 3] < 250))] = 0
Image.fromarray(hatt).save(M / "hatt.png")
krymp(R / "picknickfilt/cut/picknickfilt-over-algen-tunn.png", "filt-alg.png", 712)      # i riggens skala (Flow-bilden / 1,55)
for src, namn, b in [("ek/cut/ek.png", "ek.png", 700), ("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 300), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 260),
                     ("blomgrupper/cut/lag-gul.png", "blom-gul.png", 330), ("blomgrupper/cut/flack-rosa.png", "blom-rosa.png", 420), ("blomgrupper/cut/hog-bla.png", "blom-bla.png", 290)]:
    krymp(R / src, namn, b)

# väskan och bänken
for n in ["bas", "lock-ut", "lock-in"]: krymp(R / f"resvaska/cut/resvaska-{n}.png", f"vaska-{n}.png", 1000)
matt["skarv"] = json.load(open(R / "resvaska/cut/resvaska-delar.json"))["skarv_y"] * 1000 / 1941
upp = krymp(R / "resvaska/cut/resvaska-uppifran.png", "vaska-uppifran.png", 1200)
bank = krymp(R / "bank/cut/bank.png", "bank.png", 1200)

# facken: de gräddgula ytorna mellan remmarna i väskan uppifrån [x, y, w, h]
a = np.asarray(upp).astype(int)
gul = (a[..., 3] > 200) & (a[..., 0] > 215) & (a[..., 2] > 150) & (a[..., 2] < 235)
gul = ndimage.binary_opening(gul, iterations=6)
lab, n = ndimage.label(gul)
ytor = sorted(((ndimage.sum(gul, lab, i), i) for i in range(1, n + 1)), reverse=True)[:4]
fack = []
for _, i in ytor:
    ys, xs = np.nonzero(lab == i); fack.append([int(xs.min()), int(ys.min()), int(xs.max() - xs.min()), int(ys.max() - ys.min())])
fack.sort(key=lambda f: (f[1] > upp.height / 2, f[0]))
matt["fack"] = fack

def tonkant(im, ton=None):
    """En mörkare ton av sakens egen färg som linje runt teckningen, innanför den vita kanten.
    Sanna 2026-12-25: ljusa saker (bananen) syns dåligt mot den ljusa botten och ska ha en tonad, mörkare kontur."""
    a = np.asarray(im).astype(float); al = a[..., 3] > 128
    vit = a[..., :3].min(-1) > 236
    ut = ndimage.distance_transform_edt(al)
    kant = np.percentile(ut[al & ~vit], 3)                     # den vita kantens bredd
    teckning = ndimage.binary_fill_holes(ndimage.binary_closing(al & ~vit, iterations=3)) | (ut > kant + 1)
    b = max(3, round(0.011 * max(im.size)))
    band = teckning & ~ndimage.binary_erosion(teckning, iterations=3 * b) & ~vit
    h, s, v = colorsys.rgb_to_hsv(*(np.median(a[band][:, :3], 0) / 255))
    if 35 / 360 < h < 75 / 360: h -= 12 / 360                  # gult går mot guldbrunt, inte mot grönt
    ton = np.array(colorsys.hsv_to_rgb(h, min(1, s * 1.2 + 0.05), v * 0.6)) * 255 if ton is None else np.array(ton, float)
    ring = ndimage.binary_dilation(teckning, iterations=b) & ~ndimage.binary_erosion(teckning, iterations=1) & al
    k = ndimage.gaussian_filter(ring.astype(float), 0.8)[..., None] * 0.92
    a[..., :3] = a[..., :3] * (1 - k) + ton * k
    return Image.fromarray(a.round().astype(np.uint8))

# sakerna och deras siluetter
SAKER = {"banan": "banan/cut/banan-v2.png", "bulle": "kanelbulle/cut/kanelbulle-v3.png", "blabar": "blabar-klunga/cut/blabar-klunga.png",
         "bok": "bilderbok/cut/bilderbok-snett-tunn.png", "filt": "picknickfilt/cut/tunn/picknickfilt-v2.png"}
for namn, fil in SAKER.items():
    im = Image.open(R / fil).convert("RGBA"); im = im.crop(im.getbbox())
    b = 700 if namn == "filt" else 420
    s = b / max(im.size); im = tonkant(im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS), (150, 42, 40) if namn == "filt" else None)      # filten: mörkrött, medelfärgen av rött och vitt blir grå
    im.save(M / f"{namn}.png"); matt[f"{namn}.png"] = list(im.size)
    if namn != "filt":
        subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(M / f"{namn}.png"), str(M / f"{namn}-siluett.png"), "--kant", "5"], check=True)

# ett ensamt blåbär (det som rullar iväg i slinga 4): det främre bäret ur klungan, med mörkblå linje och vit kant som de andra sakerna
kl = np.asarray(Image.open(M / "blabar.png").convert("RGBA")).astype(float)
cx, cy, r, k = 306, 256, 100, 11
yy, xx = np.mgrid[cy - r - k:cy + r + k, cx - r - k:cx + r + k]
d = np.hypot(xx - cx + 0.5, yy - cy + 0.5)
bar = kl[cy - r - k:cy + r + k, cx - r - k:cx + r + k].copy()
inne, linje = np.clip(r - d + 0.5, 0, 1)[..., None], np.clip(r + 5 - d + 0.5, 0, 1)[..., None]
bar[..., :3] = bar[..., :3] * inne + np.array([39., 53., 127.]) * (1 - inne)
bar[..., :3] = bar[..., :3] * linje + 255 * (1 - linje)
bar[..., 3] = 255 * np.clip(r + k - 1 - d + 0.5, 0, 1)
Image.fromarray(bar.round().astype(np.uint8)).save(M / "bar.png"); matt["bar.png"] = [2 * (r + k)] * 2

# B:et som kritan ritar i början: ABC-bokstaven (bygg-bokstav.mjs) och dess kontur
(M / "lapp-b.png").unlink(missing_ok=True)
b = Image.open(M / "bokstav-b.png").convert("RGBA")
subprocess.run([sys.executable, str(ROT / "verktyg/kontur.py"), str(M / "bokstav-b.png"), str(D / "b-kontur.json"), "--krymp", "5", "--steg", "10"], check=True)
# B:ets två hål som detaljstreck
al = np.asarray(b)[..., 3] > 128
hal = ndimage.binary_fill_holes(al) & ~al
lab, n = ndimage.label(hal)
import cv2
det = []
for i in range(1, n + 1):
    if (lab == i).sum() < 300: continue
    m = ndimage.binary_dilation(lab == i, iterations=6).astype(np.uint8)
    c = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :][::6]
    det.append("M" + " L".join(f"{x} {y}" for x, y in c) + " Z")
j = json.load(open(D / "b-kontur.json")); j["detaljer"] = det; json.dump(j, open(D / "b-kontur.json", "w"))

# bänken: konturen runt hela, och springorna mellan plankorna och sitsens framkant som detaljstreck
subprocess.run([sys.executable, str(ROT / "verktyg/kontur.py"), str(M / "bank.png"), str(D / "bank-kontur.json"), "--krymp", "5", "--steg", "8"], check=True)
a = np.asarray(bank); al = a[..., 3] > 128
hal = ndimage.binary_fill_holes(al) & ~al
lab, n = ndimage.label(hal)
det = []
for i in range(1, n + 1):
    ys, xs = np.nonzero(lab == i)
    if len(xs) < 2000 or xs.max() - xs.min() < 300: continue
    det.append((ys.mean(), f"M{xs.min() - 6} {ys.min() - 8} L{xs.max() + 6} {ys.min() - 8} M{xs.min() - 6} {ys.max() + 8} L{xs.max() + 6} {ys.max() + 8}"))
det = [d for _, d in sorted(det)]
# sitsen: den bredaste raden i bilden är sitsens framkant
bredd = al.sum(1); topp = int(np.argmax(bredd > 0.97 * bredd.max()))
rader = np.nonzero(bredd > 0.9 * bredd.max())[0]
matt["sits"] = [int(rader.min()), int(rader.max())]
xs = np.nonzero(al[rader.min() + 10])[0]
det2 = []
for d in det: det2 += [s if s.startswith("M") else "M" + s for s in d.split(" M")]
j = json.load(open(D / "bank-kontur.json")); j["detaljer"] = det2[:6]; json.dump(j, open(D / "bank-kontur.json", "w"))
json.dump(matt, open(D / "matt.json", "w"), indent=1)
print(json.dumps(matt, indent=1))


# ---- egen storlek per bild ----
# fframes 1.5.0 håller isär bilder i sin cache på minnesadress + bredd + höjd. Två bilder med samma mått kan då
# byta plats i enstaka bildrutor (väskans lock ritades stängt, älgens horn hamnade fel: 64 rutor av 6108 i första provet).
# Varje bild får därför ett eget mått, med 0–3 genomskinliga rader/kolumner till höger och nedtill (högst 0,3 %).
def egna_matt():
    sedda = set()
    for f in sorted((Path(__file__).parent / "media").glob("*.png")):
        im = Image.open(f).convert("RGBA")
        w, h = im.size
        n = 0
        while (w + n % 4, h + n // 4) in sedda:
            n += 1
        sedda.add((w + n % 4, h + n // 4))
        if n:
            ny = Image.new("RGBA", (w + n % 4, h + n // 4), (0, 0, 0, 0))
            ny.paste(im, (0, 0))
            ny.save(f)


egna_matt()
