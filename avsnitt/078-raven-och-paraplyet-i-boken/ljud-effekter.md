# 078 – ljudeffekter (grind 4, ✅ godkänd av Sanna 2026-12-13, *"Ja, grind 5"*)

Allt fanns i ljudbanken utom tre ljud från Openverse (CC0, Sanna 2026-12-13: *"Ja, hämta alla tre"*). Valen är Claudes förslag efter namn, tidigare användning och en whisper-koll, inte på gehör.

**Provlyssna:** [`ljud/provlyssna-078-ljud.m4a`](ljud/provlyssna-078-ljud.m4a), alla på −9 dBFS topp och 1 s tystnad emellan. Regnet och glimten är alltså mycket starkare här än i filmen. Byggs om med `python3 avsnitt/078-raven-och-paraplyet-i-boken/ljud/provlyssna-ljud.py`.

```
0:00.0  RÄVEN 04 hej  rav-gullig/rav-gullig-1  (+0 dB)
0:01.7  05 ja, promenad  rav-gullig/rav-gullig-2  (+2 dB)
0:03.5  08 trumpen, blöta öron  rav-gullig/rav-gullig-6d  (+0 dB)
0:06.4  09 trumpen  rav-gullig/rav-gullig-6b  (+0 dB)
0:09.2  11 får paraplyet  rav-gullig/rav-gullig-2b  (+1 dB)
0:11.0  12 tackar  rav-gullig/rav-gullig-7  (+0 dB)
0:14.0  14 torr igen, litet fniss  rav-gullig/rav-gullig-3  (+1 dB)
0:15.8  19 ja, musen får plats  rav-gullig/rav-gullig-7c  (+0 dB)
0:18.6  25 ja, igelkotten får plats  rav-gullig/rav-gullig-7  (+0 dB)
0:21.6  27 oj, taggarna  rav-gullig/rav-gullig-5c  (+0 dB)
0:24.6  28 långt fniss  rav-fniss/rav-fniss-1  (+0 dB)
0:27.6  31 svansen är blöt  rav-gullig/rav-gullig-6b  (+0 dB)
0:30.4  32 undrar  rav-gullig/rav-gullig-5  (+0 dB)
0:33.3  34 får kojan  rav-gullig/rav-gullig-2c  (+2 dB)
0:35.2  35 tackar  rav-gullig/rav-gullig-2b  (+1 dB)
0:37.0  40 hela svansen inne, långt fniss  rav-fniss/rav-fniss-4  (+0 dB)
0:39.9  47 förtjust, regnbågen  rav-gullig/rav-gullig-2d  (+1 dB)
0:41.7  51 vill gå hem  rav-gullig/rav-gullig-7c  (+0 dB)
0:44.5  58 hej då  rav-gullig/rav-gullig-8  (+0 dB)
0:46.9  MUSEN 16 pip under lövet  mus-pip/mus-pip-6  (-2 dB)
0:48.5  17 hej  mus-hej/mus-hej-1  (-9 dB)
0:50.6  18 fryser A  huttra/huttra-1  (-6 dB)
0:52.6  18 fryser B  mus-trumpen/mus-trumpen-1  (-9 dB)
0:54.7  20 inne, förtjust  mus-fortjust/mus-fortjust-1  (+2 dB)
0:56.4  21 skönt, suck  mus-suck/mus-suck-1  (-9 dB)
0:58.8  35 glad  mus-pip/mus-pip-7  (-1 dB)
1:00.5  54 hej då  mus-hejda/mus-hejda-1  (-8 dB)
1:02.4  IGELKOTTEN 22 nosar  nos/nos-2  (-0 dB)
1:04.7  24, 51 skakar av sig vattnet A (4 droppar)  DROPPAR  (-3 dB)
1:06.5  24, 51 skakar av sig vattnet B (hund)  skaka-vatten/skaka-vatten-1  (-0 dB)
1:09.5  55 nosar hej då  nos/nos-3  (-1 dB)
1:11.8  REGNET 06 de första dropparna  regn-droppar/regn-droppar-1-stark  (-5 dB)
1:18.3  07-44 regnmattan A  regn/regn-4  (+21 dB)
1:25.3  07-44 regnmattan B  regn/regn-2  (+19 dB)
1:32.3  13 på paraplyet A (samma droppar, dämpade)  DUK  (-7 dB)
1:38.7  13 på paraplyet B1  regn-paraply/regn-paraply-1  (-2 dB)
1:47.7  13 på paraplyet B2  regn-paraply/regn-paraply-2  (-2 dB)
1:56.7  43 på lövtaket A (samma droppar, mörkare)  TAK  (-3 dB)
2:03.1  43 på lövtaket B1  regn-lovtak/regn-lovtak-1  (+1 dB)
2:12.1  43 på lövtaket B2  regn-lovtak/regn-lovtak-2  (+1 dB)
2:21.1  SAKER 10, 33 kritan ritar  krita-ritar/krita-ritar-2  (+5 dB)
2:26.1  11, 34 bilden fylls i  glitter/glitter-1  (-4 dB)
2:27.9  15 lövet går  prassel-lov/prassel-lov-1  (-4 dB)
2:30.2  41 ett, två, tre  glimt/glimt-2  (+11 dB)
2:33.4  45 solen  glitter/glitter-2  (-4 dB)
2:35.4  45 fåglarna efter regnet  fagelkvitter/fagelkvitter-1-stark  (+5 dB)
2:42.4  47 regnbågen  tindra/tindra-3  (-7 dB)
2:44.4  49 röd, gul, grön, blå  glimt/glimt-1  (+17 dB)
```

## Valt

`huttra-1`, `regn-4`, `regn-paraply-1`, `regn-lovtak-1`, `skaka-vatten-1`.

| Vad | A | B |
|---|---|---|
| Musen fryser (18) | `huttra-1` | `mus-trumpen-1`, ett litet *hmph* |
| Regnmattan (07–44) | `regn-4`, som 063 | `regn-2` |
| Regnet på paraplyet (13) | samma droppar som rad 06, dämpade som mot tyg | **förslag:** `regn-paraply-1` eller `-2`, riktiga droppar på ett paraply |
| Regnet på lövtaket (43) | samma droppar, mörkare | **förslag:** `regn-lovtak-1` eller `-2`, riktiga droppar på löv |
| Skaka av sig vattnet (24, 51) | fyra `droppar-1` tätt | **förslag:** `skaka-vatten-1` |

A är förslaget för musen och regnmattan, B för de tre sista.

## Nya ljud (Openverse, CC0, ingen kreditrad)

| Filer | Ur |
|---|---|
| `regn-paraply-1`, `-2` (8 s) | [tiny raindrops under an umbrella](https://freesound.org/people/launemax/sounds/274765), launemax |
| `regn-lovtak-1`, `-2` (8 s) | [dripping rain hitting leaves 2](https://freesound.org/people/newtad1/sounds/836411), newtad1 |
| `skaka-vatten-1` (2 s) | [Dog Shaking Off Water](https://freesound.org/people/atrempe1/sounds/559961), atrempe1 |

Originalen ligger i `produktion/ljud-original/effekter/<namn>/`.

## Bytt från manuset

Whisper hör ord i några av lätena, så de är utbytta: `rav-gullig-6`, `-6c`, `-7b` och `-7d` ("Hej då!"), `rav-fniss-3` ("Hej hej") och `mus-fniss-kort` ("Hej!"). På rad 27 är `3b` (ett fniss) bytt mot `5c`, som låter förvånat. Fnissen är nu tre: 14, 28 och 40.

## Effekter per rad

Rävens, musens och igelkottens ljud står i listan ovan. Resten:

| Rad | Ljud |
|---|---|
| 01, 02, 59 | `glimt-1`, `prassel-tyg-1`, `pop-1` mjukt, `landa-mjuk-1`. Kritans boks musik i intro och slut |
| 03, 56 | `prassel-lov-1` |
| 04, 20, 23, 26, 28, 36–38, 46 | `tass-1`–`6`, 0,2. Musen svagast |
| 06 | `regn-droppar-1-stark`, två droppar, sedan tyst i gisspausen |
| 07–44 | regnmattan, ca 0,2 hörd nivå, lägre under Malin. Tonar ut på 44, **före** repliken |
| 10, 33 | `krita-ritar-2` som slinga, sedan `glitter-1` |
| 13 · 43 | regnet på paraplyet · på lövtaket |
| 14, 30, 31, 39 | `droppar-1` per droppe på svansen |
| 15 | `prassel-lov-1` svagt i stegens takt, `tass` svagt |
| 17, 40 | `pop-1` |
| 24, 51 | skaka av sig vattnet |
| 29, 41, 57 | `glimt-2`, i 41 ett per tal |
| 44 | 1,5 s helt tyst |
| 45 | `glitter-2`, sedan `fagelkvitter-1-stark` lågt till slutet |
| 47 | `tindra-3` (1 och 2 är platshållare och används inte) |
| 49 | `glimt-1` × 4, ett per färg |
