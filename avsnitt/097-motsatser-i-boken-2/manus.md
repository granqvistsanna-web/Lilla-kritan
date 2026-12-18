# Avsnitt 097 – Motsatser i boken 2

Del 2 av **Motsatser i boken**, efter [096](../096-motsatser-i-boken/manus.md). Samma bok, samma uppslag (lekplatsen) och samma två djur, i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)). Ingen sång. Sist kommer stor och liten från [086](../086-stor-och-liten/manus.md) igen, så att de tre filmerna hänger ihop i mixen.

Idé: researchen 2026-12-17, idé 8. Sanna 2026-12-17 valde variant A, *"två bokfilmer"*, och sa *"Ja, börja"*. Raderna är Claudes förslag.

## v7 (feedback Sanna 2026-12-18 på v6, bara bilden)

Samma repliker och tider som v6. Ändrat i `fframes/src/video.rs` (`svett`, `vind`) och `figurer.rs` (09).

- **2:19 svett:** svettdroppar på pannan på båda (två var), från *"Åh, solen är varm!"* (32) tills kritan ritar glassen. De växer fram, glider ner och tonar bort, var 1,8 s.
- **2:22 vind:** när elefanten fläktar med öronen (09) blåser tre vita vindstreck ut från varje öra vid varje öronslag; kycklingens tofs fladdrar i vinden och den ler.
- 0:29-notiserna (stor/liten i hejet) gällde v5 och är lösta i v6.

## Manus v6 (feedback Sanna 2026-12-18 sent på v5)

Gäller över v5. Byggt med [`fframes/rader-v6.py`](fframes/rader-v6.py) (v5:s skript, omdöpt).

- **0:29 frågan kom för tvärt:** stor och liten sägs redan i hejet, elefanten sträcker upp armarna på *stor*, kycklingen hukar på *liten*. 23 får sammanhang.
- **Varför springer kycklingen snabbt?** 24c → 24d: kycklingen hämtar elefanten, rusar snabbt fram till den, piper, och snabbt tillbaka. Elefanten kommer långsamt efter (25 tillbaka, gamla tagningen).
- **27f:** *"Var det kul, elefanten?"* i stället för *"Elefanten fnissar!"*, elefanten tutar, nickar och fnissar, kycklingen klappar händerna.
- **1:42 trasigt:** efter första åket hoppade elefanten till stegen ur bild. Nu sitter den kvar där den landat.
- **Scenen:** gungorna borta, den lilla rutschkanan i 3/4 storlek, båda rutschkanorna mer i mitten.
- **Kycklingens gång och spring:** den vaggar och lyfter vingarna när den tultar; när den springer lutar den framåt, studsar högre, tar längre steg och flaxar.

```
03-har-kommer-elefanten  [happy] Här kommer elefanten! Hej, elefanten! Oj, elefanten är stor. Ett stort djur!
04-har-kommer-kycklingen  [happy] Och här kommer kycklingen! Hej, kycklingen! Oj, kycklingen är liten. Ett litet djur!
23-snabbt-eller-langsamt  [curious] Kycklingen åkte rutschkana! Åkte den snabbt eller långsamt?
24d-hamtar-elefanten  [happy] Kycklingen hämtar elefanten! Kycklingen springer snabbt, snabbt, snabbt!
25-elefanten-kommer  [playful] Och här kommer elefanten. Långsamt … långsamt.
27f-var-det-kul  [happy] Var det kul, elefanten?
```

## Manus v5 (Sanna 2026-12-18 kväll, *"A: big slide"*, *"Yes, record v5"*)

Gäller över allt nedan. [`rost.txt`](rost.txt) står nu i spelordning. Byggt med [`fframes/rader-v5.py`](fframes/rader-v5.py) ovanpå v4.

- **Elefanten åker också rutschkana (alternativ A):** rutschkanan är för liten, så kritan ritar en **stor rutschkana** bredvid, samma bild uppskalad (som den stora glassen). Frågan är en motsats: *"Blir den stor eller liten?"* Elefanten får den, säger tack (13 återanvänd), åker långsamt och fnissar. Sedan åker de **tillsammans**, kycklingen snabbt på den lilla och elefanten långsamt på den stora, i samma bild. Snabeln (28–30) och 25 är borta.
- **Tydligare motsatser:** varje par slutar med en rad som säger båda halvorna med båda i bild: 27d (stor/liten rutschkana), 27g (snabbt/långsamt), 18d (stor/liten glass), 20 (varm/kall). Rad 32 knyter *varm* till solen. Hej då säger tre motsatsord.
- **Mer fniss:** nytt ljud `elefant-fniss` (ElevenLabs SFX 18/12). Elefanten fnissar vid hej (03), i glassen (19), efter åket (27e–f), på *två kompisar* (31) och när den vinkar hej då (38). Malin säger *fnissar* bara en gång (27f).
- **Rad 02 borta** (*"Titta, lekplatsen igen!"*): boken öppnas till lekplatsljudet utan replik.
- **Sandlådan** flyttad till vänster.
- Inspelat 18/12 med `verktyg/eleven-repliker.py` (Eleven v4, Malin, grannarna 26, 27, 31, 09, 35, 37 som sammanhang). Whisper hör alla rätt (*rutschkarna* i 27c–d, som *snabben* förut). Gamla 32 och 36 ligger i `produktion/ljud-original/roster/motsatser-i-boken-2/aldre/`.

```
27b-stor-eller-liten-rutschkana  [curious] Kritan ritar en rutschkana till. Blir den stor eller liten?
27c-en-stor-rutschkana  [happy] Stor! En stor rutschkana till den stora elefanten. Varsågod, elefanten.
(13-tack-kritan återanvänd)  [happy] Tack, kritan!
27d-stor-och-liten-rutschkana  [warm] En stor rutschkana och en liten rutschkana.
27e-elefanten-aker  [playful] Elefanten åker långsamt.
27f-elefanten-fnissar  [happy] Elefanten fnissar! En gång till?
27g-tillsammans  [happy] Nu åker de tillsammans! Kycklingen åker snabbt. Elefanten åker långsamt.
32-varm-dag  [warm] Åh, solen är varm! Vilken varm dag!
36-hej-da-sakerna  [warm] Hej då, varma solen! Hej då, stora rutschkanan! Hej då, lilla rutschkanan!
```

Flödet: bok → hej → leka → kycklingen åker snabbt, sedan långsamt → springer och går → elefanten vill åka, för stor → kritan ritar en stor rutschkana → elefanten åker långsamt och fnissar → de åker tillsammans → två kompisar → varmt → glassarna (liten och stor, kall) → skuggan och parasollet → hej då.

## Manus v3 (feedback Sanna 2026-12-18 kväll, bara i fframes)

Gäller över raderna nedan. Byggt med [`fframes/rader-v3.py`](fframes/rader-v3.py) ur v2:s data (`fframes/data/v2/`); three.js-scenen och storyboarden är kvar som v2.

- **0:32 "skip this scene":** himmelscenen (07 *Var är solen?*, 08 *Solen! Nu blir det varmt.*) är borta. Solen sitter i himlen från början.
- **0:55 glassen efter leken:** 01–06 → rutschkanan och snabeln (21–31) → 32 *Åh, vilken varm dag!* (de går tillbaka till mitten, kycklingen tultar framför elefanten) → värmen och glassarna (09–20) → 33 skuggan → 34 *Ja, bra idé!*
- **3:06 parasollet:** 34b *Kritan ritar något. Vad blir det?* (kritan ritar ett parasoll bakom dem, gisspaus) → 34c *Ett parasoll! Nu blir det skugga.* (det poppar upp, de går in under det och sätter sig) → hej då. Parasollet är bokens paraply från 078 (`assets/rekvisita/paraply/cut/paraply-bok.png`) med rakt skaft i stället för kroken (`fframes/media/parasoll.png`).
- **0:46 snabbt och långsamt (v4, feedback 18/12 sent):** ny rad 24c efter den långsamma åkturen: *"Titta! Kycklingen springer snabbt, snabbt, snabbt! Och elefanten går långsamt … långsamt."* Kycklingen rusar fyra gånger fram och tillbaka framför rutschkanan medan elefanten tar fyra stora, långsamma kliv mot den (E0 → 0,36; rad 25 går vidare till rutschkanan). Repliken är ny (Eleven v4, Malin, `eleven-repliker.py` med 24b och 25 som grannar), whisper hör den rätt.
- **2:33 solen (v4):** rad 20 klipper inte längre till himmel-vyn. Kameran står kvar framför dem och tittar upp mot solen (vyn `solen`, 1 s), solen pulserar på *varm*, och kameran tittar ner igen till dem på *kall*. Himmel-vyns vridpunkt låg på bakre sidan, så glidningen tillbaka svängde ut över bokens kant.
- **1:31 elefantljudet:** `elefant-trut-3` → `elefant-trut-4` (ny, mjukare, ElevenLabs SFX 18/12; `-5` och `-6` är fler tagningar).

```
34b-kritan-ritar-nagot  [curious] Kritan ritar något. Vad blir det?
34c-ett-parasoll  [happy] Ett parasoll! Nu blir det skugga.
```

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-17 (*"Ja, godkänt"*), förslagen under Öppet gäller tills annat sägs | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ godkänt av Sanna 2026-12-17 (inga nya bilder), allt finns (solen, glassen med kontur, lekplatsen, riggarna) | [bildlista.md](bildlista.md) |
| 3 · Röst | ✅ godkänt av Sanna 2026-12-17: hela manuset i en tagning (Eleven v4, 74 s), delad i 35 filer, whisper hör alla rätt | [`ljud/provlyssna-097-rost.m4a`](ljud/provlyssna-097-rost.m4a), `assets/ljud/roster/motsatser-i-boken-2/`, tagningen i `produktion/ljud-original/roster/motsatser-i-boken-2/` |
| 4 · Ljud | ✅ godkänd av Sanna 2026-12-17 (*"Approve 097's sound test and continue with the animatic"*): allt ur ljudbanken, fyra byten (`slurp-3`, `mums-5`, `smasteg-2`, och `tass-1` när kycklingen går långsamt), `flakt-1` de första 3 s | [`ljud/provlyssna-097-ljud.m4a`](ljud/provlyssna-097-ljud.m4a) + `.txt` |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-17 (*"Ja, bygg scenen"*). 2026-12-17, omgjord efter feedbacken samma kväll (ny rutschkana v2, tagning 3 vald av Sanna, fältet borta, mer luft, fler träd, boll, hink, spade och gunga): 37 stillbilder i three.js-boken (091:s lekplats som den står, rosa pärm), 2:40.5 utan intro och outro, med Malins röst, ljuden och lekplatsljudet. Elefanten 0,36, kycklingen 0,12 (3 gånger, förslag; 096 har 2 gånger). Solen saknas tills kritan ritar den. De sitter i rutschkanans skugga bredvid den, inte under. Väntar på Sanna | [`storyboard/storyboard.md`](storyboard/storyboard.md), [kontaktark](storyboard/kontaktark.jpg), `storyboard/animatik.mp4`, feedbacksidan #097 |
| 6 · Scenen | ⏳ manus v3 valt av Sanna 2026-12-17 (*"Big and small ice cream"*), nya repliker inspelade (tagning 4: 12, 18–18d, 24b, 30, 36). Feedbacken på 6b åtgärdad (se *Feedback 6b*). 6a godkänd av Sanna 2026-12-17 (*"Ja, gör 6b"*), ljuset neutralt (BONDGARD). Ny förhandsvisning väntar | [stillbilder-6a.jpg](stillbilder-6a.jpg), `scener/boken/stillbilder.mjs` |

## Kort

| | |
|---|---|
| **Titel** | Motsatser i boken 2 (avsnitt 97) |
| **Pärm och siluett** | **rosa** pärm (förslag, som glassen), siluetten är **glassen** |
| **Figurer (2)** | **Elefanten** och **kycklingen**, som i 096 |
| **Plats (1)** | **lekplatsen**, samma uppslag som 096, men solen saknas i början |
| **Motsatserna (2 + 1)** | **varm och kall**, **snabb och långsam**, och **stor och liten** igen |
| **Kritans teckningar** | **solen** (som i 062) och **glassen** |
| **Kärna** | Himlen är blå men solen saknas. Kritan ritar solen, och det blir varmt. Elefanten fläktar med öronen. Kritan ritar en glass, och den är kall. Sedan springer och går de, snabbt och långsamt, och kycklingen åker rutschkanan snabbt. Sist är elefanten stor och kycklingen liten, två kompisar. |
| **Musik** | ingen ny. Bokens E i intro och slut |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Lekplatsen som i 096 (himlen, kullarna, staketet, gräsplätten, sandlådan, rutschkanan) | 091:s uppslag | finns när 091 är klart |
| **Solen**, kritans första teckning | `popupbok/bilder/sol-bok.png` med `sol-bok-kontur.json` (062) | finns |
| **Glassen**, kritans andra teckning | `glass-rosa/cut/glass-rosa.png` (tunn kant) med `glass-rosa-kontur.json` (062) | finns, kontur finns |
| Värmen (svagt flimmer över sanden), frostånga från glassen | kod | kod |
| Skuggan under rutschkanan | kod | kod |

## Så rör det sig

| Rörelse | Hur |
|---|---|
| **Varmt** | När solen fylls i blir ljuset varmare. Elefanten fläktar med de stora öronen **före** repliken, kycklingen flämtar med öppen näbb |
| **Kallt** | Kycklingen smakar på glassen. Stora ögon, **paus 1 s**, en rysning genom kroppen och tofsen reser sig: *"Brr!"* En liten frostånga från glassen |
| **Snabbt** | Kycklingen springer över gräset, små snabba steg, tre gånger fram och tillbaka på *snabbt, snabbt, snabbt* |
| **Långsamt** | Elefanten går stora, långsamma kliv, ett kliv per *långsamt*. Kameran glider sakta med |
| Byta | Elefanten springer snabbt (lugnt studsigt, inte vilt), kycklingen går långsamt och vickar. Båda gör båda |
| Rutschkanan | Kycklingen åker ner snabbt och landar i sanden **innan** frågan |
| **Stor och liten** | Elefanten sträcker på sig och lyfter armarna (086:s *stor*), kycklingen hukar (086:s *liten*). Sedan står de bredvid varandra |
| Sammanfattningen | Solen och glassen, kycklingen springer och elefanten går, de två bredvid varandra. En bild per par |

## Rader

✱ = figuren svarar i pausen.

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| 01 | Den stängda rosa boken med glassen i siluett på pärmen | En bok! | `glimt-1` |
| 02 | Pärmen slås upp, lekplatsen fälls upp | Titta, lekplatsen igen! | `prassel-tyg-1`, `pop-1`, `lekplatsljud-1` lågt |
| 03 | Elefanten skuttar upp på sitt kort och vinkar **först** | Hej, elefanten! | `elefant-trut-1` |
| 04 | Kycklingen poppar upp bredvid och vinkar | Hej, kycklingen! | `fagelunge-pip-1` |
| **Varm och kall** | | | |
| 05 | Kameran åker upp till den tomma blå himlen. Kritan ritar solen. **Gisspaus 3 s** | Himlen är blå. Men var är solen? | `krita-ritar-2`, `krita-ritar-3` |
| 06 | Solen fylls i och lyser, ljuset blir varmare | Solen! | `tindra-1` |
| 07 | Elefanten fläktar med öronen **först** | Elefanten fläktar med öronen. Fläkt, fläkt! | `flakt-1` |
| 08 | ✱ Kycklingen flämtar **först**. *Pausen:* pip och nick | Vad sa du, kycklingen? Är du varm? | `flamt-1`, `fagelunge-pip-2` |
| 09 | Kritan ritar glassen. **Gisspaus 3 s** | Kritan ritar något. Vad blir det? | `krita-ritar-4` |
| 10 | Glassen fylls i och poppar upp, kritan räcker fram den | En glass! Varsågod, kycklingen. | `pop-2`, `glitter-1` |
| 11 | Kycklingen tar glassen | Tack, kritan! | `fagelunge-pip-3` |
| 12 | Kycklingen smakar. Stora ögon, **paus 1 s** **före** repliken | Kycklingen smakar. Glassen är kall! | `slurp-3` |
| 13 | Rysning, tofsen reser sig, frostånga | Brr! | `brr-1` |
| 14 | Närbild på glassen, stilla. **Gisspaus 3 s** | Är glassen varm eller kall? | – |
| 15 | Kycklingen smakar igen, glad. Elefanten får smaka med snabeln | Kall! Mums. | `mums-5`, `elefant-trut-2` |
| 16 | Kameran från solen till glassen | Solen är varm. Glassen är kall. | `tindra-2` |
| **Snabb och långsam** | | | |
| 17 | Kycklingen springer **först**, fram och tillbaka | Kycklingen springer. Snabbt, snabbt, snabbt! | `smasteg-2` |
| 18 | Elefanten kliver långsamt **först** | Elefanten går. Långsamt … långsamt … | `steg-1`, `steg-2` |
| 19 | Elefanten börjar springa, studsigt **först** | Oj! Nu springer elefanten snabbt! | `steg-3`, `fniss-1` |
| 20 | Kycklingen går långsamt och vickar | Och kycklingen går långsamt. | `tass-1` |
| 20b | Kycklingen klättrar upp och åker ner snabbt, landar i sanden **innan** frågan | – | `wiii-1`, `sand-1` |
| 21 | Kycklingen sitter stilla i sanden. **Gisspaus 3 s** | Åkte kycklingen snabbt eller långsamt? | – |
| 22 | Kycklingen fnissar och skakar sanden ur fjädrarna | Snabbt! Det gick fort! | `fagelunge-pip-1` |
| **Stor och liten** | | | |
| 23 | Elefanten sträcker på sig, armarna upp **först** | Elefanten är stor. | `elefant-trut-3` |
| 24 | Kycklingen hukar | Kycklingen är liten. | `fagelunge-pip-2` |
| 25 | De står bredvid varandra, kycklingen hoppar upp på elefantens huvud (086) | Stor och liten. Två kompisar! | `hopp-mjuk-1`, `jippi-4` |
| **Sammanfattningen** | | | |
| 26 | Solen, sedan glassen | Varm och kall! | `glimt-1` |
| 27 | Kycklingen springer, elefanten går | Snabb och långsam! | `smasteg-2` |
| 28 | De två bredvid varandra | Stor och liten! | `glimt-2` |
| **Hej då** | | | |
| 29 | Allt i solen, värmen flimrar svagt | Åh, vilken varm dag! | – |
| 30 | ✱ Elefanten pekar på skuggan under rutschkanan **först**. *Pausen:* trut och nick | Vad sa du, elefanten? Ska ni sitta i skuggan nu? | `elefant-trut-1` |
| 31 | De går dit och sätter sig | Ja, bra idé! | `steg-1` |
| 32 | Hela uppslaget | Då säger vi hej då. | – |
| 33 | Solen, glassen, rutschkanan, en i taget, var och en studsar och glimtar | Hej då, solen! Hej då, glassen! Hej då, rutschkanan! | `glimt-1`, `glimt-2`, `glimt-1` |
| 34 | Kycklingen vinkar | Hej då, kycklingen! | `fagelunge-pip-3` |
| 35 | Elefanten vinkar | Och hej då, elefanten! Vi ses! | `elefant-trut-2` |
| 36 | Korten ner, pärmen stängs, kritirisen | – | `prassel-tyg-1`, `landa-mjuk-1` |

## Manus v2 – godkänt av Sanna 2026-12-17 (*"Ja, spela in"*), inspelat i en tagning (v4, tagning 3) (feedback 1:49: *"manus is a bit too wordy just repeting motsatser, need a bit more story"*)

Öppningen (Sanna 17/12 kväll, *"här kommer elefanten och här kommer kycklingen … ska vi leka, ja det gör vi"*): djuren kommer in var för sig, Malin frågar om de ska leka, de svarar med trut och pip och nickar. Sedan en berättelse där varje motsats behövs för nästa steg: **solen saknas → det blir varmt → kritan ritar en glass → kallt → nu orkar de leka → kycklingen springer snabbt till rutschkanan, elefanten kommer långsamt efter → rutschkanan är för liten för elefanten → elefantens snabel blir en rutschkana för den lilla kycklingen → vila i skuggan.** Bytet (elefanten springer, kycklingen går) och sammanfattningen med tre par är borta, de var bara upprepning. Varje motsats sägs 2–3 gånger i stället för 4–5.

Ny tablå: kycklingen åker ner för elefantens snabel (snabeln sänkt som en ränna, kycklingen **på** snabeln, inte i den). Inga nya bilder.

```
01-en-bok  [warm] En bok!
02-lekplatsen-igen  [happy] Titta, lekplatsen igen!
03-har-kommer-elefanten  [happy] Här kommer elefanten! Hej, elefanten!
04-har-kommer-kycklingen  [happy] Och här kommer kycklingen! Hej, kycklingen!
05-ska-vi-leka  [curious] Ska vi leka?
06-ja-det-gor-vi  [happy] Ja, det gör vi!
07-var-ar-solen  [curious] Oj, himlen är tom. Var är solen?
08-solen  [happy] Solen! Nu blir det varmt.
09-flaktar  [playful] Elefanten fläktar med öronen. Fläkt, fläkt!
10-ar-du-varm  [curious] Vad sa du, kycklingen? Är du varm?
11-ritar-till-kycklingen  [curious] Kritan ritar något till kycklingen. Vad blir det?
12-en-glass  [happy] En glass! Varsågod, kycklingen.
13-tack-kritan  [happy] Tack, kritan!
14-glassen-ar-kall  [surprised] Oj! Glassen är kall!
15-brr  [playful] Brr!
16-varm-eller-kall  [curious] Är glassen varm eller kall?
17-kall  [happy] Kall!
18-delar  [warm] Kycklingen delar med elefanten.
19-mums  [happy] Mums! Kall och god.
20-solen-varm  [warm] Solen är varm. Glassen är kall.
21-aka-rutschkana  [happy] Nu vill kycklingen åka rutschkana!
22-springer-snabbt  [playful] Kycklingen springer snabbt. Tipp, tipp, tipp!
23-snabbt-eller-langsamt  [curious] Åkte kycklingen snabbt eller långsamt?
24-snabbt  [happy] Snabbt! Vad kul!
25-elefanten-kommer  [playful] Och här kommer elefanten. Långsamt … långsamt.
26-vill-du-aka  [curious] Vad sa du, elefanten? Vill du också åka?
27-for-liten  [surprised] Oj! Elefanten är stor. Rutschkanan är liten.
28-en-ide  [happy] Elefanten har en idé!
29-upp-pa-huvudet  [warm] Kycklingen är liten. Upp på huvudet!
30-ner-for-snabeln  [happy] Och ner för snabeln. Vad kul!
31-tva-kompisar  [warm] Stor och liten. Två kompisar!
32-varm-dag  [warm] Åh, vilken varm dag!
33-skuggan  [curious] Vad sa du, kycklingen? Ska ni vila i skuggan nu?
34-bra-ide  [happy] Ja, bra idé!
35-da-sager-vi-hej-da  [warm] Då säger vi hej då.
36-hej-da-sakerna  [warm] Hej då, solen! Hej då, glassen! Hej då, rutschkanan!
37-hej-da-kycklingen  [happy] Hej då, kycklingen!
38-hej-da-elefanten  [happy] Och hej då, elefanten! Vi ses!
```

Bilder i den nya ordningen: 12 kycklingen smakar, stora ögon, paus 1 s **före** repliken · 16–17 kycklingen räcker fram glassen, elefanten smakar med snabeln (rör den inte) · 20 kycklingen springer till stegen · åket utan replik före 21 · 23 elefanten kliver långsamt fram, ett kliv per *långsamt* · 24 ✱ trut och nick · 25 elefanten bredvid den lilla rutschkanan · 26 elefanten sänker snabeln som en ränna · 27 kycklingen hoppar upp på huvudet (086) · 28 kycklingen glider ner för snabeln och landar i gräset · 31 ✱ pip och nick.

## Manus v3 – valt av Sanna 2026-12-17 sent (*"Big and small ice cream"*), inspelat (v4, tagning 4)

Feedbacken på 6b (*"how can we show motsatser more clear … maybe more repeating"*, *"show small icecream and big icecream and have elephant eat ice cream too"*): motsatserna upprepas i **bild och handling**, inte i fler ord. Varje par visas med **samma sak i två varianter** eller **båda halvorna i samma bild**:

- **Stor och liten** kommer tidigt: kritan ritar en **liten glass** till kycklingen och en **stor glass** till elefanten (samma `glass-rosa`, uppskalad, ingen ny bild). Elefantens glass ritas och **växer** under gisspausen (*"Blir den stor eller liten?"*). Sedan står glassarna bredvid varandra i en bild, var och en studsar på sitt ord. Elefanten håller sin i snabelns krok (runt struten, inte genom). Det ersätter drickan med sugrör (feedback 1:21).
- **De äter upp glassarna** (feedback 1:24): glassen krymper i tre tuggor under rad 19–20, ingen glass ställs ner. Därför säger hej då-raden inte glassen.
- **Snabb och långsam med samma sak:** springet med *"Tipp, tipp, tipp"* är borta (feedback 1:33). Kycklingen åker rutschkanan **två gånger** (feedback 1:43): först snabbt (*wiii*), sedan långsamt, hon håller i kanterna och glider i små ryck. Direkt efter kommer elefanten långsamt, så *långsamt* hörs fyra gånger i rad. Snabeln blir det snabba igen (*"Snabbt!"* på rad 30).
- **Ett tecken per ord, varje gång ordet sägs:** *varm* = solen pulserar och ljuset blir en aning varmare, *kall* = rysningen och `brr`, *snabb* = `wiii`, *långsam* = stora kliv med `steg` på varje kliv. Frostlinjerna från glassen är borta (feedback 1:02); rysningen på kycklingen blir kvar.
- **Hej då med motsatserna:** *"Hej då, varma solen! Hej då, snabba rutschkanan!"*

Nya och ändrade repliker (12, 18–18d, 24b, 30, 36; 22 borta). Inspelade i en tagning (v4, tagning 4, `produktion/ljud-original/roster/motsatser-i-boken-2/malin-tagning-4.mp3`), whisper hör alla rätt (30 hörs som *snabben*, som i tagning 3):

```
12-en-liten-glass  [happy] En liten glass! Varsågod, kycklingen.
18-vill-du-ocksa  [curious] Vad sa du, elefanten? Vill du också ha glass?
18b-stor-eller-liten  [curious] Kritan ritar en till. Blir den stor eller liten?
18c-en-stor-glass  [happy] Stor! En stor glass till den stora elefanten.
18d-stor-och-liten-glass  [warm] En stor glass och en liten glass.
24b-en-gang-till  [playful] En gång till! Nu åker kycklingen långsamt. Långsamt … långsamt.
30-ner-for-snabeln  [happy] Och ner för snabeln. Snabbt! Vad kul!
36-hej-da-sakerna  [warm] Hej då, varma solen! Hej då, snabba rutschkanan!
```

Bilderna: 18 ✱ elefanten tittar på kycklingens glass, *pausen:* trut och nick · 18b kritan ritar, teckningen växer, **gisspaus 3 s** · 18c den stora glassen poppar upp, elefanten tar den med snabeln · 18d båda glassarna i bild, liten och stor studsar på sina ord · 19 båda äter, glassarna krymper · 20 solen och glassresterna, kameran från solen till dem, sista tuggan · 21 kycklingen tittar på rutschkanan, tultar ut ur bild (klipp) · 22b första åket, snabbt · 23–24 frågan och *"Snabbt!"* · 24b klättrar upp igen, åker långsamt i små ryck · 25 elefanten kommer långsamt.

## Feedback 6b (2026-12-17, förhandsvisningen 22:57), åtgärdad

Sannas punkter, i bild utan ny röst (`scener/boken/boken.js`, `storyboard/rader.mjs`):

- **0:24** tom himmel först: Malins *"Oj, himlen är tom"* kommer 3,0 s in i rad 07 (förut 1,4 s), kameran är uppe vid himlen 1 s innan, kritan ritar solen efter repliken.
- **0:39** nytt öronljud: `oronflax-1`, `-2` (nytt i ljudbanken, ur CC0-ljudet vingflax-3 kapat till ett flax och sänkt i tonhöjd), ett per öronslag. Openverse var spärrat (429) 17/12 kväll.
- **1:02** frostlinjerna från glassen borta; rysningen på kycklingen blir kvar.
- **1:21** i stället för drickan med sugrör (manus v3, Sanna valde *"Big and small ice cream"*): kritan ritar en **stor glass** framför elefanten (rad 18b, samma `glass-rosa` uppskalad, glasskulans topp strax under snabelns spets), elefanten äter den med snabeln i tre tuggor (19–20). De två glassarna studsar på *stor*/*liten* (18d) och på *kall* (20).
- **1:24** kycklingen äter upp glassen: tre tuggor (rad 19 och 20, `mums-6`–`8`), glassens överkant sjunker med tandmärken, efter den sista är den borta, samtidigt som elefantens. Rad 20: solen pulserar på *varm*, kameran glider till båda på *kall*. Rad 36 är nu *"Hej då, varma solen! Hej då, snabba rutschkanan!"* (tagning 4).
- **1:24** blommorna: en blomgrupp är vita blommor (`flack-vit`) och en grästuva (`tuva-bred`).
- **1:33** *"Kycklingen springer snabbt. Tipp, tipp, tipp!"* borta; kycklingen tultar till stegen i slutet av rad 21.
- **1:43** ett andra åk, nu **långsamt** (rad 24b, *"En gång till! Nu åker kycklingen långsamt. Långsamt … långsamt."*): tre ryck, ett på varje *långsamt*, med `glid-1`.
- **2:46** skuggan större och tydligare, mitt under dem.

## Gissa, lära, lugnt

- **Gissa (fyra gånger, 3 s var):** solen (05), glassen (09), och två frågor med *eller* (14, 21). Frågan om farten kommer **efter** åket, när kycklingen sitter still, eftersom fart inte syns i en stillbild.
- **Lära:** två nya motsatspar och stor och liten igen. Varje ord visas först och sägs sedan, och sägs minst tre gånger.
- **Visa, vänta, säg:** fläktandet före *"fläktar"*, smaken och pausen före *"kall"*, springet före *"snabbt"*.
- **Lugnt:** `GLES` 1,1 s. Det snabba är snabba småsteg, aldrig vild fart. Det långsamma är verkligen långsamt.
- **Kompisar hjälper:** kritan ritar solen och glassen, kycklingen delar glassen med elefanten (15).

## Malins repliker

35 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), stability 0,5, similarity 0,75, hela manuset i en tagning, gärna samma dag som 096 så att rösten låter likadant.

## Nya saker (grind 2)

Inga nya saker och inga nya konturer: glassens (`glass-rosa-kontur.json`) och solens finns. Se [bildlista.md](bildlista.md).

**Nya poser:** elefanten fläktar med öronen (öronen finns som egna delar), kycklingen ryser (tofsen och kroppen, i kod).

## Ljud (grind 4)

Allt ur ljudbanken: `elefant-trut-1`–`3`, `fagelunge-pip-1`–`3`, `flakt-1` (de första 3 s), `flamt-1`, `slurp-3`, `brr-1`, `mums-5`, `smasteg-2`, `tass-1` (kycklingen går långsamt), `steg-1`–`3`, `wiii-1`, `sand-1`, `fniss-1`, `hopp-mjuk-1`, `jippi-4`, `krita-ritar`, `tindra`, `glimt`, `pop`, `glitter`. Mattan: `lekplatsljud-1` lågt.

## Längd, uppskattad

35 repliker ≈ 60 s röst + luft 1,1 s × 38 rader ≈ 42 s + gisspauser 4 × 3 = 12 s + svarspauser 6 s + rörelser ca 50 s (springa och gå fyra gånger, åket, glassen) + öppning och stängning 15 s ≈ **3:05**. Med feedback räkna med **ca 3:30–4:00**.

**Mixen:** 086 (sången, ca 3 min) + 096 (ca 4:30) + 097 (ca 3:45) + kritövergångar och prenumerera ≈ **12–13 min**.

## Regelkoll

- [x] Två riggade figurer, en plats
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, inga tomma medhåll, inga utdragna ord
- [x] Inte *"du"* i berättelsen, frågor till djuren går bra
- [x] *"Varsågod"* – *"Tack, kritan!"* direkt
- [x] Hej då i receptets ordning
- [x] Inget läskigt: ingen vild fart, ingen krock
- [x] Inget går genom något: kycklingen på huvudet, glassen i vingen, inte i den

## Öppet (förslag i parentes)

1. Samma som 096: två figurer, elefantens storlek, kycklingens ark, 091 först.
2. **Varm** syns inte i sig. (Solen, varmare ljus, fläktandet och flämtandet räcker. Inga svettdroppar.)
3. **Elefanten springer:** ska den stora springa? (Ja, kort och glatt, så att ingen är bara långsam.)
4. **Pärmens färg:** rosa som glassen. (Rosa.)

## Engelska (när den svenska är godkänd)

*Opposites for Toddlers 2 🐘🐥 Hot and Cold, Fast and Slow | Slow Paced*
