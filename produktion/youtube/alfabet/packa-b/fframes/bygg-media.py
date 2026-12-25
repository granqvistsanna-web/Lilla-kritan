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
# hatten: ur Flow-bilden av älgen i hatten, med skugga och vit kant (bygg-hatt.py). Körs sist, när måtten är skrivna
krymp(R / "picknickfilt/cut/picknickfilt-over-algen-tunn.png", "filt-alg.png", 712)      # i riggens skala (Flow-bilden / 1,55)
# eken, stor (Sanna 2026-12-25: "bigger tree"): samma ek omritad i Flow i 2048 px på grå botten (ek/original/ek-stor-1.jpeg), så att den
# håller för 1000 px i bild. Klipps mot det grå, och den vita kanten tunnas till ca 1,3 % av höjden (vita-kanter)
def ek_stor():
    a = np.asarray(Image.open(R / "ek/original/ek-stor-1.jpeg").convert("RGB")).astype(float)
    bg = np.median(a[:40, :40].reshape(-1, 3), 0)
    fram = np.abs(a - bg).max(2) > 40
    lab, n = ndimage.label(fram)
    fram = ndimage.binary_fill_holes(lab == 1 + np.argmax(ndimage.sum(fram, lab, range(1, n + 1))))
    vit = (a.min(2) > 228) & (a.max(2) - a.min(2) < 14)
    lab, n = ndimage.label(fram & ~vit)                                      # det färgade: trädet utan kant
    fargad = ndimage.binary_fill_holes(lab == 1 + np.argmax(ndimage.sum(fram & ~vit, lab, range(1, n + 1))))
    ys, xs = np.nonzero(fargad)
    kant = round(0.013 * (ys.max() - ys.min()))
    alfa = ndimage.gaussian_filter((ndimage.distance_transform_edt(~fargad) <= kant) & fram, 1.2, output=float)
    rgb = np.where((fram & ~fargad)[..., None], 255., a)                     # kanten rent vit
    rgb = np.where(fram[..., None], rgb, 255.)
    im = Image.fromarray(np.dstack([rgb, 255 * alfa]).round().astype(np.uint8)).crop((xs.min() - kant - 4, ys.min() - kant - 4, xs.max() + kant + 5, ys.max() + kant + 5))
    (R / "ek/cut").mkdir(exist_ok=True); im.save(R / "ek/cut/ek-stor.png")
    return krymp(R / "ek/cut/ek-stor.png", "ek.png", 1400)
ek_stor()
for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300),
                     ("blomgrupper/cut/lag-gul.png", "blom-gul.png", 330), ("blomgrupper/cut/flack-rosa.png", "blom-rosa.png", 420), ("blomgrupper/cut/hog-bla.png", "blom-bla.png", 290),
                     ("moln/cut/moln-mellan.png", "moln-mellan.png", 420), ("moln/cut/moln-liten.png", "moln-liten.png", 300)]:      # molnen över picknicken
    krymp(R / src, namn, b)

# väskan och bänken. Stängd: lådan (bas) och locket utifrån (lock-ut), ur den stängda bilden
for n in ["bas", "lock-ut"]: krymp(R / f"resvaska/cut/resvaska-{n}.png", f"vaska-{n}.png", 1000)

# den öppna väskan (Sanna 2026-12-25: "Rebuild the suitcase"): en Flow-bild av väskan öppen, sedd lite uppifrån så att man ser ner i fodret
# (resvaska/original/resvaska-oppen-bred-1.jpeg, grå botten). Den klipps i tre lager i den stängda väskans ruta (1941 × 1401):
#   lock  locket med handtaget, fälls kring gångjärnet
#   lada  hela lådan med öppningen, på den stängda väskans hjul (hjulen står då still när locket öppnas)
#   fram  framväggen från öppningens främre kant och ner: det som läggs i väskan ritas mellan lada och fram
# Lådans bredd och underkant passas mot den stängda lådan. Den vita kanten räknas om (KANT px) kring det färgade
def vaska_oppen():
    KANT = 16
    gammal = np.asarray(Image.open(R / "resvaska/cut/resvaska-bas.png").convert("RGBA")).astype(float)
    H, W = gammal.shape[:2]
    gra = lambda a: (a[..., :3].max(2) - a[..., :3].min(2) < 45) & (a[..., :3].max(2) < 175)
    storst = lambda m: (lambda lab, n: lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1))))(*ndimage.label(m))
    # den stängda lådan: hjulen (mörkgrå, nertill) och den färgade lådan utan dem
    g_fargad = (gammal[..., 3] > 128) & ~((gammal[..., :3].min(2) > 228) & (gammal[..., :3].max(2) - gammal[..., :3].min(2) < 14))
    g_hjul = ndimage.binary_opening(g_fargad & gra(gammal) & (np.arange(H)[:, None] > 0.8 * H), iterations=2)
    g_lada = storst(ndimage.binary_opening(g_fargad & ~ndimage.binary_dilation(g_hjul, iterations=3), iterations=3))
    gx = np.nonzero(g_lada.any(0))[0]; g_mitt = (gx.min() + gx.max()) / 2; g_b = gx.max() - gx.min()
    g_botten = np.nonzero(g_lada[:, int(g_mitt) - 200:int(g_mitt) + 200].any(1))[0].max()
    # Flow-bilden
    a = np.asarray(Image.open(R / "resvaska/original/resvaska-oppen-bred-1.jpeg").convert("RGB")).astype(float)
    bg = np.median(a[:40, :40].reshape(-1, 3), 0)
    fram = ndimage.binary_fill_holes(storst(np.abs(a - bg).max(2) > 40))
    vit = (a.min(2) > 228) & (a.max(2) - a.min(2) < 14)
    fargad = ndimage.binary_fill_holes(storst(ndimage.binary_opening(fram & ~vit, iterations=2)))
    yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
    # fodret i lådan: den nedre av de två stora gräddgula ytorna
    gul = fargad & (a[..., 0] > 195) & (a[..., 1] > 180) & (a[..., 2] > 130) & (a[..., 0] - a[..., 2] > 22)
    lab, n = ndimage.label(ndimage.binary_opening(gul, iterations=3))
    tva = np.argsort(ndimage.sum(gul, lab, range(1, n + 1)))[-2:] + 1
    foder = lab == max(tva, key=lambda i: ndimage.center_of_mass(lab == i)[0])
    lockfoder = lab == min(tva, key=lambda i: ndimage.center_of_mass(lab == i)[0])
    kol = np.nonzero(foder.any(0))[0]; x0, x1 = kol.min(), kol.max()
    topp = np.where(foder.any(0), foder.argmax(0), 0).astype(float); bott = (a.shape[0] - 1 - foder[::-1].argmax(0)).astype(float)
    lockbott = (a.shape[0] - 1 - lockfoder[::-1].argmax(0)).astype(float)
    for v in (topp, bott, lockbott):                           # utanför fodret: som vid dess ände
        v[:x0 + 30] = np.median(v[x0 + 30:x0 + 60]); v[x1 - 29:] = np.median(v[x1 - 60:x1 - 29])
    topp, bott, lockbott = (ndimage.median_filter(v, 41) for v in (topp, bott, lockbott))
    # öppningens framkant: från fodrets underkant ner till där framväggens teal börjar (fodret är mörkare längst ner), och lite in i det
    for x in range(x0, x1 + 1):
        y = int(bott[x])
        while y < a.shape[0] - 1 and a[y, x, 1] - a[y, x, 0] < 25: y += 1
        bott[x] = y + 4
    bott[:x0], bott[x1 + 1:] = bott[x0], bott[x1]
    bott = ndimage.median_filter(bott, 15)
    skarv = np.full_like(topp, np.median((lockbott + topp)[x0 + 200:x1 - 200]) / 2)      # gångjärnet: rakt, mitt emellan lockets foder och lådans
    ar_lock = fargad & (yy < skarv[None, :])
    rader = np.nonzero(fargad.any(1))[0]
    hjul = ndimage.binary_dilation(ndimage.binary_opening(fargad & gra(np.dstack([a, a[..., :1]])) & (yy > rader.max() - 0.1 * (rader.max() - rader.min())), iterations=2), iterations=5)
    ar_lada = ndimage.binary_fill_holes(storst(ndimage.binary_opening(fargad & ~ar_lock & ~hjul, iterations=3)))
    # in i den stängda väskans ruta: samma bredd, mitt och underkant som den stängda lådan
    lx = np.nonzero(ar_lada.any(0))[0]; k = g_b / (lx.max() - lx.min())
    l_botten = np.nonzero(ar_lada[:, a.shape[1] // 2 - 200:a.shape[1] // 2 + 200].any(1))[0].max()
    dx, dy = g_mitt - k * (lx.min() + lx.max()) / 2, g_botten - k * l_botten
    def flytta(m, ordning=1):
        return ndimage.affine_transform(m.astype(float), [1 / k, 1 / k], offset=[-dy / k, -dx / k], output_shape=(H, W), order=ordning)
    rgb = np.dstack([flytta(a[..., i], 3) for i in range(3)]).clip(0, 255)
    lock, lada = (flytta(m) > 0.5 for m in (fargad & (yy < skarv[None, :] + 8), ar_lada))      # locket går lite in under lådan, så att ingen glipa syns
    lock &= ~lada
    def lager(farg, bild, synlig):                             # det färgade plus den vita kanten, där den ska synas
        alfa = ndimage.gaussian_filter(((ndimage.distance_transform_edt(~farg) <= KANT) & synlig).astype(float), 1.0)
        return np.dstack([np.where(farg[..., None], bild, 255.), 255 * alfa])
    hela = lada | g_hjul
    bild_lada = np.where(lada[..., None], rgb, gammal[..., :3])
    delar = {"lock": lager(lock, rgb, np.ones_like(lock)),
             "lada": lager(hela, bild_lada, ~lock),                                               # ingen vit kant in över locket
             "fram": lager(hela, bild_lada, (yy[:H, :W] > k * bott[np.clip(((xx[:H, :W] - dx) / k).astype(int), 0, a.shape[1] - 1)] + dy) & ~ndimage.binary_dilation(g_hjul & ~lada, iterations=2))}
    f = 1000 / W
    ut = {"gangjarn": round(float(k * np.median(skarv[x0 + 200:x1 - 200]) + dy) * f, 1), "lapp": round(float(k * np.median(bott[x0 + 200:x1 - 200]) + dy) * f, 1)}
    for namn, d in delar.items():
        ys, xs = np.nonzero(d[..., 3] > 2)
        ruta = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
        im = Image.fromarray(d.round().astype(np.uint8)).crop(ruta)
        im.save(R / f"resvaska/cut/resvaska-oppen-{namn}.png"); im.save(M / f"vaska-oppen-{namn}.png")
        ut[namn] = [round(v * f, 2) for v in (ruta[0], ruta[1], ruta[2] - ruta[0], ruta[3] - ruta[1])]      # x, y, b, h i väskans bild (1000 bred)
        matt[f"vaska-oppen-{namn}.png"] = list(im.size)
    json.dump(ut, open(R / "resvaska/cut/resvaska-oppen.json", "w"), indent=1)
    matt["vaska_oppen"] = ut
    return ut
vaska_oppen()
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
subprocess.run([sys.executable, str(HAR / "bygg-hatt.py")], check=True)      # lägger hattens ruta i matt.json
print(open(D / "matt.json").read())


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
