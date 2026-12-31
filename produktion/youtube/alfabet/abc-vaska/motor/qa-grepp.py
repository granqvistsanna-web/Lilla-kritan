#!/usr/bin/env python3
"""Greppet: ligger bara klöven på saken, eller går armen genom den? (Sanna 2026-12-30: "hand going through items holding")

Lägger varje sak i älgens hand som motorn gör när älgen håller upp den (haller, 50 grader) och mäter i riggens ruta:
  underarm  hur mycket av den synliga underarmen saken ligger över. Högst 10 %: annars sticker armen in i saken
  klöv      hur mycket av klöven som ligger på saken. 45–92 %: under det håller älgen inte i den, över det sitter klöven mitt i saken
            (en smal sak, ett skaft eller en pinne: 25 % räcker när underarmen är fri, raden slutar med "ok (smal)")
Regeln står i format/abc-recept-4-packa-vaskan.md under "Greppet". Ingen rendering behövs, bara bilderna i media/.

  uv run --with pillow --with numpy motor/qa-grepp.py b [k s …] [--foresla] [--ark mapp]

--foresla: minsta flytt av saken som klarar regeln, som nytt grepp och nya hand/slapp att klistra in i film.rs.
--flytt namn:dx,dy (kan upprepas): en flytt du väljer själv, i riggpx, för smala saker och saker med hål där förslaget blir fel.
--skriv: skriver förslagen och flyttarna i film.rs (greppet i sakens SakTal, hand och slapp i ting). Mät om med mat-hand.py efteråt.
--ark: sparar en bild per film med alla fem sakerna i handen (grön ram = klarar regeln, röd = klarar inte, blå under = förslaget).
Slutar med fel om någon sak inte klarar regeln. Titta ändå på bilderna: en smal sak (ett spö, en pinne) hålls tvärs över klöven.
"""
import math, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ABC = Path(__file__).resolve().parents[1]
# riggen (produktion/fframes-bok/figurer/algen-ella.json och ella.rs): axeln, handen, gömzonen UT och kanten runt saken
AXEL, HAND, UT, KANT, ES = (257., 560.), (196., 606.), (68., 90., 36., 20.), 10., 0.85
HOJD = 50.                      # haller(…, 50, …) när saken hålls upp
O = (340, 140)                  # riggens (0, 0) i arbetsbilden
STORLEK = (1100, 1000)
UNDERARM_MAX, KLOV = 0.10, (0.45, 0.92)    # det som godkänns
SMAL = (0.04, 0.25)     # en smal sak (ett skaft, en pinne) täcker aldrig halva klöven: fri underarm och minst en fjärdedel av klöven räcker
MAL = (0.04, 0.60, 0.88)                    # det --foresla siktar på: underarm högst, klöv från och till

mjuk = lambda k: (lambda k: k * k * (3 - 2 * k))(min(1., max(0., k)))
flytt = lambda x, y: np.array([[1, 0, x], [0, 1, y], [0, 0, 1.]])
skala = lambda s: np.diag([s, s, 1.])
def vrid(g):
    s, c = math.sin(math.radians(g)), math.cos(math.radians(g))
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
def lagg(im, m):
    """bilden med matrisen m (bildens px → riggens ruta), i arbetsbilden"""
    inv = np.linalg.inv(flytt(*O) @ m)
    return im.transform(STORLEK, Image.AFFINE, tuple(inv[:2].ravel()), Image.BICUBIC)
alfa = lambda im: np.asarray(im)[..., 3] > 128

def armen():
    """armens matris när den hålls i höjden HOJD, handens och klövspetsens plats, och enhetsvektorn längs armen"""
    vila = math.degrees(math.atan2(-(HAND[1] - AXEL[1]), abs(HAND[0] - AXEL[0])))
    a = HOJD - vila
    ut = mjuk((a - UT[0]) / (UT[1] - UT[0]))
    m = flytt(-UT[2] * ut, -UT[3] * ut) @ flytt(*AXEL) @ vrid(a) @ flytt(-AXEL[0], -AXEL[1])
    hand = (m @ [*HAND, 1])[:2]; axel = (m @ [*AXEL, 1])[:2]
    u = (hand - axel) / np.linalg.norm(hand - axel)
    return m, hand, axel, u

def saker(b):
    """de fem sakerna i Ting-tabellen, med greppet ur sak(…), SakTal { … } eller en egen hjälpfunktion (vind("…"), flaska("…")).
    Talen får vara uttryck med filmens egna konstanter (H: HINK[0] * 0.5)"""
    s = (ABC / b / "src/film.rs").read_text()
    konst = {m[1]: [float(x) for x in re.findall(r"-?[\d.]+", m[2])] for m in re.finditer(r"const (\w+): (?:f64|\[f64; \d+\]) = \[?([-\d., ]+)\]?;", s)}
    def tal_av(u):
        u = re.sub(r"(\w+)\[(\d)\]", lambda m: repr(konst[m[1]][int(m[2])]), u)
        u = re.sub(r"\b([A-Z_][A-Z_0-9]*)\b", lambda m: repr(konst[m[1]][0]), u)
        return float(eval(u, {"__builtins__": {}}))
    tal, T = {}, r"([^,()]+)"
    ARG = rf"{T}, {T}, \({T}, {T}\), \({T}, {T}\), {T}"
    hjalp = {m[1]: m for m in re.finditer(rf"const fn (\w+)\(fil: &'static str\) -> SakTal \{{ sak\(fil, {ARG}", s)}
    ur = lambda fil, m, i: dict(fil=fil, grepp=(tal_av(m[i + 2]), tal_av(m[i + 3])), skala=tal_av(m[i + 6]), kant=12.)
    for m in re.finditer(rf'const (\w+): SakTal = sak\("([^"]+)", {ARG}', s): tal[m[1]] = ur(m[2], m, 3)
    for m in re.finditer(r'const (\w+): SakTal = SakTal \{ fil: "([^"]+)".*?grepp: \(([\d.]+), ([\d.]+)\).*?skala: ([\d.]+), kant: ([\d.]+)', s):
        tal[m[1]] = dict(fil=m[2], grepp=(float(m[3]), float(m[4])), skala=float(m[5]), kant=float(m[6]))
    for m in re.finditer(r'const (\w+): SakTal = (\w+)\("([^"]+)"\);', s):
        if m[2] in hjalp: tal[m[1]] = dict(ur(m[3], hjalp[m[2]], 2), const=m[2] + "()")
    for m in re.finditer(r'const (\w+): \[SakTal; \d+\] = \[([^;]+)\];', s):
        for i, e in enumerate(re.finditer(r'(\w+)\("([^"]+)"\)', m[2])):
            if e[1] in hjalp: tal[f"{m[1]}[{i}]"] = dict(ur(e[2], hjalp[e[1]], 2), const=e[1] + "()")
    ut = []
    for m in re.finditer(r'Ting \{ bild: "([^"]+)".*?tal: &([\w\[\]]+), v: ([^,]+), ut: -?[\d.]+, hand: \[([^\]]+)\], slapp: \[([^\]]+)\]', s):
        if m[2] not in tal: print(f"  {m[1]}: hittar inte {m[2]} i film.rs"); continue
        if not (ABC / b / "media" / tal[m[2]]["fil"]).exists(): print(f"{b} {m[1]:<14} ritas av filmen ({tal[m[2]]['fil']}): mäts inte här, titta på bilderna"); continue
        ut.append(dict({"const": m[2]}, **tal[m[2]], namn=m[1], v=tal_av(m[3]), hand=m[4], slapp=m[5]))
    return ut

def mat(sak, zoner, dx=0, dy=0):
    """(underarm, klöv) när saken flyttas (dx, dy) riggpx. zoner: (underarmen, klöven) och rutan de ligger i"""
    under, klov, (x0, y0, x1, y1) = zoner
    s = sak[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    return (s & under).sum() / max(1, under.sum()), (s & klov).sum() / max(1, klov.sum())
klarar = lambda under, klov: (under <= UNDERARM_MAX and KLOV[0] <= klov <= KLOV[1]) or (under <= SMAL[0] and SMAL[1] <= klov <= KLOV[1])
# hand och slapp är sakens mitt i bild när älgen håller upp den. Ligger ingen av dem vid handen hålls saken inte upp på vanligt sätt (bärs framför magen, står på golvet)
vanlig = lambda txt: bool(re.fullmatch(r"[\d., -]+", txt)) and 760 < float(txt.split(",")[0]) < 1080 and 330 < float(txt.split(",")[1]) < 660

def kor(b, foresla, ark, flytt_=None, skriv=False):
    media = ABC / b / "media"
    arm_m, hand, axel, u = armen()
    arm_im = lagg(Image.open(media / "ella-arm-l.png").convert("RGBA"), arm_m)
    kropp_im = lagg(Image.open(media / "ella-body.png").convert("RGBA"), np.eye(3))
    arm, kropp = alfa(arm_im), alfa(kropp_im)
    yy, xx = np.mgrid[0:STORLEK[1], 0:STORLEK[0]]
    langs = (xx - O[0] - axel[0]) * u[0] + (yy - O[1] - axel[1]) * u[1]          # px från axeln längs armen
    l = float(np.linalg.norm(hand - axel))
    synlig = arm & ~kropp
    ys, xs = np.where(synlig); ruta = (xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3)
    klipp = lambda a: a[ruta[1]:ruta[3], ruta[0]:ruta[2]]
    zoner = (klipp(synlig & (langs < l - 15)), klipp(synlig & (langs >= l - 15)), ruta)
    rutor, fel, andrat = [], 0, []
    for t in saker(b):
        im = Image.open(media / t["fil"]).convert("RGBA")
        m = flytt(*hand) @ vrid(t["v"]) @ skala(t["skala"]) @ flytt(-t["grepp"][0], -t["grepp"][1])
        sak_im = lagg(im, m)
        kant = max(0., KANT - t["kant"] * t["skala"])
        form = np.asarray(sak_im.getchannel("A").filter(ImageFilter.MaxFilter(2 * round(kant) + 1))) > 128
        under, klov = mat(form, zoner)
        ok = klarar(under, klov)
        if not (vanlig(t["hand"]) or vanlig(t["slapp"])) and not (flytt_ and t["namn"] in flytt_):
            print(f"{b} {t['namn']:<14} hålls inte upp i handen på vanligt sätt (hand och slapp ligger inte vid handen): mäts inte här, titta på bilderna"); continue
        print(f"{b} {t['namn']:<14} underarm {under * 100:3.0f} %  klöv {klov * 100:3.0f} %  {'ok' if ok else 'FEL'}{' (smal)' if ok and klov < KLOV[0] else ''}")
        bast = None
        if flytt_ and t["namn"] in flytt_:      # en flytt för hand (smala saker, saker med hål): --flytt namn:dx,dy
            dx, dy = flytt_[t["namn"]]; bast = (0., dx, dy, *mat(form, zoner, dx, dy))
        elif foresla and not ok:
            for dy in range(-180, 181, 4):
                for dx in range(-180, 181, 4):
                    un, kl = mat(form, zoner, dx, dy)
                    if un <= MAL[0] and MAL[1] <= kl <= MAL[2] and (bast is None or math.hypot(dx, dy) < bast[0]): bast = (math.hypot(dx, dy), dx, dy, un, kl)
            if not bast: print("    hittar ingen flytt som klarar regeln: ändra vinkeln eller storleken")
        flyttad = (0, 0)
        if bast:
            _, dx, dy, un, kl = bast
            d = np.linalg.inv(vrid(t["v"]))[:2, :2] @ [dx, dy] / t["skala"]
            g = f"({t['grepp'][0] - d[0]:.0f}., {t['grepp'][1] - d[1]:.0f}.)"
            # hand och slapp är sakens mitt i bild: de flyttas lika mycket som saken
            nya = lambda txt: ", ".join(f"{float(x) + k * ES:.0f}." for x, k in zip(txt.split(","), (dx, dy))) if vanlig(txt) else txt
            print(f"    flytta {dx:+d}, {dy:+d}: {t['const']} grepp {g}   hand: [{nya(t['hand'])}], slapp: [{nya(t['slapp'])}]   (underarm {un * 100:.0f} %, klöv {kl * 100:.0f} %)")
            flyttad = (dx, dy); fel -= (not ok) and klarar(un, kl)
            andrat.append((t, g, nya(t["hand"]), nya(t["slapp"])))
        fel += not ok
        if ark:
            def ruta(d, ram):
                s_im = sak_im.transform(STORLEK, Image.AFFINE, (1, 0, -d[0], 0, 1, -d[1]))
                # sakens vita kant, och armen ovanpå saken där kroppen inte täcker den (hel_arm i motorn)
                vit = Image.new("RGBA", STORLEK, (255, 255, 255, 0)); vit.putalpha(s_im.getchannel("A").filter(ImageFilter.MaxFilter(2 * round(kant) + 1)))
                over = arm_im.copy(); a = np.asarray(over.getchannel("A")) * (np.asarray(vit.getchannel("A")) > 128) * ~kropp
                over.putalpha(Image.fromarray(a.astype(np.uint8)))
                bild = Image.new("RGBA", STORLEK, (214, 236, 232, 255))
                for lager in (arm_im, kropp_im, vit, s_im, over): bild = Image.alpha_composite(bild, lager)
                bild = bild.crop((O[0] - 190, O[1] + 190, O[0] + 530, O[1] + 730)).resize((360, 270), Image.LANCZOS)
                ImageDraw.Draw(bild).rectangle((0, 0, 359, 269), outline=ram, width=5)
                return bild
            rutor.append((ruta((0, 0), (40, 160, 80) if ok else (220, 50, 50)), ruta(flyttad, (60, 120, 220)) if flyttad != (0, 0) else None))
    if ark and rutor:
        blad = Image.new("RGB", (360 * len(rutor), 540), (255, 255, 255))
        for i, (nu, ny) in enumerate(rutor):
            blad.paste(nu.convert("RGB"), (360 * i, 0))
            if ny: blad.paste(ny.convert("RGB"), (360 * i, 270))
        Path(ark).mkdir(parents=True, exist_ok=True); blad.save(Path(ark) / f"grepp-{b}.jpg", quality=88)
    if skriv and andrat:
        fil = ABC / b / "src/film.rs"; kod = fil.read_text()
        for t, g, hand_, slapp_ in andrat:
            c = t["const"]; gammalt = rf"\({t['grepp'][0]:.0f}\., {t['grepp'][1]:.0f}\.\)"
            if c.endswith("()"): monster = rf"(const fn {re.escape(c[:-2])}\(fil: &'static str\) -> SakTal \{{ sak\(fil, [\d.]+, [\d.]+, ){gammalt}"
            elif re.search(rf"const {re.escape(c)}: SakTal = SakTal \{{", kod): monster = rf"(const {re.escape(c)}: SakTal = SakTal \{{.*?grepp: ){gammalt}"
            else: monster = rf'(const {re.escape(c)}: SakTal = sak\("[^"]+", [\d.]+, [\d.]+, ){gammalt}'
            kod, n = re.subn(monster, lambda m_: m_[1] + g, kod, count=1)
            if n != 1: print(f"    {t['namn']}: kunde inte skriva greppet, gör det för hand"); continue
            kod, n = re.subn(rf'(Ting \{{ bild: "{re.escape(t["namn"])}".*?hand: \[){re.escape(t["hand"])}(\], slapp: \[){re.escape(t["slapp"])}\]', lambda m_: f"{m_[1]}{hand_}{m_[2]}{slapp_}]", kod, count=1)
            if n != 1: print(f"    {t['namn']}: kunde inte skriva hand och slapp, gör det för hand")
        fil.write_text(kod); print(f"  skrev {len(andrat)} grepp i {fil.relative_to(ABC)}")
    return fel

if __name__ == "__main__":
    arg = sys.argv[1:]
    ark = arg[arg.index("--ark") + 1] if "--ark" in arg else None
    bokstaver = [a for a in arg if len(a) == 1]
    flytt_ = {n: tuple(map(int, v.split(","))) for n, v in (x.split(":") for i, x in enumerate(arg) if i and arg[i - 1] == "--flytt")}
    fel = sum(kor(b, "--foresla" in arg, ark, flytt_, "--skriv" in arg) for b in bokstaver)
    sys.exit(1 if fel else 0)
