# DA-1-hjältens uttryck i 3D (prov, 20/12)

Fler uttryck för den rosa hjälten, och små spelade stunder där uttrycken agerar i stället för att bara bytas
(Sanna 20/12: *"consider personality and charming and anticipation and drama"*). Samma dino, ljus, kontur och
2D-ansikte som `../fframes` och `../mat-i-tradet` (ögonskuggan som hud, det tunna bortre ögat som tonas bort).
Hjältens egna filer och Mat i trädet är orörda; texturen och modellen läses från `../`.

**Godkänt av Sanna 20/12:**
- ritade halvlock (`lock`, nöjd, ledsen): *"Ja, behåll locken"*
- bortre brynet synligt och näsborrar som rör sig (hennes egna önskemål, gjorda)
- alla uttryck och stunder: *"great keep"*, *"approve"*; tungan gjordes om efter *"tounge needs work"* (kommer ut ur munnen, bred bas, rund spets som lutar mot mungipan, mittfåra)


## Mamman och syskonen (20/12)

Sanna: *"Put the approved expression table on mamma and the two siblings too, same lids, brows, nostrils and tongue"*. Samma tabell (`uttryck.rs`) och samma ansiktsritning gäller alla fyra; figuren väljs med `UTTR_FIGUR`:

```
UTTR_FIGUR=mamma UTTR_LISTA=glad,ledsen cargo run --release -- render --draft -o stills/klipp-mamma.mp4
UTTR_FIGUR=bla python3 ark.py lugn,glad,ledsen --ut stills/ark-bla.jpg
```

`hjalte` (standard), `mamma`, `bla`, `gul`. Inställningarna per figur står i `FIGURER` i `src/lib.rs`: modell, ansikte.json, kontur, halsben, munnens färg och storlek, kinder, tunga, linjefärg och skugga. De är samma värden som familjens videoprov (`../../da1-syskon-bla/fframes/src/lib.rs`). Figurernas egna filer läses men ändras inte.

- **Huvudet:** vridning och lutning fördelas på figurens halsben med andelarna i `hals`, nicken jämnt på alla. Mammans långa hals har sex ben. Halsen lyfts i första benet och tas emot i sista.
- **Mamman:** har fransar (tre på det öppna ögat och två på den glada bågen), tjockare bågar och tidigare toning av det bortre ögat, som i Mat i trädet. Fransarna döljs när locket är nere, alltså i nöjd och mysblund.
- **Syskonen:** munnen är exporterad i ett halsbens rum (`mun_ben`) och räknas om till huvudets.
- **Halvlocken i nöjd och ledsen är godkända** (Sanna 20/12: *"half-closed lids are ok for nöjd and ledsen"*). Det är ett ritat lock med en linje, inte två ögonbilder som blandas.
- **Det blå syskonets kinder** är varmare rosa, `rgba(255,100,150,0.78)` (förut `rgba(240,130,150,0.45)`, som blev grå på den turkosa huden). Sanna: *"make the blue sibling's cheeks warmer pink"*.
- **Syskonens nöjd** är `nojd-mjuk` (Sanna: *"tone down nöjd on the siblings so it doesn't look sly"*). På de större ögonen läste det tunga halvlocket med det sneda leendet som slugt. `nojd-mjuk` har ett lätt lock (0,14 i stället för 0,42) som ligger nästan rakt, aldrig sjunker inåt, ett runt och jämnt leende (le 1,35, sned 0,1), kinden lyfter lite och blicken går lite uppåt. Figurens `byt` i `FIGURER` byter namnet. Hjältens och mammans nöjd är oförändrade. Före och efter: `stills/fore-efter-bla.jpg` och `fore-efter-gul.jpg`.
- **Kameran:** avståndet skalas efter huvudets storlek (ansikte.json `skala`).
- **Arken** heter `stills/ark-mamma.jpg`, `ark-bla.jpg` och `ark-gul.jpg`. Klippet `stills/familjen-uttryck.mp4` (72 s) visar mamman, det blå syskonet och det gula, tio uttryck var.

## Köra

```
python3 ark.py                       # kontaktark, en stillbild per uttryck → stills/ark.jpg
UTTR_LISTA=glad,stolt,blyg UTTR_D=2.4 cargo run --release -- render --draft -o stills/lista.mp4
UTTR_STUND=alla cargo run --release -- render --draft -o stills/stunder.mp4
cargo run --release -- strip 0s..7.8s -n 16 --scale 0.5 -o remsa.png   # med UTTR_STUND=hor-mamma
```

Allt genom `bash verktyg/rendera-plats.sh`. `stills/` ligger inte i git.

## Tabellen

`src/uttryck.rs` är fristående (ingen fframes-kod) och kan läsas in av andra crates:
`#[path = "../../prov-uttryck/src/uttryck.rs"] mod uttryck;`. Där finns `Uttryck` (alla reglage), `UTTRYCK`
(namn, värden, var stillbilden tas), `levande()` (det som rör sig i uttrycket), `folj()` (en lista uttryck),
`STUNDER`/`stund()`/`spela()` (de spelade stunderna) och `blink()`. Ansiktet ritas i `src/lib.rs` (`ansikte`, `munnen`, `hjartan`).

### Reglagen

| Reglage | Vad |
|---|---|
| `oppen`, `stor`, `glad`, `knip` | blink, ögonens storlek, glada bågar (> 0,5), hopknipta ögon > < (> 0,5) |
| `blick` | blickens riktning i bild; ovalen flyttas 0,24 × ögats höjd, glansen hälften (ser ut som att ögat vrids); minskas på bortre ögat |
| `bryn`, `bryn_hojd`, `bryn_lut`, `bryn_sned` | korta mjuka bryn med runda ändar, bara när de behövs; bortre brynet minst 0,75 × ögats höjd brett i bild, så det syns även när ögat vänts nästan på kant (Sanna 20/12: *"right eyebrow is often not visible"*); lut + = orolig, − = bestämd; sned = bara det närmre lyfts |
| `mun`, `smal`, `ledsen`, `le`, `bredd`, `sned` | öppning, o-mun, nedåtböj, leendets böj (1 vanligt, 0 rakt), bredd, ena mungipan upp |
| `tunga`, `tunga_x` | tungan ute och var längs munnen (slickar sig): bred vid munlinjen, rund spets som lutar ut mot mungipan, mittfåra; munlinjen ritas över basen |
| `kind`, `hjarta` | extra rodnad, små hjärtan som stiger |
| `lock`, `lock_lut` | övre ögonlocket ritat över ögat (klipper ovalen, en linje längs kanten), lutande för ledsen; ett hållet, ritat lock, aldrig en halv blandning av två ögon |
| `kindlyft` | kinderna trycker upp ögats underkant i ett leende med öppna ögon (lycklig, blinkar) |
| `blund` | avslappnat blundande, en mjuk båge nedåt (mysblund, smakar, pussar) |
| `ett_oga` | blinkar med det närmre ögat |
| `vag` | darrig mun (orolig, lite i ledsen) |
| `puss` | spetsad mun, en liten rund mun mitt på (putar, pussar) |
| `nasa` | näsborrarna vidgas (+) eller dras ihop (−) (Sanna 20/12: *"maybe nostrils move too sometimes"*): sniff i vädrandet (lugn, nyfiken, smakar), vidgade när dinon kämpar och ropar, fladdrar och vidgas före nysningen och dras ihop i "atjo" |
| `nick`, `vrid`, `luta`, `hals` | huvudet ned/upp, mot/bort från kameran, på sned; halsen bakåt/framåt |
| `svans`, `svans_takt`, `svans_lyft`, `svans_krok` | vift, takt, upp/ned, böjd in mot kroppen |
| `tryck`, `brost` | kroppen trycks ihop/sträcks, bröstet puffas |

### Uttrycken

| Namn | Ansiktet | Kroppen | Sanna |
|---|---|---|---|
| lugn | snett litet leende, blicken hoppar nyfiket mellan små saker, nosen vädrar | huvudet lite på sned | |
| glad | glada bågar, öppet leende, gropar | huvudet upp och på sned, svansen viftar | |
| skrattar | glada bågar, munnen pulserar | huvudet skakar | |
| forvanad | stora ögon, bryn upp, o-mun | rycker bakåt, sträcks | |
| nyfiken | lite större ögon, liten o-mun, blicken åt sidan | huvudet lutar mer och mer | |
| ledsen | nedåtböj, inre brynet upp, blicken ned | huvudet sjunker, svansen hänger | |
| pratar | munnen i stavelser | nickar | |
| gaspar | munnen öppnas stort och långsamt; ögonen helt stängda i toppen | huvudet lyfts | |
| somnig | långa hela blinkningar (aldrig halvöppet) | huvudet sjunker | |
| stolt | glada bågar, slutet leende | hakan upp, bröstet puffas, svansen hög | |
| blyg | blicken ned åt sidan, stark rodnad, litet leende | huvudet ned och på sned, svansen in mot kroppen | |
| tanker | blicken upp åt sidan, ett bryn upp, munnen åt sidan | lutar, gungar sakta | |
| kampar | bestämda bryn, rakt munstreck | darrar lite, trycks ihop | |
| kampar-knip | > < ögon, rodnad | darrar | |
| trott | långa hela blinkningar, blicken ned | huvudet tungt, svansen hänger | |
| orolig | inre brynet upp, liten rak mun, blicken fram och tillbaka | svansen in lite | |
| karlek | glada bågar, stark rodnad, hjärtan | gungar från sida till sida | |
| fnissar | glada bågar, liten mun i skurar | små skak | |
| hoppsan | "oj!" stora ögon, o-mun → generat snett leende, rodnad | rycker till, sedan på sned | |
| nyser | "a… a…" knip → "atjo!" munnen öppen → glad | huvudet upp, sedan ned, skakar av sig | |
| smakar | tuggar, slickar sig om munnen, blundar njutande | nickar i tuggorna | |
| ropar | "Mam-ma!" i två stavelser, oroliga bryn | halsen sträcks uppåt | |
| lyssnar | blicken åt sidan upp, lite större ögon | huvudet på sned, svansen stilla | |
| lycklig | öppna ögon som kinderna trycker upp, stort leende, blicken upp | huvudet upp och på sned, svansen viftar | |
| nojd | lock halvvägs, snett leende, blicken åt sidan | lutar | |
| mysblund | blundar avslappnat, snett leende, rodnad | lutar, svansen viftar sakta | |
| blinkar | blinkar med ena ögat, snett leende | lutar | |
| putar | putmun, lock, bestämda bryn, blicken bort | huvudet lite bort och på sned | |
| pussar | spetsad mun, blundar, rodnad, hjärtan | lutar | |
| titta-vanster/hoger/upp/ner | ögonen först (0,15 s) | huvudet följer (0,45 s) | |

### Stunder (spelade, 6–8 s)

| Namn | Takter | Sanna |
|---|---|---|
| hor-mamma | nyfiken i vila → **fryser** (ögonen stora, bryn upp, svansen stannar, inget blink) → ögonen mot ljudet → huvudet följer, lyssnar → hoppfull (oroligt bryn, leendet växer) → blink in i stort glatt leende med två studs | |
| dubbeltagning | tittar på något → tittar bort → **snabbt tillbaka**, förvånad → förtjust | |
| ide | lugn → tänker ("hmm", blicken upp) → **idé!** ögonen tänds, hakan upp → glad | |
| ledsen-hopp | ledsen → lyfter blicken → hoppfull → glad → stolt liten haka upp | |
| klarade-det | kämpar → kniper → puh! → stolt | |
| distraherad | pratar → blicken glider iväg, huvudet följer, nyfiken → **kommer på sig själv** → generat leende | |

## Rörelsen (animation principles)

- **Ansiktet leder, kroppen följer:** ansiktet går över mjukt (`mjuk`, smoothstep) på 0,1–0,7 s; huvud, hals, svansens lyft och trycket börjar 0,08 s senare och tar minst 0,45 s, med en liten ansats bakåt och översväng som sätter sig (`kropp_kurva`, back-ease ca 8 %).
- **Ögonen först:** vid blickbyten flyttas ögonen på 0,12–0,15 s, huvudet efter.
- **Blinka in i ett leende:** glada bågar och hopknipta ögon blandas aldrig; de byter mitt i en blinkning. Inga halvöppna ögon som hålls.
- **Frysningar och dubbeltagningar** är snabba (0,1–0,15 s) och utan blink; sedan håll minst 1 s så att ett litet barn hinner läsa.
- **Appeal:** i vila är leendet lite snett (`sned` 0,12), huvudet lite på sned och blicken inte i mitten.
- **Personlighet:** nyfiken och lätt distraherad (blicken hoppar i vila, nosen vädrar), liten och modig, älskar mamma.

## Riggens gränser

Vinklarna hålls inom riggtestets säkra områden (`../prov-rigg/README.md`, 20/12): neck1 X ±30°, Y ±40°, Z ±20°; head X −30…+40°, Y ±60°, Z ±25°; bröstet högst ±5 % (andning 1,6 % + stolt 3 %). Alla uttryck och stunder ligger långt innanför (största: huvudets lutning ca 13°, nick ca 9°); `posera()` klämmer ändå. `head_02` vrids aldrig (ansiktet sitter på `head`).

## Sannas referenser 20/12

Två ark med tecknade ansikten (andras teckningar, inte kopierade). Lånade principer: ögonlock som skär ögat (nöjd, ledsen), kinder som trycker upp ögat i ett leende med öppna ögon, avslappnat blundande, blinkning med ett öga, darrig mun, putmun och spetsad mun, och asymmetri överallt (snett leende, ett bryn, huvudet på sned).

## Förslag: mjukare toonkant i närbild (20/12, inte standard)

Skuggkanten (`feGaussianBlur` i `#toon`) är 3,2 px oavsett hur stor figuren är i bild. Det är inställt i helbild; i närbild blir kanten hård, som en rak diagonal över ansiktet. `TOON_SKALA=1` skalar suddet med figurens storlek i bild (bildpunkter per meter vid roten) mot plattans kroppshöjd 430 px (`format/bildutsnitt.md`; hjälten 1,56 m, alltså 276 px/m), aldrig under 3,2. I den här kameran blir det 8,5 px. Före och efter, fyra uttryck: `fore-efter/toon-kant.jpg`. Sanna avgör; standarden är oförändrad.
