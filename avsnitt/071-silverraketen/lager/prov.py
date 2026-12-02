"""Stillbildsprov för 071: raketen med katten flyger snett uppåt genom kobolt, rosa och rymd.
Fönstret har en färgad insida bakom katten. python3 prov.py"""
import random, math
from collections import deque
from PIL import Image, ImageDraw, ImageFilter
R = 'assets/'
def flood(im, seeds, thr=232):
    W, H = im.size; px = im.load(); m = Image.new('L', im.size, 0); mp = m.load()
    seen = bytearray(W * H); q = deque(seeds)
    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= W or y >= H or seen[y * W + x]: continue
        seen[y * W + x] = 1
        if min(px[x, y]) < thr: continue
        mp[x, y] = 255; q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
    return m.filter(ImageFilter.MaxFilter(3))
def cut(im, extra=()):
    W, H = im.size
    a = Image.eval(flood(im, [(0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1)] + list(extra)), lambda v: 255 - v)
    o = im.convert('RGBA'); o.putalpha(a); return o.crop(a.getbbox())

# raketen med katten i ett eget lager
r = Image.open(R + 'rekvisita/silverraketen/original/raket-b-sanna.jpg').convert('RGB'); W, H = r.size; px = r.load(); cx = W // 2
y0 = next(y for y in range(int(H * .3), int(H * .6)) if min(px[cx, y]) > 240); y1 = y0
while min(px[cx, y1]) > 240: y1 += 1
rk = cut(r, [(cx, y0)])
box = Image.eval(flood(r, [(0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1), (cx, y0)]), lambda v: 255 - v).getbbox()
wx, wy, wd = cx - box[0], (y0 + y1) / 2 - box[1], y1 - y0
lag = Image.new('RGBA', (rk.width + 200, rk.height + 200), (0, 0, 0, 0)); ox = oy = 100
g = ImageDraw.Draw(lag); ir = wd * 0.56
g.ellipse([ox + wx - ir, oy + wy - ir, ox + wx + ir, oy + wy + ir], fill=(255, 210, 63, 255))   # solgul insida
cat = cut(Image.open(R + 'karaktarer/katten-kaj/premium/original/kaj-djup.jpg').convert('RGB'))
cs = wd * 1.35 / cat.width * 0.78; c2 = cat.resize((int(cat.width * cs), int(cat.height * cs)), Image.LANCZOS)
lag.paste(c2, (int(ox + wx + c2.width * .07 - c2.width / 2), int(oy + wy + c2.height * .30 - c2.height / 2)), c2)
lag.paste(rk, (ox, oy), rk)
raket = lag.rotate(-18, resample=Image.BICUBIC, expand=True)

ark = Image.open(R + 'bakgrunder/stjarnhimlen-saker/original/mane-stjarnor-ark.jpg').convert('RGB'); aw, ah = ark.size
mane = cut(ark.crop((0, 0, int(aw * .5), int(ah * .56))))
stj = [cut(ark.crop(b)) for b in [(int(aw * .5), int(ah * .03), aw, int(ah * .5)), (0, int(ah * .56), int(aw * .5), ah), (int(aw * .5), int(ah * .56), aw, ah)]]

def bild(sort):
    c = Image.open(R + f'bakgrunder/stjarnhimlen/kod-{sort}.jpg').convert('RGB').resize((1920, 1072), Image.LANCZOS)
    def put(img, x, y, s):
        im = img.resize((int(img.width * s), int(img.height * s)), Image.LANCZOS); c.paste(im, (int(x - im.width / 2), int(y - im.height / 2)), im)
    d = ImageDraw.Draw(c); rnd = random.Random(sort)
    # rökpuffar snett bakom raketen
    for i, (x, y, s) in enumerate([(785, 805, 44), (735, 860, 34), (695, 905, 25)]):
        d.ellipse([x - s, y - s, x + s, y + s], fill=(250, 243, 224))
    if sort == 'rymd':
        put(mane, 1560, 260, 360 / mane.width)
        for st, (x, y, sz) in zip(stj, [(1150, 170, 100), (330, 300, 80), (1640, 720, 64)]): put(st, x, y, sz / st.width)
    if sort == 'rosa':
        for st, (x, y, sz) in zip(stj, [(1500, 170, 120), (380, 160, 90), (1150, 90, 60)]): put(st, x, y, sz / st.width)
        for i in range(60):   # glitterregnet
            x, y, s = rnd.uniform(500, 1400), rnd.uniform(60, 900), rnd.choice([4, 5, 7, 10, 14])
            col = rnd.choice([(255, 255, 255), (232, 236, 242), (205, 212, 222)])
            if s >= 10: d.polygon([(x, y - s), (x + s * .25, y - s * .25), (x + s, y), (x + s * .25, y + s * .25), (x, y + s), (x - s * .25, y + s * .25), (x - s, y), (x - s * .25, y - s * .25)], fill=col)
            else: d.ellipse([x - s / 2, y - s / 2, x + s / 2, y + s / 2], fill=col)
    put(raket, 900, 560, 700 / raket.height)
    return c
ut = 'avsnitt/071-silverraketen/prov/'
import os; os.makedirs(ut, exist_ok=True)
bilder = [bild(s) for s in ('kobolt', 'rosa', 'rymd')]
for s, b in zip(('kobolt', 'rosa', 'rymd'), bilder): b.save(ut + f'prov-{s}.jpg', quality=90)
blad = Image.new('RGB', (1920, 1072 * 3 // 2 + 0), 'white')
small = [b.resize((960, 536)) for b in bilder]
blad = Image.new('RGB', (1920, 1072), 'white')
for i, sm in enumerate(small): blad.paste(sm, ((i % 2) * 960, (i // 2) * 536))
nar = bilder[1].crop((640, 390, 1120, 658)).resize((960, 536), Image.LANCZOS); blad.paste(nar, (960, 536))
blad.save(ut + 'prov-alla.jpg', quality=88)
