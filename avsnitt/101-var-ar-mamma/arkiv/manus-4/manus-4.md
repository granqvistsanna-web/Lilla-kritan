# Avsnitt 101 – Var är mamma? · manus 4 (bilderbok)

**Berättelsen på en rad:** en liten rosa dinosaurie leker med en trollslända, kommer ifrån sin mamma, får hjälp av en triceratops och kritan, ser mamma från en stor sten och hittar hem till henne.

Sanna 2026-12-20: *"in this da-1 lets skip the learning elements for now and just focus on storytelling. we will have a berättarröst malin but more like reading from a book narration, or we can try an old man narration storyteller"* och *"target audience is 3-4 yo"*.

Manus 3 ([`manus-3.md`](manus-3.md)) ligger orört. Manus 4 har samma scener och samma bilder, så att animationen i `utkast-5/` passar. Det nya är rösten: allt läses som ur en bok.

## Vad som ändrats mot manus 3

1. **Inget att lära.** Ingen fakta (*"De äter växter"*, *"stort och runt"*), ingen räkning (tre horn), inga frågor till barnet (*"Ser du …?"*, *"Vad blir det?"*, *"Hör du?"*) och inga gisspauser. Raderna 20–21 (hornen) blir en bild med en mening, räknaren och poppen per horn tas bort.
2. **Berättarröst som läser.** Dåtid, *"För länge, länge sedan …"*, hela meningar, en lugn sagoton. Malin pratar inte med dinon eller med barnet (inga *"Hej, dinon!"*), hon berättar.
3. **En båge med känslor:** glad (familjen) → orolig (var är mamma?) → modig (dit ska dinon gå) → ledsen (för kort) → tröstad (triceratopsen) → glad (stenen) → lättad (mamma!).
4. **Upprepning och rytm:** *"långt, långt"*, *"hit och dit"*, *"en stor, stor sten"*. Ropet återkommer med samma ord: *"Dinon ropade, precis som mamma."* (rad 11 och 41).
5. **Halsen som tråd:** mamma når högst upp (06) → dinons hals är för kort (16) → stenen gör dinon lång nog (32) → mamma böjer ner sin långa hals till dinon (41c).
6. **Slutet kommer fram.** Manus 3 slutade *"Lite närmare mamma"*. En bilderbok för 3–4 år ska sluta hemma: dinon ser mamma, springer dit och familjen är tillsammans. Det behöver **två–tre nya bilder** efter rad 41 (se *Att bestämma* för ett slut som passar dagens animation).
7. **Kritan finns kvar** som hjälpare i berättelsen, men ritar utan gissning.

Reglerna gäller som förut: inga djurnamn (dinon, mamma, triceratopsen, trollsländan), aldrig *ensam* eller *vilse*, marken kallas aldrig gräs, inget läskigt, handlingen före repliken.

## Manuset

**Rad** = radens id i `storyboard/rader-3.mjs`. **Nu** = radens längd i dag (s). **Läsning** = ungefärlig längd på repliken i lugn lästakt (ca 11 tecken/s, mät när den är inspelad). **Plats** = när repliken börjar i raden och vad som behöver ändras.

### Scen 1 – Familjen

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 01 | Vattenfallet, kameran drar ut till dalen | [warm] För länge, länge sedan låg en grön dal vid ett stort vattenfall. | 6,0 | 10,0 | börja 3,6 s in (i dag 5,8), när kameran nästan stannat |
| 02 | Titeln | – | | 4,5 | |
| 03 | Kranen ner till familjen | [warm] Där bodde en mamma med en lång, lång hals. | 4,0 | 5,9 | 1,6 s in, +0,3 s |
| 03b | De tre små på rad | [warm] Och hennes tre små barn. | 2,5 | 4,6 | som i dag |
| 04 | Den minsta tittar fram och vinkar | [happy] Den minsta var rosa och glad. Det var dinon. | 4,3 | 4,9 | 0,5 s in |
| 05 | Alla äter | [warm] Hela dagen åt de gröna blad. Mums. | 3,5 | 4,9 | som i dag |
| 06 | Mamma sträcker halsen upp i trädet | [warm] Mamma nådde ända upp i trädet. | 3,0 | 5,8 | som i dag |
| 06b | Mamma ropar, barnen kommer | [warm] När mamma ropade, kom alla barnen springande. | 4,3 | 7,3 | 3,0 s in |
| 06c | Alla hos mamma | – | | 2,0 | |

### Scen 2 – Trollsländan

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 07 | En blå trollslända framför dinons nos | [curious] En dag kom en liten blå trollslända flygande. | 4,7 | 5,4 | 0,6 s in |
| 08 | Dinon skuttar efter, familjen går iväg bakom | [happy] Dinon skuttade efter den, hit och dit, hit och dit. | 5,0 | 8,6 | 3,0 s in. Inget sägs om att familjen går |
| 09 | Trollsländan flyger upp, dinon vinkar | [warm] Så flög trollsländan iväg, högt upp mot himlen. | 4,5 | 5,4 | 0,6 s in |

### Scen 3 – Var är mamma?

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 10 | Dinon vänder sig om, ingen där | [curious] Dinon tittade sig omkring. Var var mamma? | 4,2 | 3,0 | 0,6 s in, **+1,8 s** |
| 11 | Dinon ropar, tystnad, mammas svar långt bort, skutt | [warm] Dinon ropade, precis som mamma. Och långt, långt bort svarade hon! | 6,3 | 9,0 | delas: första meningen 0,0 s in (före ropet, ropet flyttas till 2,6), andra efter svaret. **+1,5 s** |
| 12 | Utsikten mot berget, vattenfallet glimtar | [warm] Rösten kom från vattenfallet, där borta. | 3,8 | 4,6 | som i dag |
| 13 | Dinon tittar mot berget, nickar | [warm] Dinon tog ett djupt andetag. Dit skulle dinon gå! | 4,6 | 4,5 | 0,3 s in, litet rop efter |
| 13b | Kritan kommer in | [happy] Och kritan kom för att hjälpa till. | 3,6 | 3,2 | 0,4 s in, +0,6 s |

### Scen 4 – Kartan

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 14 | Kritan ritar vägen på kartan | [warm] Kritan ritade vägen, hela vägen från dinon till mamma. | 5,2 | 13,7 | 8,0 s in. Glimten på *dinon* och *mamma* som förut |

### Scen 5 – För kort

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 15 | Ormbunkar åt alla håll, dinon på tå, hoppar, blad i ansiktet | [curious] Snart kom dinon till höga, höga ormbunkar. | 4,5 | 9,4 | 1,0 s in, sedan dinons hopp utan ord (ett skämt, ingen paus för barnet) |
| 16 | Dinon tittar upp, sträcker halsen | [warm] Dinon sträckte på halsen. Men den var för kort. | 4,6 | 5,6 | som i dag |

### Scen 6 – Triceratopsen

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 17 | Tunga steg och tugg till höger | [curious] Då hördes tunga steg. Duns … duns. | 3,6 | 5,6 | som i dag, *duns* på stegen |
| 18 | Hornen vickar över ormbunkarna | [curious] Över ormbunkarna vickade två stora horn. | 4,2 | 9,0 | ingen gisspaus: **–3 s** |
| 19 | Triceratopsen kliver ut | [happy] Det var en snäll triceratops. | 2,7 | 7,1 | som i dag |
| 20 | Närbild på huvudet | [warm] Triceratopsen hade tre horn och ett glatt leende. | 4,8 | 5,9 | ingen gisspaus. Ingen räkning |
| 21 | ~~Tre horn~~ | **stryks** (räkningen) | | 5,5 | **–5,5 s** |
| 22 | Båda tuggar | [happy] De åt varsitt blad tillsammans. Mums. | 3,7 | 5,6 | som i dag |
| 23 | Triceratopsen sträcker sig | [curious] Triceratopsen sträckte sig också, så högt den kunde. | 5,1 | 5,5 | 0,3 s in |
| 24 | Sänker huvudet | [warm] Men inte ens triceratopsen kunde se vattenfallet. | 4,7 | 3,4 | **+1,4 s** |
| 25 | Dinon sätter sig, huvudet hänger | [warm] Dinon satte sig bland ormbunkarna och blev lite ledsen. | 5,3 | 6,9 | 2,2 s in, +0,6 s |
| 26 | Triceratopsen puffar på dinon | [warm] Triceratopsen puffade mjukt på dinon. Det kändes bra. | 4,9 | 4,7 | 0,6 s in, +0,8 s |

### Scen 7 – Stenen

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 27 | Kritan ritar något litet och runt | [curious] Då ritade kritan något litet och runt. | 4,0 | 9,0 | ingen gisspaus: –2 s |
| 28 | Stenen, dinon kliver upp och vinglar | [happy] Det blev en sten! Dinon klev upp på den. | 3,9 | 4,8 | som i dag |
| 29 | Dinon kliver ner, triceratopsen fnissar | [playful] Oj! Alldeles för liten. | 2,2 | 2,6 | som i dag |
| 30 | Kritan ritar en stor sten | [happy] Så kritan ritade en stor, stor sten. | 3,7 | 6,7 | 2,6 s in |
| 31 | Dinon skuttar | [happy] Dinon blev så glad! | 2,0 | 2,2 | som i dag |
| 32 | Dinon på den stora stenen, huvudet över topparna | [happy] Nu var dinon högre än ormbunkarna! | 3,4 | 7,3 | som i dag |

### Scen 8 – Stigen, hej då och mamma

| Rad | Det vi ser | Berättaren läser | Läsning | Nu | Plats |
|---|---|---|---|---|---|
| 33 | Utsikten: stigen med stora och små fotspår | [curious] Och där, mellan ormbunkarna, gick en stig med stora och små fotspår. | 6,4 | 7,1 | 0,4 s in, ingen frågepaus |
| 34 | Spåren glimtar | [happy] Det var mammas fotspår! Och syskonens. | 4,0 | 4,1 | som i dag |
| 35 | Längs stigen till vattenfallet | [warm] De gick hela vägen till vattenfallet. | 3,8 | 4,5 | som i dag |
| 36 | Kritan sätter fotspåret på kartan | [warm] Nu visste dinon vägen. | 2,2 | 11,0 | 7,6 s in som i dag. Märket utan fakta |
| 37 | Dinon och triceratopsen går | [warm] Triceratopsen följde med en bit på vägen. | 4,0 | ca 6 | som i dag |
| 38 | Ängens kant, triceratopsen nosar på en ormbunke | [warm] Vid ängens kant hittade triceratopsen massor av goda blad. | 5,4 | 5,1 | 0,4 s in, +0,5 s |
| 39 | Triceratopsen tuggar | [happy] Där ville den stanna och äta. | 2,9 | 4,0 | som i dag |
| 40 | Dinon vinkar, triceratopsen nickar | [warm] Dinon vinkade hej då, och tack för hjälpen. | 4,1 | 4,4 | som i dag |
| 41 | Dinon går mot berget, ropar. Svaret nära. Mammas huvud sticker upp över ormbunkarna | [warm] Dinon ropade, precis som mamma. Och nu svarade mamma alldeles nära! | 6,5 | 10,9 | delas som rad 11: första meningen före ropet, andra efter svaret |
| 41b **ny bild** (fil 41c) | Mamma kliver ut ur ormbunkarna, syskonen bakom | [happy] Där var mamma! Och syskonen också! | 3,6 | – | ca 5 s |
| 41c **ny bild** (fil 41d) | Dinon springer fram, mamma böjer ner halsen, nos mot nos | [warm] Dinon sprang fram, och mamma böjde ner sin långa hals. | 5,0 | – | ca 7 s |
| 41d **ny bild** (fil 41e) | Familjen tillsammans vid vattenfallet, syskonen runt dinon | [warm] Så var de tillsammans igen, hela familjen. | 3,9 | – | ca 6 s |
| 42 | Kritringen runt dinons ansikte | [warm] Snipp, snapp, snut, så var sagan slut. | 3,4 | 3,0 | 0,3 s in, +1,0 s |
| – | Prenumerera-kortet och outrot | | | | |

**Längden:** gisspauserna och raderna 20–21 tar bort ca 14 s, längre läsning lägger till ca 10 s, och slutet ca 18 s. Ungefär 4:45 mot manus 3:s 4:30.

## Replikerna att spela in

Hela blocket i en tagning (`eleven-tagning.py`), 48 repliker (rad 11 och 41 i två filer var, så att ropet hörs mellan dem):

```
01-for-lange-sedan  [warm] För länge, länge sedan låg en grön dal vid ett stort vattenfall.
03-lang-hals  [warm] Där bodde en mamma med en lång, lång hals.
03b-tre-sma-barn  [warm] Och hennes tre små barn.
04-den-minsta  [happy] Den minsta var rosa och glad. Det var dinon.
05-grona-blad  [warm] Hela dagen åt de gröna blad. Mums.
06-upp-i-tradet  [warm] Mamma nådde ända upp i trädet.
06b-mamma-ropade  [warm] När mamma ropade, kom alla barnen springande.
07-trollslanda  [curious] En dag kom en liten blå trollslända flygande.
08-hit-och-dit  [happy] Dinon skuttade efter den, hit och dit, hit och dit.
09-flog-ivag  [warm] Så flög trollsländan iväg, högt upp mot himlen.
10-var-var-mamma  [curious] Dinon tittade sig omkring. Var var mamma?
11a-dinon-ropade  [warm] Dinon ropade, precis som mamma.
11b-svarade-hon  [warm] Och långt, långt bort svarade hon!
12-fran-vattenfallet  [warm] Rösten kom från vattenfallet, där borta.
13-djupt-andetag  [warm] Dinon tog ett djupt andetag. Dit skulle dinon gå!
13b-kritan-kom  [happy] Och kritan kom för att hjälpa till.
14-kritan-ritade-vagen  [warm] Kritan ritade vägen, hela vägen från dinon till mamma.
15-hoga-ormbunkar  [curious] Snart kom dinon till höga, höga ormbunkar.
16-for-kort  [warm] Dinon sträckte på halsen. Men den var för kort.
17-tunga-steg  [curious] Då hördes tunga steg. Duns … duns.
18-tva-horn  [curious] Över ormbunkarna vickade två stora horn.
19-snall-triceratops  [happy] Det var en snäll triceratops.
20-glatt-leende  [warm] Triceratopsen hade tre horn och ett glatt leende.
22-varsitt-blad  [happy] De åt varsitt blad tillsammans. Mums.
23-strackte-sig  [curious] Triceratopsen sträckte sig också, så högt den kunde.
24-inte-ens  [warm] Men inte ens triceratopsen kunde se vattenfallet.
25-lite-ledsen  [warm] Dinon satte sig bland ormbunkarna och blev lite ledsen.
26-puffade  [warm] Triceratopsen puffade mjukt på dinon. Det kändes bra.
27-litet-och-runt  [curious] Då ritade kritan något litet och runt.
28-en-sten  [happy] Det blev en sten! Dinon klev upp på den.
29-for-liten  [playful] Oj! Alldeles för liten.
30-stor-sten  [happy] Så kritan ritade en stor, stor sten.
31-sa-glad  [happy] Dinon blev så glad!
32-hogre  [happy] Nu var dinon högre än ormbunkarna!
33-en-stig  [curious] Och där, mellan ormbunkarna, gick en stig med stora och små fotspår.
34-mammas-fotspar  [happy] Det var mammas fotspår! Och syskonens.
35-hela-vagen  [warm] De gick hela vägen till vattenfallet.
36-visste-vagen  [warm] Nu visste dinon vägen.
37-foljde-med  [warm] Triceratopsen följde med en bit på vägen.
38-goda-blad  [warm] Vid ängens kant hittade triceratopsen massor av goda blad.
39-stanna-och-ata  [happy] Där ville den stanna och äta.
40-hej-da-tack  [warm] Dinon vinkade hej då, och tack för hjälpen.
41a-ropade-igen  [warm] Dinon ropade, precis som mamma.
41b-alldeles-nara  [warm] Och nu svarade mamma alldeles nära!
41c-dar-var-mamma  [happy] Där var mamma! Och syskonen också!
41d-langa-hals  [warm] Dinon sprang fram, och mamma böjde ner sin långa hals.
41e-tillsammans  [warm] Så var de tillsammans igen, hela familjen.
42-snipp-snapp  [warm] Snipp, snapp, snut, så var sagan slut.
```

## Rösten

Två prov, samma fem rader (öppningen, när mamma är borta, återseendet och slutet), i `assets/ljud/roster/var-ar-mamma-4/prov/`:

- **Malin** (`zyfJspwEDo0sxPeFmtsn`, eleven_v4), läser som ur en bok, lugnare och varmare.
- **En äldre man**, *Robert – Mature, Calm* ur ElevenLabs bibliotek (`Cu8zBLZATMEvxva2xzc3`, svensk, skånsk dialekt, märkt *old*, berättarröst). Den enda svenska rösten i biblioteket som är märkt som äldre och berättande; övriga svenska berättarröster är medelålders.

## Inspelat (Sanna 2026-12-20: "go with brage", "stability 40%")

En tagning med **Brage – Nordic Storyteller** (`nEJYXtiAMFuP7hh9yoi4`, eleven_v4, stability 0,4, similarity 0,75, 2 426 tecken, 2:31) i `assets/ljud/roster/var-ar-mamma-4/`, delad med `dela-tagning.py`, ostädad. Roberts tagning ligger i `robert/`, Brage med stability 0,5 i `prov/brage-tagning-stab50.mp3`.

| Fil | Rad | Längd (s) |
|---|---|---|
| `01-for-lange-sedan` | 01 | 5,44 |
| `03-lang-hals` | 03 | 3,60 |
| `03b-tre-sma-barn` | 03b | 1,59 |
| `04-den-minsta` | 04 | 3,10 |
| `05-grona-blad` | 05 | 3,49 |
| `06-upp-i-tradet` | 06 | 2,11 |
| `06b-mamma-ropade` | 06b | 3,36 |
| `07-trollslanda` | 07 | 3,23 |
| `08-hit-och-dit` | 08 | 3,69 |
| `09-flog-ivag` | 09 | 3,58 |
| `10-var-var-mamma` | 10 | 2,84 |
| `11a-dinon-ropade` | 11 | 2,45 |
| `11b-svarade-hon` | 11 | 2,88 |
| `12-fran-vattenfallet` | 12 | 2,87 |
| `13-djupt-andetag` | 13 | 3,96 |
| `13b-kritan-kom` | 13b | 1,94 |
| `14-kritan-ritade-vagen` | 14 | 4,27 |
| `15-hoga-ormbunkar` | 15 | 3,58 |
| `16-for-kort` | 16 | 3,41 |
| `17-tunga-steg` | 17 | 3,89 |
| `18-tva-horn` | 18 | 3,34 |
| `19-snall-triceratops` | 19 | 2,05 |
| `20-glatt-leende` | 20 | 3,43 |
| `22-varsitt-blad` | 22 | 2,99 |
| `23-strackte-sig` | 23 | 3,58 |
| `24-inte-ens` | 24 | 3,39 |
| `25-lite-ledsen` | 25 | 3,53 |
| `26-puffade` | 26 | 3,87 |
| `27-litet-och-runt` | 27 | 2,91 |
| `28-en-sten` | 28 | 2,77 |
| `29-for-liten` | 29 | 2,14 |
| `30-stor-sten` | 30 | 3,09 |
| `31-sa-glad` | 31 | 1,84 |
| `32-hogre` | 32 | 2,49 |
| `33-en-stig` | 33 | 5,19 |
| `34-mammas-fotspar` | 34 | 2,91 |
| `35-hela-vagen` | 35 | 2,52 |
| `36-visste-vagen` | 36 | 1,86 |
| `37-foljde-med` | 37 | 2,53 |
| `38-goda-blad` | 38 | 4,07 |
| `39-stanna-och-ata` | 39 | 2,01 |
| `40-hej-da-tack` | 40 | 2,84 |
| `41a-ropade-igen` | 41 | 2,52 |
| `41b-alldeles-nara` | 41 | 2,66 |
| `41c-dar-var-mamma` | 41b | 2,77 |
| `41d-langa-hals` | 41c | 3,80 |
| `41e-tillsammans` | 41d | 3,16 |
| `42-snipp-snapp` | 42 | 3,06 |

**Lyssna på:** 10 (whisper hörde *"Vad var mamma?"*); *dinon* hördes som *"Dinom"*/*"Din om"* i 13, 36, 40 (troligen whisper). Övriga stämmer ord för ord.

## Att bestämma

1. **Berättaren:** Malin eller en äldre man.
2. **Slutet:** återseendet (41b–41d, tre nya bilder) eller ett slut som passar dagens animation: rad 41 med *"Och där, över ormbunkarna, syntes mamma!"* och rad 42 *"Snart skulle dinon vara hemma igen."* Det senare håller serien öppen men slutar mitt i, vilket 3–4-åringar ofta upplever som osagt.
3. ***Snipp, snapp, snut*:** gammal svensk sagoavslutning, fri att använda. Den markerar att boken är slut och kan bli seriens fasta sista rad.
4. ***"Var var mamma?"*** (rad 10): whisper hörde Malins prov som *"Vad var mamma?"*. Byt till *"Var hade mamma tagit vägen?"* om det låter otydligt.
5. **Kritan:** kvar som hjälpare (som här), eller ut helt så att det blir en ren saga.

## Regelkoll

- [x] Ingen fakta, räkning, frågor till barnet eller gisspauser
- [x] Inga djurnamn, figurerna gör bara ljud
- [x] Aldrig *ensam* eller *vilse*; *borta* bara som avstånd
- [x] Känslorna syns innan de sägs (ledsen, rad 25)
- [x] Marken kallas aldrig gräs
- [x] Taggar `[warm]`, `[happy]`, `[curious]`, `[playful]`
- [x] Inget läskigt
