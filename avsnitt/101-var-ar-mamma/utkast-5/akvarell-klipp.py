"""Akvarellprovet (scenprov.rs, AKVARELL=1; Sanna 20/12, fyra bilder i ../referens/akvarell/): gör filmens bilder ur Sannas fyra.
Urklippen (trädet, ormbunken, busken, dalens lager) klipps ur vitt: alfa ur avståndet till vitt och färgen räknad tillbaka
från det vita papperet (c = (c − (1−a))/a), så att kanten inte blir vit. Varje kort får en vit kopia (-vit.png) till maskerna.
uv run --with pillow --with numpy akvarell-klipp.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = '../referens/akvarell/'

def utanfor(ljus):
    """det av en mask (True = ljust) som hänger ihop med bildens kant, som bild (255 = utanför)"""
    nv = Image.fromarray((ljus * 255).astype(np.uint8)).copy(); w, h = nv.size   # .copy(): annars fyller floodfill ingenting
    for x, y in [(x, y) for x in range(0, w, 25) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 25) for x in (0, w - 1)]:
        if nv.getpixel((x, y)) == 255: ImageDraw.floodfill(nv, (x, y), 128)
    return Image.fromarray(((np.asarray(nv) == 128) * 255).astype(np.uint8))

def klipp(im, bara_kant, t0=0.03, t1=0.10, blek=0.):
    c = np.asarray(im.convert('RGB'), float) / 255.
    d = np.sqrt(((1 - c) ** 2).sum(-1))
    a = np.clip((d - t0) / (t1 - t0), 0, 1)
    if bara_kant:   # bara det vita som hänger ihop med bildens kant (vattenfallet och ljusa berg står kvar)
        ute = np.asarray(utanfor(d < t1).filter(ImageFilter.MaxFilter(5))) > 127
        a = np.where(ute, a, 1.)
    if blek > 0:   # den bleka lavyren utanför tuschlinjen bort: allt ljusare än blek som hänger ihop med bildens kant
        a *= 1 - np.asarray(utanfor(d < blek).filter(ImageFilter.GaussianBlur(0.7)), float) / 255.
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a])

def spara(rgba, ut, vit=True):
    ys, xs = np.where(rgba[..., 3] > 0.05)
    rgba = rgba[ys.min():ys.max() + 1, max(xs.min() - 2, 0):xs.max() + 3]
    # färgen dras ut i det genomskinliga runt om (annars blöder papperets vita in i kanten när kortet skalas i 3D)
    a = rgba[..., 3]
    for _ in range(3):
        bl = lambda v: np.asarray(Image.fromarray((v * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), float) / 255.
        ab = bl(a); ut_f = np.dstack([bl(rgba[..., i] * a) for i in range(3)]) / np.maximum(ab, 1e-3)[..., None]
        k = np.clip((0.5 - a) / 0.4, 0, 1)[..., None] * (ab > 0.004)[..., None]
        rgba[..., :3] = rgba[..., :3] * (1 - k) + np.clip(ut_f, 0, 1) * k
    Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA').save(ut)
    if vit:
        v = rgba.copy(); v[..., :3] = 1.
        Image.fromarray((v * 255).astype(np.uint8), 'RGBA').save(ut.replace('.png', '-vit.png'))
    kant = (a > 0.05) & (a < 0.95)
    print(ut, rgba.shape[1], 'x', rgba.shape[0], '· kantpunkter nära vitt: %.1f %%' % (100 * (rgba[..., :3].min(-1)[kant] > 0.85).mean()))

spara(klipp(Image.open(R + '2-trad.jpg'), False, blek=0.28), 'modeller/akv-trad.png')
spara(klipp(Image.open(R + '1-ormbunke.jpg'), False, blek=0.2), 'modeller/akv-orm.png')

# ormbunksfältet och djungelkanten (Sanna 20/12, bild 7 och 8; de mörka väggarna i bild 5 och 6 används inte längre:
# "i cant get it to look nice", "keep all same size", "a nice ending so it looks intentianl", "connect better witht the gorund").
# Fältet är klippt av bildens kanter på tre sidor: det läggs sida vid sida med speglade kopior, ändarna utanför bild eller bakom
# en ensam ormbunke, och får samma marklinje i tusch med grästuvor som djungelkanten har, så att det står på marken.
from PIL import ImageDraw
def brus(n, fro, mjuk):
    """jämnt brus 0–1 längs en kant: slumptal, utjämnade"""
    r = np.random.default_rng(fro).random(n + 8 * mjuk)
    k = np.exp(-0.5 * (np.arange(-3 * mjuk, 3 * mjuk + 1) / mjuk) ** 2); r = np.convolve(r, k / k.sum(), 'same')[4 * mjuk:4 * mjuk + n]
    return (r - r.min()) / (r.max() - r.min())
def pa_vitt(fil):
    """bild 7 och 8 är redan genomskinliga (webp), med mörkgrått under det genomskinliga: lägg dem på vitt papper först"""
    im = Image.open(fil).convert('RGBA'); vitt = Image.new('RGBA', im.size, (255, 255, 255, 255)); vitt.alpha_composite(im)
    return vitt.convert('RGB')
def mark(f, x_slut, fro):
    """marklinje i tusch med grästuvor under fältet (samma höjd i båda kanterna, så att skarven mellan kopior inte syns)"""
    h, w = f.shape[:2]
    lin = Image.new('L', (w, h), 0); d = ImageDraw.Draw(lin); rng = np.random.default_rng(fro)
    y0 = lambda x: h - 9 + 3 * np.sin(x / 2000 * 2 * np.pi * 3)
    for x0, x1 in [(0, 520), (560, 1310), (1335, x_slut)]:
        if x0 < x_slut: d.line([(x, y0(x)) for x in range(x0, min(x1, x_slut) + 1, 8)], fill=255, width=4)
    for x in range(90, x_slut - 60, 230):
        x += int(rng.integers(-40, 40))
        for dx, hh in [(-9, 26), (0, 38), (10, 24)]:
            d.line([(x + dx * 0.4, y0(x)), (x + dx * 0.8, y0(x) - hh * 0.6), (x + dx * 1.5, y0(x) - hh)], fill=255, width=3)
    m = (np.asarray(lin, float) / 255.)[..., None]
    f[..., :3] = f[..., :3] * (1 - m) + np.array([30, 28, 18]) / 255. * m
    f[..., 3] = np.maximum(f[..., 3], m[..., 0])
    return f

# fältet (bild 7) och dess ände (bild 9, Sanna 20/12: "a nice ending so it looks intentianl"), klippta lika så att bladen
# får samma storlek: båda 1125 px höga, samma 100 rader bort upptill; spara() beskär bara i sidled och nertill här
for fil, ut, slut in [('7-ormbunksfalt-ljust.webp', 'modeller/akv-ormfalt.png', 2000), ('9-ormbunksfalt-slut.webp', 'modeller/akv-ormfalt-slut.png', 1935)]:
    f = klipp(pa_vitt(R + fil), False, blek=0.2)[100:]
    # där fältet är tätt (nertill) blir de ljusa lavyrerna täckande, annars skiner det som står bakom igenom de bleka bladen;
    # de fria bladspetsarna upptill rörs inte
    bl = np.asarray(Image.fromarray((f[..., 3] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14)), float) / 255.
    f[..., 3] = np.maximum(f[..., 3], np.clip((bl - 0.55) / 0.25, 0, 1) * 0.92)
    f = mark(f, slut, 5)
    f[0, :, 3] = np.maximum(f[0, :, 3], 0.06)   # en osynlig rad överst, så att beskärningen inte tar olika mycket i de två bilderna
    spara(f, ut)
spara(klipp(pa_vitt(R + '8-djungelkant.webp'), False, blek=0.12)[80:1032, :1330], 'modeller/akv-djungel.png')

lager = klipp(Image.open(R + '4-dalen-lager-berg-buskar.jpg'), True)
Image.fromarray((lager[200:700] * 255).astype(np.uint8), 'RGBA').save('media/akv-lager.png')   # rad 200–700, marklinjen på rad 648
# busken: den mörka busken och den ljusa bakom (x 310–952) ur lagret; den vänstra busken framför tas bort längs sin kontur
b = lager[400:650, 306:956].copy()
m = Image.new('L', (b.shape[1], b.shape[0]), 255)
ImageDraw.Draw(m).polygon([(x - 306, y - 400) for x, y in [(300, 498), (314, 513), (332, 524), (356, 562), (386, 589), (408, 605), (430, 622), (436, 660), (300, 660)]], fill=0)
# och allt till höger om den ljusa buskens kontur (ängsfläcken och dammen)
ImageDraw.Draw(m).polygon([(x - 306, y - 400) for x, y in [(759, 395), (759, 499), (787, 522), (809, 528), (830, 552), (864, 569), (895, 577), (921, 598), (948, 618), (953, 660), (970, 660), (970, 395)]], fill=0)
b[..., 3] *= np.asarray(m.filter(ImageFilter.GaussianBlur(1.2)), float) / 255.
# bergen och ängsfläcken bakom buskarna bort: allt ovanför buskarnas kontur som inte är grönt
rgb = b[..., :3]; gron = (rgb[..., 1] > rgb[..., 2] + 0.06) & (rgb[..., 1] >= rgb[..., 0] - 0.02) | (rgb.sum(-1) < 1.2)
gm = Image.fromarray((gron * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).copy()
ImageDraw.floodfill(gm, (300, 200), 128)   # den sammanhängande busken
b[..., 3] *= np.asarray(Image.fromarray(((np.asarray(gm) == 128) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8)), float) / 255.
spara(b, 'modeller/akv-buske.png')

d3 = Image.open(R + '3-dalen-hel.jpg').convert('RGB')
d3.save('media/akv-dalen-a.jpg', quality=93)
# himlen: de översta 250 raderna, tonade mot en jämn ton upptill och nedtill (samma toner som fälten runt om i scenprov.rs)
h = np.asarray(d3.crop((0, 0, 2000, 250)), float)
for rader, ton, vand in [(40, (254, 232, 208), False), (90, (254, 237, 217), True)]:
    for i in range(rader):
        y = 249 - i if vand else i
        k = 1 - i / rader
        h[y] = h[y] * (1 - k) + np.array(ton) * k
Image.fromarray(h.astype(np.uint8)).save('media/akv-himmel.jpg', quality=93)
# B och F: en ren, mjuk grön lavyr (en bit av ängen utan tuschstreck, uppförstorad)
d3.crop((800, 760, 1280, 1030)).resize((1920, 1080), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3)).save('media/akv-vask.jpg', quality=92)
# ängen: nedre delen av dalen, tonad mot sin egen medelton nedtill (fältet under i scenprov.rs har samma ton)
a = np.asarray(d3.crop((0, 750, 2000, 1116)), float); ton = a[-120:].reshape(-1, 3).mean(0)
for i in range(90): a[-1 - i] = a[-1 - i] * (i / 90) + ton * (1 - i / 90)
Image.fromarray(a.astype(np.uint8)).save('media/akv-ang.jpg', quality=93)
print('ang nedtill', '#%02X%02X%02X' % tuple(int(v) for v in ton))
for n, r in [('himmel upptill', (0, 0, 2000, 4)), ('himmel nedtill', (0, 246, 2000, 250)), ('ang upptill', (0, 750, 2000, 760)), ('damm', (880, 640, 1000, 655))]:
    print(n, '#%02X%02X%02X' % tuple(int(v) for v in np.asarray(d3.crop(r), float).reshape(-1, 3).mean(0)))

# kullen (Sanna 20/12, bild 11 ur Flow: ormbunkarna "not working", "maybe just a hill"): en låg kulle med marklinje i tusch,
# båda ändarna sluttar ner till marken; klipps från vitt som träd och ormbunke
spara(klipp(Image.open(R + '11-kulle.jpg'), False, blek=0.15), 'modeller/akv-kulle.png')
# två kullar bakom (bild 12 ur Flow), svalare och ljusare, till lagret längre bort
spara(klipp(Image.open(R + '12-kullar-bak.jpg'), False, blek=0.15), 'modeller/akv-kullar.png')
