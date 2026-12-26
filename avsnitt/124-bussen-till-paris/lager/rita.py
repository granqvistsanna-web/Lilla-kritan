#!/usr/bin/env python3
"""Paris enkla ytor (124), målade i kod: python3 rita.py -> vagg.png, mur.png, moln.png. Kritan är hagens (122, lager/rita.py): inga konturer, två-tre nära toner, svagt korn."""
import importlib.util
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('R', H.parents[1] / '122-bussen-till-hagen/lager/rita.py'); R = importlib.util.module_from_spec(sp); sp.loader.exec_module(R); R.H = H
def ruta(x0, y0, x1, y1, r=8):
    """en rektangel med mjuka hörn"""
    p = []
    for cx, cy, a in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)): t = np.radians(np.linspace(a, a + 90, 8)); p += [np.c_[cx + r * np.cos(t), cy + r * np.sin(t)]]
    return np.vstack(p)
def vagg():
    """kattens hus: en gräddvit vägg med några få svagt tonade stenar och en grå sockel. Fortsätter ut uppåt ur rutan"""
    d = R.Duk(1500, 1000, 5); d.form(ruta(6, -40, 1494, 996), '#F4EDDC', '#EDE2CB')
    for x, y, w in ((60, 150, 120), (1290, 230, 140), (40, 520, 140), (1330, 610, 110), (110, 800, 130), (1230, 820, 150), (640, 850, 130)): d.form(ruta(x, y, x + w, y + 46, 12), '#E8DAC0', ruff=.6)
    d.form(ruta(6, 930, 1494, 996), '#B9BEC6', '#A9AFB9', '#C6CBD2'); d.spara('vagg')
def mur():
    """en låg mur med en platt sten överst, till slutet"""
    d = R.Duk(900, 260, 7); d.form(ruta(30, 50, 870, 255), '#D9CDB6', '#C9BB9F', '#E2D8C4')
    for x, y, w in ((70, 90, 190), (330, 82, 230), (640, 95, 180), (180, 168, 220), (470, 172, 210)): d.form(ruta(x, y, x + w, y + 58, 16), '#E4DAC6', ruff=.6)
    d.form(ruta(6, 8, 894, 66, 18), '#EDE5D4', '#D8CCB5'); d.spara('mur')
def moln():
    d = R.Duk(560, 260, 9)
    for x, y, rx, ry in ((150, 175, 120, 62), (400, 178, 130, 60), (225, 115, 95, 82), (330, 128, 95, 74), (280, 190, 200, 56)): d.form(R.oval(x, y, rx, ry), '#FBFAF6', '#E9EEF4', ruff=.6)
    d.spara('moln')
if __name__ == '__main__': vagg(); mur(); moln()
