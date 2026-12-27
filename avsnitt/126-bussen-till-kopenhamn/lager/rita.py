#!/usr/bin/env python3
"""Köpenhamns enkla saker (126), målade i kod: python3 rita.py [namn …] -> tegelvagg, cykelstall, pollare, mask, hal, smula, mur (.png här).
Kritan är hagens (122, lager/rita.py), som i 124: inga konturer, två-tre nära toner, svagt korn. Masken har ansiktet i bilden (ögonen är så små att de inte blinkar)."""
import sys, importlib.util
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent
def modul(namn, f): sp = importlib.util.spec_from_file_location(namn, f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
P = modul('P', H.parents[1] / '124-bussen-till-paris/lager/rita.py'); R, ruta = P.R, P.ruta; R.H = H
TEGEL = ('#C0634A', '#A9523D', '#CC7358'); STEN = ('#D3D3CE', '#B9BBBB', '#E2E1DB'); JARN = ('#4C5F6E', '#3B4C5A', '#64798A')
def tegelvagg(b=1600, h=560, namn='tegelvagg', fro=5):
    """röd tegelvägg: en slät yta med några få enstaka stenar, en ljus täcksten överst och en grå sockel"""
    d = R.Duk(b, h, fro); d.form(ruta(16, 40, b - 16, h - 4), *TEGEL); rng = np.random.default_rng(fro); rad = 0
    for y in range(92, h - 90, 62):
        rad += 1
        for x in range(70 + 85 * (rad % 2), b - 170, 170):
            if rng.random() < .3: d.form(ruta(x, y, x + 118, y + 38, 12), ('#B05640', '#CE7A60')[int(rng.random() < .45)], ruff=.6)
    d.form(ruta(16, h - 56, b - 16, h - 4), *STEN); d.form(ruta(4, 6, b - 4, 58, 16), *STEN); d.spara(namn)
def mur(): tegelvagg(760, 250, 'mur', 9)
def cykelstall():
    """ett lågt ställ av järnrör: fem bågar på en skena"""
    d = R.Duk(1500, 210, 3); d.form(ruta(10, 178, 1490, 204, 12), *JARN)
    for i in range(5):
        x = 150 + 300 * i
        for dx in (-34, 34): d.form(ruta(x + dx - 9, 60, x + dx + 9, 190, 8), *JARN, ruff=.6)
        t = np.linspace(np.pi, 2 * np.pi, 30); d.form(np.r_[np.c_[x + 43 * np.cos(t), 64 + 43 * np.sin(t)], np.c_[x + 25 * np.cos(t[::-1]), 64 + 25 * np.sin(t[::-1])]], JARN[2], ruff=.6)
    d.spara('cykelstall')
def pollare():
    """kajens förtöjningspollare i järn"""
    d = R.Duk(170, 210, 4); d.form(np.array([(48, 204), (122, 204), (110, 70), (60, 70)]), *JARN); d.form(R.oval(85, 198, 62, 14), JARN[1]); d.form(R.oval(85, 52, 66, 38), *JARN); d.form(R.oval(72, 40, 34, 12), JARN[2], ruff=.6); d.spara('pollare')
def mask():
    """en liten rosa mask som tittar rakt upp: rund topp, två ringar, två prickögon och en liten mun"""
    d = R.Duk(180, 420, 6); y = np.linspace(0, 1, 60); vag = lambda u: 90 + 9 * np.sin(5.2 * u); w = lambda u: 46 * np.sqrt(np.clip(1 - np.clip((.16 - u) / .16, 0, 1) ** 2, 0, 1)) + 3 * u
    d.form(np.r_[np.c_[vag(y) - w(y), 14 + 402 * y], np.c_[vag(y) + w(y), 14 + 402 * y][::-1]], '#F1A0A6', '#E58892', '#F8B9BC')
    for u in (.45, .62, .8):
        x, q = vag(u), w(u); d.form(R.band((x - q + 4, 14 + 402 * u), (x, 14 + 402 * u + 16), (x + q - 4, 14 + 402 * u), 9, 9, .9), '#E08591', ruff=.5)
    for x in (72, 110): d.form(R.oval(x, 78, 7.5, 9.5), '#2B2523', ruff=.3); d.form(R.oval(x - 2.5, 74.5, 2.4, 2.8), '#FFFFFF', ruff=0)
    d.form(R.band((78, 101), (91, 114), (104, 101), 5, 5, .9), '#8A3F4C', ruff=.3)
    for x in (56, 125): d.form(R.oval(x, 98, 9, 6.5), '#EB7F8C', ruff=.5, tack=.8)
    d.spara('mask')
def hal():
    d = R.Duk(260, 90, 7); d.form(R.oval(130, 46, 118, 36), '#A98357', '#8F6B44'); d.form(R.oval(130, 44, 84, 22), '#5B4330'); d.spara('hal')
def smula():
    d = R.Duk(70, 60, 8); d.form(R.oval(35, 30, 26, 20, 14), '#DFA350', '#C98A3A', '#EDBD74'); d.spara('smula')
if __name__ == '__main__': [globals()[n]() for n in sys.argv[1:] or ('tegelvagg', 'mur', 'cykelstall', 'pollare', 'mask', 'hal', 'smula')]
