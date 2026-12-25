#!/usr/bin/env python3
"""Skisser till fikapausen: kritan ritar snäckan, sjögräset och korallen. python3 fika/skiss.py  (från avsnittsmappen)
Nallen och fönstret ur flodens film (samma nalle i alla resor), linjen och kritan ur verktyg/kritan-ritar.js. Bara stillbilder."""
import json, pathlib, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = pathlib.Path(__file__).resolve().parent; R = H.parents[2]; sys.path.insert(0, str(H.parent)); import prov as P
UT = H / 'underlag'; UT.mkdir(exist_ok=True)
FILM = R / 'produktion/kritans-resa/nalle-flow/film/flod-fika-floden.mp4'
# 1. nallen och fönstret: flodens blå rullgardin och vassen bort
for namn, t in (('tittar', 38.6), ('glad', 49)):
    p = UT / f'nalle-{namn}.png'
    if p.exists(): continue
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', FILM, '-frames:v', '1', p], check=True)
    a = np.asarray(Image.open(p).convert('RGB')).astype(int); bla = (a[..., 2] - a[..., 0] > 60) & (a[..., 2] > 200)
    f = Image.new('L', (1920, 1080)); ImageDraw.Draw(f).rounded_rectangle((38, 32, 1882, 934), 58, 255); inne = np.asarray(f) > 0
    lab, _ = nd.label(~bla); hel = lab == lab[600, 400]; al = np.where(inne, hel, True); al = nd.binary_fill_holes(al & hel) & hel | ~inne
    al = nd.binary_erosion(al, iterations=2, border_value=1)          # flodens blå i kanten bort
    Image.fromarray(np.dstack([a, nd.gaussian_filter(al * 255., .7)]).astype('uint8')).save(p)
# 2. sakerna: snäckans vita kant tunnare (som djurens), fiskarna får ögon
L = H.parent / 'lager'; im = Image.open(L / 'snacka.png'); a = np.asarray(im).astype(int)
lab, _ = nd.label((a[..., 3] > 128) & (a[..., 0] - a[..., 2] > 25)); yta = nd.binary_fill_holes(nd.binary_closing(lab == 1 + np.argmax(np.bincount(lab.ravel())[1:]), iterations=4))
u = nd.distance_transform_edt(~yta); al = np.where(yta, 1, np.clip(5.5 - u, 0, 1) * .8); rgb = np.where(yta[..., None], a[..., :3], 255)
Image.fromarray(np.dstack([rgb, al * 255]).astype('uint8')).save(UT / 'snacka.png')
for n in ('gul', 'bla'):
    f = P.beskar(P.tunn(Image.open(L / f'fisk-{n}.png'), 6)); P.oga(f, (.2, .4), r=.06); f.save(UT / f'fisk-{n}.png')
# 3. detaljstrecken, mätta ur bilderna (bildens egna px)
DET = {'snacka': ['M 380 132 C 470 150 520 225 575 285 C 630 340 690 372 750 370', 'M 605 72 C 640 105 665 160 715 192 C 745 210 780 215 803 211', 'M 731 50 C 745 90 780 114 824 114',
                  'M 80 385 C 150 335 235 345 300 400 C 350 445 390 520 432 583', 'M 398 572 C 360 545 330 490 290 445 C 240 395 160 385 110 412 C 70 435 68 500 95 540 C 130 590 200 612 265 610 C 320 607 365 592 398 572'],
       'sjogras': [],   # bara konturen: mittnerverna gick ihop med den
       'korall': ['M 328 265 C 300 220 300 150 345 140 C 375 135 380 175 392 175 C 405 172 395 95 450 95 C 500 97 505 170 485 210 C 470 245 462 270 465 295',
                  'M 272 512 C 255 450 190 460 150 435 C 110 405 115 360 160 360 C 190 362 200 355 165 310 C 130 250 150 195 195 197 C 250 205 240 310 280 318 C 290 300 300 275 325 278 C 370 295 335 360 345 420',
                  'M 495 512 C 520 455 600 465 635 430 C 660 395 640 365 605 372 C 570 380 575 355 600 325 C 635 270 620 220 570 222 C 510 232 530 340 490 344 C 478 330 475 305 450 308 C 415 320 418 370 415 420']}
for n, d in DET.items():
    p = H / f'{n}-kontur.json'; k = json.loads(p.read_text()); k['detaljer'] = d; p.write_text(json.dumps(k, ensure_ascii=False, indent=1))
subprocess.run(['node', H / 'skiss.mjs'], check=True)
B = sorted(H.glob('[123]-*.jpg')); o = Image.new('RGB', (3 * 960 + 40, 3 * 540 + 40), 'white')
for i, p in enumerate(B): o.paste(Image.open(p).resize((960, 540), Image.LANCZOS), (10 + i % 3 * 970, 10 + i // 3 * 550))
o.save(H.parent / 'fika-prov.jpg', quality=90)
