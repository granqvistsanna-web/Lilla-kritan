# Zebbes öron, putsade (Sanna 2026-12-24, "polish zebra ears"): hela bladformen ur konsten i stället för en spets på en rak kapsel.
# zebbe_rot.py behöll bara spetsen (10 px utanför kroppen) och satte en kapsel med hård grå kontur under: hack där de möttes, en
# svart prick, kapselns topp som stack fram bredvid spetsen och ett tvärt avklippt inneröra. Här tas örat ur konsten ända ner till
# kroppens linje, sidorna fortsätter mjukt i sin egen riktning ner till en rund rot ca 95 px under vridpunkten, konturen går obruten
# runt i konstens egen färg och bredd, och innerörat får en rund botten. Räknas i 4 × och skalas ner, så kanterna blir mjuka.
#   python3 skript/zebbe_ora.py [mapp=kant …]      (i premium/; utan argument: cut=10 cut-tunn=6 cut-krita=6)
# Läser original/zebbe-faceless.jpg, cut/zebbe-body.png och zebbe-rigg.json. Vridpunkterna är oförändrade.
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

H = Path(__file__).resolve().parent.parent
K = 4                                                     # överskalning
ROT = 95                                                  # rotens djup under vridpunkten, px
UT = dict(a.split('=') for a in sys.argv[1:]) or {'cut': 10, 'cut-tunn': 6, 'cut-krita': 6}
RUTA = {'l': (270, 100, 490, 340), 'r': (530, 100, 750, 340)}   # x0, y0, x1, y1 i 1024-rutan

mjuk = lambda k: (lambda k: k * k * (3 - 2 * k))(np.clip(k, 0, 1))
konst = Image.open(H / 'original/zebbe-faceless.jpg').convert('RGB')
kropp = Image.open(H / 'cut/zebbe-body.png').convert('RGBA').getchannel('A')
rigg = json.load(open(H / 'zebbe-rigg.json'))['delar']
by, bx = np.nonzero(np.asarray(kropp) > 128); mitt = np.array([bx.mean(), by.mean()])
magen = np.asarray(konst.resize((1024, 1024), Image.LANCZOS))[610:706, 464:560].astype(float).mean(-1)   # ren krämkrita
korn = magen / magen.mean(); korn = np.concatenate([korn, korn[::-1]], 0); korn = np.concatenate([korn, korn[:, ::-1]], 1)

def rad(s, x, m, n):
    """Yttersta x per rad s (min, max) för pixlarna i masken m."""
    i = np.clip(np.round(s[m]).astype(int), 0, n - 1); lo = np.full(n, np.inf); hi = np.full(n, -np.inf)
    np.minimum.at(lo, i, x[m]); np.maximum.at(hi, i, x[m]); return lo, hi

def fortsatt(v, sista, n, mal, slut, tau=22 * K):
    """Sidan v(s) efter rad `sista`: fortsätter i sin egen lutning, som planar ut, och dras sedan mot roten (mal) fram till raden slut."""
    i = np.arange(max(0, sista - 16 * K), sista + 1); k, m = np.polyfit(i, v[i], 1); v0 = k * sista + m
    s = np.arange(n, dtype=float); ny = v0 + k * tau * (1 - np.exp(-(s - sista) / tau))
    ny = ny + (mal - ny) * mjuk((s - sista) / (slut - sista))
    ut = nd.gaussian_filter1d(np.where(np.isfinite(v), v, 0), 2 * K); ut[sista + 1:] = ny[sista + 1:]
    j = np.arange(sista - 3 * K, sista + 3 * K); ut[j] = np.interp(j, [j[0], j[-1]], [ut[j[0]], ut[j[-1]]]) * .5 + ut[j] * .5   # ingen knyck i skarven
    return ut

for sida, (x0, y0, x1, y1) in RUTA.items():
    w, h = (x1 - x0) * K, (y1 - y0) * K
    a = np.asarray(konst.crop((x0 * 2, y0 * 2, x1 * 2, y1 * 2)).resize((w, h), Image.BICUBIC)).astype(float)
    B = np.asarray(kropp.crop((x0, y0, x1, y1)).resize((w, h), Image.BICUBIC)) > 128
    karna = nd.binary_erosion(B, iterations=10 * K)        # kroppen utan sin vita kant, med kroppens egen linje
    dk = nd.distance_transform_edt(~karna) / K             # px till kroppen
    ljus = a.mean(-1); farg = (a[..., 0] - a[..., 2] > 9) | (ljus < 215)   # krämen är nästan vit men varm, papperet är neutralt
    p = (np.array(rigg[f'ear-{sida}']['vridpunkt'], float) - (x0, y0)) * K
    lab, _ = nd.label(farg & (dk > 2))
    ora = nd.binary_fill_holes(lab == lab[int(p[1]), int(p[0])])           # konstens öra ovanför kroppens linje
    ora = nd.binary_opening(ora, iterations=K)

    # örats egna axlar: s nedåt från spetsen mot kroppens mitt, x tvärs
    u = (mitt - (x0, y0)) * K - p; u /= np.hypot(*u); n = np.array([-u[1], u[0]])
    Y, X = np.mgrid[:h, :w].astype(float)
    oy, ox = np.nonzero(ora); spets = np.array([ox, oy]).T[np.argmin(ox * u[0] + oy * u[1])].astype(float)
    S = (X - spets[0]) * u[0] + (Y - spets[1]) * u[1]; T = (X - spets[0]) * n[0] + (Y - spets[1]) * n[1]
    N = int((p - spets) @ u + ROT * K) + 1
    lo, hi = rad(S, T, ora, N)
    # en sida gäller så länge dess kant är örats egen (inte snittet mot kroppen)
    kant_ok = lambda v: np.array([np.isfinite(v[i]) and nd.map_coordinates(dk, [[spets[1] + i * u[1] + v[i] * n[1]], [spets[0] + i * u[0] + v[i] * n[0]]], order=1)[0] > 7 for i in range(N)])
    sl = np.nonzero(kant_ok(lo))[0].max(); sh = np.nonzero(kant_ok(hi))[0].max()
    mx = (lo[sl] + hi[sh]) / 2; bredd = (hi[sh] - lo[sl]) / 2
    rot_r = max(12 * K, 0.42 * bredd)                       # rotens halva bredd: smalare än örat, så att formen smalnar av hela vägen
    slut = N - int(rot_r)
    L = fortsatt(lo, sl, N, mx - rot_r, slut); R = fortsatt(hi, sh, N, mx + rot_r, slut)
    i = np.clip(np.round(S).astype(int), 0, N - 1)
    form = (S >= 0) & (S <= slut) & (T >= L[i]) & (T <= R[i])
    form |= np.hypot(S - slut, T - mx) <= rot_r             # rund ände
    form |= ora
    form = nd.binary_fill_holes(nd.gaussian_filter(form.astype(float), 1.2 * K) > 0.5)
    inne = nd.distance_transform_edt(form) / K

    # mått och färger ur konsten
    oi = nd.distance_transform_edt(ora) / K
    ren = ora & (dk > 12)                                    # konst som inte ligger intill kroppens linje
    steg = np.arange(2 * K, 20 * K)                          # konturens bredd: från vänsterkanten in till första ljusa fyllnadspixeln
    tvars = lambda s: nd.map_coordinates(ljus, [spets[1] + s * u[1] + (lo[s] + steg) * n[1], spets[0] + s * u[0] + (lo[s] + steg) * n[0]], order=1)
    kontur_b = float(np.median([steg[np.argmax(tvars(s) > 240)] for s in range(int(0.35 * sl), int(0.8 * sl), K)])) / K
    f_kontur = np.median(a[ren & (oi > 2) & (oi < kontur_b - 2)], 0)
    f_fyll = np.median(a[ren & (oi > kontur_b + 2) & (ljus > 240)], 0)
    ml = ora & (dk > 4) & (inne > kontur_b + 3) & (ljus < 232)   # inne, inte oi: snittet mot kroppen ska ligga vid kroppens linje
    lab, m = nd.label(ml); inner = lab == 1 + np.argmax(nd.sum(ml, lab, range(1, m + 1)))   # innerörat i konsten
    inner = nd.binary_fill_holes(nd.binary_closing(inner, iterations=K))
    f_inner = np.median(a[nd.binary_erosion(inner, iterations=2 * K)], 0)
    # innerörats botten: varje sida gäller till sin egen sista rad före snittet mot kroppen och rundas sedan av mot mittlinjen
    il, ih = rad(S, T, inner, N)
    dk_vid = lambda s, v: nd.map_coordinates(dk, [[spets[1] + s * u[1] + v * n[1]], [spets[0] + s * u[0] + v * n[0]]], order=1)[0]
    sista = lambda v: max(s for s in range(N) if np.isfinite(v[s]) and dk_vid(s, v[s]) > 8)
    al, ah = sista(il), sista(ih); sa = min(al, ah); r = np.arange(sa - 12 * K, sa + 1)
    kc, mc = np.polyfit(r, (il[r] + ih[r]) / 2, 1); c = lambda s: kc * s + mc
    bl, bh = c(al) - il[al], ih[ah] - c(ah); slut_i = max(al, ah) + 0.9 * (bl + bh) / 2
    rader = np.arange(N, dtype=float); bage = lambda s0, b: b * np.sqrt(np.clip(1 - ((rader - s0) / max(slut_i - s0, 1)) ** 2, 0, 1))
    IL = np.where(rader <= al, np.where(np.isfinite(il), il, np.inf), c(rader) - bage(al, bl))
    IH = np.where(rader <= ah, np.where(np.isfinite(ih), ih, -np.inf), c(rader) + bage(ah, bh))
    inner2 = (S <= slut_i) & (T >= IL[i]) & (T <= IH[i]) & (inne > kontur_b + 3)
    inner2 = nd.gaussian_filter(inner2.astype(float), 1.2 * K) > 0.5

    # ritad bild: fyllnad, inneröra, kontur, med magens kritkorn
    t = np.tile(korn, (h // (korn.shape[0] * K) + 2, w // (korn.shape[1] * K) + 2)); t = np.asarray(Image.fromarray(t).resize((t.shape[1] * K, t.shape[0] * K), Image.BICUBIC))[:h, :w]
    t = (1 + 0.7 * (t - 1))[..., None]
    a_inner = nd.gaussian_filter(inner2.astype(float), 0.8 * K)[..., None]
    a_kontur = mjuk((kontur_b + 0.8 - inne) / 1.6)[..., None]
    ritad = f_fyll * (1 - a_inner) + f_inner * a_inner
    ritad = (ritad * (1 - a_kontur) + f_kontur * a_kontur) * t
    # konsten där den finns, tonad över till det ritade de sista pixlarna före kroppens linje
    vikt = (mjuk((dk - 9) / 8) * nd.gaussian_filter(nd.binary_erosion(ora, iterations=K).astype(float), 0.6 * K))[..., None]
    bild = np.clip(ritad * (1 - vikt) + a * vikt, 0, 255)

    ute = nd.distance_transform_edt(~form)
    for mapp, kant in UT.items():
        rgba = np.dstack([np.where(form[..., None], bild, 255.), np.where(form, 1., np.clip(float(kant) * K + 0.5 - ute, 0, 1)) * 255])
        liten = Image.fromarray(rgba.astype(np.uint8)).resize((x1 - x0, y1 - y0), Image.BOX)
        ut = Image.new('RGBA', (1024, 1024), (255, 255, 255, 0)); ut.paste(liten, (x0, y0))
        (H / mapp).mkdir(exist_ok=True); ut.save(H / mapp / f'zebbe-ear-{sida}.png')
    print(sida, 'spets', ((spets / K) + (x0, y0)).round(), 'sidor till', sl // K, sh // K, 'rot r', round(rot_r / K, 1), 'kontur', round(kontur_b, 1),
          'färger', f_fyll.round(), f_kontur.round(), f_inner.round(), 'inneröra till', al // K, ah // K, int(slut_i) // K)
