"""Hjälten till Städer 1-mixens miniatyr: fyra städer med var sitt djur (Flow-porträtt i flow/, Nano Banana 2.1, 2027-01-02)
och nallen i bussfönstret mitt emellan, samma uppställning som resa-mixen och Städer och länder. Djuren är andra än i Städer och länder:
koltrasten (Stockholm), tvättbjörnen (Washington), pärlhönan (Kapstaden) och glasögonfågeln (Tokyo).
Kör från repots rot: python3 produktion/youtube/mix/stader-mix/thumbnail/hjalte.py"""
import importlib.util, os
import numpy as np
from PIL import Image
H0 = os.path.dirname(os.path.abspath(__file__))
s = importlib.util.spec_from_file_location('resa', f'{H0}/../../resa-mix/thumbnail/hjalte.py'); resa = importlib.util.module_from_spec(s); s.loader.exec_module(resa)
W, H, X0, XM, YM, g = resa.W, resa.H, resa.X0, resa.XM, resa.YM, 5
# (bild, rutan, zoom, ansiktets mitt i bilden som andel x, y, var i hela miniatyren ansiktet hamnar i px)
RUTOR = [
    ('koltrast', (X0, 0, XM - g, YM - g), 1.1, .44, .42, 738, 240),          # Stockholm: huvudet under etiketten, till höger om strimman
    ('tvattbjorn', (XM + g, 0, W, YM - g), 1.05, .49, .57, 1117, 200),        # Washington
    ('parlhona', (X0, YM + g, XM - g, H), 1.25, .47, .34, 650, 495),         # Kapstaden: huvudet fritt från nallens ring, prickarna fyller rutan
    ('glasogonfagel', (XM + g, YM + g, W, H), 1.0, .40, .37, 1125, 515),     # Tokyo: ansiktet ovanför YouTubes tidsbricka
]
def ruta(n, box, zoom, ax, ay, fx, fy):
    """zoom 1 = bilden täcker precis rutan. Ansiktet (ax, ay) läggs vid (fx, fy) i miniatyren; räcker bilden inte till fylls himlen och marken ut från kanten."""
    im = Image.open(f'{H0}/flow/{n}.jpeg').convert('RGB'); b, h = box[2] - box[0], box[3] - box[1]
    k = max(b / im.width, h / im.height) * zoom; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    m = 200; a = np.pad(np.asarray(im), ((m, m), (m, m), (0, 0)), mode='edge')
    x = round(ax * im.width - (fx - box[0])) + m; y = round(ay * im.height - (fy - box[1])) + m
    assert y + h <= m + im.height, f'{n}: bilden tar slut nertill'     # kroppen får inte dras ut från nederkanten
    return Image.fromarray(a[y:y + h, x:x + b])
def main():
    duk = Image.new('RGBA', (W, H), 'white')
    for n, box, *r in RUTOR: duk.paste(ruta(n, box, *r), box[:2])
    resa.lagg(duk, resa.nallen(196), 196, XM, YM - 98)
    duk.convert('RGB').save(f'{H0}/miniatyr-utan-text.png')
if __name__ == '__main__': main()
