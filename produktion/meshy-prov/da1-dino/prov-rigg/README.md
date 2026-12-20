# DA-1 hjälten: riggtest (2026-12-20)

Hur långt varje ben i hjältens rigg (`../dino3-rigg.glb`, den som filmerna använder) kan vridas innan det ser fel ut. Till sessionerna för nya poser och animationer.

## Filer

- `index.html`: provsidan. Hjälten som i fframes (filmens textur, toon, kritkontur som skal, 2D-ansiktet ur `../ansikte.json` ritat ovanpå). `?svep=<namn>&vy=0|1|2` (profil, trekvart, framifrån) `&nara` (närbild) `&konturdjup=0.03` `&fil=dino4-rigg.glb`. `window.bild(svep, värde)` sätter en pose och ger mätvärdena.
- `svep.mjs`: kontaktark och mätvärden. `node svep.mjs [svep …] [--fil dino4-rigg.glb] [--konturdjup 0.03] [--varden -30,0,30] [--vyer 0,1] [--ut ark]`. Ett ark per svep, 9 vinklar från −max till +max, i profil, trekvart och framifrån.
- `?gang` på provsidan: filmens hundgång (`../meshy-gang/dog-walk.json`, 1,3 s per cykel) på platsen, för att jämföra riggarna.
- `klipp.sh`: korta klipp (`--snabb`) till `klipp/`, ett i taget genom `verktyg/rendera-plats.sh`.
- `oversikt/`: arken för Sanna (huvud och hals, svans, ben, kropp, kombinerade lägen, konturen före och efter).
- `dino4-rigg.glb`: förslag på lagad rigg (magen, se nedan). **Används inte ännu**; Sanna avgör om den ska ersätta `dino3-rigg.glb`.
- `ark*/` (inte i git): alla ark och `matt.json` (veck, töjning, konturpixlar, ansiktets glidning, magen, fötterna per vinkel).

## Axlarna

Inga ben har vilorotation, så axlarna är världens. Ordningen är som i fframes: Ry · Rx · Rz.

- **X:** huvud och hals: + nickar ned. Ben: + svingar foten bakåt. Svans: + lyfter. Bröst och höft: + framdelen ned.
- **Y:** + vrider mot dinons vänstra sida (+x). Svans: + åt höger.
- **Z:** huvudet: + lutar mot höger axel. Ben: höger ben + inåt, vänster ben + utåt.

## Säkra lägen

Med konturdjup 0,03 (se nedan). "Bryter" är det första som syns när man går förbi gränsen.

| Ben | Axel | Säkert | Går till | Bryter |
|---|---|---|---|---|
| `neck1` (halsens rot) | X | −30 … +30° | | uppåt böjs halsen i ett S och huvudet går in i ryggens kam; nedåt töjs halsen |
| | Y | ±40° | | vridet veck på halsens sida |
| | Z | ±20° | | huvudet hänger på sned |
| `head` (hela halsen och huvudet, roten vid bröstet) | X | −30 … +40° | +45° | uppåt nyps halsen vid roten; nedåt blir halsen lång och tunn |
| | Y | ±60° | ±90° om ansiktet vänds mot kameran | halsen vrids som ett snöre, kammen syns på kant |
| | Z | ±25° | ±35° | huvudet faller åt sidan med halsen |
| Filmens delning (neck1 0,5 / head 0,5 av värdet för X, 0,4 / 0,6 för Y och Z) | X | −45 … +45 | | som ovan |
| | Y | ±75 | ±110 mot kameran | halsen vriden; ±150 tittar bakåt över axeln, ser trasigt ut |
| | Z | ±30 | ±40 | |
| `head_02` (skallen) | X | **vrid inte** | −20 … +25° om ansiktet flyttas till `head_02` | munnen och ögonen sitter på `head`, så de glider av huvudet direkt (vid ±11° munnen 10 cm och ögonen 8 cm i modellens mått, hjälten 1,56 hög) |
| `head_01` (nosens ovansida), `head_03` (nacken) | | **vrid inte** | | `head_01` flyttar nosen under näsborrarna; `head_03` syns inte alls. Det finns **inget kamben**: kammen sitter i huden på halsen och ryggen |
| svansen, alla fyra lika (`tail_01`, `tail3`, `tail4`, `tail_04`) | Y | ±20° var | ±25° | svansen kröker sig i en krok och spetsen går mot kroppen |
| | X | −10 … +20° var | +30° | nedåt går svansen i golvet vid −20°; uppåt krok |
| `tail_01` ensam | Y | ±45° | ±60° | |
| | X | −20 … +45° | | −30° drar svansen i golvet; +60° rör ryggen |
| `tail3` | X, Y | ±45° | | |
| `tail4`, `tail_04` | | knappt synliga | | tar nästan ingen hud |
| framben övre (`frontLeg.L_01`, `frontLeg.R_01`) | X | −45 (fram) … +20° (bak) | | bakåt går benet in under magen; fram −60° visar sulan och bröstet buktar |
| | Z | 15° ut, 10° in | | ut: bröstet sträcks; in: benen korsar varandra |
| framben nedre (`frontLwr.L/R`) | X | ±45° | | knäet viks in i benet |
| frambenets tå | X | ±30° | | `frontToe.R` har bara 57 % av vänster tås vikt i dino3–5 (30° flyttar foten 15 mm, vänster 27 mm), så höger framfot böjer sig knappt. `dino6-rigg.glb` rättar det (nedan) |
| bakben övre (`rearLeg.L_01`, `rearLwr.R`) | X | −30 (fram) … +30° (bak) | | fram: knäet in i magen vid −45°; bak: veck i låret mot svansen. **Utan konturdjup bara +10° bakåt**: konturen spricker fram i vecket (`oversikt/6`) |
| | Z | ±20° | | |
| bakben nedre (`rearHorselink.L/R`) | X | ±45° | | foten viks in under |
| bakbenets tå | X | ±30° | | liten verkan |
| `chest` | X | ±10° | ±20° med frambenen motvridna | frambenen är barn till bröstet: framfötterna lyfter eller trycks ned |
| | Y | ±15° | | framfötterna glider; vrid tillbaka frambenen |
| | Z | ±10° | | ena framfoten lyfter |
| `hips` | X, Y | ±10° | | höften bär bröstet, halsen och bakbenen: hela figuren lutar, alla fötter lämnar golvet |
| `spine_04`, `root` | | | | flyttar hela figuren; luta hela gruppen i stället |
| squash och stretch (`root`-skala, volymen kvar) | | ±10 % | ±15 % | huvudet trycks ihop också, och roten sitter vid svansroten. Skala hellre hela figuren från fötterna |
| andning (`chest`-skala, `neck1` tar tillbaka) | | ±5 % | | filmen använder 1,6 % |

Kombinerade lägen (`oversikt/5`, med `dino4-rigg.glb`): **sitta** (höften −43°, bakbenen vikta, svansen ned) håller till ca 75 %, sedan skrynklas bakbenen. **Ligga på sidan** (hela figuren 77° åt sidan, benen ut, halsen upp) håller. **Titta upp och sträcka på sig** håller till ca 60 %, sedan veck i strupen. Poserna står i `KOMBO` i `index.html`.

## Det som gick sönder, och lagningar

1. **Konturen spricker fram i vecken.** Skalet sticker genom huden där låret möter svansen när bakbenet går bakåt (redan vid +10°), och vid frambenens axlar. **Lagning:** skjut skalet 0,03 bakåt längs synlinjen (`konturdjup`, som mammans och långhalsens provsidor). Då är bakbenet rent till +45°. fframes-cratena har inte konturdjupet ännu; det är den största vinsten (`oversikt/6`, `klipp/jamfor-kontur.mp4`).
2. **Magen följer benen.** I `dino3-rigg.glb` styrs magens mittlinje till 100 % av benen (hälften till varje sida, eftersom `meshy-fixa-rigg.py` delar mittlinjen 0,5/0,5). I gången tar benen ut varandra, men när ett ben rörs ensamt följer magen med: 6–11 cm vid ±30°. **Lagning:** `dino4-rigg.glb` = stegosaurusens `laga-mage.py` (`python3 ../../da1-stegosaurus/laga-mage.py ../dino3-rigg.glb dino4-rigg.glb`): utanför benens pelare går benens vikt till ryggraden, mjukt över 5 cm. Magen rör sig då 0 mm (`klipp/jamfor-mage-*.mp4`). **I gången** (filmens Dog-Walk, `?gang`, `klipp/jamfor-gang.mp4`, `oversikt/7`): dino3 spricker i den ljusa magen framifrån och får en trasig kant i trekvart, dino4 är ren hela cykeln och fötterna och benen rör sig likadant.
3. **Ansiktet glider bara om skallen vrids.** Ögon och mun sitter på `head`, kinder och näsborrar på `head_02` (barn till `head`). Alla vridningar av `neck1` och `head` håller ansiktet på plats (0 mm glidning). En äkta huvudnick (bara skallen) går med `head_02` om ansiktets punkter räknas om till `head_02` (inga vilorotationer, så bara en förskjutning).
4. **Inga extra halsben behövs:** halsen är kort och böjer sig mjukt med `neck1` + `head`; vecken kommer först utanför tabellens gränser.

## Kvar

- Sanna: ska `dino4-rigg.glb` ersätta `dino3-rigg.glb`? Gången är provad på provsidan (20/12, ren). Bytet är en rad i `fframes/src/lib.rs` och `mat-i-tradet/src/lib.rs` (`include_bytes!`), och filmerna renderas om.
- Konturdjupet i fframes (`fframes/src/lib.rs`, skalet): inte ändrat här.

## dino5: knän och hasor för djupa böjar (20/12)

`dino5-rigg.glb` = dino4 + `laga-knan.py --mitt 0.02 --band 0.09`. **I bruk sedan 20/12 (Sanna: "Yes, switch to dino5")**: kopierad till `../dino5-rigg.glb` och laddad i 101, Mat i trädet, `../fframes` och syskonens fframes; `dino3-rigg.glb` ligger kvar orörd. Meshy lade övergången mellan över- och underben 10–15 cm under knäleden, så underbenet vreds kring en punkt ovanför sin egen hud och huden viktes till en kil (den taggiga ljusa kilen och V-vecket vid knät, den kantiga hasan). Skriptet fördelar om vikten mellan övre ben och knä/hasa med en mjuk övergång ±9 cm kring leden (2 cm nedanför); tår, kropp och mage orörda.

- **Vika-läget** (`?svep=vika`: fram övre +35°, knä +85°, bak övre −55°, hasa +100°, `oversikt/8`, överst dino4, nederst dino5): dino4 får V-veck och ljus kil vid framknät och en kantig hasa; dino5 viks runt och mjukt. Kvar finns några tunna veckstreck.
- **Nya gränser med dino5:** framknä 0…+90° (bakåt −45 som förut), hasa 0…+110°, bak övre −55° när hasan samtidigt viks (benet ligger då mot magen). Fram övre +35° går när knät är vikt.
- **Gången** (`klipp/gang-dino5-vy1.mp4`) ser likadan ut som med dino4.
- `knan-narbild.mjs` tar täta närbilder av vika-läget per rigg (`node knan-narbild.mjs ut.jpg dino4-rigg.glb dino5-rigg.glb`); `?mot=ben&zoom=k` på provsidan riktar kameran mot ett ben.

## dino6: höger framtå som vänster (20/12, väntar på Sanna)

`dino6-rigg.glb` = dino5 + `spegla-ta.py ../dino5-rigg.glb dino6-rigg.glb`. Meshy gav `frontToe.R` för lite vikt (summa 321 mot vänster tås 523; "styr bara 2 hörn" i den här filen gällde de 2 hörn med vikt över 0,5, i själva verket rör den 2 062 hörn, bara svagt). Skriptet tar för varje hörn på höger underben spegelhörnet på vänster sida (x → −x, närmaste hörn) och lägger tåns andel av underben + tå därifrån; summan per hörn är oförändrad, inget annat rörs. Efter: 30° flyttar höger framfot 26 mm (vänster 27).

- `oversikt/9-framta-dino5-mot-dino6.jpg` (vänster dino5, höger dino6): höger framtå +60° och −45°, vänster framtå +60° som jämförelse, vika-läget. dino6 böjer foten som vänster sida, utan nya veck.
- `oversikt/10-gang-framta-dino5-mot-dino6.jpg`: hundgången vid 0,2/0,5/0,8/1,1 s, närbild på höger framfot. Skillnaden syns mest i frånskjutet (1,1 s), där tån pekar nedåt som vänster fots.
- **Inte i bruk:** dino5 är fortfarande hjältens rigg överallt. Sanna avgör efter arken.
- `jamfor-ark.mjs` gör sådana ark (rader = lägen, kolumner = riggar).
