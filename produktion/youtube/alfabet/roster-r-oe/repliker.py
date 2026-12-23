#!/usr/bin/env python3
"""Skriver malin-<b>-recept-3.txt och olivia-<b>-recept-3.txt för ABC R, S, T, X, Y, Z, Å, Ä, Ö ur manusens repliker (2026-12-22).
Muren enligt receptet 2026-12-06: inget p-entill/p-vilken, n-kritan-<udda> i stället, x-nej glad och förvånad, inget "R, r, räv!"."""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
W, H, C, P, L, S = '[warm]', '[happy]', '[curious]', '[playful]', '[laughs]', '[surprised]'
# b: (bokstavens namn, extra i introt, ord1 [fil, svar, ordet], kompisen bestämd, viljan, frågan till kritan, udda [fil, ordet, "en …", bestämd, kommentarer, inte-raden],
#     bönen, ord2 [fil, svar, ordet], efter ord 2, ord3 [fil, svar, ordet], före ord 3, efter ord 3, extra före discot)
D = {
'r': ('Ärr', [], ('rav', 'En räv!', 'Räv'), 'räven',
  [('n-gungar', H, 'Titta, räven gungar!'), ('n-vill-snurra', W, 'Räven vill snurra något runt magen.'), ('n-inget-snurra', C, 'Men räven har inget att snurra med.')],
  ('n-rita-snurra', 'Kritan, kan du rita något att snurra med?'), ('boll', 'Boll', 'en boll', 'bollen', [('n-inget-hal', W, 'Bollen har inget hål!')], None),
  ('n-snurra-r', 'Något att snurra med, på Ärr, tack!'), ('rockring', 'En rockring!', 'Rockring'),
  [('n-ska-snurra', H, 'Nu ska räven snurra!'), ('n-runt', P, 'Runt, runt, runt!'), ('n-snurrar', H, 'Räven snurrar rockring!'), ('n-tack', H, 'Tack, kritan!'), ('n-flog', S, 'Oj! Rockringen flög iväg!'), ('n-nagon-kommer', C, 'Titta! Någon kommer.')],
  ('ren', 'En ren!', 'Ren'), [('n-hittade', H, 'Renen hittade rockringen!'), ('n-hej-renen', W, 'Hej, renen!'), ('n-renen-snurrar', H, 'Nu snurrar renen också!'), ('n-ger-tillbaka', W, 'Renen ger tillbaka rockringen.'), ('n-tillsammans', W, 'Räven och renen snurrar tillsammans.')], []),
's': ('Ess', [], ('sal', 'En säl!', 'Säl'), 'sälen',
  [('n-tittar-upp', C, 'Titta, sälen tittar upp.'), ('n-vill-sola', W, 'Sälen vill sola.'), ('n-ingen-sol', C, 'Men här finns ingen sol.')],
  ('n-rita-lyser', 'Kritan, kan du rita något som lyser?'), ('mane', 'Måne', 'en måne', 'månen', [('n-natt', C, 'Nu blir det ju natt!'), ('n-somnig', W, 'Sälen blir sömnig.')], None),
  ('n-lyser-s', 'Något som lyser, på Ess, tack!'), ('sol', 'En sol!', 'Sol'),
  [('n-varmt', W, 'Mmm! Varmt och mysigt.'), ('n-solar', W, 'Nu solar sälen.'), ('n-tack', H, 'Tack, kritan!'), ('n-nagon-kommer', C, 'Titta! Någon kommer.')],
  ('svan', 'En svan!', 'Svan'), [('n-hej-svanen', W, 'Hej, svanen!'), ('n-hals', C, 'Titta, svanens hals!'), ('n-som-s', H, 'Den ser ut som ett Ess!'), ('n-svan-sola', W, 'Svanen vill också sola.'), ('n-tillsammans', W, 'Sälen och svanen solar tillsammans.')], []),
't': ('Te', [], ('tvattbjorn', 'En tvättbjörn!', 'Tvättbjörn'), 'tvättbjörnen',
  [('n-klappar', H, 'Titta, tvättbjörnen klappar!'), ('n-vill-spela', W, 'Tvättbjörnen vill spela musik.'), ('n-later-lite', C, 'Men det låter så lite.')],
  ('n-rita-spela', 'Kritan, kan du rita något att spela på?'), ('groda', 'Groda', 'en groda', 'grodan', [('n-groda-spela', W, 'Grodan vill också spela!')], None),
  ('n-spela-t', 'Något att spela på, på Te, tack!'), ('trumma', 'En trumma!', 'Trumma'),
  [('n-bom', H, 'Bom, bom! Tvättbjörnen trummar!'), ('n-tack', H, 'Tack, kritan!'), ('n-horde', C, 'Någon hörde trumman!')],
  ('tupp', 'En tupp!', 'Tupp'), [('n-hej-tuppen', W, 'Hej, tuppen!'), ('n-sjunger-med', H, 'Tuppen sjunger med!'), ('n-tillsammans', W, 'Tvättbjörnen trummar och tuppen sjunger.')], []),
'z': ('Säta', [('n-sicksack', H, 'Den går sicksack!')], ('zebra', 'En zebra!', 'Zebra'), 'zebran',
  [('n-ett-paket', S, 'Titta, där uppe! Ett paket!'), ('n-vill-ha', W, 'Zebran vill ha paketet.'), ('n-for-hogt', C, 'Men det är för högt upp.')],
  ('n-rita-hamtar', 'Kritan, kan du rita något som hämtar paketet?'), ('sapbubbla', 'Såpbubbla', 'en såpbubbla', 'såpbubblan', [('n-inte-bara', W, 'En såpbubbla kan inte bära paket!'), ('n-later-som', C, 'Såpbubbla låter som Säta!')], 'Men såpbubbla börjar på Ess.'),
  ('n-flyger-z', 'Något som flyger, på Säta, tack!'), ('zeppelinare', 'En zeppelinare!', 'Zeppelinare'),
  [('n-upp', H, 'Upp till molnet!'), ('n-hoppar-pa', H, 'Hopp! Paketet hoppar på!'), ('n-till-zebran', W, 'Ett paket till zebran!'), ('n-tack', H, 'Tack, kritan!'), ('n-tittar-upp', C, 'Titta! Något tittar upp!'), ('n-vad-i-paketet', C, 'Vad finns i paketet?')],
  ('zucchini', 'En zucchini!', 'Zucchini'), [('n-fin', H, 'Vilken fin zucchini!'), ('n-tack-zepp', W, 'Tack, zeppelinaren!')], []),
'x': ('Eks', [('n-kryss-bokstav', C, 'Den ser ut som ett kryss!')], ('tax', 'En tax!', 'Tax'), 'taxen',
  [('n-tittar-kritan', C, 'Titta! Taxen tittar på kritan.'), ('n-vill-rita', H, 'Taxen vill också rita!')],
  ('n-rita-med', 'Kritan, kan du rita något att rita med?'), ('potta', 'Potta', 'en potta', 'pottan', [('n-inte-rita-potta', W, 'Man kan inte rita med en potta!')], 'Potta har inget Eks.'),
  ('n-rita-x', 'Något att rita med, med Eks, tack!'), ('vaxkrita', 'En vaxkrita!', 'Vaxkrita'),
  [('n-knuff', H, 'Knuff! Taxen ritar!'), ('n-ett-kryss', H, 'Ett kryss!'), ('n-som-x', C, 'Det ser ut som Eks!'), ('n-tack', H, 'Tack, kritan!'), ('n-vad-ritar-taxen', C, 'Vad ritar taxen nu?')],
  ('kex', 'Ett kex!', 'Kex'), [('n-pa-riktigt', W, 'Taxen ritade ett kex, och det blev på riktigt!'), ('n-mums', H, 'Mums!'), ('n-duktig', W, 'Vilken duktig tax!')], []),
'y': ('Y', [('n-armar', H, 'Den sträcker upp armarna!')], ('yllenystan', 'Ett yllenystan!', 'Yllenystan'), 'yllenystanet',
  [('n-snogubbe', H, 'Titta, en snögubbe!'), ('n-ingenting', C, 'Snögubben har ingenting på huvudet.'), ('n-gora-fin', W, 'Yllenystanet vill göra snögubben fin.')],
  ('n-rita-fint', 'Kritan, kan du rita något fint till snögubben?'), ('glass', 'Glass', 'en glass', 'glassen', [('n-glass-huvud', L, 'En glass på huvudet!')], None),
  ('n-fint-y', 'Något fint, på Y, tack!'), ('yllemossa', 'En yllemössa!', 'Yllemössa'),
  [('n-nu-fin', H, 'Nu är snögubben fin!'), ('n-tack', H, 'Tack, kritan!'), ('n-pinnarna', C, 'Titta! Snögubben rör på pinnarna!'), ('n-vill-vinka', W, 'Snögubben vill vinka.'), ('n-rita-pinnarna', P, 'Kritan, rita något till pinnarna!')],
  ('yllevantar', 'Yllevantar!', 'Yllevantar'), [('n-vinkar', H, 'Snögubben vinkar!'), ('n-sager-hej', W, 'Snögubben säger hej till yllenystanet!')], []),
'aa': ('Å', [], ('asna', 'En åsna!', 'Åsna'), 'åsnan',
  [('n-en-bat', H, 'Titta, en båt!'), ('n-vill-leka', W, 'Åsnan vill leka med båten.'), ('n-langt-ute', C, 'Oj! Båten är långt ute.'), ('n-nar-inte', W, 'Åsnan når inte.')],
  ('n-rita-hit', 'Kritan, kan du rita något, så att båten kommer hit?'), ('bil', 'Bil', 'en bil', 'bilen', [('n-inte-vatten', W, 'Bilen kan inte åka på vattnet!')], None),
  ('n-till-baten', 'Något till båten, på Å, tack!'), ('ara', 'En åra!', 'Åra'),
  [('n-ror', H, 'Åran ror båten!'), ('n-nu-nar', H, 'Nu når åsnan båten.'), ('n-tack', H, 'Tack, kritan!'), ('n-nagon-bor', C, 'Oj! Någon bor i vattnet.')],
  ('al', 'En ål!', 'Ål'), [('n-hej-alen', W, 'Hej, ålen!'), ('n-al-aka', W, 'Ålen vill också åka båt!'), ('n-tillsammans', W, 'Åsnan och ålen leker med båten.')], []),
'ae': ('Ä', [], ('alg', 'En älg!', 'Älg'), 'älgen',
  [('n-rutschkana', H, 'Titta, en rutschkana!'), ('n-vill-aka', W, 'Älgen vill åka rutschkana.'), ('n-for-liten', C, 'Oj! Rutschkanan är för liten för älgen.')],
  ('n-rita-aka', 'Kritan, kan du rita något som kan åka rutschkana?'), ('ballong', 'Ballong', 'en ballong', 'ballongen', [('n-flyger', W, 'Ballongen åker inte, den flyger!')], None),
  ('n-aka-ae', 'Något som kan åka rutschkana, på Ä, tack!'), ('agg', 'Ett ägg!', 'Ägg'),
  [('n-wiii', H, 'Wii! Ägget åker rutschkana!'), ('n-tack', H, 'Tack, kritan!'), ('n-vad-rullar', C, 'Oj! Vad rullar där?')],
  ('apple', 'Ett äpple!', 'Äpple'), [('n-apple-aka', W, 'Äpplet vill också åka!'), ('n-wiii-2', H, 'Wii!'), ('n-en-gang-till', H, 'En gång till!'), ('n-wiii-3', H, 'Wii!')], []),
'oe': ('Ö', [], ('odla', 'En ödla!', 'Ödla'), 'ödlan',
  [('n-en-lek', W, 'Ödlan vill leka en lek.'), ('n-golvet-havet', P, 'Vi leker att golvet är havet!'), ('n-i-havet', S, 'Oj! Nu står ödlan i havet!'), ('n-behover', C, 'Ödlan behöver något att stå på.')],
  ('n-rita-sta', 'Kritan, kan du rita något som ödlan kan stå på?'), ('gris', 'Gris', 'en gris', 'grisen', [('n-simmar', H, 'Grisen simmar!'), ('n-ingen-o', W, 'Men en gris är ingen ö.')], None),
  ('n-sta-oe', 'Något att stå på, på Ö, tack!'), ('o', 'En ö!', 'Ö'),
  [('n-hopp-on', H, 'Hopp! Nu står ödlan på ön.'), ('n-tack', H, 'Tack, kritan!'), ('n-nagon-flyger', C, 'Oj! Någon flyger där.')],
  ('orn', 'En örn!', 'Örn'), [('n-hej-ornen', W, 'Hej, örnen!'), ('n-over-havet', W, 'Örnen flyger över havet.'), ('n-de-tva', H, 'Nu är de två på ön!'), ('n-havet-borta', C, 'Nu är havet borta!')],
  [('n-a-till-oe', H, 'Ö är den sista bokstaven. Från A till Ö!')]),
}
TONER = {'z': ('Säta!', 'Sä-ta!', 'Säta! Säta!', 'Sä-ta!', 'Säta?', 'Säta! Säta!'), 'x': ('Eks!', 'E-eks!', 'Eks! Eks!', 'E-eks!', 'Eks?', 'Eks! Eks!'), 'ae': ('Ä!', 'Ä-ä!', 'Ä!', 'Ä-ä!', 'Ä?', 'Ä!')}
fil = lambda s: s.lower().translate(str.maketrans('åäö', 'aao'))
def malin(b):
    N, intro, o1, komp, vilja, rita, udd, bon, o2, efter2, o3, efter3, slut = D[b]; k = fil(komp)
    borj = lambda o, ocksa: f'{o[2]} har {"också " if ocksa else ""}ett Eks!' if b == 'x' else f'{o[2]} börja{"r"} {"också " if ocksa else ""}på {N}!'
    if b == 'oe': o2b = 'Ön heter precis som bokstaven!'
    else: o2b = borj(o2, True)
    r = [('p-hej-hej-kort', W, 'Hej hej!'), ('p-kritan-ritar', W, 'Titta! Kritan ritar en bokstav.'), (f'p-bokstaven-{b}', H, f'Bokstaven {N}!'), *intro,
      (f'n-hej-{b}', W, f'Hej på dig, {N}!'), ('n-ska-vi-leka', C, f'Ska vi leka tillsammans, {N}?'), ('n-ja-vad-kul', H, 'Ja! Då börjar vi!'), ('n-vad-ritar-nu', C, 'Vad ritar kritan nu?'),
      ('p-hmm', C, 'Hmm …'), ('p-vem', C, 'Vem är det?'), (f'p-{o1[0]}', H, o1[1]), (f'p-{o1[0]}-{b}', W, borj(o1, False)), (f'n-hej-{k}', W, f'Hej hej, {komp}!'), *vilja,
      (rita[0], P, rita[1]), ('n-vad-sa-du', C, f'Vad säger du, {komp}?'), (f'n-maste-{b}', C, 'Ska det ha ett Eks?' if b == 'x' else f'Ska det börja på {N}?'), ('n-kan-du-kritan', P, 'Hörde du det, kritan?'),
      ('p-vad-blir', C, 'Vad blir det?'), (f'p-{udd[0]}', C, f'{udd[1]}?'), (f'p-en-{udd[0]}', S, f'Oj, {udd[2]}!'), ('n-busiga', L, 'Ha ha! Busiga kritan!'), *udd[4],
      (f'p-{udd[0]}-inte', W, udd[5] or f'{udd[1]} börjar inte på {N}.'), (f'p-hej-da-{fil(udd[3])}', W, f'Hej då, {udd[3]}!'), ('p-engang', H, 'Vi provar igen!'), (bon[0], P, bon[1]),
      (f'p-{o2[0]}', H, o2[1]), (f'p-ocksa-{o2[0]}', W, o2b), *efter2, (f'p-{o3[0]}', H, o3[1]), (f'p-ocksa-{o3[0]}', W, borj(o3, True)), *efter3,
      ('p-nuleker', H, 'Nu leker vi med klossarna!'), ('n-titta-noga-1', C, f'Titta noga på {komp}.'), (f'n-var-ar-{k}', C, f'Var är {komp} nu?'), ('n-dar-ar-den', H, f'Där är {komp}!'),
      (f'n-kritan-{udd[0]}', L, f'Ha ha! Kritan släppte ner {udd[3]}!'), (f'p-inte-{b}', C, 'Vilken har inget Eks?' if b == 'x' else f'Vilken börjar inte på {N}?'),
      (f'n-tre-pa-{b}', W, f'{o1[2]}, {o2[2].lower()}, {o3[2].lower()}.'), (f'p-alla-{b}', H, 'Alla tre har ett Eks!' if b == 'x' else f'Alla tre börjar på {N}!'), *slut,
      ('p-nu-dansar', H, 'Nu blir det disco!'), (f'n-{k}-dansar', H, f'Titta, {komp} dansar!'), ('p-hej-da-slut', W, 'Hej då! Vi ses!')]
    if b == 'y': r = [(n, t, 'Yllevantar börjar också på Y!') if n == 'p-ocksa-yllevantar' else (n, t, x) for n, t, x in r]
    namn = [x[0] for x in r]; assert len(namn) == len(set(namn)), (b, [n for n in namn if namn.count(n) > 1])
    return r
def olivia(b):
    N = D[b][0]; g = TONER.get(b, (f'{N}!', f'{N}-{N.lower()}!', f'{N}! {N}!', f'{N}-{N.lower()}!', f'{N}?', f'{N}! {N}!'))
    return list(zip(('x-glad', 'x-halsar', 'x-ja', 'x-nej', 'x-undrar', 'x-hejda'), (H, W, H, S, C, '[cheerful]'), g))
if __name__ == '__main__':
    for b in D:
        for vem, r in (('malin', malin(b)), ('olivia', olivia(b))):
            open(f'abc-{b}-recept-3/{vem}-{b}-recept-3.txt', 'w').write(''.join(f'{n}  {t} {x}\n' for n, t, x in r))
        print(b, len(malin(b)), sum(len(x) + len(t) + 2 for _, t, x in malin(b)))
