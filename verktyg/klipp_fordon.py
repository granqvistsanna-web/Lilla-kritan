#!/usr/bin/env python3
"""Klipper fordonen i Kritans fordon (091) i delar som går att rigga, som traktorn i 082.

Allt klipps ur EN Flow-bild per fordon (assets/rekvisita/<f>/original/<f>-v3.jpeg, 2048x2048).
Kanten läggs på hela fordonet innan det delas, så delarna får kant bara utåt. Det som döljs
bakom en rörlig del (karossen under grävskopans arm, kranens sockel under bommen) fylls i ur
omgivningen, så att inget hål syns när delen rör sig. Hjulen blir cirklar.

python3 verktyg/klipp_fordon.py [gravskopa|tippbil|kran]
Skriver assets/rekvisita/<f>/cut/*.png och assets/rekvisita/<f>/<f>-rigg.json.
"""
import json, os, sys
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi

ROT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
KANT = 22  # px i 2048-filen, som traktorns 11 i 1024
S = 2048 / 1932  # polygonerna nedan är mätta i en 1932 px bred förhandsbild

# Delar: polygon (i förhandsbildens px) som avgränsar den rörliga delen, vridpunkt, och var
# karossen ska fyllas i under delen. "farg" begränsar delen till gul/orange (inte grå).
FORDON = {
    "gravskopa": dict(
        delar=[
            dict(namn="arm", poly=[(900, 1000), (925, 925), (1215, 410), (1265, 385), (1320, 400), (1345, 445),
                                   (1645, 885), (1560, 912), (1300, 600), (1180, 800), (1095, 1060), (1010, 1078),
                                   (930, 1050)],
                 vrid=(1005, 965), farg="gul", fyll_under=[(870, 885), (1195, 935), (1195, 1275), (870, 1275)]),
            dict(namn="skopa", poly=[(1330, 860), (1760, 860), (1760, 1290), (1330, 1290)], vrid=(1603, 925),
                 farg="gra", forlang_arm=True),
        ],
        hjul=2, ordning=["kaross", "arm", "skopa", "hjul"],
    ),
    "tippbil": dict(
        delar=[
            dict(namn="flak", poly=[(180, 580), (1145, 580), (1145, 692), (1103, 700), (1088, 1135), (1045, 1182),
                                    (290, 1185), (280, 1080), (180, 690)],
                 vrid=(350, 1125), farg="orange"),
        ],
        hjul=3, ordning=["kaross", "flak", "hjul"],
    ),
    "kran": dict(
        delar=[
            dict(namn="bom", poly=[(412, 1000), (418, 950), (450, 905), (1490, 292), (1560, 290), (1595, 350), (1565, 410),
                                   (545, 1068), (465, 1065)],
                 vrid=(528, 985), farg="gul_och_tapp",
                 fyll_under=[(380, 1000), (700, 1000), (700, 1160), (380, 1160)]),
            dict(namn="krok", poly=[(1465, 640), (1640, 640), (1640, 895), (1465, 895)], vrid=(1550, 660),
                 farg="alla"),
            dict(namn="rep", poly=[(1525, 400), (1575, 400), (1575, 662), (1525, 662)], farg="alla", tas_bort=True),
        ],
        hjul=3, ordning=["kaross", "bom", "rep", "krok", "hjul"], kaross_utan_gult="bom",
        rep=dict(fran=(1550, 395), till=(1550, 660)),
    ),
    # gaffeltrucken (091, 2026-12-18): gafflarna (vagnen framför masten och de två pinnarna) åker upp och ner längs masten
    "gaffeltruck": dict(
        delar=[
            dict(namn="gafflar", poly=[(1280, 929), (1321, 929), (1321, 1245), (1736, 1245), (1736, 1326), (1280, 1326)],
                 vrid=(1265, 1320), farg="gra"),
        ],
        hjul=2, ordning=["kaross", "gafflar", "hjul"],
    ),
}


def poly_mask(pts, H, W):
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.round(np.array(pts) * S).astype(np.int32)], 1)
    return m.astype(bool)


def pt(p):
    return [round(p[0] * S, 1), round(p[1] * S, 1)]


def klipp(namn):
    cfg = FORDON[namn]
    mapp = os.path.join(ROT, "assets", "rekvisita", namn)
    ut = os.path.join(mapp, "cut")
    os.makedirs(ut, exist_ok=True)
    rgb = np.asarray(Image.open(os.path.join(mapp, "original", f"{namn}-v3.jpeg")).convert("RGB")).astype(np.float32)
    H, W = rgb.shape[:2]
    mn, mx = rgb.min(2), rgb.max(2)
    sat = mx - mn
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    gra = (sat < 40) & (mx < 200)
    gul = (r > 170) & (g > 120) & (b < 120) & (r - b > 90)
    orange = (r > 150) & (r - g > 50) & (r - b > 70)

    # 1. fyllningen (som klipp-traktor.py)
    F = (mn < 222) | (sat > 24)
    F = ndi.binary_opening(F, iterations=3)  # tar bort klistermärkets tunna grå ytterlinje
    lab, n = ndi.label(F)
    s = ndi.sum(F, lab, range(1, n + 1))
    F = np.isin(lab, 1 + np.nonzero(s > 0.002 * s.max())[0])
    hål = ndi.binary_fill_holes(F) & ~F
    lab, n = ndi.label(hål)
    for i in range(1, n + 1):
        if (lab == i).sum() < 4000:
            F |= lab == i

    # 2. hjulen: navet (ljusgrå cirkel) ger mitten, däckets ytterkant radien.
    # Däcken går ihop med chassit, så de hittas inte som egna fläckar.
    nav = (sat < 22) & (mx > 175) & (mx < 232) & F
    nav = ndi.binary_opening(nav, iterations=3)
    nav = ndi.binary_fill_holes(nav)
    lab, n = ndi.label(nav)
    mörk = (mx < 120) & (sat < 35)
    kand = []
    for l in range(1, n + 1):
        m = (lab == l).astype(np.uint8)
        if m.sum() < 3000:
            continue
        cnt = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0, :].astype(float)
        A = np.c_[2 * cnt[:, 0], 2 * cnt[:, 1], np.ones(len(cnt))]
        cx, cy, c = np.linalg.lstsq(A, (cnt ** 2).sum(1), rcond=None)[0]
        rn = np.sqrt(c + cx * cx + cy * cy)
        if np.abs(np.hypot(cnt[:, 0] - cx, cnt[:, 1] - cy) - rn).mean() / rn > 0.08:
            continue
        # däckets radie: strålar nedåt och åt sidorna (uppåt kan chassit ligga an)
        rs = []
        for v in np.radians(np.arange(20, 161, 10)):
            inne = False
            for rad in np.arange(rn, rn * 3.5):
                x, y = int(cx + rad * np.cos(v)), int(cy + rad * np.sin(v))
                ute = not (0 <= x < W and 0 <= y < H)
                if not ute and mörk[y, x]:
                    inne = True
                elif inne or ute:
                    rs.append(rad)
                    break
        if not rs:
            continue
        rr = float(np.median(rs))
        if rr > rn * 1.4:
            kand.append(dict(cx=float(cx), cy=float(cy), r=rr))
    kand.sort(key=lambda h: -h["r"])
    hjul = sorted(kand[:cfg["hjul"]], key=lambda h: h["cx"])
    assert len(hjul) == cfg["hjul"], f"{namn}: hittade {len(hjul)} hjul"
    yy, xx = np.mgrid[:H, :W]
    hjulmask = np.zeros((H, W), bool)
    for h in hjul:
        hjulmask |= np.hypot(xx - h["cx"], yy - h["cy"]) <= h["r"] + 2

    # 3. delarna
    färg = rgb.copy()
    del_mask = {}
    delfärg = {}
    fyll = np.zeros((H, W), bool)
    bild_bgr = cv2.cvtColor(rgb.clip(0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR)
    brus = rgb - cv2.GaussianBlur(rgb, (0, 0), 3)

    def fyll_i(hål, okänt=None):
        """Fyll i ett dolt område med färgen runt omkring och lägg tillbaka kritkornet.
        okänt: pixlar som inte får användas som källa (de rörliga delarna)."""
        h = hål if okänt is None else (hål | okänt)
        h = cv2.dilate(h.astype(np.uint8) * 255, np.ones((7, 7), np.uint8))
        f = cv2.cvtColor(cv2.inpaint(bild_bgr, h, 25, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB).astype(np.float32)
        return f + brus * 0.8

    for d in cfg["delar"]:
        poly = poly_mask(d["poly"], H, W)
        if d["farg"] in ("gul", "orange", "gul_och_tapp"):
            # polygonen vidgas utåt så att delens mörkare kritkant följer med, men inte in i karossen
            skydd = poly_mask(d["fyll_under"], H, W) if d.get("fyll_under") else np.zeros((H, W), bool)
            vidd = cv2.dilate(poly.astype(np.uint8), np.ones((31, 31), np.uint8)).astype(bool)
            poly = poly | (vidd & ~skydd & ~gra) if d["farg"] != "gul_och_tapp" else poly | (vidd & ~skydd & (gul | ~gra))
        P = poly & F & ~hjulmask
        if d["farg"] in ("gul", "orange"):
            P &= ~gra
        elif d["farg"] == "gra":
            P &= gra
            P = ndi.binary_closing(P, iterations=3) & F
        lab, n = ndi.label(P)
        if n:
            s_ = ndi.sum(P, lab, range(1, n + 1))
            P = np.isin(lab, 1 + np.nonzero(s_ > 0.05 * s_.max())[0])
        c = rgb.copy()
        # delen som hjulen ligger över (flakets underkant) fylls i, annars syns hjulens hack när den lyfts
        under_hjul = poly & hjulmask & F & ndi.binary_fill_holes(P | (poly & hjulmask & F))
        if d["farg"] in ("gul", "orange") and under_hjul.any():
            under_hjul &= yy < np.nonzero(P.any(1))[0].max()
            hål = under_hjul & ~P
            nere = P & (yy > np.nonzero(P.any(1))[0].max() - 120)
            c[hål] = np.median(rgb[nere], 0) + brus[hål] * 0.8
            P |= hål
        del_mask[d["namn"]] = P
        delfärg[d["namn"]] = c
        if d.get("fyll_under"):
            fyll |= P & poly_mask(d["fyll_under"], H, W)

    # skopan ligger över armens ände: armen får en rundad ände under skopans tapp
    for d in cfg["delar"]:
        if d.get("forlang_arm"):
            vx, vy = np.array(d["vrid"]) * S
            arm = del_mask["arm"]
            ay, ax = np.nonzero(arm & (np.hypot(xx - vx, yy - vy) < 140))
            disk = np.hypot(xx - vx, yy - vy) < 70
            del_mask["arm"] = arm | disk
            delfärg["arm"][disk & ~arm] = np.median(rgb[ay, ax], 0)

    rörligt = np.zeros((H, W), bool)
    for k, m in del_mask.items():
        rörligt |= m
    kaross = F & ~rörligt & ~hjulmask

    # små remsor som blev kvar på karossen (en dels kant utanför polygonen) går till närmaste del,
    # utom de vid hjulen (däckets ytterkant), som stannar på karossen
    nära_hjul = np.zeros((H, W), bool)
    for h in hjul:
        nära_hjul |= np.hypot(xx - h["cx"], yy - h["cy"]) <= h["r"] + 16
    lab, n = ndi.label(kaross)
    s_ = ndi.sum(kaross, lab, range(1, n + 1))
    små = np.isin(lab, 1 + np.nonzero(s_ < 0.02 * s_.max())[0]) & ~nära_hjul
    if små.any():
        dlab = np.zeros((H, W), np.uint8)
        namn_lista = [d["namn"] for d in cfg["delar"]]
        for i, k in enumerate(namn_lista, 1):
            dlab[del_mask[k]] = i
        _, (jy, jx) = ndi.distance_transform_edt(dlab == 0, return_indices=True)
        närmast = dlab[jy, jx]
        for i, k in enumerate(namn_lista, 1):
            m = små & (närmast == i)
            del_mask[k] = del_mask[k] | m
        kaross &= ~små
        rörligt |= små

    # kranens kaross har inget gult: allt gult hör till bommen
    if cfg.get("kaross_utan_gult"):
        g = kaross & ndi.binary_dilation(gul, iterations=4) & ~gra
        del_mask[cfg["kaross_utan_gult"]] |= g
        kaross &= ~g
        rörligt |= g
        for d in cfg["delar"]:
            if d["namn"] == cfg["kaross_utan_gult"] and d.get("fyll_under"):
                fyll |= g & poly_mask(d["fyll_under"], H, W)

    # det som döljs under en rörlig del fylls i med karossens färg ur omgivningen
    kfärg = rgb.copy()
    if fyll.any():
        # bara det som ligger inom karossens form: rad för rad mellan karossens vänstra och högra del
        inom = np.zeros((H, W), bool)
        for y in np.nonzero(fyll.any(1))[0]:
            xs = np.nonzero(kaross[y])[0]
            fx = np.nonzero(fyll[y])[0]
            if len(xs) and (xs < fx.min()).any() and (xs > fx.max()).any():
                inom[y, xs[xs < fx.min()].max():xs[xs > fx.max()].min() + 1] = True
        fyll &= inom
        fyll = ndi.binary_opening(fyll, iterations=2)
        # färgen från närmaste karosspixel, med kritkornet tillbaka
        _, (ky, kx) = ndi.distance_transform_edt(~kaross, return_indices=True)
        nära = cv2.GaussianBlur(rgb[ky, kx], (0, 0), 4)
        kfärg[fyll] = (nära + brus * 0.8)[fyll]
        kaross |= fyll
    färg = rgb

    # 4. kanten: jämn vit kant runt hela fordonet, kantpixlar till närmaste del
    alla = F | rörligt
    d_ut, (iy, ix) = ndi.distance_transform_edt(~alla, return_indices=True)
    d_s = cv2.GaussianBlur(d_ut.astype(np.float32), (0, 0), 2.5)
    alfa_ut = np.clip(KANT + 0.5 - d_s, 0, 1)

    etikett = np.zeros((H, W), np.uint8)  # 0 kaross, 1.. delar, 9 hjul
    namn_lista = [d["namn"] for d in cfg["delar"]]
    for i, k in enumerate(namn_lista, 1):
        etikett[del_mask[k]] = i
    etikett_all = etikett[iy, ix]

    def spara(c, a, fil):
        Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype(np.uint8)).save(os.path.join(ut, fil))

    def kantad(mask, c, kant_etikett):
        m = mask.astype(np.float32)
        ms = cv2.GaussianBlur(m, (0, 0), 0.7)
        a = np.maximum(ms, alfa_ut * (etikett_all == kant_etikett) * (~alla))
        col = c * ms[..., None] + 255 * (1 - ms[..., None])
        return col, a

    spara(*kantad(kaross, kfärg, 0), "kaross.png")
    rigg = dict(_anm=f"Klippt ur {namn}-v3.jpeg (2048x2048) med verktyg/klipp_fordon.py. Fordonet vetter at hoger.",
                canvas=dict(w=W, h=H), kant_px=KANT, ordning=cfg["ordning"], delar={}, hjul=[])
    for i, d in enumerate(cfg["delar"], 1):
        if d.get("tas_bort"):
            continue
        spara(*kantad(del_mask[d["namn"]], delfärg[d["namn"]], i), f"{d['namn']}.png")
        rigg["delar"][d["namn"]] = dict(fil=f"cut/{d['namn']}.png", vrid=pt(d["vrid"]))
    for j, h in enumerate(hjul):
        c = np.clip(h["r"] + 3 + 0.5 - np.hypot(xx - h["cx"], yy - h["cy"]), 0, 1)
        Image.fromarray(np.dstack([rgb, c * 255]).clip(0, 255).astype(np.uint8)).save(os.path.join(ut, f"hjul-{j + 1}.png"))
        rigg["hjul"].append(dict(fil=f"cut/hjul-{j + 1}.png", cx=round(h["cx"], 1), cy=round(h["cy"], 1),
                                 r=round(h["r"] + 3, 1)))
    if "rep" in cfg:
        rigg["rep"] = dict(fran=pt(cfg["rep"]["fran"]), till=pt(cfg["rep"]["till"]), farg="#4a4a4a", bredd=14,
                           _anm="repet ritas i kod mellan bommens topp och krokens topp")
    rigg["fil_kaross"] = "cut/kaross.png"
    json.dump(rigg, open(os.path.join(mapp, f"{namn}-rigg.json"), "w"), indent=2, ensure_ascii=False)
    print(namn, "klar:", ", ".join(sorted(os.listdir(ut))))


if __name__ == "__main__":
    for n in sys.argv[1:] or FORDON:
        klipp(n)
