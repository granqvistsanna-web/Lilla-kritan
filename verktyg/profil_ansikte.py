"""Ansikte i profil i kod (lejonet i profil 2026-12-21, Sannas ansiktsbild lejon-sida/lejon-ansikte-forlaga.jpg).
Används av djur_rund.py (prov.jpg) och djur_rund_riggtest.py när riggen har "ansikte": "profil":
  kind:  tydlig rosa rund kind med mjuk kant
  öga:   avlångt (1,6 gånger högre än brett) med en vit glans uppe till vänster; "bryn": [x, y, bredd] ett litet brynstreck ovanför
  nos:   rundad trekant med platt ovansida och spetsen nedåt ("nos": [x, y, r], mitten)
  mun:   ett streck från nosens spets ner till ett leende ("mun": [x, y, bredd], leendets ändar på höjden y)
tr(x, y) flyttar en punkt med huvudet; tr_oga(x, y) dessutom med blicken (bara ögat och brynet glider, inte nosen och munnen)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

hex_ = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
LINJE = (90, 46, 20)


def _kurva(a, b, c, n=24):
    return [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]) for u in np.linspace(0, 1, n)]


def rita(ut, R, tr, tr_oga=None, mun=0, gl=0, bl=1):
    tr_oga = tr_oga or tr
    kf = hex_(R.get('kind_farg', '#EE8C95'))
    for x, y, r in R['kinder']:
        x, y = tr(x, y); k_ = Image.new('RGBA', ut.size, (*kf, 0))
        ImageDraw.Draw(k_).ellipse([x - r, y - r * 0.86, x + r, y + r * 0.86], fill=(*kf, 235))
        ut.alpha_composite(k_.filter(ImageFilter.GaussianBlur(r * 0.14)))
    d = ImageDraw.Draw(ut, 'RGBA')
    for x, y, r in R['oga']:
        x, y = tr_oga(x, y); ry = max(1.5, r * 1.6 * bl)
        d.ellipse([x - r, y - ry, x + r, y + ry], fill=(43, 37, 35))
        if bl > 0.5: q = r * 0.4; d.ellipse([x - r * 0.25 - q, y - ry * 0.42 - q, x - r * 0.25 + q, y - ry * 0.42 + q], fill=(255, 255, 255, 230))
    if 'bryn' in R:
        x, y, w = R['bryn']; p = [tr_oga(*q) for q in _kurva((x - w / 2, y + w * 0.06), (x, y - w * 0.12), (x + w / 2, y + w * 0.06))]
        d.line(p, fill=(160, 100, 40, 230), width=max(4, round(w * 0.3)), joint='curve')
    x, y, r = R['nos']; f = hex_(R.get('nos_farg', '#6B3F2A'))
    tri = [(x - 1.25 * r, y - 0.6 * r), (x + 1.05 * r, y - 0.62 * r), (x - 0.05 * r, y + 1.0 * r)]
    S = 4; o = np.array([x - 2 * r, y - 2 * r]); m = Image.new('L', (round(4 * r * S),) * 2)
    ImageDraw.Draw(m).polygon([tuple((np.array(p) - o) * S) for p in tri], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(r * 0.22 * S)).point(lambda v: 255 if v > 110 else 0).resize((round(4 * r),) * 2, Image.LANCZOS)
    nos = Image.new('RGBA', m.size, f); nos.putalpha(m)
    hl = Image.new('RGBA', m.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([1.05 * r, 1.4 * r, 1.65 * r, 1.75 * r], fill=(255, 255, 255, 90))
    nos.alpha_composite(hl); nos.putalpha(m)
    g = np.degrees(np.arctan2(*(np.subtract(tr(x + 1, y), tr(x, y))[::-1])))   # nosen vrids med huvudet
    nos = nos.rotate(-g, center=(2 * r, 2 * r), resample=Image.BICUBIC)
    cx, cy = tr(x, y); ut.alpha_composite(nos, (round(cx - 2 * r), round(cy - 2 * r)))
    mx, my, w = R['mun']; dj = w * 0.2 * (1 + 0.5 * gl) + mun * 1.6
    kur = _kurva((mx - w / 2, my), (mx, my + 2 * dj), (mx + w / 2, my - w * 0.08))
    u = 0.3; fast = kur[round(u * (len(kur) - 1))]; spets = (x - 0.05 * r, y + 0.85 * r)
    kur_t = [tr(*p) for p in kur]; bw = max(4, round(w * 0.1))
    d = ImageDraw.Draw(ut, 'RGBA')
    if mun > 1: d.polygon(kur_t, fill=LINJE)
    d.line(kur_t, fill=LINJE, width=bw, joint='curve')
    d.line([tr(*spets), tr(*fast)], fill=LINJE, width=bw)
