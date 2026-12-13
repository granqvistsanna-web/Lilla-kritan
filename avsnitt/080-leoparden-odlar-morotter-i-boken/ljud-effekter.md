# 080 – ljudeffekter (grind 4, ✅ godkänd av Sanna 2026-12-13, *"Yes, gate 5"*)

Allt finns i ljudbanken, inget nytt. Valen är Claudes förslag efter känslans nummer, tidigare användning och en whisper-koll, inte på gehör.

**Provlyssna:** [`ljud/provlyssna-080-ljud.m4a`](ljud/provlyssna-080-ljud.m4a), alla på −9 dBFS topp och 1 s tystnad emellan. Bakgrunderna, vattnet, pickandet och glimten är alltså mycket starkare här än i filmen. Byggs om med `python3 avsnitt/080-leoparden-odlar-morotter-i-boken/ljud/provlyssna-ljud.py`.

```
0:00.0  LEOPARDEN 03 hej  spinn-gullig/spinn-gullig-2  (-9 dB)
0:02.2  07 ja, vattna  spinn-gullig/spinn-gullig-7b  (-9 dB)
0:05.5  09, 22 får saken, tackar  spinn-gullig/spinn-gullig-2b  (-9 dB)
0:07.9  15 nöjd  spinn-gullig/spinn-gullig-4b  (-9 dB)
0:10.2  16 åh nej  spinn-gullig/spinn-gullig-6b  (-9 dB)
0:12.5  17 litet fniss  spinn-gullig/spinn-gullig-3  (-8 dB)
0:14.9  18 ledsen  spinn-gullig/spinn-gullig-6  (-9 dB)
0:17.2  27 fniss, fågeln äter frön  spinn-fniss/spinn-fniss-4  (-3 dB)
0:20.0  28 gäspar  gaspning/gaspning-2  (+2 dB)
0:22.6  29 god morgon  spinn-gullig/spinn-gullig-1d  (-8 dB)
0:24.4  30 oj, vad de har växt  spinn-gullig/spinn-gullig-5  (-9 dB)
0:26.6  36 ja, köra hem  spinn-gullig/spinn-gullig-4  (-9 dB)
0:28.7  41 hej då  spinn-gullig/spinn-gullig-7  (-9 dB)
0:31.8  FÅGELN 12 vingarna  vingflax/vingflax-1  (+0 dB)
0:34.0  12 hej  fagel-pip/fagel-pip-1  (-6 dB)
0:35.4  13, 15b, 16c nafsar i blasten  pick/pick-1  (+16 dB)
0:38.1  14, 16b flyger upp  vingflax/vingflax-2  (+0 dB)
0:40.1  16c oskyldigt pip  fagel-pip/fagel-pip-2  (-6 dB)
0:41.5  23 bromsar och vänder  vingflax/vingflax-4  (+0 dB)
0:43.4  23 snopet pip  fagel-pip/fagel-pip-3  (-6 dB)
0:44.7  24 magen kurrar A (som den är)  kurr/kurr-1  (-3 dB)
0:47.7  24 magen kurrar B (ljusare, liten mage)  KURR  (-3 dB)
0:50.3  27, 35, 40 glad  fagel-pip/fagel-pip-6  (-6 dB)
0:51.6  VATTNET 10 A (droppar)  regn-droppar/regn-droppar-1  (+21 dB)
0:56.6  10 B (porl)  porl/porl-1  (+9 dB)
0:59.2  SAKER 04, 08, 39 glimtar  glimt/glimt-1  (+17 dB)
1:02.3  06 blasten vajar  prassel-gras/prassel-gras-1  (+3 dB)
1:05.1  11, 28b en planta växer  pop/pop-1  (-11 dB)
1:06.6  20, 25 kritan ritar  krita-ritar/krita-ritar-2  (+5 dB)
1:11.6  21, 26 bilden fylls i  glitter/glitter-1  (-4 dB)
1:13.4  22b fågelskrämman trycks ner  duns/duns-2  (+3 dB)
1:15.4  28b natten, syrsor  syrsor/syrsor-1  (+5 dB)
1:21.4  29 fåglarna på morgonen  fagelsang/fagelsang-1  (-8 dB)
1:26.9  31 skottkärran rullar  skottkarra/skottkarra-1  (-0 dB)
1:32.1  37 skottkärran, kort  skottkarra/skottkarra-2  (+0 dB)
1:34.7  32 upp med moroten  plupp/plupp-2  (-6 dB)
1:37.7  32 ner i kärran A  lagga-sig/lagga-sig-1  (-10 dB)
1:41.2  32 ner i kärran B  landa-mjuk/landa-mjuk-3  (-3 dB)
1:42.5  33 kärran är full  tindra/tindra-3  (-7 dB)
1:44.5  UTE hela dagen, lågt  fagelkvitter/fagelkvitter-1  (+28 dB)
1:50.5  steg i gräset  tass/tass-1  (-3 dB)
```

**Valda (Sanna 2026-12-13, Claudes förslag):** magen kurrar B (ljusare), vattnet A (som 065), moroten ner i kärran B (kort).

**Avvikelser från manuset:** rad 16 `spinn-gullig-6b` (3 är ett fniss), 17 `spinn-gullig-3`, 29 `spinn-gullig-1d`, 30 `spinn-gullig-5`, 36 `spinn-gullig-4`, 07 `spinn-gullig-7b`.

**Används inte:** `fagel-pip-5` (kräver kredit), `gaspning-1` (tyst), `pop-3` (nästan tyst).

## Nya leopardljud (✅ godkända av Sanna 2026-12-13, *"Yes, gate 6"*)

Sanna 2026-12-13: *"create some more leo sounds"*. Tio nya känslor i samma familj, `spinn-gullig-9` till `18` (`b` = andra tagningen). ElevenLabs Sound Effects, influence 0,55, tre tagningar per känsla, 30 anrop. Prompter och original i `produktion/ljud-original/effekter/spinn-gullig/` (`prompter-sfx-080.py`), klippta av `ljud/nya-spinn.py`. Bortvalda efter whisper: 10 tagning 2 och 3 (*"wow"*, *"hej då"*), 13 tagning 3 (*"bye"*), 15 tagning 1 och 3 (*"maybe but now"*, *"hej då"*). Inte valda på gehör.

I animatiken ersätter de ljuden ovan på rad 07 (17), 15 (14), 16 (9), 17 (18), 18b (10), 19 (16), 23 (12), 27 (18b), 29 (15), 30 (11), 32 (13, 13b), 33 (12b), 36 (17b).

**Provlyssna:** [`ljud/provlyssna-nya-spinn.m4a`](ljud/provlyssna-nya-spinn.m4a)

```
0:00.0  9 besviken  (1.44 s, topp -2.9)
0:02.4  9b besviken  (1.47 s, topp -3.1)
0:04.9  10 ledsen  (1.76 s, topp -3.0)
0:07.7  11 häpen  (1.48 s, topp -3.0)
0:10.1  11b häpen  (1.38 s, topp -3.0)
0:12.5  12 stolt  (1.37 s, topp -3.0)
0:14.9  12b stolt  (1.39 s, topp -3.0)
0:17.3  13 tar i  (1.48 s, topp -1.2)
0:19.8  13b tar i  (1.37 s, topp -3.1)
0:22.1  14 lättad  (1.44 s, topp -3.1)
0:24.6  14b lättad  (1.48 s, topp -3.0)
0:27.1  15 vaknar  (2.15 s, topp -3.1)
0:30.2  16 undrar  (1.20 s, topp -3.0)
0:32.4  16b undrar  (1.18 s, topp -2.9)
0:34.6  17 ivrig  (1.48 s, topp -3.2)
0:37.1  17b ivrig  (1.48 s, topp -3.0)
0:39.5  18 fniss i tassen  (1.56 s, topp -3.0)
0:42.1  18b fniss i tassen  (1.44 s, topp -3.0)
```

## Efter feedback 1 (Sanna 2026-12-13)

*"leo sound effect odd, more clear cartoon sounds"*: åtta nya tecknade leopardljud i `assets/ljud/effekter/leo/` (`oj`, `besviken`, `ledsen`, `undrar`, `fniss`, `stolt`, `glad`, `tar-i`) ersätter `spinn-gullig-9` till `18` i filmen. Original och prompter i `produktion/ljud-original/effekter/leo-tecknad/`. Ljudet på rad 07 (0:30) är borttaget. Gårdsljudet (`skog-lugn-3`) är sänkt från 0,2 till 0,11 och fåglarna på morgonen från 0,4 till 0,22. Valda efter whisper och tonhöjd, inte på gehör.

## Efter feedback 2 (Sanna 2026-12-13)

*"lower background sounds"* (3:14) och *"fade out sound syrsor"* (3:22): `syrsor-1` är 30 s lång och låg kvar från natten (2:59) till 3:29. Nu tonas den in på 0,8 s och ut när solen går upp, borta 3:05,6 före Malins replik på rad 29. Under morgonen hörs bara gårdsljudet (0,11).

## Efter feedback 3 (Sanna 2026-12-13)

*"add nice leo sound effect"* (0:31): `leo-glad` efter Malins fråga på rad 07, när leoparden nickar. *"remove vattna vattna"* (0:51): Malins andra *"Vattna, vattna!"* (rad 10b) är borta, vattnet hörs ensamt. *"more motion to birds"* (2:49, 4:01): lågt `vingflax` på rad 27, 38 och 40 när fåglarna byter plats.
