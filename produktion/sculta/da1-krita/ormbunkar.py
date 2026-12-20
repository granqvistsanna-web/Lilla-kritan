# DA-1 101 utkast 4 (20/12): höga ormbunkstuvor som platta kort i 3D-ängen (bakom dinorna, inte i förgrunden).
# Några breda blad ur en smal rot som utkast 3:s tuvor (varld.js tuva), teal ur riktningen "Dis och motljus", mörkare vid roten,
# ljusare toppar, en mjuk mörk kant och kritkornet. 4 varianter, 800 × 1000, roten mitt nere.
import numpy as np, math
from PIL import Image, ImageDraw, ImageFilter
FARGER = ['#62B394', '#72BE9E', '#56A88A', '#84C7A8']
KANT = (70, 140, 116)
korn = np.asarray(Image.open('kritkorn.png').convert('L')).astype(float) / 255
def hexrgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
W, H, SS = 800, 1000, 2
for v in range(4):
    rng = np.random.default_rng(200 + v)
    n = 5 + v % 2
    blad = []
    for i in range(n):
        u = (i + 0.5) / n * 2 - 1 + (rng.random() - 0.5) / n
        h = (H - 60) * (1 - 0.3 * abs(u) - 0.12 * rng.random())
        blad.append(dict(b=W / 2 + u * W * 0.08, a=u * 0.34, h=h, bo=u * 0.3 + (rng.random() - 0.5) * 0.1, dr=0.08 if rng.random() < 0.4 else 0.01,
                         w=W * (0.15 + rng.random() * 0.05), f=FARGER[int(rng.random() * 4)]))
    blad.sort(key=lambda s: -s['h'])
    form = Image.new('L', (W * SS, H * SS), 0); farg = Image.new('RGB', (W * SS, H * SS), (0, 0, 0))
    df, dfa = ImageDraw.Draw(form), ImageDraw.Draw(farg)
    for st in blad:
        bas = H - 20
        P = lambda t: (st['b'] + math.sin(st['a']) * st['h'] * t + st['bo'] * st['h'] * 0.45 * t * t, bas - st['h'] * t + st['dr'] * st['h'] * t ** 3)
        V, Hh = [], []
        for k in range(41):
            t = k / 40; (px, py), (qx, qy), (rx, ry) = P(t), P(min(1, t + .02)), P(max(0, t - .02))
            an = math.atan2(qy - ry, qx - rx) + math.pi / 2
            w = st['w'] * (0.5 + 0.5 * math.sin(math.pi * min(1, 0.1 + t * 0.9))) * math.sqrt(max(0, 1 - t ** 5)) * (1 - 0.25 * t) / 2
            Hh.append((px + math.cos(an) * w, py + math.sin(an) * w)); V.append((px - math.cos(an) * w, py - math.sin(an) * w))
        poly = [(x * SS, y * SS) for x, y in V + Hh[::-1]]
        # kanten först (lite bredare), sedan bladet
        dfa.polygon(poly, fill=KANT, outline=KANT, width=7 * SS); df.polygon(poly, fill=255, outline=255, width=7 * SS)
        c = np.array(hexrgb(st['f']))
        # bladet: mörkare vid roten, ljusare upptill (ett enkelt band), mittnerven ljusare
        lager = Image.new('RGB', farg.size, tuple(c)); mask = Image.new('L', farg.size, 0); ImageDraw.Draw(mask).polygon(poly, fill=255)
        y0, y1 = (bas - st['h']) * SS, bas * SS
        g = np.clip((np.arange(H * SS)[:, None] - y0) / max(1, y1 - y0), 0, 1)
        ton = (1.12 - 0.32 * g ** 1.4)
        arr = np.clip(np.asarray(lager).astype(float) * ton[:, :, None] * np.ones((1, W * SS, 1)), 0, 255).astype(np.uint8)
        farg.paste(Image.fromarray(arr), (0, 0), mask)
        nerv = [(x * SS, y * SS) for x, y in (P(k / 30) for k in range(2, 27))]
        ImageDraw.Draw(farg).line(nerv, fill=tuple(int(min(255, x * 1.18)) for x in c), width=4 * SS)
    farg = farg.resize((W, H), Image.LANCZOS); form = form.resize((W, H), Image.LANCZOS)
    a = np.asarray(farg).astype(float) * korn[:H, :W, None]
    rgba = np.dstack([np.clip(a, 0, 255).astype(np.uint8), np.asarray(form)])
    Image.fromarray(rgba, 'RGBA').save(f'ormbunke-{v + 1}.png')
print('klart')
