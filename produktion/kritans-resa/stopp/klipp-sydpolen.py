#!/usr/bin/env python3
"""119: lägger Sydpolens lager, dockorna och fikans saker i media-c/ som sydpolen-*.png och *.jpg, och skriver src/sydpolen_matt.rs och src/sydpolen-rutor.json (python3 klipp-sydpolen.py, efter 119:s lager/klipp.py, lager/mark.py och rigg.py).
Som klipp-polen.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten). Dockornas tunna vita kant är redan inbakad av rigg.py."""
import json, shutil
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/119-bussen-till-sydpolen'; L = A / 'lager'; M = H / 'media-c'; F = H.parent / 'nalle-flow/fika/data'
MAPPAR = [M, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('sydpolen')}; BILD = {}
def eget(w, h): q = next((w + a, h + b) for a, b in sorted(((a, b) for a in range(14) for b in range(14)), key=sum) if (w + a, h + b) not in SEDDA); SEDDA.add(q); return q
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = eget(*im.size); im = im if q == im.size else im.resize(q, Image.LANCZOS); im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'sydpolen-{namn}.png'); BILD[const] = (f'sydpolen-{namn}.png', im.width / im.height)
# (lagret, höjden i px, konstanten, höjden på en liten kopia)
# -mark: isen med blå skugga och snödriva vid foten och luft runt om (119:s lager/mark.py, Sanna 30/12). stall() och bild() räknar bort luften (paris::mark),
# så höjderna här är 1,12 × isens
LAGER = (('block-1-mark', 0, 'BLOCK_1', 112), ('block-2-mark', 0, 'BLOCK_2', 101), ('istappar', 470, 'ISTAPPAR', 0), ('driva-hog', 0, 'DRIVA_HOG', 0), ('driva-lag-mark', 0, 'DRIVA_LAG', 101), ('hog-mark', 0, 'HOG', 78),
         ('hav-djup', 560, 'HAV', 0), ('vik-is', 290, 'VIK', 110), ('iskant-mark', 269, 'ISKANT', 112),
         # fikapausens saker i landskapet (Sanna 30/12): huset på ben långt bort, den röda båten i vattnet och stolpen dit bussen kommer. _REN: utan mark, till den gula konturen i återblicken
         ('hus-mark', 560, 'HUS', 220), ('hus', 500, 'HUS_REN', 0), ('bat', 420, 'BAT', 0), ('stolpe-mark', 1100, 'STOLPE', 300), ('stolpe', 700, 'STOLPE_REN', 0))
DJUR = (('albatross', 'albatross', .36), ('sjoelefant', 'sjoelefant', .5), ('spackhuggare', 'spackhuggare', .5), ('pingvin-docka', 'pingvin', .4))
NOSAR = 41          # sjöelefantens huvud med nosen svängd −20 … 20 px (riggens px)
def nosen(im, nos, ruta):
    """som Docka.rita i 119:s rigg.py: nosens nedre del svänger nos px i sidled, fast upptill och mot kinden"""
    x0, y0, x1, y1 = ruta; a = np.asarray(im).astype(float); r = np.s_[y0:y1 + 40, x0 - 30:x1]; yy, xx = np.mgrid[r]
    w = np.clip((yy - y0) / (y1 - y0), 0, 1) ** 1.5 * np.clip((x1 - xx) / 45, 0, 1); a[..., :3] *= a[..., 3:] / 255; c = a.copy()
    for q in range(4): c[..., q][r] = nd.map_coordinates(a[..., q], [yy, xx - nos * w], order=1)
    c[..., :3] /= np.maximum(c[..., 3:] / 255, 1e-3); return Image.fromarray(c.clip(0, 255).astype('uint8'))
def main():
    [f.unlink() for f in M.glob('sydpolen*') if not f.is_symlink()]
    for n, h, c, liten in LAGER:
        im = Image.open(L / f'syd-{n}.png').convert('RGBA'); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    # bakgrunden 42 px ner: fönstret visar bilden 38 px högre än den godkända platsbilden (lager-prov.jpg)
    a = np.asarray(Image.open(L / 'syd.jpg').convert('RGB')); a = np.vstack([np.repeat(a[:1], 42, 0), a[:-42]]); Image.fromarray(a).resize(eget(2020, 1137), Image.LANCZOS).save(M / 'sydpolen.jpg', quality=93)
    rutor = {}
    for mapp, djur, sl in DJUR:
        D = R / 'assets/rekvisita' / mapp; rigg = json.loads((D / f'{djur}-rigg.json').read_text()); rutor[djur] = {}
        for d in rigg['lager']:
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); hel = im
            if d == 'huvud' and 'nos' in rigg: x0 -= 24
            rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'sydpolen-{namn}-{d}.png')
            if d == 'huvud' and 'nos' in rigg:
                for i in range(NOSAR): spara(nosen(hel, i - NOSAR // 2, rigg['nos']).crop((x0, y0, x1, y1)), None, f'sydpolen-{djur}-nos-{i:02d}.png')
    (H / 'src/sydpolen-rutor.json').write_text(json.dumps(rutor) + '\n'); wh = {}
    for n, c in (('hus', 'HUS'), ('bat', 'BAT'), ('stolpe', 'STOLPE')):
        im = Image.open(A / f'fika/form-{n}.png').convert('RGBA'); wh[f'{c}_WH'] = im.size; spara(im, None, f'sydpolen-{n}-fika.png'); shutil.copy(A / f'fika/form-{n}-kontur.json', F / f'form-sydpolen-{n}-kontur.json')
    rader = ['//! Måtten på Sydpolens bilder (119), skrivna av ../klipp-sydpolen.py: ändra inte för hand.', 'use crate::paris_matt::Bild;'] + [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = {[float(q) for q in v]};' for c, v in wh.items()]
    (H / 'src/sydpolen_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(BILD), 'bilder', round(sum(np.prod(Image.open(f).size) * 4 for f in M.glob('sydpolen*')) / 1e6), 'MB i programmet')
if __name__ == '__main__': main()
