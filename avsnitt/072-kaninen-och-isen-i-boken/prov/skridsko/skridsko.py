"""Skridskor på kaninens fötter (072, grind 2 prov).

Kängan byggs ur riggens egen fot (cut-tunn/kanel-leg-*.png), så att den sitter exakt och följer benets vridpunkt:
platt röd krita utan tålinjerna, mörkare sula, sömmen över tån, vit luddig kant vid ankeln, vita snörhål,
och en skena på två stolpar med en krull vid tån. Skriver skridsko-l.png / -r.png (1024-rutan, samma vridpunkt
som benen) och prov-a.jpg (före / efter / helfigur).

  python3 skridsko.py
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HAR = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HAR, '../../../../assets/karaktarer/kaninen-kanel/premium/cut-tunn/')
rng = np.random.default_rng(3)
body = np.array(Image.open(P + 'kanel-body.png').convert('RGBA'))

ROD, ROD_KANT, SULA = np.array([210, 58, 46.]), np.array([150, 36, 30.]), np.array([120, 30, 26.])
VIT, SKENA, SKENA_KANT = np.array([246, 241, 232.]), (172, 182, 196, 255), (112, 122, 138, 255)


def korn(n, s=7):
    return rng.normal(0, s, (n, 1))


def over(dst, src):
    sa = src[..., 3:] / 255
    dst[..., :3] = src[..., :3] * sa + dst[..., :3] * (1 - sa)
    dst[..., 3] = np.maximum(dst[..., 3], src[..., 3])
    return dst


def lager():
    return Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))


def mjuk(m, r):
    """Mask -> mjukt rundad mask (kritkanten utan hörn)."""
    im = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    return np.array(im) > 127


def krita(mask, farg, s=7):
    """Färga en mask med kritkorn: brus plus lite gles prickighet som riggens krita."""
    n = mask.sum()
    c = farg + rng.normal(0, s, (n, 1)) + (rng.random((n, 1)) < 0.04) * 18
    return np.clip(c, 0, 255)


def skridsko(namn, ta_vanster):
    im = np.array(Image.open(P + namn).convert('RGBA')).astype(float)
    a = im[..., 3]
    vit_kant = (im[..., :3].min(-1) > 215) & (a > 20)
    fot = (a > 20) & ~vit_kant
    ys, xs = np.nonzero(fot)
    x0, x1, yb = xs.min(), xs.max(), ys.max()
    yy, xx = np.mgrid[0:1024, 0:1024]

    # ankeln: där benet kommer ut under kroppen
    bx = int(np.median(xs[ys < yb - 60]))
    yk = int(np.nonzero(body[:, bx, 3] > 200)[0].max())
    rad = fot[yk + 8].nonzero()[0]
    k0, k1 = rad.min(), rad.max()
    sm, sb = (k0 + k1) / 2, (k1 - k0) + 36

    # kängan i ett stycke: foten + ett skaft som vidgas lite uppåt, rundat ihop
    topp = np.clip((yy - yk) / max(1, (yb - 40) - yk), 0, 1)
    halv = sb / 2 - 6 * topp
    skaft = (yy >= yk + 2) & (yy <= yb - 30) & (np.abs(xx - sm) <= halv)
    kanga = mjuk(fot | skaft, 4)
    inne = np.array(Image.fromarray((kanga * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(13))) > 128

    ut = np.zeros((1024, 1024, 4))
    ut[kanga, :3] = krita(kanga, ROD_KANT)
    ut[inne, :3] = krita(inne, ROD)
    ut[kanga, 3] = 255
    # tåhättan: en ljusare fläck framme vid tån
    tx = x0 + 60 if ta_vanster else x1 - 60
    hatt = inne & (((xx - tx) / 52) ** 2 + ((yy - (yb - 34)) / 26) ** 2 < 1)
    ut[hatt, :3] = krita(hatt, ROD + 22, 6)
    # sulan: de nedersta 15 px längs kängans botten
    botten = np.where(kanga.any(0), 1023 - np.argmax(kanga[::-1], 0), -99)
    sula = kanga & (yy > botten[None, :] - 15)
    ut[sula, :3] = krita(sula, SULA, 5)

    bild = Image.fromarray(ut.astype(np.uint8))
    d = ImageDraw.Draw(bild)
    # snören: tre korta vita streck i kryss, och ett snörhål på var sida
    for i in range(3):
        cy = yk + 40 + i * 20
        w = 15 - i * 2
        d.line([sm - w, cy - 6, sm + w, cy + 6], fill=(240, 233, 220, 255), width=5)
        d.line([sm - w, cy + 6, sm + w, cy - 6], fill=(240, 233, 220, 255), width=5)
    ut = np.array(bild).astype(float)
    ut[..., 3] = np.where(kanga, 255, 0)

    # luddig vit kant runt skaftets topp, synlig under kroppen
    kant = lager(); dk = ImageDraw.Draw(kant)
    n = 6
    for i in range(n + 1):
        cx = sm - sb / 2 - 6 + i * (sb + 12) / n
        dk.ellipse([cx - 17, yk - 8, cx + 17, yk + 26], fill=(255, 255, 255, 255))
    km = np.array(kant)[..., 3] > 0
    km = mjuk(km, 2)
    kant = np.zeros((1024, 1024, 4))
    kant[km, :3] = krita(km, VIT, 6)
    nedre = km & ~np.roll(km, -6, axis=0)             # en svag skugglinje i ludden nertill
    kant[nedre, :3] = krita(nedre, VIT - 26, 5)
    kant[km, 3] = 255

    # skenan: tjock grå krita på två stolpar, krull uppåt vid tån, ljus rand ovanpå
    sk = lager(); ds = ImageDraw.Draw(sk)
    L, R = (x0 + 18, x1 - 26) if ta_vanster else (x0 + 26, x1 - 18)
    for t in (0.28, 0.74):
        x = L + (R - L) * t
        ds.rounded_rectangle([x - 9, yb - 8, x + 9, yb + 24], radius=4, fill=SKENA)
    ds.rounded_rectangle([L, yb + 18, R, yb + 42], radius=12, fill=SKENA)
    cx = L - 2 if ta_vanster else R + 2
    a0, a1 = (90, 320) if ta_vanster else (220, 450)      # samma krull, spegelvänd
    ds.arc([cx - 24, yb - 6, cx + 24, yb + 42], a0, a1, fill=SKENA, width=13)
    sm_ = np.array(sk)[..., 3] > 0
    sm_ = mjuk(sm_, 2)
    kantlinje = sm_ & ~(np.array(Image.fromarray((sm_ * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(7))) > 128)
    sk = np.zeros((1024, 1024, 4))
    sk[sm_, :3] = krita(sm_, np.array(SKENA[:3], float), 6)
    sk[kantlinje, :3] = krita(kantlinje, np.array(SKENA_KANT[:3], float), 5)
    glans = sm_ & ~kantlinje & (yy >= yb + 22) & (yy <= yb + 26) & (xx > L + 14) & (xx < R - 14)
    sk[glans, :3] = krita(glans, np.array([222, 228, 236.]), 4)
    sk[sm_, 3] = 255

    ut[yy < yk + 4, 3] = 0                              # kängan slutar under den luddiga kanten
    # vit klistermärkeskant runt allt (ca 1 % av höjden, som riggens 10 px)
    allt = np.maximum.reduce([ut[..., 3], kant[..., 3], sk[..., 3]])
    rim = np.zeros_like(ut); rim[..., :3] = 252
    rim[..., 3] = np.array(Image.fromarray(allt.astype(np.uint8)).filter(ImageFilter.MaxFilter(19)).filter(ImageFilter.GaussianBlur(1)))
    res = np.zeros_like(ut)
    for l in (rim, sk, ut, kant):
        res = over(res, l)
    # inget ovanför den luddiga kanten: skridskon ska också kunna stå för sig själv (kritans teckning)
    res[yy < yk - 20, 3] = 0
    Image.fromarray(res.astype(np.uint8)).save(os.path.join(HAR, namn.replace('kanel-leg', 'skridsko')))


skridsko('kanel-leg-l.png', True)
skridsko('kanel-leg-r.png', False)


def figur(ben):
    bg = Image.new('RGBA', (1024, 1024), (214, 228, 240, 255))
    for f in [P + 'kanel-faceless.png'] + ben + ([P + 'kanel-body.png'] if ben else []):
        bg.alpha_composite(Image.open(f).convert('RGBA'))
    return bg


fore = figur([])
efter = figur([os.path.join(HAR, 'skridsko-l.png'), os.path.join(HAR, 'skridsko-r.png')])
ark = Image.new('RGB', (1460, 560), 'white')
ark.paste(fore.crop((120, 420, 850, 1010)).resize((540, 436)).convert('RGB'), (10, 60))
ark.paste(efter.crop((120, 420, 850, 1010)).resize((540, 436)).convert('RGB'), (560, 60))
ark.paste(efter.resize((340, 340)).convert('RGB'), (1110, 110))
ark.save(os.path.join(HAR, 'prov-a.jpg'), quality=92)
