"""Hjälten till resa-mixens miniatyr: fyra platser med var sitt djur ur resornas godkända hjältebilder (ElevenLabs), och nallen i
bussfönstret (nallen-fonster.png, 107 vid 269 s) mitt emellan. Inga nya bilder. Förra (tre djur i rad, papegojan i luften): *-forra.png, bytt 2026-12-25.
Kör från repots rot: python3 produktion/youtube/mix/resa-mix/thumbnail/hjalte.py"""
import glob, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter
W, H = 1280, 720
def bild(n):
    return Image.open(glob.glob(f'avsnitt/{n}-*/thumbnail/elevenlabs/miniatyr-utan-text.png')[0]).convert('RGB').resize((W, H), Image.LANCZOS)
def klipp(n, fron, grans=236, stopp=None):
    """Allt innanför den vita klistermärkeskanten, från fröpunkterna, plus kanten själv."""
    im = bild(n); a = np.asarray(im).astype(int)
    vit = ((a.min(2) > grans) & (a.max(2) - a.min(2) < 20)).astype(np.uint8)
    n_, lab, st, _ = cv2.connectedComponentsWithStats(vit, connectivity=8)
    for i in range(1, n_):
        if st[i, 4] < 150: vit[lab == i] = 0            # ögonglans och små prickar
    fri = (cv2.dilate(vit, np.ones((3, 3), np.uint8)) == 0).astype(np.uint8)
    if stopp: cv2.polylines(fri, [np.array(stopp)], False, 0, 3)   # där kanten är bruten
    _, lab = cv2.connectedComponents(fri, connectivity=4)
    m = np.isin(lab, [lab[y, x] for x, y in fron if lab[y, x]]).astype(np.uint8)
    nara = cv2.dilate(m, np.ones((15, 15), np.uint8))
    m = m | (nara & cv2.dilate(vit, np.ones((3, 3), np.uint8)))
    k, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ut = np.zeros_like(m); cv2.drawContours(ut, [c for c in k if cv2.contourArea(c) > 400], -1, 255, -1)
    ut = cv2.GaussianBlur(cv2.erode(ut, np.ones((3, 3), np.uint8)), (3, 3), 0)
    im = im.convert('RGBA'); im.putalpha(Image.fromarray(ut)); return im.crop(im.getbbox())
def lagg(duk, d, hojd, x, y):
    """x = mitten, y = överkanten."""
    d = d.resize((round(d.width * hojd / d.height), hojd), Image.LANCZOS); x -= d.width // 2
    sk = Image.new('RGBA', duk.size); sk.paste((40, 40, 60, 80), (x + 5, y + 7), d.getchannel('A'))
    duk.alpha_composite(sk.filter(ImageFilter.GaussianBlur(6))); lager = Image.new('RGBA', duk.size); lager.paste(d, (x, y), d); duk.alpha_composite(lager)

STOPP = [(692, 318), (652, 378), (634, 430), (636, 500), (668, 558), (700, 604), (770, 609), (850, 602), (886, 570)]   # papegojans kropp, utan gren och stjärt
X0, XM, YM = 440, 905, 360        # vänsterkanten (under strimman), där rutorna möts
def ruta(n, box, fron, hojd, x, y, **k):
    """Platsens egen himmel och mark (den tomma vänstra delen av hjältebilden) och djuret, beskuret av rutans kant. x, y = mitten och överkanten i rutan."""
    x0, y0, x1, y1 = box; b, h = x1 - x0, y1 - y0
    bak = bild(n).crop(((v := 85 if n == 108 else 0), 40, v + 380, 40 + 640)).resize((b, h), Image.LANCZOS).convert('RGBA')
    d = klipp(n, fron, **k)
    if n == 107:                                      # kanten är bruten längs bröstet: en egen jämn kant runt hela
        pad = Image.new('RGBA', (d.width + 20, d.height + 20)); pad.paste(d, (10, 10)); a = pad.getchannel('A').filter(ImageFilter.MinFilter(9))
        kant = Image.new('RGBA', pad.size); kant.paste('white', (0, 0), a.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(1))); kant.paste(pad, (0, 0), a.filter(ImageFilter.GaussianBlur(.7))); d = kant
    lagg(bak, d, hojd, x, y); return bak
def nallen(d):
    im = Image.open('produktion/youtube/mix/resa-mix/thumbnail/nallen-fonster.png').convert('RGBA'); cx, cy, r = NALLE
    im = im.crop((cx - r, cy - r, cx + r, cy + r)).resize((d * 4, d * 4), Image.LANCZOS)
    def cirkel(k, f):
        l = Image.new('RGBA', (d * 4, d * 4)); ImageDraw.Draw(l).ellipse((k, k, d * 4 - k, d * 4 - k), fill=f); return l
    ut = cirkel(0, 'white'); ut.alpha_composite(cirkel(24, '#EDA41E')); m = cirkel(24 + 44, 'white').getchannel('A'); ut.paste(im, (0, 0), m)
    return ut.resize((d, d), Image.LANCZOS)
NALLE = (800, 570, 415)
def main():
    duk = Image.new('RGBA', (W, H), 'white'); g = 5       # vit springa mellan platserna
    rutor = [
        (108, (X0, 0, XM - g, YM - g), [(720, 350), (735, 460), (720, 660), (545, 335), (915, 335)], 350, 282, 72, {}),
        (104, (XM + g, 0, W, YM - g), [(765, 450), (760, 650), (620, 400)], 400, 196, 30, {}),
        (107, (X0, YM + g, XM - g, H), [(780, 150), (700, 450), (850, 400), (620, 230), (645, 280), (710, 575), (810, 575)], 430, 205, 42, dict(grans=215, stopp=STOPP)),
        (106, (XM + g, YM + g, W, H), [(770, 330), (790, 620)], 430, 210, 42, {}),
    ]
    for n, box, fron, hojd, x, y, k in rutor: duk.paste(ruta(n, box, fron, hojd, x, y, **k), box[:2])
    n = nallen(196); lagg(duk, n, 196, XM, YM - 98)
    duk.convert('RGB').save('produktion/youtube/mix/resa-mix/thumbnail/miniatyr-utan-text.png')
if __name__ == '__main__': main()
