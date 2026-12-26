#!/usr/bin/env python3
"""Bilderna till en ABC väska: läser <bokstav>/bilder.py och fyller <bokstav>/media/ och <bokstav>/data/ (matt.json, konturerna).
Skriver aldrig i assets/. Kör bygg-bokstav.mjs först.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless motor/bygg-media.py k

bilder.py är vanlig Python där krymp, tonkant, spara, R (assets/rekvisita), ROT och M (media/) redan finns. Den sätter:
  VASKA   "" (turkos) eller mappen i resvaska/cut/ ("gul", "rod", "havsbla", "lila")
  PLAGG   plaggets png i assets/karaktarer/algen-ella/klader/ (rutan läses ur json-filen bredvid)
  SAKER   {bildens namn: urklippet i assets/rekvisita/}, i slingornas ordning; den tredje (FEL) får ingen siluett
  RITAD   (bildens namn, urklippet, bredden) för det kritan ritar framme
och för det som behövs:
  BREDD   {namn: längsta sidan i px}, annars 420 · TON {namn: (r, g, b)} egen färg på den mörka linjen · UTAN_TON {namn} ingen mörk linje
  VITKANT {namn: px} den vita kantens bredd, när en mycket ljus sak får linjen fel · SILUETT {namn: "C8503F"} siluettens färg
  DETALJER {namn: ["M10 20 L30 40", …]} detaljstreck i den ritade bilden, i dess px (annars bara dess hål)
Resten (platsens bilder, skämtens saker) gör den med krymp(källa, "namn.png", bredd) eller spara(bild, "namn.png").
"""
import colorsys, json, shutil, subprocess, sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

ABC = Path(__file__).resolve().parents[1]
ROT = ABC.parents[3]
HAR = ABC / sys.argv[1]
M, D = HAR / "media", HAR / "data"
R = ROT / "assets/rekvisita"
A109 = ROT / "avsnitt/109-vad-gor-algen/fframes/media"
matt = {}

def spara(im, namn): im.save(M / namn); matt[namn] = list(im.size); return im
def krymp(src, namn, bredd):
    im = Image.open(src).convert("RGBA")
    if im.width > bredd: im = im.resize((bredd, round(im.height * bredd / im.width)), Image.LANCZOS)
    return spara(im, namn)

def tonkant(im, ton=None, vitkant=None):
    """En mörkare ton av sakens egen färg som linje runt teckningen, innanför den vita kanten.
    Sanna 2026-12-25: ljusa saker (bananen) syns dåligt mot den ljusa botten och ska ha en tonad, mörkare kontur.
    vitkant: den vita kantens bredd i px, när saken själv är så ljus att den inte går att skilja från kanten (kartan)"""
    a = np.asarray(im).astype(float); al = a[..., 3] > 128
    vit = a[..., :3].min(-1) > 236
    ut = ndimage.distance_transform_edt(al)
    kant = np.percentile(ut[al & ~vit], 3)                     # den vita kantens bredd
    teckning = ndimage.binary_fill_holes(ndimage.binary_closing(al & ~vit, iterations=3)) | (ut > kant + 1)
    if vitkant: teckning = ndimage.distance_transform_edt(np.pad(al, 1))[1:-1, 1:-1] > vitkant      # bilden är beskuren tätt: utanför är tomt
    b = max(3, round(0.011 * max(im.size)))
    band = teckning & ~ndimage.binary_erosion(teckning, iterations=3 * b) & ~vit
    h, s, v = colorsys.rgb_to_hsv(*(np.median(a[band][:, :3], 0) / 255))
    if 35 / 360 < h < 75 / 360: h -= 12 / 360                  # gult går mot guldbrunt, inte mot grönt
    ton = np.array(colorsys.hsv_to_rgb(h, min(1, s * 1.2 + 0.05), v * 0.6)) * 255 if ton is None else np.array(ton, float)
    ring = ndimage.binary_dilation(teckning, iterations=b) & ~ndimage.binary_erosion(teckning, iterations=1) & al
    k = ndimage.gaussian_filter(ring.astype(float), 0.8)[..., None] * 0.92
    a[..., :3] = a[..., :3] * (1 - k) + ton * k
    return Image.fromarray(a.round().astype(np.uint8))

def kontur(namn, ut, steg):
    """konturen till kritan, med bildens hål som detaljstreck"""
    subprocess.run([sys.executable, str(ROT / "verktyg/kontur.py"), str(M / namn), str(D / ut), "--krymp", "5", "--steg", steg], check=True)
    al = np.asarray(Image.open(M / namn).convert("RGBA"))[..., 3] > 128
    lab, n = ndimage.label(ndimage.binary_fill_holes(al) & ~al)
    det = []
    for i in range(1, n + 1):
        if (lab == i).sum() < 300: continue
        m = ndimage.binary_dilation(lab == i, iterations=6).astype(np.uint8)
        c = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :][::6]
        det.append("M" + " L".join(f"{x} {y}" for x, y in c) + " Z")
    return det
def skriv_detaljer(ut, det): j = json.load(open(D / ut)); j["detaljer"] = det; json.dump(j, open(D / ut, "w"))

for d in (M, D): d.mkdir(exist_ok=True)
v = dict(krymp=krymp, spara=spara, tonkant=tonkant, R=R, ROT=ROT, M=M, BREDD={}, TON={}, UTAN_TON=set(), DETALJER={}, VITKANT={}, SILUETT={})
exec(compile((HAR / "bilder.py").read_text(), str(HAR / "bilder.py"), "exec"), v)

# älgen, kritan, papperet och typsnittet: samma i alla filmer
for f in [*A109.glob("ella-*.png"), A109 / "papper-textur.png", A109 / "fredoka-600.ttf", R / "krita-rod/cut/krita-rod-tunn.png"]: shutil.copy(f, M / f.name)
# plagget, i dubbel upplösning, och dess ruta i riggen
plagg = ROT / "assets/karaktarer/algen-ella/klader" / v["PLAGG"]
spara(Image.open(plagg).convert("RGBA"), "plagg.png"); matt["plagg"] = json.load(open(plagg.with_suffix(".json")))["rigg_ruta"]
# väskan
vaska = R / "resvaska/cut" / v["VASKA"]
for n in ["bas", "lock-ut"]: krymp(vaska / f"resvaska-{n}.png", f"vaska-{n}.png", 1000)
for n in ["lock", "lada", "fram"]: spara(Image.open(vaska / f"resvaska-oppen-{n}.png").convert("RGBA"), f"vaska-oppen-{n}.png")
krymp(vaska / "resvaska-uppifran.png", "vaska-uppifran.png", 1200)
# sakerna och deras siluetter
for i, (namn, fil) in enumerate(v["SAKER"].items()):
    im = Image.open(R / fil).convert("RGBA"); im = im.crop(im.getbbox())
    s = v["BREDD"].get(namn, 420) / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    spara(im if namn in v["UTAN_TON"] else tonkant(im, v["TON"].get(namn), v["VITKANT"].get(namn)), f"{namn}.png")
    if i != 2: subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(M / f"{namn}.png"), str(M / f"{namn}-siluett.png"), "--kant", "5", *(["--farg", v["SILUETT"][namn]] if namn in v["SILUETT"] else [])], check=True)
# det kritan ritar framme, och bokstaven
namn, fil, bredd = v["RITAD"]
krymp(R / fil, f"{namn}.png", bredd)
det = kontur(f"{namn}.png", f"{namn}-kontur.json", "8"); skriv_detaljer(f"{namn}-kontur.json", v["DETALJER"].get(namn, det))
skriv_detaljer("bokstav-kontur.json", kontur("bokstav.png", "bokstav-kontur.json", "10"))
if "efter" in v: v["efter"]()      # det som görs av de färdiga bilderna (B: ett ensamt blåbär ur klungan)
json.dump(matt, open(D / "matt.json", "w"), indent=1)

# ---- egen storlek per bild ----
# fframes 1.5.0 håller isär bilder i sin cache på minnesadress + bredd + höjd. Två bilder med samma mått kan då byta plats i enstaka
# bildrutor. Varje bild får därför ett eget mått, med 0–3 genomskinliga rader/kolumner till höger och nedtill (högst 0,3 %).
# Måtten i matt.json är från före det: det är dem Ting.wh ska ha.
sedda = set()
for f in sorted(M.glob("*.png")):
    im = Image.open(f).convert("RGBA"); (w, h), n = im.size, 0
    while (w + n % 4, h + n // 4) in sedda: n += 1
    sedda.add((w + n % 4, h + n // 4))
    if n:
        ny = Image.new("RGBA", (w + n % 4, h + n // 4), (0, 0, 0, 0)); ny.paste(im, (0, 0)); ny.save(f)
print(json.dumps(matt))
