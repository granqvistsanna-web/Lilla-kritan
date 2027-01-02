"""Hjälten till Städer och länder-mixens miniatyr: fyra platser med var sitt djur (Flow-porträtt i flow/, ett per resa)
och nallen i bussfönstret mitt emellan, samma uppställning som resa-mixen (../../resa-mix/thumbnail/hjalte.py).
Kör från repots rot: python3 produktion/youtube/mix/stader-lander-mix/thumbnail/hjalte.py"""
import importlib.util, os
from PIL import Image
H0 = os.path.dirname(os.path.abspath(__file__))
s = importlib.util.spec_from_file_location('resa', f'{H0}/../../resa-mix/thumbnail/hjalte.py'); resa = importlib.util.module_from_spec(s); s.loader.exec_module(resa)
W, H, X0, XM, YM, g = resa.W, resa.H, resa.X0, resa.XM, resa.YM, 5
# (bild, rutan, zoom, ansiktets mitt i bilden som andel x, y, var i rutan ansiktet hamnar som andel x, y)
RUTOR = [
    ('pelikan', (X0, 0, XM - g, YM - g), 1.3, .42, .45, .60, .60),   # London: huvudet till höger om etiketten, näbben fri från strimman
    ('katt', (XM + g, 0, W, YM - g), 1.0, .49, .51, .58, .50),       # Paris
    ('visent', (X0, YM + g, XM - g, H), 1.15, .49, .54, .50, .53),   # Polen: hornen fria från nallens ring, mulen fri från nederkanten
    ('koala', (XM + g, YM + g, W, H), 1.1, .50, .47, .60, .36),      # Australien: ansiktet ovanför YouTubes tidsbricka
]
def ruta(n, box, zoom, ax, ay, rx, ry):
    """Rutan fylls av bilden: zoom 1 = bilden täcker precis rutan. Ansiktet (ax, ay) läggs vid (rx, ry) i rutan, så långt bilden räcker."""
    im = Image.open(f'{H0}/flow/{n}.jpeg').convert('RGB'); b, h = box[2] - box[0], box[3] - box[1]
    k = max(b / im.width, h / im.height) * zoom; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x = min(max(round(ax * im.width - rx * b), 0), im.width - b); y = min(max(round(ay * im.height - ry * h), 0), im.height - h)
    return im.crop((x, y, x + b, y + h))
def main():
    duk = Image.new('RGBA', (W, H), 'white')
    for n, box, *r in RUTOR: duk.paste(ruta(n, box, *r), box[:2])
    resa.lagg(duk, resa.nallen(196), 196, XM, YM - 98)
    duk.convert('RGB').save(f'{H0}/miniatyr-utan-text.png')
if __name__ == '__main__': main()
