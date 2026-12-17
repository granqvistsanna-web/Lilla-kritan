# Mix 10, Alla färgsångerna (2026-12-17, UTKAST 1): tio färgsånger, före varje en Gissa teckningen med en sak i sångens färg (nya-mixar-plan.md, A).
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Övergångens färg = delens egen färg. Aldrig samma färg två gånger i rad: en sång efter sin egen Gissa får den speglade bilden (-h). c (regnbåge) en gång, in i turkos som i Mix 8.
# Gissa raketen (silver) och Gissa påfågeln (turkos) in 17/12. Silversången får b-9aa1b0 (spiral i samma färg), eftersom a-9aa1b0 inte har någon -h och Gissa raketen redan använder den.
# Fält 4 och 5 räknas från delens början (8:e fältet): slut i filmen minus början. 013: 156,77 - 9,9 = 146,87. 011: 231,37 - 9,9 = 221,47. 019: 212,5 - 11,3 = 201,2. 007 v2: 226,0 - 9,0 = 217,0.
# Lila, grön, orange, blå, silver, turkos: som i Mix 8 (se mix-8/delar.sh).
# Nya fyra, mätta 17/12 (tre kontroller per sång):
#  - Slut: verktyg/iris-start.py (sista bildrutan före kritirisen som stänger avsnittet). Filmerna 013, 011, 019 och 007 v2 har inget prenumerera-kort, bara irisen; mixens kort kommer efter. Bild och ljud slutar samma ruta, uttoning 0,5 s.
#    Sången kontrollerad mot slutet: 013 sista ord "Hej då, brandbil! Tut, tut, tut!" klart ca 151,9, irisen 156,77 (efter det bara instrumentalt slut).
#    011 sista "Hej då!" klart ca 226,4, irisen 231,37 (bara outro efter). 019 sista "Hej då" klart ca 211,6 (energi sjunker 211,3–211,7), irisen 212,5.
#    007 v2: se nedan.
#  - Början (8:e fältet): bildrutor var 0,25 s från 8,25. 013 och 011 har eget kritsvep (rött, gult) som först är klart vid ca 9,75, då kritan syns på rent papper: start 9,9 som Mix 8:s turkos (introt 8,7 + 1,2).
#    007 v2: papperet är fullt vid ca 8,5, kritan kommer in och ritar, start 9,0 som Mix 4. 019: papperet fullt vid ca 10,75, kritan kommer in vid 12, start 11,3 som Mix 4.
# 007 v2: sången har inget sjunget hej då. Sista refrängen "Brunt, brunt, brunt – mums!" (sångtid ca 3:14–3:18) går ca 1 s förbi irisen (irisen startar 226,0, filmtid = sångtid + 29): sista "mums!" ligger under irisen och klipps bort.
#   Slutet 226,0 med 0,3 s uttoning är det rena kompromissvalet, annars syns irisens svarta bild. Bestäm om slutet ska flyttas.
# Claude 2026-12-17: röd, gul, brun och blå spelar vidare in i sin egen iris (röd ca 2,5 s, brun "mums!" ca 3 s, blå 2 s),
# och sången klipps aldrig. De tas ur kallor/ (frys.sh): bilden står still på sista rena bilden före irisen, ljudet är orört.
# Slut (sångtid): röd 159,5 (musiken tystnar 159,4), gul 232,6 (sista tonen 231,7, svans till ca 232,5), brun 228,9 (svansen tystnar).
# Utkast 2 (Sanna 2026-12-17, 3:15 "highlight colors of all gissa teckningen"): Gissa renderas med --farg <färg> (-mix-farg.mp4): svaret blir "En blå hink!" (roster/fargord/) och ett klistermärke i färgen slås upp uppe till vänster, som i 092.
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "gissa|$G/frukt-och-gronsaker/tomat/tomat-liggande-mix-farg.mp4|a-de4b2b||||Gissa teckningen: tomaten"
  "sang|kallor/013-fryst.mp4|a-de4b2b-h|149.6|149.6|0.5|Röda sången|9.9"
  "gissa|$G/lekplatsen/hink/hink-liggande-mix-farg.mp4|a-3b8fe0||||Gissa teckningen: hinken"
  "sang|kallor/bla-fryst.mp4|a-3b8fe0-h||||Blå sången"
  "gissa|$G/frukt-och-gronsaker/banan/banan-liggande-mix-farg.mp4|a-f7c225||||Gissa teckningen: bananen"
  "sang|kallor/011-fryst.mp4|a-f7c225-h|222.7|222.7|0.6|Gula sången|9.9"
  "gissa|$G/frukt-och-gronsaker/aubergine/aubergine-liggande-mix-farg.mp4|a-8e44c9||||Gissa teckningen: auberginen"
  "sang|$A/008-lila-cykeln/film/avsnitt-008-final.mp4|a-8e44c9-h|225.0|225.0|0.3|Lila sången|9.0"
  "gissa|$G/frukt-och-gronsaker/apelsin/apelsin-liggande-mix-farg.mp4|a-f28d3c||||Gissa teckningen: apelsinen"
  "sang|$A/006-orange-baten/v2/film/avsnitt-006-v2.mp4|a-f28d3c-h|212.90|212.90|0.5|Orangea sången|9.0"
  "gissa|$G/frukt-och-gronsaker/gurka/gurka-liggande-mix-farg.mp4|a-4fae4a||||Gissa teckningen: gurkan"
  "sang|$A/014-grona-traktorn/film/avsnitt-014-v2-grovklipp.mp4|a-4fae4a-h|206.40|206.40|0.5|Gröna sången|7.32"
  "gissa|$G/bondgarden/gris/gris-liggande-mix-farg.mp4|a-f3a1bb||||Gissa teckningen: grisen"
  "sang|$A/019-rosa-favoritfarg/film/avsnitt-019.mp4|a-f3a1bb-h|201.20|201.20|0.5|Rosa sången|11.3"
  "gissa|$G/fordon/raket/raket-liggande-mix-farg.mp4|a-9aa1b0||||Gissa teckningen: raketen"
  "sang|$A/071-silverraketen/film/avsnitt-071.mp4|b-9aa1b0|167.9|167.9|0.6|Silversången|8.7"
  "gissa|$G/frukost/kanelbulle/kanelbulle-liggande-mix-farg.mp4|a-a8784e||||Gissa teckningen: kanelbullen"
  "sang|kallor/007-fryst.mp4|a-a8784e-h|219.9|219.9|0.3|Bruna sången|9.0"
  "gissa|$G/djur/pafagel/pafagel-liggande-mix-farg.mp4|a-1c9c9a||||Gissa teckningen: påfågeln"
  "sang|$A/070-turkosa-ubaten/film/avsnitt-070.mp4|c-000000-h|160.90|160.90|0.5|Turkosa sången|9.9"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera|0.75"
)
