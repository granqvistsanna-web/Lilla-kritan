# Stegosaurusen

**Internt namn:** Stig (Sanna 2026-12-20). Bara i filer och anteckningar, sägs aldrig i film, sång eller YouTube-text.

**Art:** dinosaurie (stegosaurus), på fyra ben · **Favoritsak:** dinosaurie 🦕 · **Status:** ✅ Referensark klart (låst av Sanna 2026-12-19; riggen och gångprovet godkända samma dag)

> Gäst i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)), tänkt för avsnitt 5 *Bären* (glad, dela). Inte med i 101. Kallas alltid **stegosaurusen** i det som sägs, aldrig ett namn. Det som sägs om den är sant för stegosaurus: *"Stegosaurusen har plattor på ryggen."* Inga taggar på svansen (faktakollen: de ritas runda eller inte alls).

**Bilden:** Sannas egen helbild `assets/karaktarer/stegosaurusen/original/hel-sanna-1.jpg` (1024², vänd åt vänster), gjord med prompten nedan (se `assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/figurer/prompter.md`, *Andra arter*).

**Lagren** (allt i `assets/karaktarer/stegosaurusen/`, 1024², samma ruta som bilden):
- `python3 klipp.py` klipper kropp, huvud (ögat och munnen bortmålade), svans, de närmre benen och platta-1–6, och skriver `lager.json` (lederna, ögat, plattornas fötter, magens underkant).
- `python3 ben-rot.py` (efter `klipp.py`) ger benen **långa rötter i egen färg**: bara benets del under magen behålls och de översta 16 raderna speglas uppåt 90 px. Den gamla roten var bildens pixlar ovanför magen, med magens gräddvita kant i kanterna, och syntes som en trappstegsformad bit när kroppen lutade. Skriptet gör också de **bortre benen** (`ben-bort-fram`, `ben-bort-bak`): kopior av de närmre, flyttade dit de stod i bilden och 14 % mörkare.
- **Ingen vit kant i lagren** (mätt: 0 % vita pixlar längs kanterna), så `tunn_kant.py` behövs inte. I DA-1 lägger scenens `iBild` den tunna pappersvita kanten, 1,2 px + 0,5 % av höjden i bild (`format/dinoaventyr-bildstil.md`): vid 430 px höjd blir det 3,4 px, 0,8 %.

**Riggen** är `stego-docka.js`, byggd som hjältens `DinoDocka` (`dinon-tuta/premium/original/fyra-ben/lager2/dino-docka.js`) och med samma sätt att använda den: `StegoDocka.ladda(mapp)`, `pose(namn, t)`, `blanda(a, b, k)`, `d.rita(ctx, st)`. `StegoDocka.ritare(d)` ger en funktion `(c, pose, T, x, y, h, spegel)` som går rakt in i DA-1-scenernas `RITARE`.
- **Lager bakifrån:** bortre benen, närmre benen, plattorna, kroppen, svansen, huvudet, ansiktet i kod.
- **Benen** vrids aldrig. Ett ben som står skjuvas från sulan, så att sulan ligger platt och höften stannar under magen. Ett ben i luften lyfts rakt upp. Diagonala par (närmre fram + bortre bak, bortre fram + närmre bak). Benen följer aldrig kroppens `y`: när den lägger sig står fötterna kvar och vilar synliga under magen. Benet klipps i sin egen bild ovanför magen, och roten kortas när kroppen sänks, så att rotens ände aldrig syns ovanför ryggen.
- **Huvud och svans** sitter i runda leder, men halsen och svansroten **böjs i smala remsor** (som hjältens hals): vinkeln växer mjukt från 0 vid leden till hela vinkeln 65–70 px ut. En stel vridning gav en vit glipa i nackens kontur redan vid 8°.
- **Plattorna** står på ryggen med en rot 34 px in bakom kroppen och följer kroppen. En lugn våg går längs dem, efter i fas, utan fjädrar (0,8° i vila, 1,4° när den går).
- **Ansiktet i kod:** ett öga (198, 519), rx 11, ry 16, med glans; munnen ritad där den låg i bilden; kinden målad, och en rosig kind i kod när den är glad. Uttrycken är tal som blandas: `glad` (^-öga, öppet leende med tunga), `ledsen` (bryn, blank glans, munnen nedåt), `forvanad` (större öga, bryn upp, litet o), `lock` (sömnig), `blund` (sover, blinkar), `mun` (tugg och bett längs leendet).
- **Rörelser:** `sta` (andas, svansen pendlar, blinkar), `ga` (steg 64 px, varv 1,15 s, kroppen sjunker 3 px när ett par landar, huvudet följer 0,1 varv efter), `beta` (5 s: ögonen ner först, kroppen lutar fram och huvudet ner, två bett, tugg, upp), `nicka`, `glad` (^^, svansen viftar lugnt, en liten gungning i knäna), `sova` (lägger sig och blundar, sover liggande). Poser: `sta`, `beta`, `titta`, `ligga`.
- **Fart:** när fötterna ska stå still i marken går kroppen `StegoDocka.FART` = 93 px/s i riggen (gånger `h / 487` i bild).
- **Storlek:** `HOJD` = 487 px (plattornas topp till sulan). Prompten sa *"about as big as the baby"*, så ungefär hjältens höjd i scenen (101: `H.dinon` 330) är en början, inte bestämt.

**Gångprovet** (godkänt av Sanna 2026-12-19): `prov/gang.html`, 18 s: går in, stannar, blir glad, betar av en buske (två bett, tugg), nickar, går vidare. Stegen räknas som i triceratopsens gångprov: en fot som bär står still i världen och flyttas bara i luften, nästa steg när foten hamnat ett halvt steg bakom, ett ben som blev kvar tar ett litet rättningssteg. Kanten och line boil som i DA-1 (2,5 px, ny brusbild 6 gånger/s). Filmen `prov/stegosaurusen-gang.mp4` (stum) och arken `prov/kontaktark.jpg`, `prov/kontaktark-fotter.jpg` (närbild på fötterna) och `prov/poser.jpg` (poser och uttryck) görs med `node assets/karaktarer/stegosaurusen/prov/rendera.mjs film|ark …` (filmen genom `bash verktyg/rendera-plats.sh`).

**Kontroll:** `node assets/karaktarer/stegosaurusen/kontroll.mjs` går igenom alla rörelser och gångprovet: ryck (60 fps), fötter som glider, och i bild var 0,1 s glipor ovanför magen, något under marken och rötter vars ände syns (ben mer än 40 px upp, plattor mer än 14 px in). Ren 2026-12-19. En smal springa mellan två ben som passerar varandra under magen räknas inte: där ska marken synas.

## Utseende
- Form: lång, låg och rund kropp som en limpa med mjukt välvd rygg, ett litet runt huvud lågt fram på en mycket kort hals, fyra korta tjocka ben med runda platta fötter, en kort tjock svans med rund spets.
- Färger: mjukt varm korallröd (`#EE8A78`), ljus gräddvit mage (`#FBE9D8`), plattorna smörgula (`#F7D98A`), tre–fyra små mörkare korallprickar på sidan.
- Kännetecken: en rad stora mjuka bladformade plattor längs ryggen, störst i mitten. Siluetten känns igen när bara plattorna sticker upp över buskarna.
- Inget vasst: inga taggar på svansen, inga tänder, inga klor, alla spetsar runda.

## Personlighet
- Snäll, lugn och lite blyg. Tycker om att äta och att dela med sig.

## Röst och repliker
- Röst: inga ord. Mjuka, låga läten och tugg.
- Återkommande replik: inga (berättaren säger "stegosaurusen").
- Ljud: tunga, lugna steg och tugg. Ännu inga egna ljud; triceratopsens (`assets/ljud/effekter/triceratops-steg/`, `triceratops-tugg/`) kan provas.

## Cut out-delar
Klipps ur en helbild (`klipp.py`, `ben-rot.py`). Ögat, munnen, kinden i glädje och de bortre benen görs i kod eller ur de närmre benen.

```delar
body, head without face, tail, near front leg, near back leg, plates 1–6
```

## Prompt
Helbilden gjordes av Sanna med hjältens helbild (`assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/hel-sanna.jpg`) som bild 1.

```prompt
Image 1 is the hero of the series, a cute baby pink long-necked dinosaur. Copy ONLY its drawing technique: soft wax-crayon and oil-pastel fill with fine paper grain, soft gentle shading that gives a little depth (not flat), a thin slightly darker crayon edge, few large shapes and few details, the thick clean even white sticker border around the outer contour only, and its kind face style: black oval eyes with one tiny white shine dot each, a small happy smile and a soft blush cheek. Do NOT copy its pink colour, its long neck or its body shape: this is a DIFFERENT kind of dinosaur. A friendly, gentle little STEGOSAURUS, about as big as the baby in image 1: a long, low, rounded body like a loaf of bread with a softly arched back, a small round head held low at the front on a very short neck, four short thick legs with round flat feet, a short thick tail that tapers to a ROUNDED tip with nothing on it. Its one special feature: a single row of five or six BIG soft leaf-shaped plates standing along the back, biggest in the middle and smaller towards the head and the tail, every plate rounded at the top like a petal. Colours: body soft warm coral red (#EE8A78), pale cream belly (#FBE9D8), plates in buttery cream yellow (#F7D98A). Pattern: just three or four small darker coral spots on the side. Only three colours. Seen exactly from the side, facing left, standing on all four legs, the whole figure in the middle of the picture with space around it. Plain pure white background. No teeth, no claws, no tail spikes, nothing sharp, every tip softly rounded, no shiny 3D, no realistic skin, no scenery, no text, no shadow on the ground.
```
