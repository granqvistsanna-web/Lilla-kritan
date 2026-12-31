#!/usr/bin/env python3
"""138: lägger Australiens lager och dockorna i media-d/ som australien-*.png och *.jpg, och skriver src/australien_matt.rs och src/australien-rutor.json (python3 klipp-australien.py, efter ../media-b.sh d, 138:s lager/klipp.py och dockor/bygg.py).
Samma verktyg som klipp-polen.py. Kiosken, fikans saker och de små kopiorna läggs till när de delarna byggs."""
import importlib.util, json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; A = H.parents[2] / 'avsnitt/138-bussen-till-australien'; sp = importlib.util.spec_from_file_location('P', H / 'klipp-polen.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
M = P.M = H / 'media-d'; P.SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('australien')}
LAGER = (('eukalyptus-1', 900), ('eukalyptus-2', 760), ('eukalyptus-fjarran', 400), ('buske', 230), ('gras-remsa', 100), ('stam', 1470), ('stam-lang', 1500), ('gren', 560), ('blad', 200), ('strand-start', 220), ('strand', 220), ('back', 300), ('vass', 523),
         ('stenar', 260), ('gras-hogt', 743), ('gras-gul-remsa', 130), ('torr-buske', 260), ('roda-stenar', 170), ('sjo-remsa', 150), ('saltstrand', 200))
def utan_glipor(im):
    """grässtråna: de små ljusa, färglösa flisorna mellan stråna får färgen från strået bredvid"""
    a = np.asarray(im).copy(); f = a[..., :3].astype(int); flisa = (f.max(2) - f.min(2) < 62) & (f.max(2) > 175) & (a[..., 3] > 0); flisa = nd.binary_dilation(flisa, iterations=2) & (a[..., 3] > 0)
    i = nd.distance_transform_edt(flisa | (a[..., 3] < 200), return_distances=False, return_indices=True); a[..., :3] = np.where(flisa[..., None], a[..., :3][i[0], i[1]], a[..., :3]); return Image.fromarray(a)
def ihop(a, b, ner=False): ut = Image.new('RGBA', (a.width, a.height + b.height) if ner else (a.width + b.width, a.height)); ut.paste(a, (0, 0)); ut.paste(b, (0, a.height) if ner else (a.width, 0)); return ut
def oppna(n):
    o = lambda f: Image.open(A / f'lager/{f}.png').convert('RGBA')
    if n == 'stam-lang': s = o('stam'); s = s.crop((0, 8, s.width, s.height - 8)); return ihop(s, s.transpose(Image.FLIP_TOP_BOTTOM), True)          # två varv, för den smala, höga stammen koalan sitter i
    if n == 'strand-start': s = o('strand'); return s.crop((0, 0, s.width // 2, s.height))          # den runda början, sedan `strand` varv efter varv
    if n in ('strand', 'back'): s = o(n); a, b, y0, y1 = (s.width // 2, round(s.width * .9), 0, s.height) if n == 'strand' else (20, s.width - 20, 8, s.height - 12); s = s.crop((a, y0, b, y1)); return ihop(s, s.transpose(Image.FLIP_LEFT_RIGHT))
    if n in ('sjo-remsa', 'saltstrand'): s = o(n); k = .07 if n == 'sjo-remsa' else .15; s = s.crop((round(s.width * k), 24 if n == 'sjo-remsa' else 0, round(s.width * (1 - k)), s.height - 12)); return ihop(s, s.transpose(Image.FLIP_LEFT_RIGHT))
    return utan_glipor(o(n)) if n in ('gras-hogt', 'vass', 'gras-gul-remsa') else o(n)
def main():
    [f.unlink() for f in M.glob('australien*')]; bild = {}
    for n, h in LAGER: im = P.spara(oppna(n), h, f'australien-{n}.png'); bild[n.replace('-', '_').upper()] = (f'australien-{n}.png', im.width / im.height)
    for n in ('skog', 'rod'): Image.open(A / f'lager/{n}.jpg').resize(P.eget(2020, 1137), Image.LANCZOS).save(M / f'australien-{n}.jpg', quality=93)
    rutor, punkter = {}, {}
    for djur in ('koala', 'nabbdjur', 'kanguru'):          # delens ruta i riggens px (1024)
        D = A / 'dockor' / djur; rutor[djur] = {}; punkter[djur] = json.loads((D / 'punkter.json').read_text()); L = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L + [f'kant-{q}' for q in L]: im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; P.spara(im.crop((x0, y0, x1, y1)), None, f'australien-{djur}-{d}.png')
    (H / 'src/australien-rutor.json').write_text(json.dumps(rutor) + '\n')
    rader = ['//! Måtten på Australiens bilder (138), skrivna av ../klipp-australien.py: ändra inte för hand.', 'use crate::paris_matt::Bild;'] + [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in bild.items()] + [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in punkter.items() for n, v in q.items()]
    (H / 'src/australien_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(bild), 'lager', round(sum(np.prod(Image.open(f).size) * 4 for f in M.glob('australien*')) / 1e6), 'MB nytt,', round(sum(np.prod(Image.open(f).size) * 4 for f in M.iterdir() if f.suffix in ('.png', '.jpg')) / 1e6), 'MB i hela programmet')
if __name__ == '__main__': main()
