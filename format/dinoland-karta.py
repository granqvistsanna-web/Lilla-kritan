#!/usr/bin/env python3
"""Världskartan över Dinoland: en kuperad dal sedd snett uppifrån (norr uppåt): python3 format/dinoland-karta.py  ->  format/dinoland-karta.svg
En karta över platser och stämningar, inte över mått, och bara former: utseendet kommer ur huvudmålningen (produktion/da2/platser/).
Under kartan står vad man ser bakom dinorna på varje plats. Ändra platserna här, inte i svg-filen. Texten finns i format/dinoland.md."""
import os, random
random.seed(7); B, H, KARTA = 1600, 1290, 1000; o = []
MORK, SKOG, KULLE, LJUS, ANG, FJARRAN = '#2f6657', '#3f7d6a', '#5e9a68', '#79ad6c', '#a9c47a', '#8fb39a'
SAND, STEN, STAM, VATTEN = '#d9c39a', '#b9b4ae', '#b07a4f', '#86c5e0'
def lagg(s): o.append(s)
def c(x, y, r, f): lagg(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{f}"/>')
def e(x, y, rx, ry, f, extra=''): lagg(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rx:.0f}" ry="{ry:.0f}" fill="{f}" {extra}/>')
def t(x, y, s, size=30, f='#3d3a34', w=700, a='middle', extra=''): lagg(f'<text x="{x}" y="{y}" font-size="{size}" fill="{f}" font-weight="{w}" text-anchor="{a}" {extra}>{s}</text>')
def plats(x, y, nr, namn, rad):   # namn med ljus kant, så att det går att läsa på allt
    if nr: namn = f'{nr}. {namn}'
    for st in ('stroke="#fbf6e9" stroke-width="8" stroke-linejoin="round" opacity="0.9"', ''): t(x, y, namn, 29, extra=st); t(x, y + 25, rad, 16, '#4f4a42', 500, extra=st.replace('8', '6', 1))
def kulle(x, y, b, h, f):   # en rund kulle: fot på y, bredd b, höjd h, med en ljusare solsida
    lagg(f'<path d="M{x-b/2} {y} C{x-b*.36} {y-h*.55} {x-b*.2} {y-h} {x} {y-h} S{x+b*.36} {y-h*.55} {x+b/2} {y} Q{x} {y+h*.22} {x-b/2} {y}Z" fill="{f}"/>')
    lagg(f'<path d="M{x-b*.27} {y-h*.62} Q{x-b*.13} {y-h*.96} {x+b*.06} {y-h*.94} Q{x-b*.1} {y-h*.8} {x-b*.27} {y-h*.62}Z" fill="#fff" opacity="0.13"/>')
def ormbunkstrad(x, y, s, f): lagg(f'<rect x="{x-3*s:.0f}" y="{y-34*s:.0f}" width="{6*s:.0f}" height="{34*s:.0f}" fill="{STAM}"/>'); e(x, y - 36 * s, 25 * s, 14 * s, f); e(x, y - 44 * s, 15 * s, 9 * s, f)
def fraken(x, y, h): lagg(f'<rect x="{x-3}" y="{y-h}" width="6" height="{h}" rx="3" fill="{SKOG}"/>')
def spar(x, y, s): e(x, y, 17 * s, 9 * s, '#8f6444'); [e(x + d * s, y - 11 * s, 5 * s, 4 * s, '#8f6444') for d in (-11, 0, 11)]

lagg(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B} {H}" font-family="Fredoka, Nunito, Helvetica, Arial, sans-serif">')
lagg(f'<clipPath id="k"><rect width="{B}" height="{KARTA}"/></clipPath><rect width="{B}" height="{H}" fill="#fbf6e9"/><g clip-path="url(#k)">')
lagg(f'<rect width="{B}" height="{KARTA}" fill="#f7d3dc"/><rect y="90" width="{B}" height="120" fill="#fbe8d8"/>')
# fjärran kullar, två rader, och dalens botten
for x, y, b, h in ((140, 260, 620, 120), (620, 250, 640, 100), (1080, 255, 620, 125), (1500, 260, 560, 110)): kulle(x, y, b, h, FJARRAN)
lagg(f'<rect y="240" width="{B}" height="90" fill="{FJARRAN}"/>')
lagg(f'<path d="M0 300 Q220 235 460 290 T900 280 T1300 290 T1600 270 V1000 H0Z" fill="{ANG}"/>')
# den stora dinon i Jättarnas land står på en kulle
lagg(f'<g fill="#7d9f8c"><ellipse cx="668" cy="150" rx="30" ry="15"/><path d="M688 146 L712 104" stroke="#7d9f8c" stroke-width="10" stroke-linecap="round"/><circle cx="715" cy="100" r="9"/><rect x="648" y="152" width="8" height="24"/><rect x="678" y="152" width="8" height="24"/></g>')
# kullarna i mellanlagret, bakifrån och fram
kulle(330, 400, 760, 250, KULLE); kulle(1000, 390, 560, 190, KULLE); kulle(1440, 430, 700, 270, LJUS)
# dalens mark i mjuka vågor, så att den aldrig läses som ett platt fält
for y, d, f in ((560, 40, '#9dbd70'), (770, -46, ANG), (900, 38, '#9dbd70')): lagg(f'<path d="M0 {y} C260 {y-d*2} 520 {y+d} 800 {y} S1330 {y-d*2} 1600 {y+d*.4} V1000 H0Z" fill="{f}"/>')
# jättarnas stig mellan de två slänterna och ner över ängen
kulle(560, 420, 330, 165, LJUS)
lagg(f'<path d="M722 262 C700 310 742 350 722 400 C700 460 620 500 640 580 C660 680 560 760 520 1010 H620 C640 780 730 690 706 590 C694 520 790 470 790 400 C790 350 742 310 744 262Z" fill="{SAND}"/>')
for x, y, s in ((730, 300, .5), (742, 352, .65), (742, 410, .8), (690, 480, .95), (672, 560, 1.1), (680, 650, 1.25), (630, 750, 1.4), (590, 860, 1.6)): spar(x, y, s)
# stenbacken: klippan med den grunda grottan
lagg(f'<path d="M1190 420 C1190 300 1270 236 1380 232 C1490 230 1560 300 1566 420 Q1380 446 1190 420Z" fill="{STEN}"/><path d="M1230 330 C1270 270 1340 250 1430 258 C1350 272 1290 300 1250 350Z" fill="#cfcac4"/>')
lagg('<path d="M1370 425 C1370 350 1410 324 1448 324 C1488 324 1520 352 1520 422 Q1446 434 1370 425Z" fill="#a08468"/><path d="M1394 425 C1398 376 1420 354 1448 354 C1478 354 1498 378 1500 423Z" fill="#c9a983"/>')
for x, y, r in ((1160, 440, 28), (1210, 456, 20), (1110, 452, 15)): e(x, y, r, r * .62, STEN)
lagg(f'<path d="M1060 498 L1180 474" stroke="{STAM}" stroke-width="13" stroke-linecap="round"/>')
# bäcken
lagg(f'<path d="M1100 330 C1060 420 1010 480 1060 560 S1150 640 1180 690" stroke="{VATTEN}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M1400 800 C1450 860 1420 920 1480 1010" stroke="{VATTEN}" stroke-width="20" fill="none"/>')
# ormbunksskogen på den stora kullen i väster
kulle(130, 690, 760, 400, SKOG)
for x, y in sorted(((random.uniform(-20, 400), random.uniform(300, 745)) for _ in range(340)), key=lambda p: p[1]):
    if ((x - 130) / 330) ** 2 + ((y - 700) / 370) ** 2 < 1: ormbunkstrad(x, y, .8 + (y - 280) / 700, random.choice((SKOG, MORK, KULLE)))
# ängens runda kulle med fruktpalmen
kulle(900, 700, 440, 130, LJUS)
lagg(f'<path d="M886 584 L892 456 H912 L920 584 Q903 592 886 584Z" fill="{STAM}"/>'); e(902, 456, 66, 22, SKOG); e(902, 440, 40, 18, KULLE); c(864, 480, 10, '#d94c4c'); c(940, 480, 10, '#d94c4c')
# boet i gläntan i skogsbrynet
e(400, 860, 78, 30, '#b98a5e'); e(400, 855, 62, 20, '#86b36a')
for x, y, s in ((290, 850, 1.6), (500, 900, 1.2), (250, 960, 1.9)): ormbunkstrad(x, y, s, MORK)
# dammen i sänkan, med fräkenväggen bakom
for i in range(24): fraken(1118 + i * 19, 712 - 26 * (1 - ((i - 11.5) / 12) ** 2), 74 + 26 * (i * 5 % 3))
e(1335, 755, 236, 72, SAND); e(1335, 752, 218, 60, VATTEN); e(1400, 740, 34, 8, 'none', 'stroke="#dff1f8" stroke-width="3"')
# sandbacken: en ledig plats för senare, och kullen närmast kameran
lagg('<path d="M820 1010 C840 900 1000 880 1080 905 S1200 960 1190 1010Z" fill="#ead9a8" stroke="#b9a877" stroke-width="3" stroke-dasharray="9 7"/>')
lagg('</g>')

plats(180, 520, '', 'Ormbunksskogen', 'tätt och svalt · gömma sig, utforska')
plats(880, 640, 1, 'Stora ängen', 'fruktpalmen på kullen · leka, springa, rita')
plats(400, 935, 2, 'Skogsbrynet och boet', 'gläntan under kullen · gömma sig, sova')
plats(1290, 516, 3, 'Stenbacken och grottan', 'grund och solig · klättra, väga, balansera')
plats(1345, 850, 4, 'Dammen', 'i en sänka, fräken bakom · bada, plaska, regn')
plats(640, 215, 5, 'Jättarnas stig', 'mellan två slänter · stora spår, en grop')
plats(1010, 960, '', 'Sandbacken', 'ledig plats'); t(1000, 440, 'Bäcken', 18, '#2f6f85')
t(900, 52, 'Jättarnas land: de stora dinorna går förbi på kullarna långt bort', 17, '#7a4d5c', 500)
lagg('<rect x="24" y="20" width="412" height="64" rx="16" fill="#fbf6e9" opacity="0.95"/>'); t(44, 66, 'Dinoland', 44, '#b5324a', 700, 'start'); t(262, 50, 'kartan över dalen', 17, '#5c574e', 500, 'start'); t(262, 72, 'utkast 24/12', 15, '#5c574e', 400, 'start')

# vad man ser bakom dinorna: en ruta per plats
KORT = (('1. Stora ängen', ('skogskullen till vänster,', 'stenbackens kulle till höger'), ('Jättarnas stig',)),
        ('2. Skogsbrynet', ('hög ormbunksskog på båda', 'sidor om en ljus glänta'), ('kullarna vid Jättarnas stig',)),
        ('3. Stenbacken', ('den stora klippan, som bilden', 'skär av, med den ljusa grottan'), ('skogskullen, till vänster',)),
        ('4. Dammen', ('en vägg av fräken mellan', 'två kullar'), ('fruktpalmen på sin kulle',)),
        ('5. Jättarnas stig', ('två gröna slänter som möts', 'nästan mitt i bilden'), ('en stor dino på en kulle',)))
for i, (namn, bak, oppn) in enumerate(KORT):
    x = 24 + i * 313; lagg(f'<rect x="{x}" y="{KARTA+24}" width="300" height="242" rx="16" fill="#fff" stroke="#e4dbc6" stroke-width="2"/>')
    t(x + 20, KARTA + 66, namn, 25, a='start')
    for y, rub, rader in ((104, 'Bakom dinorna', bak), (208, 'I öppningen, långt bort', oppn)):
        t(x + 20, KARTA + y, rub, 16, '#b5324a', 700, 'start')
        for j, r in enumerate(rader): t(x + 20, KARTA + y + 28 + j * 24, r, 18, '#3d3a34', 500, 'start')
lagg('</svg>')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dinoland-karta.svg'), 'w').write('\n'.join(o))
