#!/usr/bin/env python3
"""Hjältebilden till miniatyren (1280×720, utan text): väckarklockan nära, och dammsugarens kritsiluett på ett papper att gissa på.
Samma upplägg och hjälpfunktioner som ../../gissa-ljudet-v2/thumbnail/hjalte.py, bilderna ur assets/rekvisita/gissa-ljudet-hemma/.   python3 hjalte.py  # skriver miniatyr-utan-text.png"""
import importlib.util, json
from pathlib import Path
from PIL import Image, ImageDraw
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
sp = importlib.util.spec_from_file_location('v2', HAR.parents[1] / 'gissa-ljudet-v2/thumbnail/hjalte.py'); v2 = importlib.util.module_from_spec(sp); sp.loader.exec_module(v2)
S = json.load(open(REK / 'gissa-ljudet-hemma/siluett.json'))
beskar = lambda b: b.crop(b.getchannel('A').getbbox())

ut = v2.kritkorn('#F3DDA8', '#F8E8C2')   # varm vägg
golv = Image.new('L', ut.size); ImageDraw.Draw(golv).rectangle((0, 590, 1280, 720), fill=255); ut.paste(v2.kritkorn('#C99766', '#D8AC80'), mask=golv)
ImageDraw.Draw(ut).rectangle((0, 578, 1280, 592), fill='#FFFDF6')   # golvlisten
v2.lagg(ut, beskar(Image.open(REK / S['klocka']['hel']).convert('RGBA')), 575, 935, 672)
ark = Image.new('RGBA', (840, 660)); ImageDraw.Draw(ark).rounded_rectangle((0, 0, 839, 659), 26, fill='#FFFFFF')
inre = v2.kritkorn('#FBF7EE', '#F3EBD9').crop((0, 0, 812, 632)); m = Image.new('L', inre.size); ImageDraw.Draw(m).rounded_rectangle((0, 0, 811, 631), 16, fill=255); ark.paste(inre, (14, 14), m)
g = beskar(Image.open(REK / S['dammsugare']['siluett']).convert('RGBA')); g.thumbnail((740, 570), Image.LANCZOS); ark.alpha_composite(g, ((840 - g.width) // 2, (660 - g.height) // 2))
v2.lagg(ut, ark, 245, 610, 706, 5)
ut.convert('RGB').save(HAR / 'miniatyr-utan-text.png')
