# Kritans resa: ett stopp i fönsterbilden (21/12)

Stopprytmen ur [`format/kritans-resa.md`](../../../format/kritans-resa.md) (*Ett stopp, ca 30 s*), i fframes. Byggs en gång: stopp 2–4 är egna konstanter som `GIRAFFEN` i `src/lib.rs` och byter bara djuret, sakerna det gömmer sig bakom, delen som syns först, handlingen, härmningen, ljuden och Malins repliker. Första stoppet: **104 Bussen till savannen, stopp 1, giraffen**.

Filmer (inte i git): `film/stopp-1.mp4` (stoppet, 29,2 s) och `film/vagen-in-och-stopp-1.mp4` (introt + vägen in + stoppet, 52,8 s). Utsnitten: `film/stopp-1-utsnitt.jpg`.

## Vad som händer (stoppets klocka, filmen = + 23,6 s)

Tiderna räknas ur replikernas längd (`Tider::ny`), så ett nytt djur med andra repliker får rätt rytm av sig själv.

| s | Bild | Malin | Ljud |
|---|---|---|---|
| 0–5 | **helbild:** landskapet glider vidare från vägen in, giraffens hals syns över akacian (kroppen bakom kronan, benen bakom busken). Nallen rycker till bakåt (3,55) och lutar sig fram. Bussen bromsar 3–5 | – | brummet dippar, `leksak-broms` (mjuk leksaksbroms, slutar vid 5,0) |
| 5,0 | **rakt klipp: detalj på halsen** (zoom 2) | 5,35 *Oj! Vem är det där?* | |
| 7,2–10,2 | gisspaus 3 s: huvudet vickar, giraffen kliver fram bakom busken (440 px, diagonala benpar) medan bussen kryper 40 px och kameran går ut till helbild. Står still 0,9 s | – | `prassel-lov` |
| 10,2 | giraffen poppar (8 % större, nick, örat), krit-gnistor, nallen blir glad | 10,9 *En giraff!* | `pop`, `glimt`, `giraff-hum-1` (0,22) |
| 12,5–14,7 | halsen böjs 30° in i trädet till vänster, munnen tuggar | 13,1 *Giraffen äter blad.* | `prassel-lov` |
| 15,4 | **rakt klipp: närbild på nallen** (zoom 1,85). Nallen sträcker på halsen (0,6 s), paus 1 s, fnissar | 17,3 *Nallen sträcker på halsen!* | `brum-gullig-3` |
| 20,0 | **rakt klipp: helbild.** Giraffen nickar, nallen blir glad (ingen klapp, ingen vink) | 21,1 *Hej då, giraffen!* | `brum-gullig-8` |
| 22,8–29,2 | tut, bussen kör, landskapet glider, två små fåglar flyger lugnt över himlen (ca 95 px/s, vingslag med glid, Sanna 21/12: *"looks to fast"*) och nallen följer dem med blicken | 23,6 *Nu åker vi!* | `leksakstut`, `fagel-pip` |

Inga klistermärken som samlas på ramen (Sanna 21/12: *"i dont want to log stickers of animals bottom of screen"*).

## Hur den är byggd

- **Fönsterbilden** är savannprovets (`kresa_savann::Prov::fonsterbild`, nytt 21/12): utsikten vid en given sträcka `s` (fönstrets px), stoppets eget lager i landskapet (`extra`, mellan träden och gräset, med line boil), nallen i egen pose (`Ute` med `lut`, `upp` och `fran`) och en zoom. Provets och vägen ins filmer är oförändrade (`bild` går genom samma kod med zoom 1).
- **Skarven:** stoppet börjar på provets klocka 21,2 s, där vägen in slutar: samma sträcka, samma ställe i brummet, skramlet och platsmattan, och nallens pose blandas från provets till stoppets under första sekunden (`Ute::fran`). Filmerna fogas med ett rakt klipp.
- **Kameran** är en 2D-zoom på fönsterbilden; nallen renderas med en smalare 3D-kamera mot samma punkt (`katt3d` med zoom), så att den är skarp i närbild. Line boil 2,5 px i bild: `Prov::defs_z` delar skalan med zoomen och rutans skala. Nallens vita kant följer regeln (3 + 9 · zoom px).
- **Djuret** ritas ur riggen (`assets/rekvisita/<djur>-fyra/<djur>-rigg.json`, delarna i `media/<djur>-*.png`) som riggtestet: lagren, vridpunkterna, skuggan mellan delarna och ansiktet (öga, kind, mun med `mun_stil`) i kod. **Sömlöst** (Sanna 21/12: *"polish giraff neck and legs so they are bit more seamless with body"*): där en del ligger över en tidigare dels färg tas den vita kanten bort (`#karna`: vitt har hög blå kanal) och delen tonas ut mjukt ca 30 riggpx inåt (`#tona-in`), så att halsen och de närmre benen växer ur kroppen och kroppen ur de bortre benen; skuggan faller bara utanför kroppen. Fungerar för alla dockor vars färger har låg blå kanal (gula, orange, bruna); en blå eller grå docka behöver en annan nyckel.
- **Stoppen i rad (22/12):** stopp 2 börjar där stopp 1 slutar (`StoppFilm::new(stopp, Some(&före))`: provets klocka, sträckan, brummet, skramlet och mattan fortsätter). Båda stoppen ritar grannstoppets saker och håller provets träd borta från båda djurens platser, så att landskapet är detsamma i skarven; nallen är tillbaka i vila och fåglarna har tonat ut 1 s före slutet. `main` bygger alla stopp i ordning (`STOPP=2` renderar lejonet, `STOPP=3` zebran, `STOPP=4` elefanten).
- **Närbilden på nallen** zoomar 1,85 (giraffen) och mer, högst 2,6, om djuret annars skulle synas halvt i högerkanten; bilden flyttas då åt vänster och mitten upp så att hela huvudet med öronen får plats (lejonet: 2,3).
- **Gömstället** är vanliga savannsaker (`Sak`, med `fram`) på djurets djup, eller högt gräs (`media/gras-hogt-1.png`, Flow scene-64 22/12; fler i `gras-hogt-2`, `gras-tuva-1`, `gras-tuva-2`), tätt nog att inget syns genom det, bara ögonen mellan stråna. Djuret står bakom dem och kliver fram åt vänster (det är vänt åt vänster och vänds aldrig), så det som djuret gör något med står till vänster om slutplatsen (giraffens träd).

## Nytt stopp

En ny `Stopp`-konstant: `djur`, `rigg`, `rigg_h`, `fot` och `nos_x` (dockans höjd, fötternas mitt och nosens x i riggen, mätta ur delarnas alfa), `hojd` (giraffen 640, lejonet 340), `x` (slutplatsen; närbilden på nallen får inte visa djuret halvt vid kanten), `del` (riggens px), `kliv`, `kliv_d`, `kryp`, `saker`, `handling`, `harmning`, `avsked` (nick, eller nick och lägger sig), `ljud` (fil och volym), `repliker` (fil och längd). Lägg också till stoppet i kedjan i `main.rs`. Nya handlingar och härmningar läggs till som varianter i `Handling` och `Harmning` (klara: giraffen äter, lejonet gäspar, zebran springer, elefanten sprutar; nallen sträcker på halsen, gäspar, klappar och fnissar). Kopiera djurets `cut/*.png` och repliker till `media/`.

## Rendera

Från repots rot (tar under en minut):

```bash
bash verktyg/rendera-plats.sh bash -c "cd produktion/kritans-resa/stopp && cargo run --release -q -- render -o film/stopp-1.mp4"
```

Stopp 2: samma med `STOPP=2` framför `cargo` och `film/stopp-2.mp4`. Stillbilder: `cargo run --release -q -- frame 4.4s,5.6s,16.8s,21.6s -o prov` i den här mappen (`STOPP=2` för lejonet, utsnitten i `film/stopp-2-utsnitt.jpg`).

## Formleken (22/12)

`src/formlek.rs`, `STOPP=form`, `film/formleken.mp4` (51,1 s): solen, trädet och vattnet ur `SAKER`, ritade med den delade kritkoden (`kritan::kritan_ritar`). `TIDER=1` skriver tiderna. Trädets kontur: `data/form-trad-kontur.json` (kronan i ett drag, sedan stammen, grenarna, kronans undersida och två ljusa streck); `media/form-trad.png` är `akacia-1.png` med vit kant. Fågeln är `rekvisita/fagel-liten` i halva storleken.

Den ligger mellan stopp 2 och 3 och fogas i `film/` med snurran:

```bash
bash ../../../../verktyg/kritovergang/skarv.sh stopp-2.mp4 formleken.mp4 b-f28d3c m1.mp4
```

```bash
bash ../../../../verktyg/kritovergang/skarv.sh m1.mp4 stopp-3.mp4 b-4fae4a-h m2.mp4
```

Hela: `film/vagen-in-stopp-1-4-med-formleken.mp4` (3:18).

## Stopp 2, lejonet (22/12, stillbilder visade, inte renderat)

Manen och ögonen syns över det höga gräset (lejonet 340 px, Flow-gräset 290 px högt), lejonet kliver fram 540 px på 2,2 s, poppar med `lejon-muller-3` (mjukt, inget ryt), gäspar (huvudet 16° upp, munnen gapar, ögonen ihop, `lejon-gasp-1`), närbild på nallen som gäspar (`Ute::gasp`: ögonen ihop, munnen ett O, huvudet lite bakåt, `nalle-gasp-3`), helbild där lejonet nickar och lägger sig (kroppen sjunker 105 riggpx, benen trycks ihop, gräset prasslar). Ljuden i `assets/ljud/effekter/lejon-muller/README.md`. Stoppet är 29,95 s.

## Kontroll 21/12

`vagen-in-och-stopp-1.mp4` (52,8 s, -16,2 LUFS, topp -2,3 dBFS): `qa-film.sh` ren. Täta bilder (6/s) runt utzoomningen, kliven, popet, ätandet och närbilden: giraffen går bakom akacian och busken, inget går genom något. Under utzoomningen från halsen syns en smal bit av nallen i vänsterkanten i några bildrutor. På feedbacksidan som `104-stopp-1`.

## Öppet

- **Återblicken** i receptet bygger på klistermärkena på ramen, som Sanna inte vill ha. Den behöver en ny form.

## Stopp 3, zebran (22/12, stillbilder visade, inte renderat)

Zebran är **vänd åt höger** hela stoppet (`spegel: true`, Sanna 22/12: *"Vänd zebran höger"*), så att den springer framåt med bussen; den vänds aldrig i bild. Trädet med platt topp glider förbi under *"Titta! Där är trädet med platt topp!"* (`forst`), den randiga ryggen syns över busken medan zebran betar (`gom_huvud` −58°), zebran kliver fram åt höger (`kliv` −560) och poppar (`gnagg-gullig-2`). Sedan rullar bussen sakta igen (`Handling::Springer`, fart 0,4) och zebran travar med i samma fart, som riggtestets `RIGG_TRAV` (`trav-3`). Närbild: nallen klappar med sittklippets armar (`Ute::klapp`, `KLAPP_BILD`, en klapp per vartannat hovslag, `klapp-1`). Helbild: bussen stannar, zebran stannar och skakar på huvudet (`Avsked::Skakar`, `gnagg-gullig-8`). Huvudet och öronen ritas hela (`hela`), och kanten tas bort med en egen nyckel för den gräddvita krämen (`nyckel` "0 0 −25 1 23.5"). `STOPP=3`, utsnitten i `film/stopp-3-utsnitt.jpg`.

**Travet med steg (24/12, Sanna om 104 engelska 1:43: *"improve zebra running animaion"*, väntar på granskning):** benen lyftes förut bara rakt upp och ner, och zebran såg ut att stå still. Nu tar de steg i diagonala par, vridna ±12° kring höften (`Lage::ben_v`), och fasen följer sträckan så att hoven står still på marken medan den bär (ett steg = 46 px, 2,6 steg/s som förut, så hovljudet och klappen stämmer). Kroppen är högst i bytet mellan paren, huvudet sträcks fram och nickar strax efter, öronen läggs bakåt och svansen lyfts. Det avviker från `format/djurdocka-profil.md` ("benen svänger aldrig runt"); regeln där är inte ändrad. Bara engelska 104 är renderad med det, den svenska filmen är orörd.

**Rättat i savannprovet samtidigt:** bakgrundsplattorna sträcks till sin ruta (`preserveAspectRatio="none"`) och den speglade plattan går 1,5 px in under nästa. Förut blev det en gul linje i hela fönstrets höjd vid vissa sträckor.

## Stopp 4, elefanten, det stora ögonblicket (22/12)

| s | Bild | Malin | Ljud |
|---|---|---|---|
| 0–5 | helbild: ett trumpetande hörs (0,6) innan något syns, vattenhålet och stenen glider in, trumpetandet igen (3,1) | 1,9 *Hör du?* | `elefant-trut-1` |
| 5,0 | detalj: snabeln sticker fram bakom stenen och vinkar (elefanten hukar bakom den) | 5,35 *Vem är det där?* | |
| 6,6–9,3 | elefanten kliver fram till vattenhålet och poppar | 10,0 *En elefant!* | `steg-stor-1`, `pop`, `elefant-trut-2` |
| 11,8–13,4 | snabeln ner i vattnet, suger | – | `slurp-5` |
| 14,1–14,9 | sprutar; vattnet träffar rutan 14,5. Nallen rycker bakåt, stora ögon och runt O. Chock 1,2 s | – | `slang-spruta-2`, `plask-stor-4`, `nalle-oj-1` |
| 15,7 | närbild på nallen, som blir glad och fnissar | 16,0 *Oj! Elefanten sprutar vatten!* | `nalle-fniss-3` |
| 20,5 | helbild: dropparna rinner på rutan | 20,9 *Nu är rutan alldeles blöt!* | |
| 23,9 | elefanten lyfter snabeln | 25,0 *Hej då, elefanten!* | `elefant-trut-2` |
| 26,7–33,3 | tut, bussen kör, rutan torkar | 27,4 *Nu åker vi!* | `leksakstut` |

- **Snabeln** är färdiga böjbilder (`media/elefant-snabel-0…115.png`, `python3 verktyg/snabel_bojar.py assets/rekvisita/elefant-fyra produktion/kritans-resa/stopp/media`), böjda längs mittlinjen från −110° (rakt ner) till +60°. Skriptet skriver också `media/elefant-huvud.png` utan snabel, så kopiera inte dit huvudet ur `cut/`. `snabel_nr` i `src/lib.rs` och `VINKLAR` i skriptet hör ihop.
- **Vattnet** (`StoppFilm::vatten`) ritas på glaset: framför djuret och fönstret, bakom nallen. Inga droppar på elefantens ansikte, de ser ut som tårar.
- **Delarna ritas hela** (`hela`), som i riggtestet Sanna godkände, så att örat och benen syns.
- Manuset har en klapp när rutan är blöt; den är bytt mot fniss (*"clap looks bad"*).

## Slutet (`src/slut.rs`, `STOPP=slut`, 41,3 s, 2026-12-22)

Återblicken, framme och hej då, sett utifrån. Bussen, kameran och nallen i rutan är utsidans (`kresa_utsidan::VagenIn::rita_buss`), djuren är stoppens dockor (`StoppFilm::docka`), trädet, solen och vattnet formlekens bilder.

| s | Bild |
|---|---|
| 0–18,5 | bussen kör, *"Oj, vad mycket vi har sett!"*, de fyra djuren kommer in från höger, poppar på sitt ord (3,5 s, sedan var 2,15:e s) och passerar bakom bussen. Solen tänds 12,1 s (1,3 s extra efter den, så att trädet inte skymmer den medan den är ny), trädet, vattnet |
| 18,5–25,4 | bussen står under trädet, *pschhh*, *"Tack, bussen!"*, tutet svarar |
| 25,4–31,8 | närmare, nallen vänder sig mot oss |
| 31,8–35,6 | helbild, djuren har samlats, *"Hej då, savannen!"*, de svarar lite efter varandra |
| 35,6–41,3 | nallens ansikte, *"Hej då, nallen! Vi ses!"*, kritirisen, 0,6 s svart |

- **Nytt land:** `LANGT`, `HOJD`, `SAMLAD`, `LJUD` och replikernas längd i `slut.rs`, djuren i `main.rs`. Platserna räknas ur tiderna, så saken står rätt i bild när ordet kommer.
- Kärnfiltren (`karna` m.fl.) ligger nu i dockan med dockans id, så att flera djur med olika `nyckel` kan vara i samma bild. Stoppen och vägen in är pixelidentiska med förut (fem jämförda bilder).
- Hela avsnittet sätts ihop med [`satt-ihop.sh`](../../../avsnitt/104-bussen-till-savannen/film/satt-ihop.sh).

## 106 Bussen till isen, stopp 1, sälen (`src/salen.rs`, `STOPP=salen`, 22/12)

Samma tider och kamera som savannens stopp (`Tider::ny`), men eget landskap (`ISEN`, savannprovets `Prov::land`) och eget läge: sälen följer huvudets vridpunkt, hänger snett ner i hålet, hoppar upp (klippt mot hålets främre kant tills hela kroppen är ovanför) och glider 345 px på magen. Fart, höjd och hålets mått är konstanterna överst i filen.

1. Plattan, här i mappen: `UTAN_NALLE=1 KAMERA=../nalle-flow/plattor/kamera STOPP=salen cargo run --release -q -- render -o ../nalle-flow/plattor/salen-utan-nalle.mp4` (`TIDER=1` skriver tiderna)
2. Nallen, i `../nalle-flow`: `bash rendera-nalle.sh salen` (`gung` i `lagg-pa.py` vaggar nallen)
3. Ljudet, i `../nalle-flow`: `python3 ljud/bygg-is.py salen ljud/salen.wav`, sedan läggs det på till `film/stopp-is-1.mp4`

Kvar: sälens eget läte och isens melodi.

### 106 stopp 3, valen (`src/valen.rs`)

Samma steg som sälen, med `STOPP=valen`: plattan `../nalle-flow/plattor/valen-utan-nalle.mp4` (`UTAN_NALLE=1 KAMERA=…/plattor/kamera`), `rendera-nalle.sh valen`, `ljud/bygg-is.py valen` och ihop till `film/stopp-is-3.mp4`. Valen är storlek B (hojd 709) och klipps mot en vågig vattenlinje (`VATTEN`). Imman på rutan ligger i plattan (`val_imma`), pustarna i nallens mun i `lagg-pa.py` (`blas`).

### 106 stopp 2, räven (`src/raven.rs`)

Samma steg med `STOPP=raven`: `plattor/raven-utan-nalle.mp4`, `rendera-nalle.sh raven`, `ljud/bygg-is.py raven`, `film/stopp-is-2.mp4`. Räven klipps vid marken och, i dyket, vid högens form (`ravklipp`), så att den är nere i snön. `Lage::bara` ritar bara svansen eller huvudet. Snön på nosen och mellan öronen ritas i kod.

### 106 stopp 4, isbjörnen (`src/isbjornen.rs`)

Samma steg med `STOPP=isbjornen`: `plattor/isbjornen-utan-nalle.mp4`, `rendera-nalle.sh isbjornen`, `ljud/bygg-is.py isbjornen`, `film/stopp-is-4.mp4`. Egna tider (`tider`), eftersom stoppet har en replik till (38, *"En björn, precis som nallen!"*).

- **Gömd:** innan snön rasar ritas bara en glugg i drivan (`gluggar`) där nosen och ögat syns, på björnens riktiga huvud. Resten av björnen ritas inte alls, så inget kan sticka ut. När snön rasar (`ras`) sjunker drivan ihop framför björnen.
- **Nos mot nos:** `KONTAKT` är punkten på rutan (bildens px i helbild). Björnens plats räknas baklänges från den, så att nosspetsen hamnar exakt där, och samma tal står i `nos` i `lagg-pa.py`, 18 px till vänster (de vita kanterna får plats emellan), där nallen lutar sig 4 grader tills dess nosspets är i punkten. Ändra båda.
- **Storleken** vid rutan är `H_RUTA` (560 fönster-px, drivan 340) och när den backat `H_BACK`.
- **Snöfallet** ligger utanför rutan och följer med landskapet när bussen kör. Flingorna framför björnen tonas bort när den går fram till rutan.
- **Nosavtrycket** (`bjorn_imma`) ligger på glaset i plattan, bakom nallen, och tonas bort när bussen tutar, innan björnens ansikte glider förbi bakom det.

**Nallens ögonbryn** (Sanna 2026-12-22: *"Yes, keep them"*, sedan mjukare och **bara när känslan är stark**: när nallen är förvånad eller skrattar, annars syns de inte): lägena `av`, `glad` och `hapen` i `BRYN` i `lagg-pa.py`, tiderna per stopp i `bryn=[(från s, läge)]`. Stopp utan `bryn` ritas som förut.

## 107 Bussen till djungeln (2026-12-22)

Alla fyra stoppen ligger i `src/djungeln.rs`: `STOPP=grodan`, `apan`, `sengangaren` och `papegojan`. Lagren och dockorna kommer till `media/` med `python3 klipp-djungeln.py` (källor: `avsnitt/107-bussen-till-djungeln/lager/` och `assets/rekvisita/`).

- **Dockorna** är gjorda med `verktyg/djur_lager.py` och har sina vita kanter i bilderna. De ritas av `lager_docka`, inte av `docka`. Rörelserna är riggtestens. Riggens grader är moturs, minus i koden.
- **Gömstället:** grodan sitter bakom bladet, apan ovanför kronorna (bara svansen hänger ner, den dras in först), sengångaren och papegojan bakom det närmsta trädet. Sengångarens arm är en egen bild som dras in innan djuret kommer.
- **Lianen** sänks med apan, så att handen håller samma ställe hela tiden.
- **Floden** är med hos sengångaren, inte hos grodan: *"Titta! Där är floden!"* kommer först i stopp 3.
- **Tiderna** är vanliga hos grodan och apan. Sengångaren har en längre handling (en enda lång vink), papegojan och bussen tutar i den ordning `tut()` ger. Ljudet ska läggas efter `tut()`.
- **Replikernas längder är uppskattade** tills rösten är inspelad. Byt dem i konstanterna överst.
- Djungelns horisont ligger lägre än savannens, så mellanlagrets saker är avstängda och varje stopp ställer ut egna träd.
- **Rendera ruta för ruta:** `bash ../../../verktyg/rendera-plats.sh bash rendera-rutor.sh <stopp> <ut.mp4> [skala]`. Med vanliga `render` fick dockornas delar ibland fel bild (armen ritades med huvudets bild), medan samma rutor med `frame` blev rätt (2026-12-23). Skriptet stannar om en ruta saknas.

**Fallgrop i fframes 1.5 (23/12):** en bild som ritas i under halva sin storlek går via renderarens krympta kopior, och i en hel rendering kan den bytas ut mot en annan bild med samma mått (i 106:s fikapaus blev små snöflingor bitar av sälen). En ensam ruta (`frame`) visar inte felet. Gör en egen liten bild (`form-snoflinga-liten.png`) eller rita i minst 0,5, och titta på täta bilder ur den färdiga filmen.

## Isens slut (`src/slut_isen.rs`, `STOPP=slut-isen`, 106, 44,2 s, 2026-12-23)

Samma kamera, buss och takt som savannens slut, utan ljud (det läggs i `../nalle-flow/ljud/bygg-is.py`). `TIDER=<mapp>` skriver `slut-is.json`, som nallen (`DELAR['slut_is']` i `lagg-pa.py`) läser.

- **Valen** är störst av alla: 3,3 s eget utrymme före och efter, klippt vid vattenlinjen som i stopp 3. I hejdå-bilden är den mindre (`VAL_HEL`), så att hela syns bredvid sälen på isflaket.
- **Isberget** står långt bort (z −3,2) och glider sakta in, så att bussen är framme vid det när den stannar.
- **Små kopior** (`salliten-*`, `ravliten-*`, `isbjornliten-*`, `form-isflak-liten.png`) används där djuren ritas under halva storleken (se fällan med hopblandade bilder).
- Stillbilder för godkännande: `../nalle-flow/film/slut-isen-stillbilder/`. Renderad med `../nalle-flow/rendera-slut-is.sh`, godkänd av Sanna 2026-12-23.

## Isens skarvar och hela 106 (`src/isen.rs`, 2026-12-23)

- De fyra stoppen ligger på samma sträcka och klocka: varje stopp börjar där det förra slutar och ritar också grannstoppens landskap (`rita(t, fore, efter)`), så att berg, moln, drivor och hav är desamma på båda sidor om klippet. Fikapausen (`../nalle-flow/fika`, `PLATS=isen`) ligger mellan valen och isbjörnen. Dess längd och sträcka står i `FIKA`, och fikan stannar med rätt värden om de inte stämmer.
- Vägen in: `STOPP=vagen-in-isen GLID=1`. `Prov::fri` håller undan lösa saker där sälens stopp har sina.
- Rendera: `../nalle-flow/rendera-is.sh` (allt eller namngivna delar), ljudet `AVSNITT=isen python3 ljud/bygg-gard.py ljud/is-mix.wav ../../../assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9`, ihop med `satt-ihop-is.sh`.

## Tre program, tre bildmappar (27/12)

`fframes::include_media_dir!` avkodar varje bild när programmet byggs och lägger in bildpunkterna (bredd × höjd × 4 byte, ljud som PCM). `media/` är 183 MB på disk men 1,8 GB i programmet. macOS startar inte ett program över ca 2,0 GB: 1,98 GB startade 60 av 60 gånger, 2,07–2,09 GB kraschade vid var tredje start (kod 134, `dyld cache '(null)' not loaded`), och länkarflaggor hjälper inte. Därför:

| Variant | Program | Bildmapp | Resor |
|---|---|---|---|
| a | `kresa-stopp`, `kresa-fika` | `media/` | allt till och med 129 (1,92 GB, ca 50 MB kvar: inga nya stora bilder här) |
| b | `kresa-stopp-b`, `kresa-fika-b` | `media-b/` | 130–132 (1,2 GB utan Kapstaden) |
| c | `kresa-stopp-c`, `kresa-fika-c` | `media-c/` | 134–137 |

`media-b` och `media-c` är länkar till `media/` utom naturresornas dockor, plus städernas egna bilder som riktiga filer (`../media-b.sh [b|c]`). `kresa-intro` är ett program för alla. Bygg alltid genom kön med `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh <a|b|c|alla> [stopp] [fika] [intro]`: skriptet väntar på renderingar, kräver 20 GB ledigt, stoppar vid 1,95 GB och provstartar varje nytt program 20 gånger. All kod i `src/` kompileras in i alla tre varianterna, så den ska alltid gå att kompilera; en bild som saknas i variantens mapp ger inget fel, den ritas bara inte. En ny grupp resor får en ny variant på samma sätt (feature och `[[bin]]` i de två `Cargo.toml`, en rad i `src/lib.rs`, en bokstav i de två skripten).
