#!/usr/bin/env python3
"""Skriver produktion/da2/dinon-och-flygdinon/inspelningslista.md ur rost.txt, rost-langd.json och filmens tider (--tider).
Kör från repots rot: python3 inspelningslista.py"""
import json, re, subprocess

MAPP = 'produktion/da2/dinon-och-flygdinon'
ut = subprocess.run(['node', 'produktion/three-rum/render.mjs', MAPP, '--tider'], capture_output=True, text=True).stdout
T = json.loads(ut.strip().splitlines()[-1])
REP = {r[0]: r[1:] for r in T['repliker']}
SC = T['scener']
rader = [re.match(r'(\S+)\s+\[(\w+)\]\s+(.+)', l).groups() for l in open(f'{MAPP}/rost.txt') if l.strip()]
EFTER = {
    'a01-bo': 'klippet till boet nära, ett ägg vickar och piper',
    'a02-rullar-ivag': 'ägget har tippat över kanten och rullar i backen',
    'a03-vill-hem': 'ägget ligger i gräset och har pipit två gånger; ett tredje pip kommer på "Ägget piper"',
    'a04-inte-rakt': 'ägget har rullat i en båge och kommit tillbaka andra gången',
    'a05-puff': 'rosa dinon har börjat putta med små puffar',
    'a06-ner-igen': 'hon är nästan uppe och pustar ut; ägget börjar rulla ca 1,0 s in i repliken, strax före "Men så"',
    'b01-svamp': 'kritan har kommit in och börjat rita',
    'b02-tar-emot': 'ägget ligger mot svampens hatt och rosa dinon har släppt; närbilden kommer strax före repliken',
    'b03-en-till': 'kritan ritar den andra svampen',
    'b04-snart-hemma': 'ägget vilar mot den andra svampen',
    'b05-hogst-upp': 'kritan ritar den tredje svampen',
    'b06-hemma': 'ägget har lyfts över kanten och ligger i boet',
    'b07-tack': 'kritan har kommit in igen uppe till höger och svajar, rosa dinon ser på den',
    'c01-skugga': 'skuggan har glidit in över gräset och rosa dinon tittar upp',
    'c02-mamma': 'klippet till himlen, flygödlan syns hel',
    'c03-sa-stor': 'mamman har landat i boet och fällt vingarna. Efter repliken ler hon mot rosa dinon i 2 s',
    'c04-raknar': 'mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan',
    'c05-alla-tre': 'den tredje siffran har visats och mamman ler',
    'c06-sin-mamma': 'mamman har lagt sig till rätta över boet',
    'c07-hej-da-agget': 'närbilden: rosa dinon hänger med huvudet',
    'c08-saga-hej-da': 'ägget har hoppat ut och ligger på svampen',
    'c09-tack-hjalpen': 'näbben nuddar rosa dinons nos',
    'c10-alla-vickar': 'närbilden på de tre äggen som vickar',
    'c11-hej-da': 'helbilden, mamman har brett ut vingarna',
}
ms = lambda t: f'{int(t // 60)}:{t % 60:04.1f}'.replace('.', ',')
tecken = sum(len(f'[{g}] {t}') for _, g, t in rader)
ordn = [r[0] for r in rader]
L = []
L.append('# Inspelningslista: Dinoland 7, Dinon hittar ett bo\n')
L.append(f'Skriven natten 24–25/12 ur `rost.txt` och grovfilmen ({ms(T["langd"])}). **Inget är inspelat.** Inspelningen kostar krediter och väntar på Sanna, som också väljer röst. Listan är gjord för båda.\n')
L.append('## Rösten\n')
L.append('| | Malin | Brage |\n|---|---|---|')
L.append('| Röst-id | `zyfJspwEDo0sxPeFmtsn` | `nEJYXtiAMFuP7hh9yoi4` |')
L.append('| Modell | eleven_v4, svenska | eleven_v4, svenska |')
L.append('| Stability | 0,5 | 0,4 |')
L.append('| Efterarbete | som i Dinoland 1–6 | rå tagning, ingen EQ eller kompressor |')
L.append('| Varför | Dinolands berättare enligt `format/dinoland.md` | berättaren i dinoäventyret (20/12), en äldre sagoröst |\n')
L.append(f'En tagning med alla {len(rader)} repliker, en känslotagg var, ca {tecken} tecken. Kommandona nedan är **inte körda**:\n')
L.append('```\npython3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt assets/ljud/roster/dinon-och-flygdinon/tagning-malin.mp3\npython3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt assets/ljud/roster/dinon-och-flygdinon/tagning-brage.mp3 --rost nEJYXtiAMFuP7hh9yoi4 --stabilitet 0.4\n```\n')
L.append('Tagningen delas med `verktyg/dela-tagning.py`. De uppmätta längderna skrivs in i `rost-langd.json`: filmen räknar själv om bildernas längd efter dem, så en replik som blir längre än uppskattat skjuter resten framåt i stället för att gå in i nästa.\n')
L.append('## Replikerna och var de ska landa\n')
L.append('*Börjar* är tiden i grovfilmen. *Plats* är hur lång repliken får bli innan nästa replik eller nästa bild börjar, om bilden inte ska flyttas. *Efter* är det som ska ha hänt i bild när hon börjar tala (handlingen först, rösten 0,6–1,5 s efter).\n')
L.append('| Nr | Fil | Tagg | Replik | Börjar | Uppskattad | Plats | Efter |\n|---|---|---|---|---|---|---|---|')
for n, (fid, tagg, text) in enumerate(rader, 1):
    a, b = REP[fid]
    scen_slut = next(s[2] for s in SC if s[1] <= a < s[2])
    nasta = REP[ordn[n]][0] if n < len(rader) else T['langd'] - 3.5   # sista: före kritringen
    plats = min(scen_slut, nasta) - a - 0.3
    k = lambda x: f'{x:.1f}'.replace('.', ',')
    L.append(f'| {n} | `{fid}` | {tagg} | {text} | {ms(a)} | {k(b - a)} s | {k(plats)} s | {EFTER[fid]} |')
a = REP['c04-raknar'][0]
L.append('\n## Räkningen (replik 17)\n')
L.append(f'Mammans näbb går till ett ägg i taget och siffran visas när ordet sägs. Orden ska därför ligga så här, räknat från replikens början ({ms(a)}):\n')
L.append('| Ord | Från replikens början | I filmen | I bild |\n|---|---|---|---|')
L.append(f'| *Mamman räknar.* | 0,0 s | {ms(a)} | mamman tittar ner på äggen |')
for i, (o, d) in enumerate([('En.', 1.7), ('Två.', 2.9), ('Tre!', 4.1)]):
    L.append(f'| *{o}* | ' + f'{d:.1f}'.replace('.', ',') + f' s | {ms(a + d)} | ' + ('näbben vid ägg' if i < 2 else 'näbben nickar ovanför ägg') + f' {i + 1}, siffran {i + 1} visas |')
L.append('\nDet är 1,2 s mellan orden, längre än rösten gör av sig själv. Skriv därför orden som egna stycken i tagningen (*Mamman räknar.* / *En.* / *Två.* / *Tre!*), dela dem vid pauserna och lägg varje ord på sin tid. Blir orden tätare än 1,2 s i en tagning som ändå låter bra, flytta siffrorna i `film.js` (`ord` i scen 13) till de uppmätta tiderna i stället.\n')
L.append('## Före inspelningen\n')
L.append('- Läs alla repliker i följd utan bild: flyt, att de hänger ihop, och att samma ord inte kommer hela tiden (`format/dinoland.md`, Malins repliker).')
L.append('- *Flygödlan* sägs två gånger (replik 15 och 24). Lyssna på uttalet i första tagningen: betoningen ska ligga på *flyg*.')
L.append('- Ingen replik får ligga på ett tydligt läte: äggets pip, rosa dinons *oj* och suck, vingslagen. Undantaget är pipet på orden *"Ägget piper"* i replik 3, som ligger lågt med flit.')
L.append('- Nio repliker ändrades natten 24–25/12 efter en ny läsning av texten. Den tidigare lydelsen står i `manus.md`.')
L.append('- Efter inspelningen: mät längderna, skriv in dem i `rost-langd.json`, kör `--tider` och kontrollera att ingen replik går in i nästa.\n')
open(f'{MAPP}/inspelningslista.md', 'w').write('\n'.join(L) + '\n')
print(len(rader), 'repliker,', tecken, 'tecken')
