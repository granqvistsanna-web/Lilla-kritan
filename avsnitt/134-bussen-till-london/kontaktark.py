#!/usr/bin/env python3
"""Allt som är nytt i 134 på ett ark: python3 kontaktark.py -> kontaktark.jpg (som 132:s)"""
import importlib.util
from pathlib import Path
A = Path(__file__).resolve().parent; kod = (A.parent / '132-bussen-till-kapstaden/kontaktark.py').read_text().split("P = lambda")[0].replace('Path(__file__).resolve().parent', f'Path({str(A)!r})'); exec(kod)
P = lambda n, fil: (n, L / f'{fil}.png')
rad(20, 480, [('Korpen: vila, böjer sig, ser upp', A / 'dockor/korp/prov.jpg'), ('Pelikanen: vila, böjer sig, ser upp', A / 'dockor/pelikan/prov.jpg')], '#6f9f8a')
rad(520, 400, [('Bakgrunden', L / 'london.jpg'), P('Husraden', 'husrad'), P('Den röda bussen', 'rod-buss'), P('Bron', 'bro')])
rad(940, 380, [P('Stenmuren', 'stenmur'), P('Röda muren', 'rod-mur'), P('Platta stenen', 'flatsten'), P('Bäret', 'bar'), P('Gräset', 'gras'), P('Dammen', 'damm'), P('Telefonkiosken', 'telefon'), P('Flygplanet', 'flygplan'), P('Fisken', 'fisk')])
rad(1340, 420, [P('Vassen', 'vass'), P('Liten vass', 'vass-liten'), P('Trädet', 'trad'), P('Unga trädet', 'trad-ungt'), P('Rosenbusken', 'rosbuske'), P('Grinden', 'grind'), P('Molnet', 'moln')])
rad(1780, 440, [P('Tornet', 'torn'), P('Urtavlan', 'urtavla'), P('Väggen nära', 'narvagg'), P('Fisk och pommes', 'fisk-pommes'), P('Rosens gröna', 'ros-1'), P('yttre blad', 'ros-2'), P('mellersta', 'ros-3'), P('hjärtat', 'ros-4')])
W.save(A / 'kontaktark.jpg', quality=88)
