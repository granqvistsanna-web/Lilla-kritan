#!/usr/bin/env python3
"""Mäter hemma-bilderna till data/<sak>.json med v2:s prep.py (../../gissa-ljudet-v2/fframes/).   python3 prep.py [dorr bok …]"""
import importlib.util, json, sys
from pathlib import Path
HAR = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('v2', HAR.parents[1] / 'gissa-ljudet-v2/fframes/prep.py'); v2 = importlib.util.module_from_spec(sp); sp.loader.exec_module(v2)
v2.UT = HAR / 'data'; v2.UT.mkdir(exist_ok=True)
v2.nya = json.load(open(HAR.parents[4] / 'assets/rekvisita/gissa-ljudet-hemma/siluett.json'))
for n in sys.argv[1:] or v2.nya: v2.gor(n, v2.nya[n])
