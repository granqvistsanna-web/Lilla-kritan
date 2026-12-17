#!/usr/bin/env python3
"""Rörelseprov för fordonen i 091 (grind 2): kör in, stannar, gör jobbet.

Läser delarna och vridpunkterna ur assets/rekvisita/<f>/<f>-rigg.json (verktyg/klipp_fordon.py)
och visar att riggen håller: grävskopan gräver, tippbilen tippar, kranen sänker och lyfter kroken.
Inget riktigt i boken än, bara en papperston och en marklinje.

python3 avsnitt/091-leoparden-bygger-en-lekplats-i-boken/grind2/rorelseprov.py
"""
import json, math, os, subprocess, tempfile
from PIL import Image, ImageDraw

HER = os.path.dirname(os.path.abspath(__file__))
ROT = os.path.join(HER, "..", "..", "..")
FPS, SEK = 25, 8.0
SK = 0.24          # 2048-filen -> 490 px
RUTA = 720
RUTA_H = 640
PAPPER = (241, 234, 218)
MARK_Y = 560       # marken i rutan


def ladda(namn):
    mapp = os.path.join(ROT, "assets", "rekvisita", namn)
    rigg = json.load(open(os.path.join(mapp, f"{namn}-rigg.json")))
    def bild(fil):
        im = Image.open(os.path.join(mapp, fil)).convert("RGBA")
        return im.resize((round(im.width * SK), round(im.height * SK)), Image.LANCZOS)
    d = dict(rigg=rigg, kaross=bild(rigg["fil_kaross"]),
             delar={k: bild(v["fil"]) for k, v in rigg["delar"].items()},
             hjul=[bild(h["fil"]) for h in rigg["hjul"]])
    return d


def ease(x):
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)


def kurva(t, nycklar):
    """Linjär-mjuk interpolation mellan (tid, värde)."""
    if t <= nycklar[0][0]:
        return nycklar[0][1]
    for (t0, v0), (t1, v1) in zip(nycklar, nycklar[1:]):
        if t <= t1:
            return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0))
    return nycklar[-1][1]


def rot_punkt(p, c, vinkel):
    """Vrid punkten p kring c, vinkel i grader moturs (som PIL)."""
    a = math.radians(-vinkel)
    dx, dy = p[0] - c[0], p[1] - c[1]
    return (c[0] + dx * math.cos(a) - dy * math.sin(a), c[1] + dx * math.sin(a) + dy * math.cos(a))


def lagg(bas, im, vrid, vinkel, dit):
    """Lägg in im (lika stor som fordonets duk) vriden kring vrid och flyttad så att vrid hamnar i dit."""
    r = im.rotate(vinkel, resample=Image.BICUBIC, center=vrid,
                  translate=(dit[0] - vrid[0], dit[1] - vrid[1]))
    bas.alpha_composite(r)


def fordon(namn, d, t):
    rigg = d["rigg"]
    PAD = 420
    W0, H0 = d["kaross"].size
    W, H = W0 + 2 * PAD, H0 + PAD
    duk = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    s = lambda p: (p[0] * SK + PAD, p[1] * SK + PAD)
    def pad(im):
        p = Image.new("RGBA", (W, H), (0, 0, 0, 0)); p.alpha_composite(im, (PAD, PAD)); return p
    # köra in: 0-1,4 s, stanna med en liten gungning
    x = kurva(t, [(0, -760), (1.4, 0)])
    sträcka = x / SK  # i filens px
    gung = 1.6 * math.sin(max(0, t - 1.4) * 9) * math.exp(-max(0, t - 1.4) * 3.5) if t > 1.4 else 0
    lag = []  # (bild, vrid, vinkel, dit)

    if namn == "gravskopa":
        a_v = s(rigg["delar"]["arm"]["vrid"]); b_v = s(rigg["delar"]["skopa"]["vrid"])
        # två grävtag: armen ner, skopan skopar, armen upp, skopan tömmer
        arm = kurva(t, [(1.8, 0), (2.4, -10), (3.0, -10), (3.6, 8), (4.3, 8), (4.9, -10), (5.5, -10), (6.1, 8), (7.4, 8), (7.9, 0)])
        sko = kurva(t, [(1.8, 0), (2.4, -10), (3.0, 28), (3.6, 28), (4.0, -30), (4.3, -30), (4.9, -10), (5.5, 28), (6.1, 28), (6.5, -30), (7.4, -30), (7.9, 0)])
        b_dit = rot_punkt(b_v, a_v, arm)
        lag += [(pad(d["delar"]["arm"]), a_v, arm, a_v), (pad(d["delar"]["skopa"]), b_v, arm + sko, b_dit)]
    elif namn == "tippbil":
        f_v = s(rigg["delar"]["flak"]["vrid"])
        fl = kurva(t, [(1.9, 0), (3.4, 40), (5.6, 40), (6.9, 0)])
        lag += [(pad(d["delar"]["flak"]), f_v, fl, f_v)]
    elif namn == "kran":
        bv = s(rigg["delar"]["bom"]["vrid"]); kv = s(rigg["delar"]["krok"]["vrid"])
        topp = s(rigg["rep"]["fran"])
        # bommen svänger bakåt över flaket och lyfter bakom bilen, så att kroken aldrig går över hytten
        bom = kurva(t, [(1.7, 0), (3.0, 100), (6.6, 100), (7.8, 0)])
        ned = kurva(t, [(3.0, 0), (4.2, 175), (4.9, 175), (6.2, 0)])
        topp_nu = rot_punkt(topp, bv, bom)
        svaj = 2.0 * math.sin(t * 2.4)  # kroken svajar lite
        krok_dit = (topp_nu[0], topp_nu[1] + (kv[1] - topp[1]) + ned)
        lag += [(pad(d["delar"]["bom"]), bv, bom, bv), ("rep", topp_nu, krok_dit), (pad(d["delar"]["krok"]), kv, svaj, krok_dit)]

    duk.alpha_composite(pad(d["kaross"]))
    if namn == "tippbil":  # kolven under flaket
        f_v = s(rigg["delar"]["flak"]["vrid"])
        fl = kurva(t, [(1.9, 0), (3.4, 40), (5.6, 40), (6.9, 0)])
        if fl > 0.5:
            fäste = (f_v[0] + 640 * SK, f_v[1] + 40 * SK)   # på chassit, bakom flakets mitt
            under = rot_punkt((f_v[0] + 600 * SK, f_v[1] - 60 * SK), f_v, fl)  # flakets undersida
            ImageDraw.Draw(duk).line([fäste, under], fill=(90, 90, 88, 255), width=12)
    for l in lag:
        if l[0] == "rep":
            ImageDraw.Draw(duk).line([l[1], (l[2][0], l[2][1] + 4)], fill=(74, 74, 74, 255), width=5)
        else:
            lagg(duk, *l)
    for h, hm in zip(rigg["hjul"], d["hjul"]):
        c = s((h["cx"], h["cy"]))
        vinkel = -math.degrees(sträcka / h["r"])
        lagg(duk, pad(hm), c, vinkel, c)
    duk = duk.rotate(gung, resample=Image.BICUBIC, center=(W / 2, H * 0.8))
    return duk, x, PAD


def main():
    d = {n: ladda(n) for n in ("gravskopa", "tippbil", "kran")}
    ut = tempfile.mkdtemp()
    n = int(FPS * SEK)
    for i in range(n):
        t = i / FPS
        bild = Image.new("RGB", (RUTA * 3, RUTA_H), PAPPER)
        dr = ImageDraw.Draw(bild)
        for k, namn in enumerate(d):
            duk, x, PAD = fordon(namn, d[namn], t)
            # hjulens underkant på marken, fordonet mitt i rutan (kranen lite åt höger, den lyfter bakom sig)
            botten = max((h["cy"] + h["r"]) * SK for h in d[namn]["rigg"]["hjul"]) + PAD
            ox = k * RUTA + (RUTA - d[namn]["kaross"].width) / 2 - PAD + x + {"gravskopa": -40, "tippbil": 60, "kran": 150}[namn]
            oy = MARK_Y - botten
            ruta = Image.new("RGBA", (RUTA, RUTA_H), (0, 0, 0, 0))
            ruta.alpha_composite(duk, (int(round(ox - k * RUTA)), int(round(oy))))
            dr.line([(k * RUTA, MARK_Y), ((k + 1) * RUTA, MARK_Y)], fill=(200, 188, 160), width=4)
            bild.paste(ruta, (k * RUTA, 0), ruta)
        bild.save(os.path.join(ut, f"{i:04d}.png"))
    fil = os.path.join(HER, "rorelseprov.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(ut, "%04d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", fil], check=True)
    # tre stillbilder: mitt i jobbet
    for t, namn in ((3.0, "prov-1.jpg"), (4.6, "prov-2.jpg")):
        Image.open(os.path.join(ut, f"{int(t * FPS):04d}.png")).convert("RGB").save(os.path.join(HER, namn), quality=88)
    print(fil)


if __name__ == "__main__":
    main()
