# Räknefilm 03 – Ett löv

Talet ett, i formen **berättelsen först** ([`format/rakna.md`](../../../../../format/rakna.md), Sanna 2026-12-06): en riktig liten berättelse i Kritans bok, **en** räkning ord för ord, och talet kommer igen i förbifarten. Förlagor: [01 Snögubbens knappar](../01-snogubbens-knappar/manus.md) och [02 Fyra morötter](../02-fyra-morotter/manus.md). Liggande 16:9, höstboken (063), räven (höst = räven), ca 80 s, sista bilden = första.

Kärnan *Ett löv* i [`plan-tal-1-4.md`](../plan-tal-1-4.md) (fyra räkningar, gisspaus, *"Inget löv"*) gäller inte längre. Lövet på rävens kropp som räven letar efter finns kvar, men nu i svansen.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ förslag 6/12, väntar på Sanna | den här filen |
| 2 · Rekvisita | – inga nya bilder: lövet ritas med kritan ur `assets/rekvisita/lov/`, ekorren och ekollonet finns | |
| 3 · Röst | – väntar på grind 1. 14 nya repliker (krediter: fråga först), 4 lånas | |
| 4 · Ljud | – bara befintliga | |
| 6a · Stillbilder | – | |
| 6b · Förhandsvisning | – | |

## Kärnan

| | |
|---|---|
| **Talet** | ett: ett stort löv, ett ekollon |
| **Figur, plats** | räven, höstuppslaget i boken (063: eken, lövhögen, stubben) |
| **Statist** | ekorren, platt kort som i 063 |
| **Problemet** | det börjar regna och räven blir blöt |
| **Kritan hjälper** | ritar **ett** stort rött löv som räven håller över huvudet som ett paraply. Filmens enda räkning ord för ord: *"Ett."* |
| **Händelsen** | vinden tar lövet, och det fastnar i rävens yviga svans. Räven letar överallt, barnet ser lövet hela tiden |
| **Det roliga** | räven snurrar ett varv efter sin egen svans (lugnt, ingen 2D-vändning: räven tittar över axeln, svansen viftar fram) och hittar lövet där |
| **Talet i förbifarten** | ett ekollon dunsar ner till ekorren: *"Ett ekollon!"* |
| **Slutbilden** | räven och ekorren under lövet, regnet slutar, solen tittar fram |

Barnets del: se lövet i svansen före räven (det syns hela tiden i bild), och vänta på att räven ska titta bakåt.

## Så går det till (ca 80 s)

| Rad | Bild (16:9) | Malin |
|---|---|---|
| oppna | Boken öppnas, korten reser sig, kameran glider in till räven | – |
| hej | Halvbild. Räven vinkar och svarar hej | Hej räven! |
| droppe | En droppe landar på rävens nos (plipp). Räven skelar på den. Fler droppar, glest regn som i 063 | Oj! Det regnar. |
| blot | Närbild: räven skakar på sig, öronen sjunker, lite trumpen | Räven blir blöt. |
| prat | Räven pratar och tittar upp mot himlen | Vad sa du? · Ska kritan rita något att ha över huvudet? |
| bra | Ja! Ett litet skutt. Kritan kommer in | Ja, bra idé! |
| rita | Kameran glider in över räven. Kritan ritar ett stort rött löv, kontur och sedan bilden. Räknaren visar 1 på ordet | Ett. |
| lov | Kritan flyger ut. Lövet glimtar, räknaren tas bort | Ett stort löv! · Tack, kritan! |
| paraply | Räven håller lövet över huvudet med båda tassarna. Dropparna studsar på lövet (plipp, plipp), räven fnissar | Ett löv som paraply! |
| vind | Vindpust (`vind-host`), löv yr. Lövet lyfts ur tassarna och flyger ut ur bild åt höger, bakom räven. Reaktionsslag: räven står blöt igen, stora ögon | Oj! Lövet blåste bort! |
| leta | Räven tittar bakom eken, i lövhögen (löv yr upp), åt vänster. Lövet sitter i svansen hela tiden och vickar när svansen viftar (4 s utan ord efter frågan) | Var är lövet? |
| svansen | Räven tittar över axeln, ser svansen, stora ögon, fnissar och tar lövet | Där är det! · I svansen! |
| ekorren | Under en gren tittar ekorren fram, blöt, och darrar | Oj, vem är det? · Hej, ekorren! · Ekorren är också blöt. |
| dela | Räven håller fram lövet, ekorren skuttar in under det. Båda torra | Nu är båda torra. |
| ekollon | Ett ekollon dunsar ner bredvid dem. Ekorren tar det | Ett ekollon! · Varsågod, ekorren! |
| sol | Regnet glesnar och slutar, solen tittar fram. Räven sänker lövet | Titta! Solen! |
| hejda | Alla i bild. Räven vinkar, ekorren viftar på svansen | Hej då, ekorren! · Hej då, räven! |
| stang | Korten fälls ner, pärmen slår igen, samma bild som den första | – |

## Malins repliker

Nya (v4, Malin, en fil per replik med `verktyg/eleven-repliker.py`, grannarnas text som sammanhang), i `assets/ljud/roster/rakna-ett-lov/`:

```
01-hej-raven  [happy] Hej räven!
02-det-regnar  [surprised] Oj! Det regnar.
03-raven-blir-blot  [warm] Räven blir blöt.
04-over-huvudet  [curious] Ska kritan rita något att ha över huvudet?
05-ett-stort-lov  [happy] Ett stort löv! [warm] Tack, kritan!
06-lov-som-paraply  [happy] Ett löv som paraply!
07-lovet-blaste-bort  [surprised] Oj! Lövet blåste bort!
08-var-ar-lovet  [curious] Var är lövet?
09-dar-ar-det-i-svansen  [happy] Där är det! I svansen!
10-ekorren-blot  [warm] Hej, ekorren! Ekorren är också blöt.
11-bada-torra  [happy] Nu är båda torra.
12-ett-ekollon  [happy] Ett ekollon! [warm] Varsågod, ekorren!
13-titta-solen  [happy] Titta! Solen!
14-hej-da-alla  [warm] Hej då, ekorren! Hej då, räven!
```

Lånas ur `assets/ljud/roster/rakna-snogubbens-knappar/`: *"Vad sa du?"* (19), *"Ja, bra idé!"* (21), *"Ett."* (02), *"Oj, vem är det?"* (28).

## Regelkoll

- [x] Berättelsen först: problemet är regnet. En räkning ord för ord (*"Ett."*), inga gisspauser.
- [x] Räknaren bara under räkningen.
- [x] Inga djurnamn. 1 figur, ekorren är statist.
- [x] Leta, inte göra: barnet letar efter lövet, som syns hela tiden.
- [x] Inget går genom något: lövet flyger bakom räven och fastnar i svansen utanför kroppen, ekorren skuttar in under lövet från sidan.
- [x] Reaktionsslag efter droppen, vindpusten och svansen.
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.

## Teknik

- Ny scen i den här mappen (`scen/rader.mjs` + `scen.js`) från 01:s scen, med 063:s höstuppslag och rävens rigg (`raven-rut`, `cut-tunn/`). Regnet ur 063 (glesare, långsammare).
- Rävens pose med lövet över huvudet är ny: båda armarna upp, lövet sitter i tassarna som riggens sak.
- Lövet i svansen följer svansens vridning (sitter vid spetsen, vickar med).

## Öppet (Sannas val i grind 1)

1. **Lövet i svansen** eller **på huvudet** (räven tittar upp och ser det, enklare att bygga)?
2. ***"Ska kritan rita något att ha över huvudet?"*** eller ska kritans teckning vara en gissning (*"Vad ritar kritan?"* … *"Ett löv!"*)?
