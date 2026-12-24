#!/usr/bin/env python3
"""Världskartan över Dinoland, sedd uppifrån (norr uppåt): python3 format/dinoland-karta.py  ->  format/dinoland-karta.svg
En karta över platser och stämningar, inte över mått: var saker står i ett avsnitt bestäms i avsnittets scen.
Ändra platserna här, inte i svg-filen. Texten om varje plats står i format/dinoland.md under Platsen och kartan."""
import os, random, math
random.seed(7); B, H = 1600, 1000; o = []
def c(x, y, r, f, extra=''): o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{f}" {extra}/>')
def e(x, y, rx, ry, f, extra=''): o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rx:.0f}" ry="{ry:.0f}" fill="{f}" {extra}/>')
def t(x, y, s, size=30, f='#3d3a34', w=700, a='middle', extra=''): o.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{f}" font-weight="{w}" text-anchor="{a}" {extra}>{s}</text>')
def plats(x, y, namn, rad, f='#3d3a34', f2='#4f4a42'):   # namn med ljus kant, så att det går att läsa på allt
    for st in ('stroke="#fbf6e9" stroke-width="7" stroke-linejoin="round" opacity="0.85"', ''): t(x, y, namn, 30, f, 700, extra=st); t(x, y + 26, rad, 16, f2, 500, extra=st.replace('7', '5'))
def trad(x, y, r, sort):   # trädormbunke, kottepalm, palm: en krona uppifrån
    f = {'o': '#6fa57c', 'k': '#4c8a52', 'p': '#5f9e5a'}[sort]; c(x, y, r, f, 'stroke="#3f6f47" stroke-width="1.5"'); c(x, y, r * 0.22, '#8a5a3a')
def fraken(x, y): [c(x + dx, y + dy, 4, '#2f7a45') for dx, dy in ((0, 0), (9, 5), (-8, 4), (3, -8), (-5, -7))]
def sten(x, y, r): e(x, y, r, r * 0.72, '#bdb9b2', 'stroke="#8e8a84" stroke-width="2"')
def spar(x, y, v, s=1.0): o.append(f'<g transform="translate({x} {y}) rotate({v}) scale({s})"><ellipse rx="20" ry="30" fill="#8f7a58" opacity="0.85"/>' + ''.join(f'<ellipse cx="{d}" cy="-33" rx="7" ry="10" fill="#8f7a58" opacity="0.85"/>' for d in (-15, 0, 15)) + '</g>')

o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B} {H}" font-family="Fredoka, Nunito, Helvetica, Arial, sans-serif">')
o.append(f'<rect width="{B}" height="{H}" fill="#a9c77c"/><rect width="{B}" height="96" fill="#f7d9d9"/>')
# ängens ljusa mitt
e(820, 590, 420, 300, '#b9d48a', 'opacity="0.8"')
# kullarna i norr: två rader mjuka kullar
for i in range(11): e(-40 + i * 168 + (i % 2) * 30, 118, 130, 62 + 14 * (i % 3), '#7ba06a')
for i in range(10): e(60 + i * 172, 168, 124, 52 + 10 * (i * 2 % 3), '#5f8f5c')
t(1210, 60, 'Jättarnas land – de stora dinorna går förbi långt där borta', 17, '#7a4d5c', 500)
# bäcken: från kullarna till dammen och vidare söderut
o.append('<path d="M1235 190 C1190 290 1330 340 1290 450 S1240 540 1300 600" stroke="#7fc4d8" stroke-width="16" fill="none" stroke-linecap="round"/>')
o.append('<path d="M1390 730 C1430 800 1380 880 1440 1000" stroke="#7fc4d8" stroke-width="18" fill="none" stroke-linecap="round"/>')
# dammen och fräkenkärret
o.append('<path d="M1120 640 C1110 560 1230 530 1320 548 S1500 590 1490 660 S1400 770 1300 760 S1130 720 1120 640 Z" fill="#7fc4d8" stroke="#5a9fb5" stroke-width="3"/>')
for x, y in ((1150, 560), (1215, 528), (1300, 520), (1390, 538), (1465, 580), (1505, 640), (1480, 715), (1105, 600), (1410, 770), (1340, 500), (1440, 500), (1530, 560), (1545, 690)): fraken(x, y)
e(1255, 640, 26, 12, '#9ad4e4'); e(1360, 680, 34, 14, '#9ad4e4'); sten(1168, 716, 22); trad(1100, 700, 26, 'k')
# stenbacken vid kullarnas fot
for x, y, r in ((900, 250, 44), (975, 228, 30), (1010, 282, 36), (850, 300, 24), (1070, 250, 20), (940, 310, 18), (1085, 310, 28), (800, 262, 16)): sten(x, y, r)
o.append('<rect x="930" y="340" width="150" height="20" rx="10" fill="#b98a5a" stroke="#7a5a3a" stroke-width="2" transform="rotate(-8 1005 350)"/>'); trad(1130, 290, 24, 'k'); trad(800, 352, 22, 'k')
# ormbunksskogen i väster: en tät massa kronor, glesare ut mot ängen
P = []
for _ in range(900):
    x, y = random.uniform(-30, 470), random.uniform(200, 1010); kant = 330 + 70 * math.sin(y / 95) + 40 * math.sin(y / 37)
    if x < kant and all((x - a) ** 2 + (y - b) ** 2 > 30 ** 2 for a, b in P): P.append((x, y))
e(150, 620, 250, 430, '#4f8558')
for x, y in sorted(P, key=lambda p: p[1]): trad(x, y, random.uniform(24, 40), random.choice('ookp'))
for x, y in ((455, 380), (480, 520), (440, 700), (470, 860)): trad(x, y, 22, 'k')
# boet i skogsbrynet
e(430, 800, 46, 34, '#8a6a45'); e(430, 800, 34, 24, '#7fbf5f'); e(444, 792, 14, 9, '#a6d77c')
# jättarnas stig: fotspår tvärs över ängen mot kullarna
for i, (x, y, v) in enumerate(((640, 955, 6), (590, 850, -4), (650, 745, 8), (598, 640, -6), (652, 540, 6), (606, 440, -4), (650, 345, 4), (612, 262, -3), (640, 196, 2))): spar(x, y, v, 1.0 - 0.055 * i)
# stora ängen och fruktpalmen
trad(830, 520, 46, 'p'); [c(830 + dx, 520 + dy, 6, '#d63a3a') for dx, dy in ((-16, 14), (-8, 22), (-22, 24), (-12, 32))]
for x, y in ((760, 700), (900, 760), (990, 640), (740, 420), (960, 450), (860, 860), (1020, 820), (700, 560), (1040, 540)): o.append(f'<path d="M{x} {y} l-6 -14 m6 14 l0 -18 m0 18 l7 -13" stroke="#6f9a52" stroke-width="3" fill="none" stroke-linecap="round"/>')
# sandbacken: en ledig plats för senare
o.append('<path d="M930 915 C960 870 1090 860 1160 890 S1250 960 1230 1000 H920 Z" fill="#ead9a8" stroke="#b9a877" stroke-width="2.5" stroke-dasharray="9 7"/>')
for x, y in ((1010, 940), (1090, 920), (1150, 960)): e(x, y, 10, 13, '#fbf6e9', 'stroke="#b9a877" stroke-width="1.5"')

plats(1210, 118, 'Kullarna', 'alltid i horisonten, mjuka och mörkgröna', '#fbf6e9', '#fbf6e9') if 0 else (t(330, 132, 'Kullarna', 30, '#fbf6e9'), t(330, 158, 'alltid i horisonten', 16, '#eef3df', 500))
plats(190, 470, 'Ormbunksskogen', 'tätt och svalt · gömma sig, utforska')
plats(545, 600, 'Skogsbrynet', 'där skogen möter ängen', '#3d3a34'); plats(430, 868, 'Boet', 'stora blad · kväll och sova')
plats(850, 618, 'Stora ängen', 'öppet och ljust · leka, springa, rita'); t(830, 458, 'Fruktpalmen', 18, '#8e2b20')
plats(985, 398, 'Stenbacken', 'stenar och stockar · klättra, väga, balansera')
plats(1310, 650, 'Dammen', 'bada, plaska, regn'); plats(1380, 462, 'Fräkenkärret', 'trollsländan bor här')
plats(660, 300, 'Jättarnas stig', 'stora fotspår, en grop att ramla i'); t(1330, 330, 'Bäcken', 18, '#2f6f85')
plats(1075, 968, 'Sandbacken', 'ledig plats · ägg, gräva?', '#6b5a33', '#6b5a33')
# titel och kompass
o.append('<rect x="24" y="20" width="412" height="64" rx="16" fill="#fbf6e9" opacity="0.95"/>'); t(44, 66, 'Dinoland', 44, '#b5324a', 700, 'start'); t(262, 50, 'världskartan', 17, '#5c574e', 500, 'start'); t(262, 72, 'utkast 24/12', 15, '#5c574e', 400, 'start')
o.append('<g transform="translate(1540 890)"><circle r="34" fill="#fbf6e9" opacity="0.92"/><path d="M0 22 V-20 m-9 11 l9 -11 l9 11" stroke="#3d3a34" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'); t(1540, 846, 'N', 18)
o.append('</svg>')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dinoland-karta.svg'), 'w').write('\n'.join(str(x) for x in o if isinstance(x, str)))
