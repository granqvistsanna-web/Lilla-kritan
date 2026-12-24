# Dinoland 3: Dinon gömmer sig

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md) (manus 2). Byggd natten 24/12 efter [bygge-3-6.md](../bygge-3-6.md).

| Fil | Vad |
|---|---|
| `dinon-gommer-sig-snabb.mp4` | förhandsvisningen (960 × 540) med röst, ljud, intro, kritring och prenumerera-kort |
| `film.js` | hela filmen: platsen, buskarna, gräset, gömposerna, scenerna, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s frusna `../dinon-sitter-fast/bas.html` med `film.js`. Basen läses bara, den ändras aldrig |
| `rost/`, `rost.txt`, `rost-langd.json` | Malins repliker och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | buskarna, löven och bladbakgrunden ur ElevenLabs, dungen och gräset ur Google Flow (frilagda), `original/` källbilderna, `jobb.json` prompterna, `frilagg.py` friläggningen, `kontur1–3.json` konturerna som kritan ritar |
| `rendera-snabb.sh` | förhandsvisningen. `rendera-snabb.sh ljud` lägger bara nytt ljud på `bild.mp4` |
| `strip.mjs` | bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg,t,t" [kolumner] [bredd] [--js uttryck]` |
| `rorelsekoll.mjs`, `ljudkoll.mjs` | glidande fötter och ryck i huvudet, och repliker ovanpå varandra eller på ett läte. Kommandona står överst i filerna |
| `gom-prov.js`, `prov.html` | stillbildsproven av gömställena (godkända av Sanna) |

## Så fungerar det

- **Platsen:** palmen står på z 0. Gräset ligger bakom till vänster (`GX`, `GZ`), buskarna på rad till höger (`BM` = bredd och höjd, `GLUGG` = 1,6 m mellan dem). Allt räknas från de måtten.
- **Gömposerna** (`rosaLos`, `lillaLos`) löses en gång när sidan laddas, i den kamera där de först syns: `kant` (sticker ut så många meter förbi buskens kant), `ogon` (ögonen så högt över bladen), `nosz` (nosen vid stammen). `blanda` låter en pose övergå i en annan med bakfötterna stilla.
- **Buskarna rör sig** (`buskRor`): vinden alltid, `skak` när någon fnissar i dem, `gung` när någon puffar. Några lösa blad (`FAST`) rasslar för sig och andra faller (`LOVF`).
- **Ansiktena** ritas ovanpå 3D-bilden och suddas där buskar, gräs, palm eller den närmare dinon står framför (`ansikten`).

## Kommandon

```bash
bash produktion/da2/dinon-gommer-sig/rendera-snabb.sh
```

Kontrollerna körs från mappen:

```bash
node rorelsekoll.mjs /tmp/koll && uv run --with numpy python ../stenar-till-frukten/glidkoll.py /tmp/koll-glid.json
```

```bash
node strip.mjs --js 'window.LJUD' > /tmp/l.json && node ljudkoll.mjs /tmp/l.json
```

## Val som gjordes i stället för att fråga

- **Lövverket är nya bilder ur ElevenLabs** (åtta körningar: tre buskar, gräset, löven och bladbakgrunden) i samma krita som palmen. Dinorna, palmen, ängen och trollsländan är avsnitt 1 och 2:s.
- **Palmen utan grästuvor vid foten** (`kritig/palm-utan-klase-utan-gras.png`): de gamla tuvorna hade vita rester. Tre av ängens tuvor står där i stället.
- **Förvåningen är en liten rund mun** (`UT.forv`), inte den stora munnen med tänder, som såg skrämd ut.
- **Slutet är en ny bild** där båda tittar mot barnet framför jättebusken. Kritringen skulle annars ha slutit sig om bara en buske.
- **De svagt inspelade replikerna lyfts i mixen** (`LYFT_R`). Tagningarna är orörda.
- **Lövet på huvudet och lövet på nosen** är små skämt som inte står i manuset. Inga repliker är ändrade.

## ElevenLabs, 24/12

| Körning | Krediter |
|---|---|
| Röst: Malin, 34 repliker i hela tagningar (v4) | 1 431 |
| Bilder: 8 st, id `8nDAr5VMPwROQB3XcR4m`, `KazJ8gUTxIzRb89Guxio`, `Kyw9Zqrt4j6jLnCJdvKk`, `SigB35FDMCgVajGsrne0`, `hVvMDipVX7RNb0vHwgbV`, `QzBDBQiKEuZw4ykAzsUL`, `kdIzEUNJLzYN8BM5HJXG`, `nwih16HD2MRghFt3nWCc` | ca 2 000 |
| Bilder omgång 3, inga av dem används: berg, sten, träd, växter (`bilder/jobb-plats.json`), id `4YBMzAmupPG4YF9XhkKm`, `mYmXwFuKubgzNf3jSq5n`, `9Q2iwHhp3pqlox5wlvzu`, `OLvWNWLtN98g3QelmXfT` | ca 1 000 |
| Skogsfond i 2K (`skog-h`), id `kYzggOxOaj7iM0I3Zm7g`. 2K kostar 1 530 per bild mot ca 250 i 1K. Används inte | 1 530 |
| **Summa** (budget 6 000). Kontot var tomt 24/12 kl. 09:40, nya bilder görs i Google Flow | **ca 5 980** |

Inga nya ljudeffekter och ingen ny musik.

## Kontrollerat 24/12

- **Whisper på hela filmen:** alla 34 repliker hörs som i manuset. Ingen replik i en annan eller ovanpå ett tydligt dinoläte (`ljudkoll.mjs`).
- **Hela bilden** genomgången i 2,5 bilder/s, kontakterna i 6 bilder/s.
- **Fötterna:** glidkollen visar bara små fjädringar (högst 15 mm per ruta i bild, högst 50 mm per tillfälle) och 3:35, där båda drar in svansarna och fötterna är gömda bakom busken.
- **qa-film.sh:** tom efter kolon (svart är bara när kritringen har slutit sig och sista halvsekunden av prenumerera-kortet), −14,8 LUFS, topp −1,7 dBFS (omgång 2, versionen från 02:33, 3:54).
- **Räknas inte ut:** inget går genom något är granskat med ögat, inte med `--kontroll` (`verktyg/qa-3d.js`).

## Efter samordnarens granskning 24/12 (versionen från 01:21)

1. **Bakom palmen (0:20–0:32):** rosa dinon smyger in bakom stammen i bild (ny scen 4a). Sedan hoppar hon fram och tillbaka: när nosen syns försvinner rumpan, och tvärtom. Huvudena är isär (hon sträcker på halsen, lilla dinon lutar huvudet lägre). Nosen och svansen har var sin närbild på orden.
2. **Ljudet:** gränsen i `rendera-snabb.sh` är sänkt till 0,72.
3. **Räknebilden (2:16):** buskarna står tätare (`TATT`, bara i räknebilden och när trollsländan letar) och fyller bredden. De tänds en i taget, jättebusken sist och längst, och den sväller till på ordet *jättebuske* (`LYSER`, `SVALL`). Buskarnas mått är oförändrade.
4. **Akt 3 (3:03–3:16):** närbild på rosa dinons ansikte i *"Nej, där är det tomt"*, och en halvnära när hon tittar upp bakom den större busken.
5. **Gräset och jättebusken** granskade i 6 bilder/s: inget glider och inget går genom busken eller gräset framifrån.

Inga nya krediter användes. 

## Omgång 2, charm och rörelse (24/12)

1. **Egna händelser, kinder, musikpaus:** trollsländan tror att kullarna i gräset är kullar och provar två, som båda hoppar till (`tr7`). Vid jättebusken sätter den sig på ett blad bredvid svansen, tittar på den och flyger fel (`tr20`). Bland löven har rosa dinon riktiga runda kinder i 3D-modellen, med konturen (`PUTA`, `PUFF`). Musiken tystnar 0,75 s före *Tittut!* och *Dubbelt tittut!* och börjar om på tittutet (`TYST`); den lilla busken darrar till först.
2. **Förväntan och efterslag:** alla hopp går genom `lage()`, som nu har en längre och djupare hukning (minst 0,44 s när det finns tid), halsen 0,07 s efter kroppen och svansen led för led efter det. Hoppen bakom palmen och puffarna på svansen och busken tar sats bakåt. Buskarna svajar till när någon gått in bakom dem (`svaj`) och darrar när någon fnissar där bakom (`fnissB`).
3. **Ansiktena:** en liten ändring var 1,8:e sekund, i otakt mellan de två (`LIV`), blinkningar i egen takt, korta blickar på den andra eller på barnet i scener med `titta: 1` (`glimt`), och lilla dinon nickar som om hon räknar när hon blundar. Scener med `stilla: 1` lämnas i fred. `node ansiktskoll.mjs` mäter att inget uttryck står still över 2 s och att båda inte blundar glatt längre än så: tom.
4. **30 bilder/s:** `rendera-snabb.sh` renderar bilden i 30 bilder/s till `dinon-gommer-sig-ny.mp4`, som byter plats med den gamla först när den är kontrollerad.

Inga nya bilder, inga nya krediter.

## Omgång 3, platsen och lilla dinons gång (24/12)

Efter Sannas feedback under dagen (orden står i [format/dinoland.md](../../../format/dinoland.md) under *Platsen och kartan*). Måttet är Dinoland 1: en ren bild med få saker i kraftig krita.

1. **Dungen:** gömpalmen stod ensam (*”the palm tree just looks randm and alone”*). Bakom det höga gräset står nu en dunge i EN bild ur Google Flow (`bilder/dunge.webp`: tre palmer, ormbunkar, en kottepalm), ritad med Dinoland 1:s palm som stilreferens. Den trappar ner mot gömpalmen, som blir dungens yttersta träd. Bakom buskarna står ingenting: där ritar kritan. Blocket ”platsen” i `film.js`.
2. **Det höga gräset** är en ny tuva ur Flow i samma krita som palmens blad (`original/gras-tuva.jpg`), lagd fyra gånger i ett band av `frilagg.py`. Det gamla gräset ur ElevenLabs hade tunna streck i en annan stil. En glesare rad krittuvor längre fram och några runt ändarna gör att det växer ur ängen.
3. **Tre vida bilder är omkadrerade** så att ingen dino klipps av bildkanten: när kritan ritar buske ett och två, och när lilla dinon tittar fram ur lilla busken.
4. **Blundbilderna** (scen 2, 6, 12, 15, 19a) är halvbilder i stället för närbilder: hela lilla dinon syns med mark under fötterna och luft framför nosen.
5. **Lilla dinons gång** (`gaFot`, `GANG`): kroppen väger över i takt med stegen, höften vickar, nosen nickar lite, foten rullar av och svansen följer efter. Fötterna står fortfarande på en punkt medan de bär.
6. **Lilla dinons spring** (`spr: 1`, `SPR_L`): språng där bakbenen skjuter ifrån och frambenen tar emot, med en kort svävfas. Används i introt (i stället för de fem hoppen), när hon springer till svansen (scen 12) och när hon springer och gömmer sig (scen 27).
7. **Kontrollerat:** glidkollen som förut (högst 16 mm per ruta i bild, 3:35 är de gömda fötterna), ljudkollen 34 repliker och 48 läten utan krockar, ansiktskollen tom. `qa-film.sh` på förhandsvisningen (234,3 s, −14,8 LUFS): inget fryst, inget tyst, ingen boil, ingen röst tvärt vid klipp; svart bara vid toningen till prenumerera-kortet och i slutet. Genomtittad på kontaktkarta och en tät remsa av introt, inte i rörelse. Upplagd under Att granska som `dinoland-3` kl. 14:16.

**Provat och borttaget samma dag:** lila berg i horisonten (*”remove the moutain in bg i dont like it”*), lösa träd, sten och markväxter utställda i gräset (*”they dont look seamless”*) och en blek målad skog som fond (*”it looks bad”*). Bilderna till dem kom ur ElevenLabs och ligger kvar i `bilder/original/` (berg, sten, trad, vaxter, skog-h) som kvitto, men används inte. `tradkoll.py` räknar hur länge en stam på en viss plats står bakom ett huvud (`python3 tradkoll.py 6,-5.3`), om lösa träd skulle bli aktuella igen.

**Google Flow** (0 krediter, Nano Banana 2.1, referens `stenar-till-frukten/kritig/palm-flow.jpg`): dungen och grästuvan, två varianter av varje i `~/flow-mcp-out/dinoland-3-plats/`, de valda uppskalade i `bilder/original/dunge.jpg` och `gras-tuva.jpg`.

Gömpalmen är kvar som gömställe: replikerna säger *”Bakom palmen!”*, så en sten i stället kräver nya tagningar av a04 och a05. Dinoland 4–6 har kopior av den gamla gången och kan få den nya.

## Omgång 4: dalen (24/12)

Med `&dal` i adressen står avsnittet i **Skogsbrynet** i den långa dalen (`../platser/README-dalen.md`). Utan `&dal` är filmen som förut. Palmens fot står vid −2,5 m, precis där skogsväggen tar slut: palmen och det höga gräset har skogen bakom sig, kritans tre buskar står på den öppna ängen.

**Utbytt:** dungen, de lösa grupperna, tuvorna, himlen och horisonten är dalens. Gömpalmen, de tre buskarna och de sex lösa löven är omritade i skogens stil.
**Orört:** höga gräset, bladbakgrunden i närbilden 2:42, dinorna, gömposerna, trollsländan, kritan och dess konturer, alla tider, repliker och ljud. **Ingen kamera är flyttad.**

### Val (i `film.js`, sök på `DALEN`)

- **Gömpalmen** var tegelröd mot skogens ljusa stammar. Den nya har samma form: stammens kanter ligger 1–3 px från den gamlas i en bild som är 1 452 px hög, så gömposerna stämmer. Inga frukter, eftersom klasarna klipptes av bildens överkant. Stammen är något mörkad, mot skogen och den gula dinon.
- **Buskarna och löven** såg blanka och mjuka ut mot skogens tunna, mörka linje. De nya täcker de gamla till 99,6–99,9 %, så `kontur1–3.json` och bladens nerver används som de är.
- **Skogen flyttas i sidled mellan klippen** (`SKOG_DZ`), så att ingen stam står rakt bakom ett huvud. Den står still inom varje bild. Grundläget är −0,9 m. Undantagen: 1.1 −1,8, 4.1 −1,5, 5.1 −0,4, 5.2 −1,3, 5.3 +0,1, 6.1 +1,1, 8.1 −0,4, 9.1 −1, 9.2 +0,4, 10.1 +0,4, 11.1 −1, 13.2 −1,3, 14.1 −1,3, 24.1 −0,7 och 28.1 −0,7.
- **Horisontens palmer** ligger 7 m längre åt vänster (`bandZ` 41), så att de går fria från rosa dinons huvud bakom buskarna.
- **Gömt:** fruktpalmen, dalens seglande löv (de såg ut som buskarnas), en rosa blomma vid rosa dinons fötter, och tuvor och blommor vid höga gräset och framför jättebusken.
- **Titeln** har två moln i stället för fyra. De två nedre hamnade framför trädkronorna.
- **Buskarnas tuvor** växer nu upp när busken landar. Utan `&dal` står de som en rad i gräset redan innan busken är ritad (syns i 22.1, 2:12).

### Nya bilder

Google Flow, Nano Banana 2.1, 0 krediter, två varianter av varje (löven en), i `~/flow-mcp-out/dinoland-3-plats/`. Referenser: den gamla bilden och skogsväggen. De valda ligger i `bilder/original/` (`palm-dal`, `busk1–3-dal`, `lov-dal`).

### Kommandon

```bash
python3 bilder/frilagg-dal.py
FRAGA='&dal' bash ../../../verktyg/rendera-plats.sh node strip.mjs dal-prov 6.83,45,95.65,150,217.36
```

Från avsnittets mapp. Det första friläggar bilderna och passar in dem i de gamlas mått, det andra tar stillbilder till `st/`.

### Kontroller

- **Utan `&dal`:** fem bilder med gammal och ny kod (0:06.8, 0:45, 1:35.7, 2:30, 3:37.4) är lika. I en av körningarna skilde inga pixlar. Annars rör sig tuvornas vind lite olika från körning till körning, även med den gamla koden mot sig själv.
- **Med `&dal`:** alla 49 kameror bredvid dagens film (`st/dal-fore-efter-1.jpg` till `-3.jpg`), fem bilder bredvid Dinoland 1 (`st/dal-bredvid-dinoland-1.jpg`), kritan ritar de tre buskarna (`st/dal-ritar.jpg`) och hela filmen i en bild varannan sekund.

**Inte kontrollerat:** ingen film är renderad, så inget är sett i rörelse. Bilderna är 960 × 540, inte 1920 × 1080. I de närmaste bilderna på buskarna (23.1, 24.4, 33.1) blir den mörka linjen tjock.

## Att putsa härnäst

1. **Ljud i hukningen:** hoppen och puffarna har fått tydligare rörelser, och några av dem kan få ett eget litet ljud i hukningen.
2. **Slutrendering** i 1920 × 1080 när filmen är godkänd.
