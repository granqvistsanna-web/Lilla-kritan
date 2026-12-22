#!/usr/bin/env python3
"""Hjältebilden till miniatyren (1280×720, utan text): trumman nära med pinnarna mitt i slaget, och gitarrens kritsiluett på ett papper att gissa på.
Samma upplägg och hjälpfunktioner som ../../gissa-ljudet-v2/thumbnail/hjalte.py.   python3 hjalte.py  # skriver miniatyr-utan-text.png"""
import importlib.util, json
from pathlib import Path
from PIL import Image, ImageDraw
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
sp = importlib.util.spec_from_file_location('v2', HAR.parents[1] / 'gissa-ljudet-v2/thumbnail/hjalte.py'); v2 = importlib.util.module_from_spec(sp); sp.loader.exec_module(v2)
S = json.load(open(REK / 'gissa-ljudet-musikinstrument/siluett.json'))
beskar = lambda b: b.crop(b.getchannel('A').getbbox())

def trumma():
    s = S['trumma']; ut = Image.new('RGBA', s['storlek'])
    for d in s['delar']:
        b = Image.open(REK / d['fil']).convert('RGBA')
        if d['roll'] == 'slag-a': b = b.rotate(-d['r'], Image.BICUBIC, center=d['vrid'])   # den vänstra pinnen slår
        if d['roll'] == 'slag-b': b = b.rotate(9, Image.BICUBIC, center=d['vrid'])   # den högra är på väg ner
        ut.alpha_composite(b)
    return beskar(ut)

ut = v2.kritkorn('#8ED2CC', '#B0E3DE')
golv = Image.new('L', ut.size); ImageDraw.Draw(golv).ellipse((-300, 575, 1700, 1500), fill=255); ut.paste(v2.kritkorn('#F2C46B', '#F7D58E'), mask=golv)
v2.lagg(ut, trumma(), 515, 928, 660)
ark = Image.new('RGBA', (840, 660)); ImageDraw.Draw(ark).rounded_rectangle((0, 0, 839, 659), 26, fill='#FFFFFF')
inre = v2.kritkorn('#FBF7EE', '#F3EBD9').crop((0, 0, 812, 632)); m = Image.new('L', inre.size); ImageDraw.Draw(m).rounded_rectangle((0, 0, 811, 631), 16, fill=255); ark.paste(inre, (14, 14), m)
g = beskar(Image.open(REK / S['gitarr']['siluett']).convert('RGBA')); g.thumbnail((740, 570), Image.LANCZOS); ark.alpha_composite(g, ((840 - g.width) // 2, (660 - g.height) // 2))
v2.lagg(ut, ark, 225, 600, 706, 5)
ut.convert('RGB').save(HAR / 'miniatyr-utan-text.png')
