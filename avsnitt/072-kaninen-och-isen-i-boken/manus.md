# Avsnitt 072 – Kaninen och isen i boken (plan)

Den tredje vinterboken i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), efter [064 Vintern i boken](../064-vintern-i-boken/manus.md) och [066 Kaninen och vanten](../066-kaninen-och-vanten-i-boken/manus.md). Ingen sång. Malin pratar med kaninen, och kaninen svarar med pip, öronen och små skutt. Samma kanin som 064 och 066: vinterböckerna har alltid kaninen (Sanna 2026-12-04).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ **godkänd av Sanna 2026-12-04** (*"Ja, båda"*, efter kaninen, ankungen och tredje teckningen). Sanna bad om *"2 new winter episodes"* och godkände idén med ankan (*"Ja, båda"*), sedan: *"nej använd alltid kaninen för vinter"*. Omskrivet med kaninen | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ godkänd av Sanna 2026-12-04: skridskorna (kod ur fötterna), kälken tagning 3 (ersatte sparken) | [`bildlista.md`](bildlista.md) |
| 3 · Röst | ✅ godkänd av Sanna 2026-12-04 (*"yes approved"*). Malins tagning 1 gjord 2026-12-04 (Eleven **v4**, en tagning, 99,6 s), delad i 43 filer med `dela-tagning.py`, toppnormaliserad −3 dBFS, kontrollerad med whisper. Original, inspelningsskript och odelade i `produktion/ljud-original/roster/072/`. | `assets/ljud/roster/kaninen-och-isen-i-boken/` |
| 4 · Ljud | ✅ godkänd av Sanna 2026-12-04 (*"Kör på förslagen"*): `is-glid` 1–3 och `knack-is` 1–2 nya ur Openverse (CC0), resten finns | [`ljud-effekter.md`](ljud-effekter.md), `ljud/provlyssna-072.m4a` |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-04 (*"Ja, bygg scenen"*). **Kälken struken** (Sanna 2026-12-04, under grind 5: *"remove the släde and bunny will åka skidskor on ice"*): raderna 20–24 och 40 stryks, kaninen åker skridskor hela andra halvan, *"Glid, glid … stopp!"* tre gånger på skridskorna. Ingen ny rösttagning. 40 bilder, 2:50 | `storyboard/animatik.mp4`, `storyboard/index.html`, `storyboard/kontaktark.jpg` |
| 6 · Scenen | ⏳ 6a klar 2026-12-04: en stillbild per rad ur den riktiga scenen, genomgången mot Bokkollen (bordet syntes på rad 04–05 och siffran 2 klipptes på rad 30, båda rättade). Kaninen glider längs en ellips, så spåren blir ringen. Ankungen vänder sig med ett skutt (Sanna 2026-12-04: *"duck must be able to turn"*), mot kaninen på rad 33. 6a godkänd (*"Ja, rendera 6b"*). 6b klar 2026-12-04: `--snabb` i 4 bitar, ihopsatt med bokens musik och prenumerera-kortet (176,7 s, −14,3 LUFS), `qa-film.sh` utan anmärkningar, täta bilder kollade vid fallet, skridskorna, drivan och vändningen. Putsning 2 (2026-12-05/06, se nedan): ny förhandsvisning 3:24 på feedbacksidan (#072), väntar på Sannas ja före slutrenderingen | `film/avsnitt-072-snabb.mp4`, `scener/boken/stills/kontaktark-6a.jpg` |

## Feedback 2026-12-05 (6b)

Sannas anmärkningar på förhandsvisningen och vad som gjordes:

- **0:44 fågel i trädet i introt** → 064:s lilla röda fågel (043:s `fagel.js`) flyger in när boken öppnas och sätter sig i det kala trädet (rad 02).
- **1:43 ingen ankunge på vintern** → Sanna valde **den lilla röda fågeln**. Det är samma fågel: den piper i trädet på rad 26, lyfter i gisspausen, flyger en båge över dammen, landar och halkar (rad 27). Små skridskor i kod på fötterna. Malins tagning 2 (v4, sex repliker: *"En fågel! Den halkar också!"*, *"Hej, fågeln! En liten röd fågel."*, *"Fågeln vill också åka skridskor."*, *"Små skridskor! Varsågod, fågeln."*, *"Fågeln åker också skridskor!"*, *"Hej då, fågeln!"*; rad 29 omgjord, tagning 3, första sa "skliskor"). Original i `produktion/ljud-original/roster/072/`. Ankungens filer ligger kvar.
- **1:23 grön gran** → två granar med lite snö bakom dammen (064:s `granSno`). Avsteg från "inga granar som fyllnad" (28/11), på Sannas begäran.
- **1:28, 1:41 skridskorna** → riktiga skär: varannan fot trycker snett ut och lyfts tillbaka, kroppen lutar över glidfoten, armen mitt emot svingar, farten kommer ur skären (två skär på *"glid, glid"*), sista foten uppe bakom i glidningen, plogar och isflisor vid stoppen.
- **1:15 fallet i snön** → bromsar förgäves (fötterna isär, armarna snurrar, isflisor), lyfter över kanten och dyker med öronen före, drivan gungar mer, större puff och klumpar som faller tillbaka, öronen vickar i drivan.
- **2:23 hopp och fall** → rad 34 (nu 4,8 s): kaninen hoppar glatt, landar, fötterna glider, armarna snurrar, dimper ner på rumpan, stora ögon, fniss, reser sig försiktigt.
- **1:41 fler närbilder och zoomar** → push in på dunsen (06), närbild på rad 10, ansatsen nära och ut (16), kameran följer med (17), drivan nära, närbild på snön på öronen, följer glidningen (25), närbild när kaninen lyssnar (26), fågeln nära, kaninen och fågeln tillsammans, följer fågeln (31), push in på stopp 3 och på fallet (34).

**Putsning 2026-12-05 (Sanna: "polish and improve"):** fågeln större (0,11), skridskorna på fötterna 1,7× och kritans teckning av de små skridskorna lika stor som dem; tydligare skär (benet längre ut och upp); kameran ser landningen från en mellanbild utan kaninen i kanten; närbilden på fallet på rad 34 visar skenorna. Snabb förhandsvisning 178,5 s, `qa-film.sh` utan anmärkningar.

## Putsning 2 (2026-12-05)

Berättelsen är den i `storyboard/rader.mjs` (tabellerna längre ner är grind 1). Malins tagning 6 (v4, två repliker, `produktion/ljud-original/roster/072/rost-6.txt`):

```
24b-for-fort  [warmly] Det gick för fort. Sakta, sakta, kaninen.
34b-halkade-igen  [chuckles] Oj! Kaninen halkade igen!
```

- **Ny rad 24b** efter snön på öronen: kaninen kliver försiktigt ut på isen (två små steg, åt vänster framför drivan, inte genom den), vinglar en gång, Malin: *"Det gick för fort. Sakta, sakta, kaninen."* Rad 25 är helbild och en lugn, långsam glidning som stannar på "stopp".
- **Rad 17** 1 s längre: öronen bakåt, stora ögon, fartstreck bakom kaninen och isflisor, kameran följer med.
- **Rad 34**: efter dunsen *"Oj! Kaninen halkade igen!"* 0,4–0,8 s efter, fågeln glider fram och piper, kaninen fnissar och reser sig. De står bredvid varandra rad 35–42; på 39 står fågeln bredvid kaninen, på 42 flaxar fågeln med vingen medan kaninen vinkar (armen bakom kroppen, högt).
- **Rad 26**: kaninen lyssnar (halvbild) under frågan; i gisspausen glider kameran upp till grenen och fågeln guppar på varje pip (två pip i närbild); den lyfter i slutet av pausen och kameran följer ner till landningen.
- **Rad 36–37**: kaninen huttrar, gnuggar vantarna, gäspar och nickar på *"Ja, gör det!"*.
- **Fågeln** landar till höger om kaninen långt in på isen och står alltid vänd mot kaninen (vänder sig bara med ett skutt i trädet). Större (ungefär en tredjedel av kaninens kropp) och närmare kaninen i bilderna med båda, på tredjedelarna.
- **Helbilderna** omräknade (kroppen ca 40 %, fötterna ca 84 %), ingen bords- eller bokkant i bild. Närbilden: ögonen ca 36 %, huvudet klipps aldrig.
- **Ringen**: vit linje med tunn mörkare blå kant; på "ring" går ett glitter ett varv och linjen ljusnar bakom det. Spåren följer kaninens glidturer.
- **Dammens kant**: den svarta linjen borta (kantens textur hade svart utanför ellipsen), kanten är ljust blågrå.
- **Stocken** vid horisonten borttagen.
- **Klistermärken**: 04b bredvid varje vante, 29e vid fågelns fötter bredvid skridskorna, 31b:s "1" bredvid huvudet (klipptes förut).
- **Snöflingor** tonas bort framför figurernas ansikten.
- **Kontakt**: fallen helt på isen, mjuk blå kontaktskugga under kaninen och fågeln.
- **Skridskornas teckning** fick tre detaljstreck per skridsko (sula, snörning, pälskant) i `assets/rekvisita/skridskor/cut/skridsko-*-kontur.json`.
- **Spåret mörkblått i låga bilder (2026-12-06, Sanna: "Ja, fixa spåret")**: ringens vita linje och blå kant hade samma ritordning, så kanten ritades ibland över linjen. Nu ritas den vita linjen alltid överst, kanten är smalare (0,0025 per sida) och ljusare (#8DB2D6), och vågkanten är lugn. Bara 75 s–slutet omrenderat (`--snabb`) och inskarvat.

Snabb förhandsvisning 2026-12-06: scenen 196,7 s, hela filmen 203,5 s (3:24), −14,3 LUFS, `qa-film.sh` utan anmärkningar (svart bara sista sekunden, prenumerera-kortet). Täta bilder (6/s) kollade vid fallet, drivan, 24b, landningen, skridskorna och fallet på 34. På feedbacksidan (#072), väntar på Sannas ja före slutrenderingen.

## Tvåan 2026-12-05 (Sanna: "make counting more clear, theme 2")

Avsnittet räknar till **två**, alltid *"en … två"*, med klistermärkena 1 och 2 på orden, vid det som räknas. Klistermärkena 1-2-3 på stoppen är borttagna, så att bara tvåan räknas. *"Glid, glid … stopp!"* står kvar tre gånger.

- **04b** kaninen har 066:s rosa vantar på tassarna hela avsnittet och visar dem: ena tassen upp på *"En vante"*, den andra på *"två vantar"*.
- **15b** skridskorna poppar på en fot i taget på *"En skridsko … två skridskor!"* (rad 15 är nu bara repliken).
- **29e** fågelns små skridskor poppar på på *"En, två!"* (29c är nu bara namnet).
- **31b** helbild med båda: 1 över kaninen på *"Kaninen"*, 2 över fågeln på *"fågeln"*: *"Två som åker skridskor!"*
- Malins tagning 5 (v4, en tagning, fyra repliker), toppnormaliserad −3 dBFS. Original och `rost-5.txt` i `produktion/ljud-original/roster/072/`. Ordens tider (whisper) i `rader.mjs` `ORD`.

```
[happy] Titta, kaninen har vantar! En vante … två vantar!
[playfully] En skridsko … två skridskor!
[happy] En, två! Två små skridskor.
[happy] Kaninen … och fågeln! Två som åker skridskor!
```

**Fler saker och snö:** snöbuskar längst ut till höger och vänster, en snöig stock bakom dammen, en frostad bärbuske vid eken, en sten till vid trädet. Lätt snöfall: 90 flingor i olika storlek singlar ner över hela uppslaget från att boken öppnats.

## Ändring 2026-12-04: ingen kälke

Sanna strök kälken under grind 5. Efter drivan (19) reser sig kaninen, kliver försiktigt ut på isen igen, tar sats och glider lugnt: *"Glid, glid … stopp!"* (25, 30, 32). Raderna 20–24 (*"Det går för fort …"*, kälken ritas, tack, sitter) och 40 (*"Hej då, kälken!"*) används inte; tagningarna ligger kvar. Kritan ritar nu två saker: skridskorna och de små skridskorna. Gisspauserna blir tre (skridskorna, vem som piper, de små skridskorna). Ankungen är vänd åt höger och speglas aldrig, så den gömmer sig bakom en **liten driva vid dammens vänstra bakkant** och glider åt höger längs bortre kanten. Kaninens glidturer (fram, vänstra änden, bortre kanten) och den första mot drivan bildar ringen. Tabellerna nedan är grind 1-versionen.

## Kort

| | |
|---|---|
| **Titel** | Kaninen och isen i boken (avsnitt 72) |
| **Pärm och siluett** | 064:s blå pärm (`#3F7FC4`), siluetten är **skridskorna**. Pärmen följer årstiden, som i 066 |
| **Figurer (1)** | **Kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), ✅ referensark klart, rörs inte), v2-riggen som i 064 och 066, med pannbandet från 064 på huvudet |
| **Statister (1)** | **gula ankungen** från 067 ([`ankunge-gul`](../../rekvisita/ankunge-gul.md), delarna och koden i `avsnitt/067-grodan-och-badbollen-i-boken/prov/ankunge/`): från sidan, näbben, vingen, benen och huvudet rör sig, ögat i kod. Bara pip, som i 067. Sanna 2026-12-04: inte fågeln i båda böckerna, *"maybe a little duck wants to åka skridskor"* |
| **Plats (1)** | vinteruppslaget från 064 (snö på kullarna, det kala trädet till höger) med **062:s damm** i mitten, frusen: ljusblå is med glans i kod. En **snödriva** vid dammens högra kant. Inget platsbyte |
| **Kritans tre teckningar** | 1) **skridskorna** (två kängor med skenor, **skenan först**) · 2) **kälken** (träkälke: medarna först, sedan sitsen och snöret; Sanna 2026-12-04 bytte sparken mot en kälke) · 3) **små skridskor** till ankungen (samma bild, liten). Alla tre löser ett problem (Sanna 2026-12-04: *"incl some kritan ritar to solve problems too"*) |
| **Nya saker (2)** | skridskorna och kälken, Flow i grind 2. Allt annat finns (067:s ankunge, 064:s snö och träd, 062:s damm, `snotuss`) |
| **I kod** | isen och glansen, spåren efter skridskorna (vita streck som blir en ring), snön på kaninens öron, snöpuffen i drivan, ankungens öga (067:s kod), skimret, siffrorna 1, 2, 3 i krita, bokens öppning och stängning |
| **Musik** | ingen ny. Bokens E i intro och slut (`musik.sh`), `skog-lugn-1` lågt under |
| **Kärna** | Kaninen skuttar ut på dammen, men dammen har frusit. Den halkar och dimper ner på rumpan. Isen är hal, kall och hård: knack, knack. Kritan ritar skridskor. Det går fort, för fort, och kaninen glider rakt in i snödrivan. Kritan ritar en kälke att sitta på, och nu glider den lugnt och stannar: *"Glid, glid … stopp!"* Det piper bakom snödrivan: en liten gul ankunge vaggar ut på isen och halkar, den också. Ankungen vill också åka skridskor, så kritan ritar små, små skridskor åt den, och de glider tillsammans. Sist glittrar spåren: kaninen har ritat en stor ring i isen. Hej då, och boken stängs |
| **Barnet** | gissar fyra gånger (skridskorna, kälken, vem som piper, de små skridskorna), lär sig att is är hal, kall och hård, fort och sakta, räknar till tre och ser en ring |
| **Favoriter** | 🐰 kanin · ⛸️ skridskor · 🐥 ankunge · ❄️ is |

**Så skiljer den sig från 064 och 066:** ingen snögubbe, inga snöbollar, ingen pulka, inga vantar, inget pannband, inga fåglar, ingen fika. Kylan är inget problem här: problemet är att isen är hal och att det går för fort.

## Uppslaget – korten

Bakifrån och fram. Luftigt som 064 efter 28/11: inga granar eller buskar som fyllnad.

| Kort | Bild | Finns? |
|---|---|---|
| Vinterhimlen, molnen på fasta platser, solen | 064:s uppsättning, `sol-bok.png` med ansiktet i kod | finns |
| Kullarna med snö | 064:s kod | finns |
| Det kala trädet med snö, höger bak | `kaltTrad({ sno: 1 })` ur 064 | finns |
| Ett lövträd utan löv eller en sten, vänster | `trad-var-*` avlövat eller `sten.png` | finns |
| **Dammen, frusen** | 062:s damm med den upphöjda kanten. Vattnet byts mot ljusblå is med en glansrand som glider långsamt. Isen är stor nog för tre glidturer | finns + kod |
| **Ankungen** bakom snödrivan | 067:s ankunge, vänd åt höger, gömd bakom drivans bakre halva tills rad 27 | finns |
| **Snödrivan** vid dammens högra kant | `snotuss` uppskalad eller vit kritkulle i kod, delad i bakre och främre halva så att kaninen kan försvinna **in** i den | kod |
| **Skridskorna** | på fötterna läggs de på i kod och följer fotens vridpunkt | **ny** |
| **Kälken** | står på isen, kaninen sitter på den | **ny** (`rekvisita/kalke.md`) |
| Kaninen | v2-riggen, sist upp | finns |

## Så rör det sig

Rörelsen börjar före Malin (0,4–0,8 s), frågorna kommer före. Riktiga steg på snön, inga steg på isen: där glider hela figuren.

| Rörelse | Hur |
|---|---|
| Kaninen halkar | Kaninen skuttar ut på isen, fötterna glider fram 0,3 s när den landar, kroppen lutar bakåt, **dunsar ner på rumpan** (sittposen som i 066:s pulka). Öronen svänger efter. Stora ögon, **paus 1 s utan ord** |
| Knackar på isen | Kaninen böjer sig fram, tassen knackar på isen två gånger, `knack` på varje. Tassen går aldrig **genom** isen |
| Skridskorna på | Kaninen lyfter ena foten, skridskon poppar på (`pop`), sedan den andra. Fötterna står stilla på marken medan det händer |
| Glida | Hela figuren flyttas, benen stilla, kroppen lutar 4° framåt, öronen släpar efter. Spåret ritas efter skenorna. **Ansats:** hukar och gungar en gång innan första glidningen |
| In i drivan | Glidningen tar inte slut: kaninen glider in mellan drivans halvor, **puff** (snötussar i kod), bara öronspetsarna syns. Paus 1 s. Sedan kommer den upp med en snötuss på öronen och skakar den av sig (två små vickningar, snön faller **utanför** kroppen) |
| Kälken | Kaninen sitter på sitsen (`sitter`, sitta i ett fordon i `lk-figur`), fötterna fram mot bågen. Kaninen och kälken är **en grupp** som glider som ett stycke, lätt nedför mot dammens mitt. Rumpan ligger **på** sitsen, inte i den |
| Stopp | kälken saktar in, kaninen gungar fram en gång och tillbaka. Ingen studs |
| Ankungen | vaggar fram bakom snödrivan med korta steg (vänd åt höger, speglas aldrig), sätter foten på isen, fötterna glider 0,3 s och den sätter sig på stjärten. Paus 0,8 s. Den försöker resa sig, fötterna glider isär. Kritan ritar de små skridskorna bredvid den, de läggs på fötterna i kod som kaninens. Sedan glider ankungen bredvid kälken, lite efter, och gungar vid stoppen |
| Ringen | spåren efter tre glidturer bildar tillsammans en sluten ring. På *"ring"* glittrar den runt, ett varv |

**Prov S1 (stillbilder, före allt annat):** kaninen sittande på kälken i tre lägen (sätter sig, glider, stannar). Sitsens höjd mäts mot riggens `sitter`-pose; **kälken skalas i kod**, inte kaninen.

**Inget går genom något:** täta bilder (6/s) vid halkningen, tassen mot isen, skridskorna på fötterna, drivan, handtaget och stoppen.

## Uppslagen

| # | Bild (en rörelse) | Malin säger | Kaninen svarar, ljud |
|---|---|---|---|
| 01 | Helbild, skrivbordet: den stängda blå boken med skridskorna i siluett | Titta! En bok. | matta lågt, `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp, kameran glider in (ca 4 s), snö på kullarna | Oj! Det är vinter i boken! | `prassel-tyg`, `pop` mjukt |
| 03 | Kameran glider ner till dammen, glansen glider över isen **först** | Titta, en damm. Den är alldeles blank. | `glimt` |
| 04 | Kaninen skuttar in från vänster på snön, stannar vid kanten, vinkar | Hej, kaninen! Hej, hej! | `kanin-hej-4` |
| 05 ✱ | Halvbild: kaninen tittar på dammen, sedan på oss. *Pausen:* förtjust, nick | Vill du leka på dammen, kaninen? | `kanin-ny-ja-1` |
| 06 | Kaninen sätter foten på isen, glider, **dunsar ner på rumpan**. Paus 1 s | Oj! Kaninen halkade! | `glid`, `landa-mjuk` |
| 07 | Närbild: kaninen blinkar, tittar ner på isen | Dammen har frusit. Det är is. | – |
| 08 | Kaninen böjer sig fram och knackar med tassen på isen två gånger **först** | Knack, knack. Isen är hård. | `knack` × 2 |
| 09 | Kaninen reser sig försiktigt, en fot glider lite | Och den är kall och hal. | `kanin-ny-fragande-1` svagt |
| 10 ✱ | Halvbild, kaninen tittar på isen och på oss. *Pausen:* ledsen, sänker huvudet | Hm … hur ska kaninen leka på isen? | `kanin-ny-fragande-2` |
| 11 | Kritan kommer in och ritar en lång, rak skena på snön bredvid kaninen. Repliken 0,5 s in | Titta, kritan ritar något långt och rakt. | `krita-ritar` |
| 12 | Kritan ritar en skena till och kängorna. Kritan svajar. **Gisspaus 3 s**, kaninen lägger huvudet på sned | Två … Vad blir det nu? | `krita-ritar` |
| 13 | Skridskorna fylls i, klara 0,4 s före namnet. Kaninen stora glada ögon | Skridskor! Varsågod, kaninen. | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 14 | Närbild, kaninen nickar | Tack, kritan! | `kanin-ny-ja-1` |
| 15 | Kaninen lyfter ena foten, skridskon poppar på, sedan den andra | Kaninen tar på sig skridskorna. | `pop` × 2 |
| 16 | Ansats: huka, gunga en gång. **Sedan** glider kaninen ut på isen, spåret syns efter | Titta! Kaninen åker skridskor! | `glid` |
| 17 | Halvbild: det går fortare, kaninen vickar, fortare … | Oj, oj, det går fort! | `glid`, `kanin-ny-ja-1` |
| 18 | Kaninen glider rakt in i snödrivan, **puff**, bara öronspetsarna syns. **Paus 1 s** | Oj! Rakt in i snön! | `puff-1` |
| 19 | Kaninen kommer upp med snö på huvudet, skakar av den | Ha ha! Kaninen har snö på öronen. | `kanin-ny-fniss-1` |
| 20 ✱ | Närbild: kaninen tittar på isen, sedan på oss. *Pausen:* skakar på huvudet | Det går för fort. Vill du sitta ner, kaninen? | `kanin-ny-fragande-2` |
| 21 | Kritan ritar två långa medar med bågen, sedan sitsen och snöret. **Gisspaus 3 s** | Kritan ritar något att sitta på. Vad blir det? | `krita-ritar` |
| 22 | Kälken fylls i, står klar 0,4 s före namnet | En kälke! Varsågod, kaninen. | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 23 | Kaninen nickar och sätter sig på kälken | Tack för kälken, kritan! | `kanin-ny-ja-1` |
| 24 | Halvbild: kaninen sitter på kälken, blicken mot isen | Nu sitter kaninen på kälken. | – |
| 25 | Kälken glider lugnt nedför över isen, saktar in och **stannar på "stopp"**. Klistermärket 1 | Glid, glid … stopp! | `glid` |
| 26 | Kaninen står stilla. Det piper bakom snödrivan, kaninen tittar dit. **Gisspaus 3 s**, en liten gul stjärt syns ovanför drivan efter 2 s | Pip, pip. Vem är det som piper? | ankungens pip (067) |
| 27 | Ankungen vaggar fram, sätter foten på isen, glider och sätter sig på stjärten. **Paus 0,8 s** | En ankunge! Den halkar också! | ankungens pip, `kanin-ny-fniss-1` |
| 28 | Kaninen vinkar, ankungen skakar på sig | Hej, ankungen! En liten gul ankunge. | `kanin-ny-hej-2` |
| 29 | Ankungen försöker resa sig, fötterna glider isär **först**. Kaninen tittar | Ankungen vill också åka skridskor. | ankungens pip |
| 29b | Kritan ritar två små, små skenor bredvid ankungen. **Gisspaus 3 s** | Kritan ritar något litet, litet. Vad blir det? | `krita-ritar` |
| 29c | De små skridskorna fylls i och poppar på ankungens fötter | Små skridskor! Varsågod, ankungen. | `glitter`, `pop`, ankungens pip |
| 29d | Ankungen gungar glatt, kaninen nickar | Tack, kritan! *(rad 14:s tagning)* | `kanin-ny-ja-1` |
| 30 | Kaninen glider igen på kälken, ankungen glider bredvid. **Stopp**. Klistermärket 2 | Glid, glid … stopp! | `glid` |
| 31 | Halvbild: ankungen glider förbi kaninen och stannar | Ankungen åker också skridskor! | ankungens pip |
| 32 | Kaninen glider runt dammens andra sida. **Stopp**. Klistermärket 3 | Glid, glid … stopp! | `glid`, `kanin-ny-fortjust-1` |
| 33 | Kameran glider upp, helbild över dammen: spåren bildar en ring som glittrar ett varv **på "ring"** | Titta! Kaninen har ritat en stor ring i isen. | `glitter` |
| 34 | Halvbild: kaninen tittar på ringen, två små skutt | – | `kanin-ny-fniss-1` |
| 35 | Helbild, allt lugnt, glansen glider | Åh, vilken härlig vinterdag! | – |
| 36 ✱ | Halvbild: kaninen gäspar lite. *Pausen:* pip och nick | Vad sa du, kaninen? Ska du gå hem och värma tassarna? | `kanin-ny-ja-1` |
| 37 | Samma | Ja, gör det! | – |
| 38 | Kameran glider ut lite | Då säger vi hej då. | – |
| 39 | Ankungen på sina små skridskor, piper | Hej då, ankungen! | ankungens pip |
| 40 | Kälken, glimt | Hej då, kälken! | `glimt` |
| 41 | Dammen, glansen | Hej då, dammen! | `glimt` |
| 42 | Halvbild, kaninen vinkar, armen bakom kroppen snett ut förbi kanten | Och hej då, kaninen! Vi ses! | `kanin-ny-fortjust-1` |
| 43 | Kameran glider ut, korten fälls ner, kaninen först, pärmen slås igen (`SLUTET`, 3,05 s) | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa:** fyra gisspauser på 3 s: skridskorna (*"något långt och rakt"*), kälken (*"något att sitta på"*), vem som piper och de små skridskorna (*"något litet, litet"*). Ankungens stjärt syns ovanför drivan i slutet av pausen.
- **Lära, en gång var:** is är hal (06), hård (08) och kall (09) · fort och sakta (17, 25) · en liten gul ankunge (28) · räkna till tre (klistermärkena 1, 2, 3 på stoppen) · en ring (33).
- **Lugnt:** `GLES` 1,0 s. Glidningarna är lugna utom den för snabba (17–18). Andra halvan blir lugnare, ankungen åker med.
- **Visa, vänta, säg:** foten glider före *"halkade"*, knackningen före *"Knack, knack"*, ansats före varje glidning, tystnad efter dunsen och efter drivan.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning. 43 repliker (29d återanvänder rad 14). Hej då-raderna (35–42) följer receptet från 2026-12-02.

```
[warmly] Titta! En bok.
[happy] Oj! Det är vinter i boken!
[warmly] Titta, en damm. Den är alldeles blank.
[happy] Hej, kaninen! Hej, hej!
[curious] Vill du leka på dammen, kaninen?
[surprised] Oj! Kaninen halkade!
[warmly] Dammen har frusit. Det är is.
[playfully] Knack, knack. Isen är hård.
[warmly] Och den är kall och hal.
[curious] Hm … hur ska kaninen leka på isen?
[warmly] Titta, kritan ritar något långt och rakt.
[curious] Två … Vad blir det nu?
[happy] Skridskor! Varsågod, kaninen.
[happy] Tack, kritan!
[warmly] Kaninen tar på sig skridskorna.
[happy] Titta! Kaninen åker skridskor!
[surprised] Oj, oj, det går fort!
[surprised] Oj! Rakt in i snön!
[chuckles] Ha ha! Kaninen har snö på öronen.
[curious] Det går för fort. Vill du sitta ner, kaninen?
[curious] Kritan ritar något att sitta på. Vad blir det?
[happy] En kälke! Varsågod, kaninen.
[happy] Tack för kälken, kritan!
[warmly] Nu sitter kaninen på kälken.
[playfully] Glid, glid … stopp!
[curious] Pip, pip. Vem är det som piper?
[surprised] En ankunge! Den halkar också!
[happy] Hej, ankungen! En liten gul ankunge.
[warmly] Ankungen vill också åka skridskor.
[curious] Kritan ritar något litet, litet. Vad blir det?
[happy] Små skridskor! Varsågod, ankungen.
[playfully] Glid, glid … stopp!
[happy] Ankungen åker också skridskor!
[playfully] Glid, glid … stopp!
[happy] Titta! Kaninen har ritat en stor ring i isen.
[warmly] Åh, vilken härlig vinterdag!
[curious] Vad sa du, kaninen? Ska du gå hem och värma tassarna?
[cheerfully] Ja, gör det!
[warmly] Då säger vi hej då.
[warmly] Hej då, ankungen!
[warmly] Hej då, kälken!
[warmly] Hej då, dammen!
[happy] Och hej då, kaninen! Vi ses!
```

**Lyssna extra på:** *"skridskor"*, *"kälken"* (inte "kälkar"), *"Knack, knack"* (två korta, inte utdragna) och *"stopp"*. Ord att mäta: *"stopp"* (25, 30, 32) och *"ring"* (33).

## Längd, uppskattad

43 repliker (ca 100 s röst) + luft 1,0 s × 43 + rörelser, ansatser och reaktionsslag (ca 70 s) + fyra gisspauser (12 s) + stängningen ≈ **3:50–4:10**, före prenumerera-kortet och outrot. Kortare om det behövs: stryk 24 och 31.

## Regelkoll

- [x] En riggad figur, en statist som redan finns (ankungen från 067), en plats
- [x] Två nya saker (skridskorna, kälken), högst två
- [x] Tre kritteckningar, alla saker som löser ett problem, aldrig figuren. De små skridskorna är samma bild som de stora
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla 43 repliker har v4-tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*. *"Varsågod"* och *"Tack, kritan!"* direkt
- [x] Ingen uppmaning till barnets kropp, inget gömt att leta efter, inga utdragna ord
- [x] Fras tre gånger: *"Glid, glid … stopp!"*, räknat till tre
- [x] Hej då i receptets ordning (2026-12-02)
- [x] Raka armar i ett stycke, ingen spegling, ingen snurr: kaninen glider, den piruettar inte
- [x] Inget läskigt: halkningen och drivan är mjuka och följs av skratt. Ingen ny musik
- [ ] **Avsteg: huvudsaken.** Ingenting saknas från början, som i 066 och 069: isen finns, och kritans första teckning är skridskorna, som också är siluetten
- [ ] **Avsteg: två små problem** (isen är hal, det går för fort), som 059, 063 och 069
- [ ] **Kaninen på is** är rigg-risken: kaninen ska sitta på kälkens sits (prov S1). Liten risk: `sitter` och sitta i ett fordon finns i riggen

## Rad till `harriets-favoriter.md` (inlagd 2026-12-04)

`| **Kaninen och isen i boken** → 072 (plan, grind 1) | Kritans bok, den tredje vinterboken: dammen har frusit, kaninen halkar, kritan ritar skridskor och en kälke, "Glid, glid … stopp!", ankungen som halkar och får små skridskor, en stor ring i isen. | Kanel | Vinteruppslaget med dammen | – |`

## Öppet (förslag i parentes)

1. ~~Sparken eller något annat?~~ **Kälken** (Sanna 2026-12-04, tagning 3).
2. **Ankungen eller en uggla?** (Ankungen: den finns från 067, den hör hemma vid dammen, och 073 har redan en fågel.)
3. **Ringen eller ett hjärta?** (Ringen: en form småbarn känner igen, och den blir av sig själv efter tre glidturer.)
4. **Ska kaninen bada till sist?** Kritan kunde rita ett hål i isen. (Nej: ett hål i isen är inget att visa små barn.)
