#!/usr/bin/env python3
"""119: isen och vattnet sätts i marken (Sanna 30/12: "make ice sit better on ground", "make water look more integrated").
python3 lager/mark.py  ->  lager/syd-<namn>-mark.png   is med blå skugga under och en snödriva vid foten (också stolpen och huset på ben)
                           lager/syd-vik-is.png        viken som ett hål i isen: iskant längst bort, ljust grunt vatten vid kanten
                           lager/syd-hav-djup.png      havet med djup och svaga kritstråk i stället för en jämn yta
                           lager/mark-prov.jpg         allt på bakgrunden, som i fönstret
Bilderna med -mark har luft runt om: SIDA av bredden på var sida och NER av höjden under foten. stall() och bild() i
produktion/kritans-resa/stopp räknar bort luften för filer med "-mark" i namnet, så måtten (x, fot, höjd) i scenerna gäller isen själv.
Kör sedan produktion/kritans-resa/stopp/klipp-sydpolen.py."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, distance_transform_edt, shift
M = Path(__file__).resolve().parent
SIDA, NER = 0.14, 0.12
SNO, MARK, SKUGGA, KARNA = np.array([253., 254, 255]), np.array([226., 239, 246]), np.array([112., 156, 204]), np.array([84., 128, 182])


def las(namn): return np.asarray(Image.open(M / f'{namn}.png').convert('RGBA')).astype(float)
def spara(a, namn): Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(M / f'{namn}.png', optimize=True)
def brus(n, s, fro): r = gaussian_filter1d(np.random.default_rng(fro).normal(0, 1, n + 8 * int(s)), s)[4 * int(s):4 * int(s) + n]; return r / (np.abs(r).max() + 1e-9)
def over(c, rgb, al):
    """lägger färgen rgb med täckningen al över c (rak alfa)"""
    al = al[..., None]; ut = al + c[..., 3:] / 255 * (1 - al); c[..., :3] = (rgb * al + c[..., :3] * c[..., 3:] / 255 * (1 - al)) / np.maximum(ut, 1e-6); c[..., 3:] = ut * 255


def mark(namn, driva=0.085, skugga=0.46, andar=0.0, mjuk=False, fro=1, upp=1):
    """driva: snödrivans höjd vid foten (del av isens höjd). andar: hur högt snön ligger mot ändarna (0–1 av höjden).
    mjuk: en snöhög, som tonar över i marken nertill i stället för att få en driva framför sig"""
    a = las(namn)
    if upp > 1: a = np.asarray(Image.fromarray(a.astype(np.uint8)).resize((a.shape[1] * upp, a.shape[0] * upp), Image.LANCZOS)).astype(float)          # upp: förstoring först (de små blocken från 106)
    H, W = a.shape[:2]; ps, pn = round(W * SIDA), round(H * NER); c = np.zeros((H + pn, W + 2 * ps, 4)); al = a[..., 3] / 255
    Y, X = np.mgrid[:H + pn, :W + 2 * ps].astype(float)
    # underkanten: sista täckta raden i varje kolumn
    tackt = al > 0.5; har = tackt.any(0); yb = np.where(har, H - 1 - np.argmax(tackt[::-1], 0), np.nan); fot = np.nanmax(yb)
    vilar = np.where(yb > fot - 0.22 * H)[0]; b0, b1 = vilar[0] + ps, vilar[-1] + ps; bred = b1 - b0
    # skuggan faller åt höger fram: en bred och mjuk, och en tät kärna där isen möter marken
    def oval(cx, cy, rx, ry, p): return np.clip(1 - ((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2, 0, 1) ** p
    s = gaussian_filter(oval((b0 + b1) / 2 + 0.13 * bred, fot + 0.22 * pn, 0.58 * bred, 0.74 * pn, 0.7), 0.01 * W)
    karna = gaussian_filter(oval((b0 + b1) / 2 + 0.03 * bred, fot, 0.5 * bred, max(0.03 * H, 0.3 * pn), 0.7), 0.006 * W)
    c[..., :3] = SKUGGA; c[..., 3] = 255 * skugga * s; over(c, KARNA, 0.3 * karna)
    is_ = np.zeros_like(c); is_[:H, ps:ps + W] = a
    x = np.arange(W + 2 * ps); ut = 0.05 * W; u = np.clip((x - (b0 - ut)) / (bred + 2 * ut), 0, 1); inne = (x > b0 - ut) & (x < b1 + ut)
    kant = np.interp(x, np.where(har)[0] + ps, yb[har], left=fot, right=fot); kant = gaussian_filter1d(np.maximum(kant, fot - 0.2 * H), 0.03 * W)
    env = np.sin(np.pi * u) ** 0.5; korn = gaussian_filter(np.random.default_rng(fro + 7).normal(0, 1, Y.shape), 0.8)[..., None] * 2.2
    if mjuk:
        # högen blir vit ner mot marken och löses upp i den: ingen kontur nertill
        v = np.clip((Y - (kant - driva * H * 2.4)) / (driva * H * 2.4), 0, 1); vit = (v ** 1.6)[..., None] * (is_[..., 3:] / 255)
        is_[..., :3] = is_[..., :3] * (1 - 0.9 * vit) + (SNO * 0.5 + MARK * 0.5) * 0.9 * vit; is_[..., 3] *= 1 - np.clip((Y - (kant - 0.05 * H)) / (0.05 * H), 0, 1) ** 1.2
        over(c, is_[..., :3], gaussian_filter(is_[..., 3] / 255, 0.6)); spara(c, f'{namn}-mark'); return c
    # drivan följer underkanten, är vågig upptill, ligger högre mot ändarna om andar > 0, och tonar ut nedåt i marken
    bump = np.exp(-((u - 0.09) / 0.075) ** 2) + np.exp(-((u - 0.91) / 0.075) ** 2)
    vag = 0.55 + 0.45 * (0.6 * brus(len(x), 0.04 * W, fro) + 0.4 * brus(len(x), 0.015 * W, fro + 3))
    hojd = H * (driva * env * vag + andar * bump * env); topp = kant - hojd; botten = kant + 0.5 * pn * env ** 0.5 + 2
    # isen blir lite mörkare närmast snön: den står i drivan
    ner = np.exp(-np.clip(topp - Y, 0, None) / (0.035 * H))[..., None] * (inne & (Y < topp))[..., None]; is_[..., :3] = is_[..., :3] * (1 - 0.2 * ner) + KARNA * 0.2 * ner
    over(c, is_[..., :3], is_[..., 3] / 255)
    v = np.clip((Y - topp) / np.maximum(botten - topp, 1), 0, 1); inuti = (Y >= topp) & (Y <= botten) & inne
    tack = gaussian_filter(np.where(inuti, 1 - np.clip((v - 0.55) / 0.45, 0, 1) ** 1.3, 0.), 0.8 * upp)
    # snön: vit överst, svagt blå i sin egen skugga under krönet, markens ton nederst. Isens skugga ligger också på drivan
    form = np.exp(-((v - 0.36) / 0.2) ** 2)[..., None]; farg = SNO * (1 - v[..., None] ** 0.8) + MARK * v[..., None] ** 0.8 - form * np.array([30., 19, 7]) + korn
    sk = (0.75 * skugga * s)[..., None]; farg = farg * (1 - sk) + SKUGGA * sk
    over(c, farg, tack); spara(c, f'{namn}-mark'); return c


def huset():
    """huset på ben: en mjuk skugga på snön under hela huset, en tätare under varje fot, och en liten snöhög runt varje fot"""
    a = las('syd-hus'); H, W = a.shape[:2]; ps, pn = round(W * SIDA), round(H * NER); c = np.zeros((H + pn, W + 2 * ps, 4)); al = a[..., 3] / 255; Y, X = np.mgrid[:H + pn, :W + 2 * ps].astype(float)
    tackt = al > 0.5; yb = np.where(tackt.any(0), H - 1 - np.argmax(tackt[::-1], 0), 0); fot = yb.max(); vid = np.nonzero(yb > fot - 0.02 * H)[0]; delar = np.split(vid, np.nonzero(np.diff(vid) > 3)[0] + 1)          # fötterna
    oval = lambda cx, cy, rx, ry, p: np.clip(1 - ((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2, 0, 1) ** p
    b0, b1 = vid[0] + ps, vid[-1] + ps; s = gaussian_filter(oval((b0 + b1) / 2 + 0.09 * (b1 - b0), fot + 0.3 * pn, 0.6 * (b1 - b0), 0.62 * pn, 0.8), 0.012 * W)
    c[..., :3] = SKUGGA; c[..., 3] = 255 * 0.34 * s
    for d in delar: over(c, KARNA, 0.34 * gaussian_filter(oval(d.mean() + ps + 0.3 * len(d), fot + 0.1 * pn, 1.1 * len(d), 0.2 * pn, 0.7), 0.004 * W))
    is_ = np.zeros_like(c); is_[:H, ps:ps + W] = a; over(c, is_[..., :3], is_[..., 3] / 255)
    for i, d in enumerate(delar):          # snön runt foten: en låg, rund hög som tonar ut i marken
        cx, b = d.mean() + ps, 1.25 * len(d); topp = fot - 0.03 * H * (0.85 + 0.3 * ((i * 7) % 3) / 2); hog = np.clip(1 - ((X - cx) / b) ** 2, 0, 1) ** 0.6; yt = fot - (fot - topp) * hog
        v = np.clip((Y - yt) / np.maximum(fot + 0.3 * pn - yt, 1), 0, 1); tack = gaussian_filter(np.where((Y >= yt) & (np.abs(X - cx) < b), 1 - np.clip((v - 0.4) / 0.6, 0, 1) ** 1.3, 0.), 1.0)
        over(c, SNO * (1 - v[..., None] ** 0.8) + MARK * v[..., None] ** 0.8 - np.exp(-((v - 0.4) / 0.2) ** 2)[..., None] * np.array([24., 15, 6]), tack)
    spara(c, 'syd-hus-mark'); return c


def viken():
    """hålet i isen: längst bort syns iskantens insida, vattnet är ljusare och grönare vid kanten och mörkast i mitten"""
    a = las('syd-vik'); H, W = a.shape[:2]; al = a[..., 3] / 255; inne = al > 0.5; d = round(0.085 * H)
    vatten = shift(al, (d, 0), order=1, mode='constant') * al; vagg = np.clip(al - vatten, 0, 1)          # väggen: den översta remsan av hålet
    dist = distance_transform_edt(vatten > 0.5); Y = np.mgrid[:H, :W][0].astype(float)
    grund = np.exp(-dist / (0.085 * H))[..., None]; djup = np.clip(dist / (0.5 * H), 0, 1)[..., None]
    c = a.copy(); c[..., :3] = c[..., :3] * (1 - 0.1 * djup) * (1 - 0.72 * grund) + np.array([96., 176, 220]) * 0.72 * grund
    # väggen: ljus is upptill, mörkare ner mot vattnet, med en mörk rand i vattenlinjen
    topp = np.where(inne.any(0), np.argmax(inne, 0), 0)[None, :]; w = np.clip((Y - topp) / d, 0, 1)[..., None]
    vaggf = np.array([222., 240, 250]) * (1 - w) + np.array([128., 186, 228]) * w + gaussian_filter(np.random.default_rng(4).normal(0, 1, (H, W)), (1, 6))[..., None] * 5
    k = vagg[..., None]; c[..., :3] = c[..., :3] * (1 - k) + vaggf * k
    linje = np.exp(-((dist - 2.5) / 2.5) ** 2) * (Y < topp + 2.2 * d) * (vatten > 0.5); c[..., :3] = c[..., :3] * (1 - 0.5 * linje[..., None]) + np.array([24., 52, 98]) * 0.5 * linje[..., None]
    c[..., 3] = gaussian_filter(al, 1.0) * 255; spara(c, 'syd-vik-is'); return c


def havet():
    """djup: ljusare upptill och mot horisonten, mörkare ner mot oss, och svaga breda kritstråk"""
    a = las('syd-hav'); H, W = a.shape[:2]; l = a[..., :3].mean(-1); yta = (a[..., 2] - a[..., 0] > 60) & (l < 110)          # den mörka vattenytan, inte vågkammarna
    y = (np.mgrid[:H, :W][0] / H)[..., None]; r = np.random.default_rng(11)
    strak = gaussian_filter(r.normal(0, 1, (H, W)), (2.2, 90)); strak /= np.abs(strak).max(); fint = gaussian_filter(r.normal(0, 1, (H, W)), (0.8, 14)); fint /= np.abs(fint).max()
    ny = a[..., :3] * (1.16 - 0.3 * y) + np.array([10., 26, 34]) * (1 - y) ** 2 + strak[..., None] * np.array([9., 12, 14]) + fint[..., None] * 4
    m = gaussian_filter(yta.astype(float), 2)[..., None]; a[..., :3] = a[..., :3] * (1 - m) + ny * m; spara(a, 'syd-hav-djup'); return a


def prov(bilder):
    """allt på bakgrunden i fönstrets mått (1640 × 923), med samma platser som i stoppen"""
    bg = Image.open(M / 'syd.jpg').convert('RGB').resize((1640, 923), Image.LANCZOS); bg = Image.fromarray(np.vstack([np.asarray(bg)[:1].repeat(36, 0), np.asarray(bg)[:-36]]))
    def lagg(namn, x, fot, h, mark=True):
        im = Image.fromarray(bilder[namn].clip(0, 255).astype(np.uint8)); hh = h * (1 + NER) if mark else h; im = im.resize((round(im.width * hh / im.height), round(hh)), Image.LANCZOS)
        bg.paste(im, (round(x - im.width / 2), round(fot + (NER * h if mark else 0) - hh)), im)
    lagg('syd-vik-is', 1113, 763, 190, False); lagg('syd-iskant-mark', 1113, 879, 178); lagg('syd-hus-mark', 1430, 604, 150); lagg('syd-stolpe-mark', 1250, 720, 250)
    lagg('syd-block-1-mark', 500, 745, 332); lagg('syd-hog-mark', 300, 800, 120); lagg('syd-block-2-mark', 160, 640, 150); lagg('syd-driva-lag-mark', 760, 830, 150); lagg('syd-hog-mark', 900, 640, 80)
    bg.crop((0, 380, 1640, 880)).save(M / 'mark-prov.jpg', quality=92); bg.crop((180, 420, 880, 840)).resize((1400, 840), Image.LANCZOS).save('/private/tmp/claude-501/s/284229819253/scratchpad/f/mark-nara.jpg', quality=92)


if __name__ == '__main__':
    B = {f'{n}-mark': mark(n, **k) for n, k in (('syd-block-1', dict(fro=1, upp=2)), ('syd-block-2', dict(driva=0.1, fro=2, upp=2)), ('syd-stolpe', dict(driva=0.03, skugga=0.4, mjuk=True, fro=3)),
                                               ('syd-hog', dict(driva=0.16, skugga=0.3, mjuk=True, fro=4)), ('syd-driva-lag', dict(driva=0.14, skugga=0.3, mjuk=True, fro=5)), ('syd-iskant', dict(driva=0.16, andar=0.5, fro=6)))}
    B['syd-hus-mark'] = huset(); B['syd-vik-is'] = viken(); havet(); prov(B)
