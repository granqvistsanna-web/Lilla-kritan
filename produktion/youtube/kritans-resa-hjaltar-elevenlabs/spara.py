#!/usr/bin/env python3
"""Sparar de valda hjältarna som 1280x720 i avsnittens thumbnail/elevenlabs/ (mallen: verktyg/miniatyr.html).
A = ren (ett djur, nallen i bussen), -fler = första versionen med tre djur."""
import glob, os
from PIL import Image, ImageOps
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
# fil, px åt höger, px ner (benen beskärs, så att djuret inte står både bakom och framför bussen), utsnitt (x0, y0, x1, y1 i andelar)
HEL = (0, 0, 1, 1)
VALDA = {
    '104': [('', 'v4/104-ren', 0, 0, (.1, .13, .97, 1)), ('-fler', 'v1/104', 0, 0, HEL)],
    '106': [('', 'v5/106-bakom', 0, 0, (.1, .13, .97, 1)), ('-fler', 'v2/106-2', 0, 0, HEL)],
    '107': [('', 'v4/107-ren', 0, 0, HEL), ('-fler', 'v1/107', 60, 0, HEL)],
    '108': [('', 'v5/108-bakom-ren', 75, 15, HEL), ('-fler', 'v2/108-2', 0, 0, HEL)],
}
for id, bilder in VALDA.items():
    ut = glob.glob(f'avsnitt/{id}-*')[0] + '/thumbnail/elevenlabs'; os.makedirs(ut, exist_ok=True)
    for namn, fil, dx, dy, u in bilder:
        b = Image.open(f'produktion/youtube/kritans-resa-hjaltar-elevenlabs/{fil}.png'); w, h = b.size
        b = ImageOps.fit(b.crop((round(u[0]*w), round(u[1]*h), round(u[2]*w), round(u[3]*h))), (1280, 720), Image.LANCZOS)
        n = b.copy(); n.paste(b, (dx, dy))
        if dy: n.paste(ImageOps.flip(b.crop((0, 0, 1280, 30))).resize((1280, dy)), (0, 0))   # himlens översta 30 px, ovanför busstaket, sträcks uppåt
        n.save(f'{ut}/miniatyr-utan-text{namn}.png')
