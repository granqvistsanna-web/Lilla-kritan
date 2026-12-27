#!/usr/bin/env python3
"""Marken i 127, målad i kod: python3 lager/rita.py [namn …] -> <namn>.png här, sedan ../../../produktion/kritans-resa/stopp/klipp-stockholm.py.
Kajen, parkens gräs, bäverns strandhäll och färjans ramp: djuren och hjulen ska stå exakt på formen, så den ritas efter mått. Verktyget är hagens (122, lager/rita.py): inga konturer, två-tre nära toner, svagt kritkorn."""
import sys, importlib.util
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('R', H.parents[1] / '122-bussen-till-hagen/lager/rita.py'); R = importlib.util.module_from_spec(sp); sp.loader.exec_module(R); R.H = H; Duk, oval = R.Duk, R.oval
def kurva(p, n=24):
    """mjuk linje genom punkterna (Catmull-Rom)"""
    p = np.asarray(p, float); q = np.r_[[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]]; u = np.linspace(0, 1, n, endpoint=False)[:, None]; ut = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]): ut.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3))
    return np.r_[np.concatenate(ut), p[-1:]]
STEN = ('#D9D3C7', '#C9C3B8', '#E6E1D6')
def kaj():
    """kajens yta, 1640 px som läggs spegelvänd bredvid sig själv: ljus kantsten närmast vattnet, några få stora hällar"""
    b, h = 1640, 210; d = Duk(b, h, 4); d.form([(-40, 8), (b + 40, 8), (b + 40, h + 40), (-40, h + 40)], STEN[0], STEN[1], ruff=.8); r = np.random.default_rng(5)
    for x, y, w, t in ((170, 74, 250, 26), (560, 66, 210, 22), (980, 78, 270, 27), (1370, 68, 220, 22), (330, 138, 330, 38), (820, 146, 350, 40), (1250, 136, 320, 37)):
        s = .22 * (y - 40); d.form([(x - w / 2 + s, y - t / 2), (x + w / 2, y - t / 2), (x + w / 2 - s, y + t / 2), (x - w / 2, y + t / 2)], '#CFC9BE' if r.random() > .5 else '#DFDACF', ruff=.9, tack=.75)
    d.form([(-40, 4), (b + 40, 4), (b + 40, 30), (-40, 30)], STEN[2], ruff=.8); d.form([(-40, 29), (b + 40, 29), (b + 40, 36), (-40, 36)], '#B7B2AA', ruff=.8, tack=.8); d.spara('kaj')
def park():
    """parkens mjuka gräskulle ovanpå kajen"""
    p = kurva([(-10, 212), (40, 150), (190, 92), (470, 52), (860, 36), (1240, 48), (1530, 88), (1700, 146), (1760, 212)]); d = Duk(1750, 210, 7); d.form(np.r_[p, [(1760, 260), (-10, 260)]], '#A9CC66', '#8FB850', '#BBD97A')
    for x, y, w in ((300, 120, 190), (760, 96, 240), (1180, 128, 220), (1490, 150, 130)): d.form(oval(x, y, w, 15, -2), '#B9D778', ruff=1.2, tack=.6)
    d.spara('park')
"""bäverns häll: höjden över vattenlinjen, i delar av bredden (samma lista läses av stockholm.rs genom klipp-stockholm.py)"""
HALL = [(0, 0), (.08, .34), (.18, .72), (.3, .95), (.45, 1), (.62, .98), (.76, .82), (.88, .46), (1, 0)]
def strand():
    b, h, t = 1100, 230, 90; X = lambda p: [(20 + u * (b - 40), 14 + h * (1 - v) * t / 100 * .9) for u, v in p]; topp = kurva(X(HALL)); d = Duk(b, h + 20, 9); bot = topp[0][1]
    ner = kurva([topp[-1], (b - 90, bot + 24), (b * .7, bot + 36), (b * .45, bot + 32), (b * .2, bot + 36), (80, bot + 22), topp[0]]); d.form(np.r_[topp, ner], '#A9ABAE', '#8C9096', '#BFC0C0')
    for x, y, w, q in ((.42, .2, 190, 17), (.66, .3, 120, 13)): d.form(oval(20 + x * (b - 40), 14 + y * h, w, q, 1), '#C9CAC8', ruff=1.2, tack=.6)
    d.form(kurva([(20 + .5 * (b - 40), 22), (640, 40), (730, 52), (820, 50), (20 + .8 * (b - 40), 60), (780, 34), (690, 20), (590, 14), (20 + .5 * (b - 40), 22)]), '#9DB765', '#87A352', tack=.95); d.spara('strand'); print('bot', bot, 'topp', topp[:, 1].min())
def ramp():
    """färjans landgång från sidan: en tjock ljusgrå skiva med gul kant"""
    d = Duk(620, 60, 11); d.form(kurva([(8, 30), (12, 14), (60, 12), (560, 12), (610, 16), (612, 34), (560, 46), (60, 46), (12, 44), (8, 30)], 8), '#F3C23E', '#DFA92E'); d.form([(16, 10), (606, 10), (606, 22), (16, 22)], '#C3C2BE', ruff=.7); d.spara('ramp')
ALLA = dict(kaj=kaj, park=park, strand=strand, ramp=ramp)
if __name__ == '__main__': [ALLA[n]() for n in sys.argv[1:] or ALLA]
