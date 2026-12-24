# Avsnitt 105 – Blunda, blunda (Kritans musik)

En vaggvisa i **Kritans musik** ([`format/kritans-musik.md`](../../format/kritans-musik.md)), sorten **saken växer**: allt händer vid den stora ladan på kullen, och det som växer är natten. Den görs för att ligga sist i God natt-mixen (`produktion/youtube/mix/godnatt-mix/`).

## Status

| Grind | Status |
|---|---|
| 0 · Sångtext | ✅ Sanna 2026-12-22 (*"Ja, kör"*). Hon bad sedan om fler rim (*"make sure there are rhymes"*), och Suno-prompten fick blinkar/vinkar i refrängen, men tagningen hon valde sjunger den första refrängen (vän/igen två gånger) |
| Sången | ✅ Sannas nya Suno-tagning 2026-12-22 (*"new song"*, filen *Blunda, lilla vän*), `sang.m4a` (original `sang-original.m4a`), 2:53, oförändrad. Ca 78 slag per minut. Orden och slagen i `storyboard/takt.mjs`. Den förra tagningen (2:26) ligger i `sang/tagning-1-original.m4a`, ElevenLabs-reserverna i `sang/` |
| Ladan | Sanna 2026-12-22: *"more beautiful scene but open doors and show bed inside, use the big lada"*, *"sheep sleep in hay"*, *"add little lykta next to lamb"*, *"remove yellow house"*. Flow-förlagan `provbild/ladan-natt-1.jpeg`, kortet [`ladan-oppen`](../../rekvisita/ladan-oppen.md) |
| 2 · Förhandsvisning | ✅ förhandsvisning 5 godkänd av Sanna 2026-12-22 (*"Yes, move to fframes"*), `scener/natten/natten.mp4` (`--snabb`). Förhandsvisning 4 ligger i `scener/natten/aldre/` |
| Feedback 1 | ✅ inlagd 2026-12-22, väntar på Sannas titt: kaninen står på marken (*"bunny fly in air"*, kortets höjd var fel), kritan ritar sängen (*"maybe kritan ritar the bed"*), nallen har ansikte (*"face teddy"*), bäddningen som zebrans i 026 med Flow-bilden av kaninen med nallen, Flow-stjärnor (*"image flow stars"*), nya sången. Ladan omgjord (*"the barn looks too detailed"*, *"more aligned with other videos barn"*): 075:s ladugård med öppna dörrar, `ladan-oppen-v2.png` |
| Feedback 2 | ✅ inlagd 2026-12-22, väntar på Sannas titt: bytet till sovbilden är snabbt och rakt, inget genomskinligt (*"polish transition faster"*), sängens framkant utan skarv (*"bed had jagged cut"*), alla vyer rakt framifrån (*"less camera 3d angles"*) |
| Feedback 3 | ✅ byggd som förhandsvisning 5 2026-12-22 efter **bildplan 5** nedan, godkänd. Sanna 2026-12-22 om förhandsvisning 4: *"a bit too slow and boring"*, *"visual variation and story telling"*, och sju punkter: *"make intro a bit faster"* (0:03), *"maybe bunny walk slowly wave and keep walking to the barn"* (0:11), *"bunny looks very stiff"* (0:18), *"make moon dance and move more smooth"* (0:42), *"make bunny larger"* (0:47), *"on blunda blunda maybe close up on eyes"* (0:57), *"closed eyes on teddy"* (1:25). Hon valde hela förslaget (*"Build all of it"*) |
| Feedback 4 | ✅ inlagd i fframes-filmen 2026-12-22, väntar på Sannas titt. Två nya anteckningar på förhandsvisning 5: *"jagged white rim by sheep face on head move"* (0:48, kanten runt huvudet går nu hela vägen runt, bakom kroppen, `kod/lammhuvud.py`) och *"remove moon from window as it shown in the sky"* (1:37, månen finns bara på himlen, fönstret visar stjärnor, och närbilden på fönstret vid 1:33 är nu månen på himlen). Dessutom: stjärnorna bakom kaninen i drömmen (1:54) låg i varandra och flimrade, nu är de jämnt fördelade |
| Ögonen | ✅ inlagt 2026-12-22 (*"Soften the eyes"*): kaninens trötta blick vid 0:36 och 0:55 såg sur ut (ett ritat ögonlock). Nu är ögonen runda och hon blinkar långsamt en gång på varje ställe |
| Feedback 5 | ✅ inlagd 2026-12-24, väntar på Sannas titt. Tre noter på 105 i God natt-mixen utkast 6: *"more smooth animation"* (0:39), *"more smooth bludna animation"* (0:55) och *"use last updated bunny rig"* (1:02). Gungningen är en ren våg i stället för stopp och kast. Ögonen (kaninen, sovbilden, månen, lammet, nallen) trycks mjukt ihop till en tunn lins och böjs sist till bågen, i stället för att byta på en bildruta, och de är slutna genom båda *blunda* i paret. Ett lock som sänks uppifrån provades och såg surt ut halvvägs, använd det inte. Ingen vanlig blinkning tätt intill ett *blunda*. Kaninen är nya stilens rigg (`kanel::rita_ny`, bilderna ur `premium/cut-krita`, mjuka öron och svans) i hela filmen; i sängen är hon Flow-bilden som förut, med ögonen i kod |
| 3 · Slutrendering | ⏳ hela filmen i fframes 2026-12-22, `film/blunda-blunda.mp4` (1920 × 1080, 30 bilder/s, 2:53), väntar på Sannas godkännande. Före feedback 4 jämförd med förhandsvisning 5 i 55 bilder: medelfel 0,2–2,1 av 255 |

## Kort

| | |
|---|---|
| **Sort** | saken växer: världen står still, natten växer. Från bildplan 5 raka klipp på slaget i stället för en kamera som glider |
| **Figur** | kaninen ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), nya stilens rigg; i sängen Flow-bilden `tacke/kanin-tacke-nalle.png` med tre uttryck) med nallen |
| **Vän** | lammet (093:s levande rigg `lamm-fyra`), i höet inne i ladan |
| **Saken** | natten: solen, stjärnorna, månen med ansikte |
| **Plats** | den stora ladan med öppna dörrar på kullen, 093:s himmel, kullar och mark |
| **Refrängens krok** | *Blunda, blunda* |
| **Koreografin** | *blunda* (1): månen och kaninen blundar · *blunda* (2): blundar och lutar huvudet · *god natt*: månen ler och nickar, kaninen vinkar (står) eller ler (ligger) |
| **Det som förändras** | refräng 1: ute i skymningen, nära ansikten, kaninen säger god natt till lammet och månen · refräng 2: inne i ladan, nallen och lammet sover, kaninen ligger i sängen · refräng 3: hela gården i natten, stjärnorna blundar och månen somnar sist |
| **Mellanspelet** | drömmen: sängen med kaninen och nallen svävar bland de dansande stjärnorna på ren nattblå botten (ca 16 slag), raka klipp på slaget in och ut |
| **Stora ögonblicket** | *En, två, tre små stjärnor till*: tre stora stjärnor tänds med siffrorna 1, 2, 3 som klistermärken, glider ner och blir tre nattlampor i ladan |
| **Intro** | titeln **Blunda, blunda** i solnedgångshimlen (ut vid 3,3 s), kameran glider ner till kaninen som går hem över kullen med nallen |
| **Titelns färg** | nattblå `#4B4BB0` |
| **Slutet** | kameran glider in till kaninens sovande ansikte, zzz, kritringen till svart när sången klingat ut (i stället för dans och vink, eftersom det är en vaggvisa) |

## Sångtexten (som den sjungs)

```
[Verse]
Solen går sakta ner,
stjärnorna blir fler och fler.
Månen lyser på vårt hus,
nu släcker vi lampans ljus.

[Chorus]
Blunda, blunda, lilla vän,
god natt, vi ses i morgon igen.
Blunda, blunda, lilla vän,
god natt, god natt, vi ses igen.

[Verse]
Lammet lägger sig på ängen,
kaninen kryper ner i sängen.
Nallen ligger mjuk och varm,
tätt intill i kaninens arm.

[Chorus] …

[Instrumental Break]

[Verse]
En, två, tre små stjärnor till,
alla djuren ligger still.

[Chorus] …
```

## Bildplan 5 (sångens tid)

Gäller från förhandsvisning 5 och ersätter tabellen *Bild för bild* längst ner, som är förhandsvisning 4. Sången, `takt.mjs` och refrängens koreografi är orörda.

**Varför:** förhandsvisning 4 hade 9 raka klipp på 173 s (regelboken: ny bild var 2,5–4:e sekund), alla tre refrängerna visade samma bilder, och från 1:26 var nästan allt samma sovbild. Ladan blev aldrig natt: himlen mörknade men insidan var lika orange och gräset lika grönt.

**Tråden:** ljusen släcks ett i taget och alla blundar. Kaninen går hem med nallen, säger god natt, bäddar ner nallen, somnar och drömmer. Sist somnar månen.

### Regler för bygget

- **Ny bild var 4:e slag (ca 3,1 s) i verserna och minst var 8:e slag i refrängerna**, raka klipp på slaget (`narmast()`). Glidningar bara i introt (ner ur himlen), ut ur ladan i refräng 3 och in till ansiktet i slutet. Alla vyer rakt framifrån.
- **Rörelsen är lika lugn som förut.** Det är bilden som byts oftare, inte figurerna som rör sig fortare. Ingen större studs, inga ljusstrålar.
- **Ingen vila över 4 s utan en liten händelse** (ett öra, en eldfluga, täcket som andas).
- **Kaninen är minst 55 % av bildhöjden där hon är ensam i bild**, minst 40 % i bilder med två. Helbilder med ladan står högst 2–3 s.
- **Tre figurer:** kaninen, lammet, månen. Inga nya djur. Golvet, fönstret, månstrålen och eldflugorna görs i kod, inga nya rekvisitakort.
- **Få saker:** högst en eller två små levande saker per bild.
- **Lilla vän** landar på en ny sovande varje gång: kaninen (refräng 1), nallen och lammet (refräng 2), hela gården (refräng 3).

### Utseendet

| | |
|---|---|
| **Nattljuset** | marken, kullarna, träden och ladans utsida mörknar och blir blå i takt med `STEG` (vid steg 6 ungefär halva dagens ljushet, tonen mot blått). Ansikten är alltid lätta att läsa |
| **Lyktan** | den enda varma ljuspölen i ladan. Den andas långsamt (en våg per 4 slag, inget flimmer), skruvas ner på *ljus* och blir en liten glöd efter *still* |
| **Ladans insida** | ett golv av hö eller plank under sängen och lammet, från dörröppningen och framåt, så att sängen inte står på gräsmattan. På bakväggen ett runt fönster med månen i (samma ansikte som den stora månen, så att de blundar ihop) |
| **Månstrålen** | från det runda fönstret ner på sängen, svag i refräng 2 och tydlig i refräng 3, med några få krit-gnistor som driver i den |
| **Eldflugor** | från skymningen (ca 0:26): högst fem i en helbild, en eller två i en närbild, ett långsamt sken per 4 slag |
| **Andningen** | täcket och lammet andas en gång per 4 slag |
| **Månen** | en enda mjuk våg över 4 slag hela tiden. Lutningen och nicken läggs på med långa mjuka ramper, nicken är en långsam dipp över 2 slag där vridningen följer efter. Inga stopp. Ögonen byts helt, aldrig halva |
| **Nallen** | blundar från *varm* (1:18) och i alla sovbilder (`kod/uttryck.py`) |

### Bild för bild

K = rakt klipp på slaget, G = glidning. Tiderna är ungefärliga och läggs på närmaste slag.

| Tid | Rad | Bild |
|---|---|---|
| 0–3,3 | intro | titeln i solnedgångshimlen, klar efter ca 1,5 s, ut vid 3,3 |
| 3,3–5,8 | | G ner till kullen |
| 5,8–13 | | **kaninen går hem** från vänster, från sidan, med nallen i handen, ett steg per slag. Den stora låga solen bakom henne, kullarna i parallax. Vid ca 9,3 K till en helbild där ladan syns längre fram med varmt fönster (2,5 s), sedan K tillbaka |
| 13,2 | *Solen går sakta ner* | hon stannar, tittar upp och vinkar till solen på *Solen* (armen bakom kroppen). K 15,0: solen sjunker bakom kullen på *ner*. K 17,3: hon går vidare |
| 19,5 | *stjärnorna blir fler och fler* | K himlen: fem stjärnor tänds på orden och slagen. K 22,8: hon tittar upp medan hon går, öronen upp |
| 24,9 | *Månen lyser på vårt hus* | K ladan och månen: månen kommer upp och lyser på *lyser*. K 28,2 på *hus*: hon är framme vid ladans dörr, halvnära, och **gäspar** (29,0–30,6) |
| 31,5 | *nu släcker vi lampans ljus* | K fönstret och lyktan: fönstret släcks och lyktan skruvas ner på *ljus*. K 35,0: kaninen och lammet i ladan, natten lägger sig |
| **37,3** | **refräng 1**, ute i skymningen | K **närbild på kaninens ögon**: blundar på *blunda* (38,05), blundar och lutar huvudet på *blunda* (39,25) |
| 40,4 | *lilla vän* | K månen nära: ler mot henne |
| 43,1 | *god natt* | K kaninen och lammet: hon vinkar till lammet på *god natt*, lammet nickar tillbaka (45,4) |
| 47,2 | *igen* | K lammet nära: **lammet gäspar** |
| 49,6 | *blunda, blunda, lilla vän* | K månen nära: blundar, blundar och lutar sig, ler |
| 54,2 | *god natt* | K kaninen halvnära, somnig: vinkar upp mot månen på *god natt* |
| 57,3 | *vi ses igen* | K ladan och månen: månen nickar tillbaka |
| 59,6–63,8 | utan sång | **kritan ritar sängen** (som förut). Täcket hoppar fram. Nallen har hon i handen |
| 63,5 | *Lammet lägger sig på ängen* | K lammet halvnära: lägger sig. K 67,0: lammets ansikte, det blundar, zzz |
| 68,5 | *kaninen kryper ner i sängen* | K sängen: tre lugna skutt på slagen, hon sitter med täcket över benen |
| 73,5 | *Nallen ligger mjuk och varm* | K sängen nära: hon lägger nallen bredvid sig på *Nallen*, klappar den på *mjuk* och *varm*, nallen blundar på *varm*. K 78,8: nallens ansikte, den sover |
| 80,4 | *tätt intill i kaninens arm* | K sängen: hon sjunker ner, täcket dras upp och sovbilden tar över (som förut). K 83,6: hennes ansikte med nallen i famnen, en liten kram på *arm* |
| **86,6** | **refräng 2**, inne i ladan | K närbild på kaninens ansikte i sängen: blundar på *blunda*, *blunda* |
| 89,8 | *lilla vän* | K nallen, sovande i hennes arm |
| 92,4 | *god natt* | K det runda fönstret inifrån med månen i: månen ler och nickar |
| 95,5 | *vi ses i morgon igen* | K sängen och lammet i lyktans sken, en eldfluga driver in genom dörren |
| 98,9 | *blunda, blunda, lilla vän* | K lammet nära: sover, ett öra rycker till, ett djupt andetag |
| 103,4 | *god natt* | K kaninen halvnära i sängen: ler på *god natt* |
| 106,5 | *vi ses igen* | K hela insidan: sängen, lammet, lyktan, fönstret med månen. Hon slumrar till på *igen* |
| **109,8–122** | **mellanspel: drömmen** | K ren nattblå botten: **sängen med kaninen och nallen svävar** in nerifrån och gungar mjukt, med tyngden på slaget. Stjärnorna dansar runt den, samma rörelse på samma slag. K 113: hennes sovande ansikte, stjärnor glider förbi bakom. K 116: sängen seglar förbi den stora månen, ett långsamt stjärnfall, stjärnornas stora lugna hopp. 120,6: sängen sjunker ner ur bild |
| 122,2 | | K sängen i ladan: hon tittar upp |
| 123,7 | *En, två, tre små stjärnor till* | K himlen: tre stjärnor tänds med siffrorna 1, 2, 3. På *stjärnor till* glider de ner mot ladan |
| 129,1 | | K hela insidan: de tre stjärnorna hänger som **tre nattlampor** på rad under taket, en över sängen, en i mitten och en över lammet. Siffrorna tonas bort |
| 131,0 | *alla djuren ligger still* | hon tittar upp på stjärnorna och ler. K 132,5 närbild: hon blundar för gott på *still*, zzz. Lyktan blir en liten glöd |
| **136,3** | **refräng 3**, hela gården | K månen nära: blundar, blundar och lutar sig, ler på *lilla vän* |
| 141,0 | *god natt* | K hela insidan med månstrålen, sedan G ut genom dörrarna (4 s) till ladan i nattlandskapet med eldflugor |
| 146,4 | *igen* | K månen nära: **månen gäspar** |
| 149,0 | *blunda, blunda, lilla vän* | K himlen: stjärnorna blundar, en grupp på varje *blunda* (skenet ner till en tredjedel, lite mindre). Ett stjärnfall |
| 153,5 | *god natt, god natt, vi ses igen* | K månen nära: nickar sömnigt, blundar sist på *igen* och sover |
| 160,4 | utklang | K hela insidan i månstrålen, krit-gnistor i strålen. Ett öra rycker (162), en eldfluga (165) |
| 163,5–173 | | G in till kaninens och nallens ansikten (4 s), en liten kram (168), kritringen |

### Avvikelser i bygget (2026-12-22)

Klippen ligger på närmaste slag, så tiderna skiljer upp till ett halvt slag från tabellen. Det här blev annorlunda, och varför:

- **Ett klipp till i vers 2** (ca 72,0): sängen närmare när hon har satt sig, annars blev hon för liten i bild under sista skuttet.
- **Refräng 3, andra *god natt*:** hela gården i natten (153,5) och sedan månen nära (ca 157), i stället för månen nära i 7 s. Månen nickar i båda och blundar sist på *igen* som planerat.
- **Vinken i refräng 1** ligger på *god natt* som det sjungs (56,1), inte vid 54,2.
- **Kritan ritar sängen på ca 3 s** (59,7–62,6), så att den är klar före vers 2.
- **Nallen byter hand** medan bilden visar lammet (63,5–68,1): hon går hem med den i vänster hand och lägger den på högra sidan i sängen.
- **Kaninen är större även i rummet** (0,36 → 0,39), inte bara i bild.
- **Tre stjärnlampor:** den mittersta hänger över det runda fönstret, mellan sängen och lammet.
- **Kaninens sovbilder** är fyra (`-sov`, `-vaken`, `-upp`, `-glad`), alla med nallen blundande. Originalet `kanin-tacke-nalle.png` är orört.
- **Höet i 3D-kontrollen:** `--kontroll` listar stråna i höbädden mot golvet och marken. Det är meningen, tussarna är nedsänkta så att bara topparna syns (som i 093).

**Mätt på förhandsvisning 5:** 51 bilder (47 raka klipp, 3 glidningar), i snitt 3,4 s per bild mot 9 klipp förut. Längsta bilden före slutet är 6,2 s (8 slag, sängen förbi månen), slutbilden är 9,5 s med glidning, kram och kritring. Kaninen ensam och stående: 56–74 % av bildhöjden, i tvåbilden 41 %. Bildens medelljus mot förhandsvisning 4: −11 % i refräng 2, −20 % i drömmen, −24 % i refräng 3.

## Bild för bild i förhandsvisning 4 (ersatt av bildplan 5)

| Tid | Rad | Bild |
|---|---|---|
| 0–13 | intro | titeln i solnedgången, kameran glider ner till ladan |
| 13–17 | *Solen går sakta ner* | solen sjunker |
| 19–24 | *stjärnorna blir fler och fler* | upp i himlen, fem stjärnor tänds på orden och slagen |
| 25–30 | *Månen lyser på vårt hus* | månen kommer upp över ladan och lyser upp |
| 31–35 | *nu släcker vi lampans ljus* | ladans runda fönster släcks på *ljus*, lyktan skruvas ner |
| 37–59 | refräng 1 | månen (klipp) → kaninen vinkar (klipp) → kaninen och lammet i ladan, rakt framifrån (glid) |
| 59–64 | utan sång | **kritan ritar sängen**, täcket och nallen hoppar fram |
| 64–67 | *Lammet lägger sig …* | lammet i höet lägger sig |
| 68–73 | *kaninen kryper ner i sängen* | tre skutt på slagen: fram, fram, upp i sängen; hon sitter med täcket över benen |
| 74–80 | *Nallen ligger mjuk och varm* | nallen skuttar närmare |
| 81–86 | *tätt intill i kaninens arm* | hon sjunker ner, täcket dras upp snabbt (0,5 s) och sovbilden tar över i farten med en liten fjädring: nallen sover i famnen |
| 86–109 | refräng 2 | samma koreografi, kaninen i sängen |
| 110–119 | mellanspel | stjärnorna dansar på ren botten |
| 119–123 | mellanspel | lammet sover |
| 124–129 | *En, två, tre små stjärnor till* | tre stjärnor och siffror |
| 131–135 | *alla djuren ligger still* | helbild, kaninen somnar på *still* |
| 136–160 | refräng 3 | månen blundar sist och somnar |
| 160–173 | utklang | in till kaninens och nallens ansikten, kritringen |

## Filerna

| Fil | Vad |
|---|---|
| `sang.m4a` | sången, oförändrad |
| `storyboard/takt.mjs` | `SANG`, `SLAG`, `ORD`, `REFR`, `MELLAN` |
| `fframes/` | **filmen** (Rust): `src/video.rs` världen, kameran, överlägget, ljudet, `kanin.rs`, `lamm.rs`, `ljus.rs`, `tider.rs`. Ändringar görs här |
| `film/blunda-blunda.mp4` | den färdiga filmen med ljud |
| `scener/natten/natten.js` | three.js-scenen till förhandsvisning 5, facit för flytten. Ändras inte mer (feedback 4 finns bara i fframes) |
| `sang/suno.md` | Suno-prompten, `plan.py` och ElevenLabs-reserverna |
| `provbild/` | Flow-förlagan till ladan |
| `kod/lammhuvud.py` | lammets huvud utan lösa kantändar (originalet i `assets/` är orört) |
| `kod/klipp.py`, `kod/uttryck.py` | urklipp med tunn kant ur Flow-bilderna, kaninens fyra uttryck i sängen (nallen blundar i alla) |
