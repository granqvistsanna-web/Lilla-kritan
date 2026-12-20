# DA-1: hybridstil, 3D som ser tecknat ut (studie och prov, 20/12)

Sannas referensbilder 20/12: en tecknad tv-serie där rummen är 3D och utsikterna målade 2D. Här är vad som får det att fungera, och vad det betyder för DA-1. (Serien nämns inte i prompter, manus eller texter; beskriv egenskaperna.)

## Vad de gör

1. **Delningen.** Rum och saker nära kameran är 3D, så att kameran kan röra sig och perspektivet stämmer. Natur och allt långt bort är målade platta bilder. Gränsen går vid ett fönster, en dörr eller en takfot: 3D-ramen framför, den målade bilden bakom.
2. **3D:n är olyst.** Ingen skuggning från lampor. Varje yta har en platt färg med en målad textur (penselytor, lite smuts i hörnen målad in i texturen). Formen läses ur linjerna, inte ur ljuset.
3. **Mörk tusch på allt.** En tunn, mörk, lite ojämn linje på silhuetten **och** på konstruktionslinjerna: panelfogar, dörrspeglar, fönsterkarmens fasade kanter, taktegel. Det är linjen som gör 3D:n till en teckning.
4. **Figurerna** är platta cel-figurer med svart kontur. Skuggan är målade former i en mörkare ton (kattens mörka och ljusa orange), aldrig en mjuk övergång.
5. **Bakgrunderna** är akvarell eller gouache med tusch. Linjen blir tunnare och ljusare (blåare) längre bort. Detaljstreck inuti ytorna: små v i gräset, lövkonturer i buskarna, fåror i åkern. Himlen har inga linjer alls.
6. **Ljuset är jämnt**, ingen kastskugga, bara en mjuk kontaktskugga under figurerna.
7. **Texturen sitter i färgen**, i stora mjuka fläckar, inte som ett jämnt korn över allt.

## DA-1 jämfört

Vi har redan det mesta av grunden: olysta 3D-figurer, konturskal, platta lager, platt ljus. Skillnaderna:

- Vår kontur är **ljus och i figurens egen färg**, så 3D:n ser ut som mjuka leksaker. Referensen har en **mörk tusch**.
- Bakgrunden har **inga linjer alls**, så den blir vektorplatt (det som kändes som "game graphic").
- Texturen är ett jämnt kritkorn. Referensen har en **stor, ojämn målad yta**.

## Provet: `TUSCH=1`

Ett läge i utkast 5 (`src/scenprov.rs`, `ljusare()` i `src/lib.rs`), av som standard:

- **Bakgrunden** går genom filtret `#tusch`: en mörk linje på varje färggräns, tagen ur den lokala färgen (mörk nära, ljus långt bort i diset), lite darr, och en ojämn gouache-yta. Kornet läggs över efteråt.
- **3D-konturskalen** (dinorna, trädet, busken) blir en mörk, varm tusch ur sakens egen färg. Skalet är tunnare på träd och buske (0,016 och 0,014 i stället för 0,03), så att överlappen mellan lövklumparna blir tunna linjer, som referensens konstruktionslinjer.
- Svaga grässtreck på marken i C, D och E.

Rendera: `TUSCH=1 UT=../film/tusch-prov/tusch bash verktyg/rendera-plats.sh bash avsnitt/101-var-ar-mamma/utkast-5/scenprov.sh a c d e2`

Bilder: `film/tusch-prov/jamforelse.jpg` (vänster nu, höger tusch: C, A, D).

## Om vi går vidare

- **Målade bakgrunder i stället för kodritade:** bakgrunderna blir målningar med tusch (Flow, engelsk prompt), i lager som nu. Det är den största skillnaden som finns kvar.
- **Linjer inuti 3D-träden:** bakgrundens träd har tuschade lövklumpar, 3D-trädet bara en silhuett. Lövklumparna kan få egna skal, som busken.
- **Tunnare linje på håll:** skalets tjocklek efter avstånd, så att 3D-saker långt bort följer diset som bakgrunden.
- **Dinornas skugga** som målade former i en mörkare ton i stället för mjuka toonband, om tuschen ska gälla hela vägen.

## Prov 2: målade lager (`TUSCH_MALAD=1`, 20/12)

Sannas fyra Flow-lager (himmel med bergets kant, äng, träd till vänster, buskar till höger, 2720 × 1530) ligger i `utkast-5/media/malad-*.png` och ritas som djuplager som `lager.rs`: himmel, berg och äng oändligt långt bort, buskarna och träden på marken i sitt eget djup, alla speglade åt sidorna. 3D-träden tas bort i det här läget (Sanna: "make new trees and not use 3d trees"); träd blir målade kort i stället.

- `malad-berg.png` är en **platshållare** (lila akvarell i himlens hål). Bergets eget lager med vattenfallet, dammen, de blå kullarna och den mellersta buskraden saknas.
- Kvar som inte matchar: 3D-bärbusken och ormbunkskorten (C, E2). De blir målade kort i samma stil.

Rendera: `TUSCH=1 TUSCH_MALAD=1 UT=../film/tusch-prov/lager bash verktyg/rendera-plats.sh bash avsnitt/101-var-ar-mamma/utkast-5/scenprov.sh c d e2`. Bild: `film/tusch-prov/jamforelse-lager.jpg`.

## Prov 3: målade delar ur Flow (20/12)

Sanna: *"make the mountain layer, the single tree, the berry bush and the fern clump in Flow … cut them out and put them into the DA-1 test"*.

- Fyra Flow-bilder (Nano Banana 2.1, projekt `da1-tusch-delar`, valda: scene-01-v1 berget, 02-v1 trädet, 03-v1 bärbusken, 04-v1 ormbunkarna). Sannas lager som stilreferens.
- `utkast-5/klipp-vit.py` klipper ut ur vit botten: bara vitt som hänger ihop med kanten blir genomskinligt (vattenfallet står kvar), kantens färg räknas fri från vitt, och en vit kopia (`-vit.png`) går till maskerna.
- **Berget** `media/malad-berg.png` ligger nu över himlen (egen kant, med vattenfall, damm och buskband), i stället för den lila platshållaren.
- **Träd, buske, ormbunkar** (`modeller/malad-*.png`) är platta kort i 3D mot kameran (`malad_kort` i scenprov.rs): träden där 3D-träden stod och lika höga, busken där 3D-busken står (`SCEN_BUSKE`), ormbunkarna på väggens platser, varannan speglad. Figurerna går bakom dem som bakom ormbunkskorten.
- Jämförelse: `film/tusch-prov/jamforelse-kort.jpg` (vänster före, höger målat; C, D, E2).
- Kvar att pröva: ormbunkarna är ljusa och tunna i E2 (figurerna skymtar igenom bladen), fler trädvarianter så att samma träd inte syns två gånger, och korten vänder sig inte när kameran glider runt (fungerar i de raka kameralägena).
