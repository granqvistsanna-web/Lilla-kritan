#!/usr/bin/env python3
"""Skriver produktion/da2/dinon-och-flygdinon/inspelningslista.md ur rost.txt, rost-langd.json och filmens tider (--tider).
Kör från repots rot: python3 inspelningslista.py"""
import json, re, subprocess

MAPP = 'produktion/da2/dinon-och-flygdinon'
ut = subprocess.run(['node', 'produktion/three-rum/render.mjs', MAPP, '--tider'], capture_output=True, text=True).stdout
T = json.loads(ut.strip().splitlines()[-1])
REP = {r[0]: r[1:] for r in T['repliker']}
SC = T['scener']
INTRO = 155 / 30   # Dinolands intro ligger först i grovfilmen sedan 28/12: filmtid = scentid + 5,17 s
rader = [re.match(r'(\S+)\s+\[(\w+)\]\s+(.+)', l).groups() for l in open(f'{MAPP}/rost.txt') if l.strip()]
EFTER = {
    "a01-bo": "klippet till boet nära, ett ägg vickar och piper",
    "a02-jatten": "marken har skakat två gånger och jättedinon syns bakom palmerna",
    "a03-hoppade-ur": "ägget har studsat över kanten och rullar i backen",
    "a04-vill-hem": "ägget ligger i gräset och har pipit två gånger; ett tredje pip kommer på \"Ägget piper\"",
    "a05-svansen": "ägget har pipit bakom henne och hon har vänt sig om",
    "a06-ner-igen": "ägget har börjat rulla ner",
    "b01-rakt-ner": "ägget har stannat mot hennes bröst",
    "b02-ligga-kvar": "hon har rest sig två gånger och satt sig igen, ägget är tyst",
    "b03-ett-bo": "hon har böjt halsen över ägget",
    "c01-skugga": "skuggan har glidit in över gräset",
    "c02-mamma": "klippet till himlen, flygödlan syns hel",
    "c03-raknar": "mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan",
    "c04-saknas": "kritan har börjat rita konturen på den tomma platsen",
    "c05-dar": "mamman har sett dem och bilden har klippt till ägget hos rosa dinon",
    "c06-vingen": "vingen har stoppat ägget",
    "c07-hemma": "ägget har landat i boet",
    "c08-alla-tre": "mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan",
    "c09-tack-hjalpen": "näbben nuddar rosa dinons nos",
    "c10-plats": "mamman har lagt vingen om rosa dinon",
    "c11-alla-hoppar": "närbilden, alla har hoppat till",
    "c12-spricker": "ägget har knackat, hoppat upp på höjden och fått en spricka nertill",
    "c13-fotter": "två fötter har kommit ut och ägget står på dem i sanden",
    "d01-ser-inget": "ägget har börjat springa",
    "d02-visar-vagen": "rosa dinon har lagt nosen mot ägget",
    "d03-titta-ut": "det har knackat igen i boet och sprickan på mitten växer",
    "c14-unge": "toppen har lyft och ungen har öppnat ögonen",
    "c15-tittar": "ungen tittar upp på mamman, sedan på rosa dinon",
    "c16-hej-da": "helbilden, rosa dinon vickar på huvudet"
}
ms = lambda t: f'{int(t // 60)}:{t % 60:04.1f}'.replace('.', ',')
tecken = sum(len(f'[{g}] {t}') for _, g, t in rader)
rader.sort(key=lambda r: REP[r[0]][0])   # filmens ordning (manus 6 flyttade c12 och c13)
ordn = [r[0] for r in rader]
L = []
L.append('# Inspelningslista: Dinoland 7, Dinon hittar ett bo\n')
skickas = len('\n\n'.join(f'[{g}] {t}' for _, g, t in rader))   # det eleven-tagning.py skickar, med radbrytningar
L.append(f'Skriven 28/12 ur `rost.txt` och grovfilmen ({ms(T["langd"] + INTRO)} med introt). **Inget är inspelat än.** Replikerna är godkända (*"Ja, godkända"* 25/12, *"ja, alla tre replikerna är godkända"* om d01–d03 27/12), och Sanna valde Malin den 28 december, högst 2 000 tecken (*"Ja, med Malin"*, *"den 28e"*, 25/12). Tecknen ligger utanför de andra taken den dagen.\n')
L.append('## Rösten\n')
L.append('Malin, `zyfJspwEDo0sxPeFmtsn`, eleven_v4, svenska, stability 0,5: standard i `eleven-tagning.py`. Hon saktas aldrig ner och snabbas aldrig upp.\n')
L.append(f'En tagning med alla {len(rader)} repliker är {skickas} tecken. Det räcker till en tagning och omtagningar av enstaka repliker, inte till två hela tagningar{"" if 2 * skickas > 2000 else " med marginal"}. Finns tagningen redan: spela inte in igen.\n')
L.append('```\nmkdir -p produktion/ljud-original/roster/dinon-hittar-ett-bo\npython3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3\npython3 verktyg/dela-tagning.py produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3 produktion/da2/dinon-och-flygdinon/rost.txt produktion/da2/dinon-och-flygdinon/rost\n```\n')
L.append('När längderna är inskrivna: `LK_ROST=1 bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh` gör grovfilmen med Malin i stället för texten (provat med tonfiler 25/12).\n')
L.append('Tagningen delas med `verktyg/dela-tagning.py`. De uppmätta längderna skrivs in i `rost-langd.json`: filmen räknar själv om bildernas längd efter dem, så en replik som blir längre än uppskattat skjuter resten framåt i stället för att gå in i nästa.\n')
L.append('## Replikerna och var de ska landa\n')
L.append('*Börjar* är tiden i grovfilmen, med introt (5,17 s) först. `--tider` och stillbilderna räknar utan introt: dra bort 5,17 s. *Plats* är hur lång repliken får bli innan nästa replik eller nästa bild börjar, om bilden inte ska flyttas. *Efter* är det som ska ha hänt i bild när hon börjar tala (handlingen först, rösten 0,6–1,5 s efter).\n')
L.append('| Nr | Fil | Tagg | Replik | Börjar | Uppskattad | Plats | Efter |\n|---|---|---|---|---|---|---|---|')
for n, (fid, tagg, text) in enumerate(rader, 1):
    a, b = REP[fid]
    scen_slut = next(s[2] for s in SC if s[1] <= a < s[2])
    nasta = min((x[0] for x in REP.values() if x[0] > a), default=T['langd'] - 3.5)   # sista: före kritringen
    plats = min(scen_slut, nasta) - a - 0.3
    k = lambda x: f'{x:.1f}'.replace('.', ',')
    L.append(f'| {n} | `{fid}` | {tagg} | {text} | {ms(a + INTRO)} | {k(b - a)} s | {k(plats)} s | {EFTER[fid]} |')
L.append('\n## De två räkningarna\n')
L.append('Siffran visas när ordet sägs. Orden ska ligga så här, räknat från replikens början:\n')
L.append('| Replik | Ord | Från början | I filmen |\n|---|---|---|---|')
for fid, ord_ in (('c03-raknar', [('En.', 1.7), ('Två.', 2.75)]), ('c08-alla-tre', [('En.', 0.15), ('Två.', 1.0), ('Tre!', 1.85), ('Alla är hemma.', 2.6)])):
    for o, d in ord_:
        L.append(f'| `{fid}` | *{o}* | ' + f'{d:.2f}'.replace('.', ',') + f' s | {ms(REP[fid][0] + d + INTRO)} |')
L.append('\nSkriv orden som egna stycken i tagningen och lägg varje ord på sin tid. Låter en tagning bra med tätare ord, flytta siffrorna i `film.js` (`ord` i scen 14 och 17) i stället.\n')
L.append('## Före inspelningen\n')
L.append('- Läs alla repliker i följd utan bild: flyt, att de hänger ihop, och att samma ord inte kommer hela tiden (`format/dinoland.md`, Malins repliker).')
L.append('- *Flygödla* sägs en gång (replik 11). Lyssna på uttalet i första tagningen: betoningen ska ligga på *flyg*.')
L.append('- Ingen replik får ligga på ett tydligt läte: äggets pip, rosa dinons *oj* och suck, vingslagen. Undantaget är pipet på orden *"Ägget piper"* i replik 4, som ligger lågt med flit.')
L.append('- Efter inspelningen: mät längderna, skriv in dem i `rost-langd.json`, kör `--tider` och kontrollera att ingen replik går in i nästa.\n')
open(f'{MAPP}/inspelningslista.md', 'w').write('\n'.join(L) + '\n')
print(len(rader), 'repliker,', tecken, 'tecken')
