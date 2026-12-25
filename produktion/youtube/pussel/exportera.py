"""Export till Rust-motorn (fframes/): pusselmotorn körs som vanligt, men rutorna spelas in som ritkommandon i stället för att målas.
Snitten, tiderna, rörelserna och ljudlistan finns därför bara i pussel-prov.py/pusseldata.py/liv_extra.py, och Rust (fframes/src/main.rs)
lägger bara ihop bilderna och mixar ljudet. Körs av `pussel-prov.py <film> --rust`.

Skriver fframes/export/<film>/: film.json, <hash>.png (varje bild en gång), badd.wav och länkar till ljudfilerna.
film.json: rutor = per bildruta {d: [...], vrid, zoom, glid}, med d i ritordning:
  [bild, mitt-x, mitt-y, bredd, höjd, grader moturs]  eller  [x, y, radie, färg]  eller  ["x,y x,y …", färg] (gnistorna)
vrid = brickans vaggning (grader moturs runt mitt), zoom = lucka 10/13:s andning, glid = [förra rutan, px åt vänster] vid skarven mellan två pussel."""
import os, json, math, shutil, hashlib, subprocess
from PIL import Image, ImageDraw


class Ram:
    """Står i stället för bildrutan i rendera(): minns vad som ritas."""
    def __init__(self, film): self.film, self.d, self.vrid, self.zoom = film, [], 0, 1
    width = height = 0                                       # bara till crop, som inte behövs här
    def rita(self, im, mx, my, w, h, vrid=0):
        self.d.append([self.film.bild(im, w / im.width), *(round(v, 3) for v in (mx, my, w, h, vrid))])
    def alpha_composite(self, im, dest=(0, 0)): self.rita(im, dest[0] + im.width / 2, dest[1] + im.height / 2, im.width, im.height)
    def rotate(self, vrid, *_, **__): self.vrid = round(vrid, 5); return self
    def resize(self, wh, *_): self.zoom = wh[0] / self.film.W; return self
    def crop(self, _): return self
    def convert(self, _): return self
    def save(self, _): self.film.rutor.append({'d': self.d, **({'vrid': self.vrid} if self.vrid else {}), **({'zoom': self.zoom} if self.zoom != 1 else {})})


class Penna:
    """ImageDraw på en Ram (gnistorna). PIL målar över utan att blanda, så alfat i färgen syns aldrig i Pythonfilmen: gnistorna är täckande där och här."""
    def __init__(self, ram): self.ram = ram
    def ellipse(self, b, fill): self.ram.d.append([*(round(v, 2) for v in ((b[0] + b[2] + 1) / 2, (b[1] + b[3] + 1) / 2, (b[2] - b[0] + 1) / 2)), '#%02x%02x%02x' % fill[:3]])
    def polygon(self, pts, fill): self.ram.d.append([' '.join(f'{x + .5:.2f},{y + .5:.2f}' for x, y in pts), '#%02x%02x%02x' % fill[:3]])


class Film:
    def __init__(self, W): self.W, self.rutor, self.bilder, self.sedda = W, [], {}, {}
    def bild(self, im, skala):
        """Bildens namn. Samma innehåll = samma fil; största skalan den ritas i avgör upplösningen."""
        if id(im) not in self.sedda: self.sedda[id(im)] = (im, hashlib.md5(repr(im.size).encode() + im.tobytes()).hexdigest()[:12])     # im hålls kvar, så id:t är unikt
        namn = self.sedda[id(im)][1]
        self.bilder[namn] = (im, max(skala, self.bilder.get(namn, (0, 1))[1]))
        return namn


class Ombyt:
    """En modul med en funktion utbytt, resten som vanligt."""
    def __init__(self, modul, **byt): self.modul = modul; self.__dict__.update(byt)
    def __getattr__(self, n): return getattr(self.modul, n)


def kanaler(fil): return int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels', '-of', 'csv=p=0', fil], capture_output=True, text=True, check=True).stdout)


def exportera(g, namn, val, filnamn):
    """g = pussel-prov.py:s globaler, färdigt inställda av __main__. Ger exportmappen."""
    W, H, FPS, REPO = g['W'], g['H'], g['FPS'], g['REPO']
    film = Film(W)
    def lagg(ram, im, x, y, skala=1.0, vrid=0.0):
        if skala == 1 and not vrid: ram.alpha_composite(im, (round(x - im.width / 2), round(y - im.height / 2)))    # still: på hela pixlar, som i Python
        else: ram.rita(im, x, y, im.width * skala, im.height * skala, vrid)                                          # i rörelse: på delar av pixlar, mjukare
    def lagg2(ram, im, x, y, sx=1.0, sy=1.0, vrid=0.0, botten=False):
        w, h, v = im.width * sx, im.height * sy, math.radians(vrid)
        ram.rita(im, x, y - (abs(w * math.sin(v)) + abs(h * math.cos(v))) / 2 if botten else y, w, h, vrid)          # PIL ställer den vridna bildens ruta på y
    texter = {}
    def textrad(ram, text):
        if text not in texter: texter[text] = Image.new('RGBA', (W, H), (255, 255, 255, 0)); rita_text(texter[text], text)
        ram.alpha_composite(texter[text])
    rita_text = g['textrad']
    g.update(lagg=lagg, lagg2=lagg2, textrad=textrad,
             Image=Ombyt(Image, new=lambda typ, stl, farg=0: Ram(film) if (typ, stl, farg) == ('RGBA', (W, H), g['PAPPER'] + (255,)) else Image.new(typ, stl, farg)),
             ImageDraw=Ombyt(ImageDraw, Draw=lambda im: Penna(im) if isinstance(im, Ram) else ImageDraw.Draw(im)))

    ljud, f0, tagn = [], 0, g['Tagningar']()
    for k, p in enumerate(val):
        fb = f0; film.sedda.clear()
        f0 += g['rendera'](p, '', f0, ljud, tagn, k == 0, k == len(val) - 1)
        if k:                                                # brickan glider vidare: samma 1,3 s och swoosh som i pussel-prov.py __main__
            n = int(1.3 * FPS)
            for s in range(min(n, f0 - fb)): film.rutor[fb + s]['glid'] = [fb - 1, round(W * g['easeio']((s + 1) / n), 3)]
    for fb in [i for i, r in enumerate(film.rutor) if 'glid' in r and r['glid'][0] == i - 1]: ljud.append((g['E'] + f'swoosh/swoosh-{len(ljud) % 4 + 1}.m4a', fb / FPS, 0.2))
    assert len(film.rutor) == f0, (len(film.rutor), f0)
    total = f0 / FPS

    ut = os.path.join(g['UT'], 'fframes', 'export', filnamn); shutil.rmtree(ut, ignore_errors=True); os.makedirs(ut)
    for n, (im, skala) in film.bilder.items():               # närbilden (1,35) sparas i den storleken med samma BICUBIC, så att den inte blir mjukare än i Python
        if skala > 1.1: im = im.resize((round(im.width * skala), round(im.height * skala)), Image.BICUBIC)
        im.save(os.path.join(ut, n + '.png'), compress_level=1)
    musik, mvol = g['MUSIK'].get(namn, g['MUSIK']['pussel-vanliga'])
    g['musikbadd'](os.path.join(REPO, musik), total, os.path.join(ut, 'badd.wav'))
    spar = [] if namn in g['RESA'] else [dict(fil='badd.wav', t=0, slut=total, vol=mvol, ut=1.5)]
    kan = {}
    for fil, t, vol in ljud:
        full = os.path.join(REPO, fil); lank = os.path.relpath(full, REPO).replace('/', '_')
        if full not in kan: kan[full] = kanaler(full); os.symlink(full, os.path.join(ut, lank))
        t = int(t * 1000) / 1000                             # adelay räknar i hela ms
        L = g['MAXLANGD'].get(os.path.basename(os.path.dirname(fil)))
        spar.append(dict(fil=lank, t=t, slut=t + L if L else None, vol=vol * (math.sqrt(0.5) if kan[full] == 1 else 1), ut=0.4 if L else 0))   # ffmpeg sprider mono med −3 dB i var kanal
    json.dump(dict(w=W, h=H, papper='#%02x%02x%02x' % g['PAPPER'], mitt=g['MITT'], rutor=film.rutor, ljud=spar), open(os.path.join(ut, 'film.json'), 'w'))
    print(f'{ut}: {f0} rutor, {total:.1f} s, {len(film.bilder)} bilder, {len(spar)} ljud')
    return ut


def rendera_i_rust(g, namn, val, filnamn):
    ut = exportera(g, namn, val, filnamn)
    film = os.path.join(g['UT'], filnamn + '-rust.mp4')
    if os.path.exists(film): os.remove(film)
    rust, prog = os.path.join(g['UT'], 'fframes'), os.path.join(g['REPO'], 'target-rust/release/pusslet')
    kalla = max(os.path.getmtime(os.path.join(rust, x)) for x in ('src/main.rs', 'Cargo.toml', 'build.rs'))
    if not os.path.exists(prog) or os.path.getmtime(prog) < kalla:      # annars väntar cargo på andra sessioners byggen (samma target-rust)
        subprocess.run(['cargo', 'build', '--release'], cwd=rust, check=True)
    subprocess.run([prog, 'render', '-o', film], env={**os.environ, 'PUSSEL': ut}, check=True)
    print(film)
