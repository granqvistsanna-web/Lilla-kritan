#!/usr/bin/env python3
"""Hela inspelningskön för 28 december 2026 på ett ställe.

  python3 produktion/youtube/inspelning-2026-12-28/alla.py            visar kön, kostar inget
  python3 produktion/youtube/inspelning-2026-12-28/alla.py kor        spelar in allt som är godkänt, i ordning
  python3 produktion/youtube/inspelning-2026-12-28/alla.py kor 114    bara de poster som börjar så (även sådant som väntar på Sannas ja: namnge det först när hon sagt ja)

Går att köra om: det som redan är inspelat hoppas över. Stannar vid första felet (t.ex. slut på krediter).
Bara inspelning, en tagning per manus. Delning, kontroll och rendering per film står i README.md, ../inspelning-2026-12-28-spar-c.md,
../daglogg-2026-12-24-a.md ("Väntar på krediter") och avsnitt/114-kaninens-dag/inspelning.md. Tecknen loggas i logg.tsv.
"""
import fcntl, glob, os, re, subprocess, sys, time
HAR = os.path.dirname(os.path.abspath(__file__)); os.chdir(os.path.join(HAR, '../../..'))
ROST = dict(sv='zyfJspwEDo0sxPeFmtsn', en='qlnUbSLa6XkXV9pK52QP', de='HSG0fTfxbcVZzohDGXwb', pl='3U1eLgixPqHuRDH10Wyb')   # Malin, Shanny, Mama, Julia
O, U = 'produktion/ljud-original/roster', 'assets/ljud/roster'
KO = []   # (namn, språk, manus, (från, till) eller None, ut, färdig röstmapp eller None, rad-id eller None, godkänd)


def tag(namn, spr, manus, ut, klar=None, rader=None, ja=True): KO.append((namn, spr, manus, rader, f'{O}/{ut}', klar and f'{U}/{klar}', None, ja))


def rad(namn, spr, manus, mapp, id_, ja=True):   # en enstaka rad med grannraderna som sammanhang, tre tagningar
    for k in (1, 2, 3): KO.append((f'{namn} rad {id_} ({k})', spr, manus, None, f'{O}/{mapp}/omtag-{k}', None, id_, ja))


bok = lambda n, l: glob.glob(f'avsnitt/{n}-*/{l}/rost.txt')[0]
om = lambda n, l: glob.glob(f'avsnitt/{n}-*/{l}/omtag-2026-12-28.txt')[0]
# 1. Omtagningar
for i in ('03', '32'): rad('099-de', 'de', bok('099', 'de'), 'dinon-och-agget-i-boken-de', i)
# struken av Sanna 27/12, 103 är arkiverad på alla språk
# for i in ('22a', '22b', '38'): rad('103-de', 'de', bok('103', 'de'), 'vad-gor-djuren-de', i)
rad('099-pl', 'pl', f'{os.path.relpath(HAR)}/099-pl-omtag.txt', 'dinon-och-agget-i-boken-pl', '10d')
tag('068-pl omtag', 'pl', om('068', 'pl'), 'musen-och-moroten-i-boken-pl/julia-omtag-kret-1.mp3')
tag('046-de omtag', 'de', om('046', 'de'), 'kaninen-gar-till-doktorn-de/omtag-1228-1.mp3')
tag('059-pl omtag', 'pl', om('059', 'pl'), 'raven-plockar-blabar-pl/omtag-1228-1.mp3')
tag('063-pl omtag', 'pl', om('063', 'pl'), 'hosten-i-boken-pl/omtag-1228-1.mp3')
rad('022-pl', 'pl', bok('022', 'pl'), 'kaninen-ater-frukost-pl', '27')
# 2. Svenska, Malin
FLOD, SKOG = 'avsnitt/110-bussen-till-floden', 'avsnitt/111-bussen-till-skogen'
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'110 floden {k}/5', 'sv', f'{FLOD}/rost-{f}.txt', f'bussen-till-floden/tagning-{k}.mp3', 'bussen-till-floden')
for k, r in enumerate(((1, 16), (17, 34), (35, 52), (53, 62), (63, 71)), 1): tag(f'114 Kaninens dag {k}/5', 'sv', 'avsnitt/114-kaninens-dag/rost.txt', f'kaninens-dag/tagning-{k}.mp3', 'kaninens-dag', r)
tag('dinoland-7', 'sv', 'produktion/da2/dinon-och-flygdinon/rost.txt', 'dinon-hittar-ett-bo/malin-tagning-1.mp3', 'dinon-hittar-ett-bo')   # Sanna 25/12: "Yes, record it"; de tre nya raderna d01–d03 27/12: "ja, alla tre replikerna är godkända"
tag('ABC Mix 3 I–L', 'sv', 'assets/ljud/roster/abc-mix-i-l/rost.txt', 'abc-mix-i-l/tagning-1.mp3', 'abc-mix-i-l')   # Sanna 25/12: "Yes, record"; kontot hade 0 krediter, ca 520 tecken
tag('115 Älgens vecka', 'sv', 'avsnitt/115-algens-vecka/rost.txt', 'algens-vecka/tagning-1.mp3', 'algens-vecka')   # Sanna 25/12: "Yes, record 115"; en tagning. 26/12: berättelsens åtta repliker godkända, 70 rader, 2 021 tecken
tag('118 Vad gör elefanten', 'sv', 'avsnitt/118-vad-gor-elefanten/rost.txt', 'vad-gor-elefanten/tagning-1.mp3', 'vad-gor-elefanten')   # Sanna 25/12: "Ja, spela in"; en tagning, 1 696 tecken
tag('117 Gör tvärtom', 'sv', 'avsnitt/117-raven-och-kaninen-gor-tvartom/rost.txt', 'tvartom/tagning-1.mp3', 'tvartom')   # Sanna 25/12: "Ja, spela in"; en tagning, 1 562 tecken
tag('112 Vad gör kaninen', 'sv', 'avsnitt/112-vad-gor-kaninen/rost.txt', 'vad-gor-kaninen/tagning-1.mp3', 'vad-gor-kaninen')   # Sanna 25/12: "ja spela in sen 28"
# 3. Spår C: Kritans resa och Dinoland 1
for n, l, m, s in (('106', 'en', 'avsnitt/106-bussen-till-isen', 'bussen-till-isen'), ('106', 'de', 'avsnitt/106-bussen-till-isen', 'bussen-till-isen'), ('106', 'pl', 'avsnitt/106-bussen-till-isen', 'bussen-till-isen'),
                   ('104', 'de', 'avsnitt/104-bussen-till-savannen', 'bussen-till-savannen'), ('104', 'pl', 'avsnitt/104-bussen-till-savannen', 'bussen-till-savannen'),
                   ('dinoland-1', 'de', 'produktion/da2/stenar-till-frukten', 'stenar-till-frukten'), ('dinoland-1', 'pl', 'produktion/da2/stenar-till-frukten', 'stenar-till-frukten')):
    tag(f'{n}-{l}', l, f'{m}/{l}/rost.txt', f'{s}-{l}.mp3', f'{s}-{l}')
# 4. Böckerna, 098 på polska sist
for n, l, s in (('091', 'pl', 'hunden-bygger-en-lekplats'), ('078', 'de', 'raven-och-paraplyet-i-boken'), ('078', 'pl', 'raven-och-paraplyet-i-boken'), ('098', 'de', 'traktorn-drar-loss-vagnen-i-boken'),
                ('058', 'de', 'pandan-leker-ute'), ('092', 'en', 'kritan-overraskar-med-farger'), ('092', 'de', 'kritan-overraskar-med-farger'), ('092', 'pl', 'kritan-overraskar-med-farger'), ('098', 'pl', 'traktorn-drar-loss-vagnen-i-boken')):
    tag(f'{n}-{l}', l, bok(n, l), f'{s}-{l}/{dict(pl="julia", en="shanny", de="mama")[l]}-tagning-1.mp3', f'{s}-{l}')
# 5. Sist: 119 Bussen till Sydpolen, Sanna 25/12: "Ja, spela in"; en tagning per del, 1 966 tecken
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'119 sydpolen {k}/5', 'sv', f'avsnitt/119-bussen-till-sydpolen/rost-{f}.txt', f'bussen-till-sydpolen/tagning-{k}.mp3', 'bussen-till-sydpolen')
# 120 Bussen till havet, Sanna 25/12: "Ja, spela in", sedan "28 kör vi på det"; en tagning per del
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'120 havet {k}/5', 'sv', f'avsnitt/120-bussen-till-havet/rost-{f}.txt', f'bussen-till-havet/tagning-{k}.mp3', 'bussen-till-havet')
tag('dinoland-3 nya rader', 'sv', 'produktion/da2/dinon-gommer-sig/rost-2026-12-28.txt', 'dinon-gommer-sig/tagning-nya-1.mp3')   # Sanna 25/12: "Ja, spela in"; bara de 17 nya raderna (räkningen, Nu kommer jag!, trollsländan); delas till produktion/da2/dinon-gommer-sig/rost/
# ABC väska K, S, P, T: Sanna 26/12: "Ja, spela in" (6 940 tecken, en gång var); sex tagningar per film
for b, m, delar in (('K', 'packa-k', ((1, 12), (13, 19), (20, 25), (26, 37), (38, 45), (46, 61))), ('S', 'abc-vaska-s', ((1, 12), (13, 19), (20, 25), (26, 38), (39, 46), (47, 62))),
                    ('P', 'abc-vaska-p', ((1, 13), (14, 19), (20, 25), (26, 36), (37, 45), (46, 60))), ('T', 'abc-vaska-t', ((1, 12), (13, 18), (19, 23), (24, 36), (37, 46), (47, 64)))):
    for k, r in enumerate(delar, 1): tag(f'ABC väska {b} {k}/6', 'sv', f'produktion/youtube/alfabet/{m}/rost.txt', f'alfabet/abc-vaska-{b.lower()}/tagning-{k}.mp3', f'alfabet/abc-vaska-{b.lower()}', r)
# Sist: 122, 123, 111, ABC väska B, M, R och L. Sanna 26/12: "ja" på frågan om de får spelas in den 28/12, en gång var; omtagningar kräver ett nytt ja
# 122 Bussen till hagen
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'122 hagen {k}/5', 'sv', f'avsnitt/122-bussen-till-hagen/rost-{f}.txt', f'bussen-till-hagen/tagning-{k}.mp3', 'bussen-till-hagen')
# 123 Bussen till Madagaskar
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'123 madagaskar {k}/5', 'sv', f'avsnitt/123-bussen-till-madagaskar/rost-{f}.txt', f'bussen-till-madagaskar/tagning-{k}.mp3', 'bussen-till-madagaskar')
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'111 skogen {k}/5', 'sv', f'{SKOG}/rost-{f}.txt', f'bussen-till-skogen/tagning-{k}.mp3', 'bussen-till-skogen')
for k, r in enumerate(((1, 11), (12, 17), (18, 24), (25, 35), (36, 44), (45, 57)), 1): tag(f'packa-b {k}/6', 'sv', 'produktion/youtube/alfabet/packa-b/rost.txt', f'alfabet/packa-b/tagning-{k}.mp3', 'alfabet/packa-b', r)
tag('packa-b 7 tillägg', 'sv', 'produktion/youtube/alfabet/packa-b/rost.txt', 'alfabet/packa-b/tagning-7.mp3', 'alfabet/packa-b', (61, 62))   # Sanna 29/12: "Yes, record them"; två nya repliker (hatten, filten), en tagning. Omtagningar kräver ett nytt ja
for b, delar in (('M', ((1, 13), (14, 19), (20, 25), (26, 36), (37, 45), (46, 61))), ('R', ((1, 12), (13, 18), (19, 23), (24, 35), (36, 45), (46, 61))),
                 ('L', ((1, 13), (14, 20), (21, 26), (27, 38), (39, 47), (48, 62)))):
    for k, r in enumerate(delar, 1): tag(f'ABC väska {b} {k}/6', 'sv', f'produktion/youtube/alfabet/abc-vaska-{b.lower()}/rost.txt', f'alfabet/abc-vaska-{b.lower()}/tagning-{k}.mp3', f'alfabet/abc-vaska-{b.lower()}', r)
# 125 Älgen dukar till fika (Kritans matte, piloten). Sanna 26/12: "Approve, queue the voice" efter animatiken; en tagning, 44 rader (rad 44, "Hej då, lilla fågeln!", lades till 26/12 kväll efter granskningen; Sanna 27/12: "Keep the line"). Räkneorden tas ur röstbanken. Omtagningar kräver ett nytt ja
tag('125 Älgen dukar till fika', 'sv', 'avsnitt/125-algen-dukar-till-fika/rost.txt', 'algen-dukar-till-fika/tagning-1.mp3', 'algen-dukar-till-fika')
# 124 Bussen till Paris. Sanna 26/12: "Ja, lägg i kön" på frågan om rösten ska med i inspelningskön 28/12; en tagning per del. Omtagningar kräver ett nytt ja
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'124 paris {k}/5', 'sv', f'avsnitt/124-bussen-till-paris/rost-{f}.txt', f'bussen-till-paris/tagning-{k}.mp3', 'bussen-till-paris')
# 126 Bussen till Köpenhamn och 127 Bussen till Stockholm. Sanna 27/12: "Spela in rösten för 126 och 127 28 dec"; en tagning per del, en gång var. Omtagningar kräver ett nytt ja
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'126 köpenhamn {k}/5', 'sv', f'avsnitt/126-bussen-till-kopenhamn/rost-{f}.txt', f'bussen-till-kopenhamn/tagning-{k}.mp3', 'bussen-till-kopenhamn')
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'127 stockholm {k}/5', 'sv', f'avsnitt/127-bussen-till-stockholm/rost-{f}.txt', f'bussen-till-stockholm/tagning-{k}.mp3', 'bussen-till-stockholm')   # rad 36, 37 och 55 bytta från hyddan till tåget 27/12 (Sanna i managersessionen: "Ja, spela in", "spela in imorgon")
# 128 Bussen till Berlin och 129 Bussen till Tokyo. Sanna 27/12: "Spela in rösten för 128 och 129 också 28 dec"; en tagning per del, en gång var. Omtagningar kräver ett nytt ja
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'128 berlin {k}/5', 'sv', f'avsnitt/128-bussen-till-berlin/rost-{f}.txt', f'bussen-till-berlin/tagning-{k}.mp3', 'bussen-till-berlin')
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'129 tokyo {k}/5', 'sv', f'avsnitt/129-bussen-till-tokyo/rost-{f}.txt', f'bussen-till-tokyo/tagning-{k}.mp3', 'bussen-till-tokyo')
# 130 Bussen till Washington, 131 Bussen till Brasilia och 132 Bussen till Kapstaden. Sanna 27/12: "Spela in rösten för 130–132 också 28 dec"; en tagning per del, en gång var. Omtagningar kräver ett nytt ja
for n, m, s_ in (('130 washington', 'avsnitt/130-bussen-till-washington', 'bussen-till-washington'), ('131 brasilia', 'avsnitt/131-bussen-till-brasilia', 'bussen-till-brasilia'), ('132 kapstaden', 'avsnitt/132-bussen-till-kapstaden', 'bussen-till-kapstaden')):
    for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'{n} {k}/5', 'sv', f'{m}/rost-{f}.txt', f'{s_}/tagning-{k}.mp3', s_)
# Kritans matte, sex korta filmer (inslag till mixar). Sanna 27/12: "Approve and queue"; en tagning, 51 rader, en gång. Räkneorden tas ur röstbanken och sju rader ur 125. Omtagningar kräver ett nytt ja
tag('Kritans matte korta', 'sv', 'produktion/kritans-matte/korta/rost.txt', 'kritans-matte-korta/tagning-1.mp3', 'kritans-matte-korta')
# 133 Vad gör räven. Sanna 27/12: "Blå, spela in"; provat samma kväll men kontot hade 0 krediter. En tagning, 60 rader, en gång. Omtagningar kräver ett nytt ja
tag('133 Vad gör räven', 'sv', 'avsnitt/133-vad-gor-raven/rost.txt', 'vad-gor-raven/tagning-1.mp3', 'vad-gor-raven')
# ABC väska V, D, G och F. Sanna 28/12 kl. 09: "Ja, spela in ABC väska V, D, G och F med Malin i dag, lägg dem i kön före 16.20"; sex tagningar per film, en gång var. Omtagningar kräver ett nytt ja
for b, delar in (('V', ((1, 12), (13, 19), (20, 25), (26, 37), (38, 47), (48, 62))), ('D', ((1, 13), (14, 19), (20, 25), (26, 36), (37, 45), (46, 61))),
                 ('G', ((1, 12), (13, 18), (19, 25), (26, 37), (38, 46), (47, 61))), ('F', ((1, 14), (15, 20), (21, 26), (27, 38), (39, 47), (48, 62)))):
    for k, r in enumerate(delar, 1): tag(f'ABC väska {b} {k}/6', 'sv', f'produktion/youtube/alfabet/abc-vaska-{b.lower()}/rost.txt', f'alfabet/abc-vaska-{b.lower()}/tagning-{k}.mp3', f'alfabet/abc-vaska-{b.lower()}', r)

# 134 Bussen till London. Sanna 28/12: "beställ rösten till London när filmen är klar"; en tagning per del, en gång. Sanna 28/12 kväll: "record 134 london too", inspelad. Omtagningar kräver ett nytt ja
for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'134 london {k}/5', 'sv', f'avsnitt/134-bussen-till-london/rost-{f}.txt', f'bussen-till-london/tagning-{k}.mp3', 'bussen-till-london')
# 138 Australien, 139 Indien och 140 Kuba. Sanna 28/12 kväll: "Ja, spela in" (5 733 tecken); en tagning per del, en gång. Omtagningar kräver ett nytt ja
for n, l in ((138, 'australien'), (139, 'indien'), (140, 'kuba')):
    for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'{n} {l} {k}/5', 'sv', f'avsnitt/{n}-bussen-till-{l}/rost-{f}.txt', f'bussen-till-{l}/tagning-{k}.mp3', f'bussen-till-{l}')

# 135 Rom, 136 Oslo och 137 Helsingfors. Sanna 29/12: "Bilderna i 135 Rom, 136 Oslo och 137 Helsingfors är godkända, spela in Malins röst till dem och dela tagningarna"; en tagning per del, en gång. Omtagningar kräver ett nytt ja
for n, l in ((135, 'rom'), (136, 'oslo'), (137, 'helsingfors')):
    for k, f in enumerate(('1', '2', '3-fika', '4', '5'), 1): tag(f'{n} {l} {k}/5', 'sv', f'avsnitt/{n}-bussen-till-{l}/rost-{f}.txt', f'bussen-till-{l}/tagning-{k}.mp3', f'bussen-till-{l}')


def las(p):
    namn, spr, manus, rader, ut, klar, id_, ja = p
    L = [l.strip() for l in open(manus) if l.strip()]
    if rader: L = L[rader[0] - 1:rader[1]]
    if id_: L = [l for l in L if id_ in (l[:2], l.split('-')[0])]
    assert L, f'{namn}: inga rader i {manus}'
    ids = [l.split()[0] for l in L]; fil = f'{ut}/{ids[0]}.m4a' if id_ else ut
    finns = os.path.exists(fil) and os.path.getsize(fil) > 0 or bool(klar) and all(os.path.exists(f'{klar}/{i}.m4a') for i in ids)
    return L, len('\n\n'.join(re.match(r'\S+\s+(.+)', l)[1].strip() for l in L)), fil, finns


def spela(p, L, fil):
    namn, spr, manus, rader, ut, klar, id_, ja = p
    os.makedirs(os.path.dirname(fil), exist_ok=True)
    if id_: return subprocess.run(['python3', 'verktyg/eleven-repliker.py', manus, ut, '--sprak', spr, '--rost', ROST[spr], '--bara', id_]).returncode == 0
    if rader: manus = fil[:-4] + '.txt'; open(manus, 'w').write('\n'.join(L) + '\n')
    tmp = fil + '.del'   # eleven-tagning.py lämnar en tom fil när anropet misslyckas
    ok = subprocess.run(['python3', 'verktyg/eleven-tagning.py', manus, tmp, '--sprak', spr, '--rost', ROST[spr]]).returncode == 0 and os.path.getsize(tmp) > 0
    if ok: os.replace(tmp, fil)
    elif os.path.exists(tmp): os.remove(tmp)
    return ok


kor, val = sys.argv[1:2] == ['kor'], sys.argv[2:]
if sys.argv[1:] and not kor: sys.exit(__doc__)
valda = [p for p in KO if (any(p[0].startswith(v) for v in val) if val else p[7])] if kor else KO
if not valda: sys.exit(f'inget i kön börjar på {" ".join(val)}')
if kor:
    las_fil = open(__file__)
    try: fcntl.flock(las_fil, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError: sys.exit('kön körs redan i ett annat fönster')
summa, klara = {True: 0, False: 0}, 0
for ja in (True, False):
    grupp = [p for p in valda if p[7] == ja]
    if grupp: print(f'\n{"GODKÄNT" if ja else "VÄNTAR PÅ SANNAS JA"}', flush=True)
    for p in grupp:
        L, tecken, fil, finns = las(p)
        print(f'{"finns" if finns else "":6}{p[0]:26}{p[1]:4}{len(L):3} rader{tecken:6} tecken', flush=True)
        if finns: continue
        if kor:
            if not spela(p, L, fil): sys.exit(f'\nSTOPP vid {p[0]}: felet står ovanför. {klara} inspelade, {summa[True] + summa[False]} tecken. Kör samma kommando igen, det klara hoppas över.')
            open(f'{HAR}/logg.tsv', 'a').write(f'{time.strftime("%Y-%m-%d %H:%M")}\t{p[0]}\t{tecken}\t{fil}\n'); klara += 1
        summa[ja] += tecken
if kor: print(f'\nKLART: {klara} inspelade, {summa[True] + summa[False]} tecken. Nu: dela, kontrollera och rendera enligt README.md.')
else: print(f'\nKvar att spela in: {summa[True]} tecken godkända, {summa[False]} väntar på ja. Inget är inspelat av det här kommandot.')
