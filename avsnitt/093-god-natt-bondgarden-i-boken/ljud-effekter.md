# 093 – ljudeffekter (grind 4, förslag 2026-12-17)

Allt utom nattmattan finns i ljudbanken. Valen är Claudes förslag efter tidigare användning, beskrivningarna i `assets/ljud/effekter/README.md` och nivåmätning, inte på gehör. Tre är bearbetade i skriptet: motorn som tystnar (`tuff-tuff-2` lite långsammare, mörkare och uttonad på 2,8 s), kons gäspning (`gaspning-2` lägre) och lammets (`gaspning-2` ljusare och kortare). `gaspning-1` är tyst och `uggla-3` nästan tyst, de används inte.

**Provlyssna:** [`ljud/provlyssna-093-ljud.m4a`](ljud/provlyssna-093-ljud.m4a), alla på −9 dBFS topp och 1 s tystnad emellan, så mattan, ugglan och prasslet är mycket starkare här än i filmen. Byggs om med `python3 avsnitt/093-god-natt-bondgarden-i-boken/ljud/provlyssna-ljud.py`.

```
0:00.0  ÖPPNINGEN 01 boken  glimt/glimt-1  (+17 dB)
0:03.2  02 pärmen  prassel-tyg/prassel-tyg-1  (+6 dB)
0:05.8  02 korten fälls upp  pop/pop-1  (-11 dB)
0:07.2  03– nattmattan (syrsor, loop 30 s)  syrsor/syrsor-1  (+5 dB)
0:16.2  04 kritan flyger in  glimt/glimt-2  (+11 dB)
0:19.4  TRAKTORN 05–06 kör hem, långt bort  tuff-tuff/tuff-tuff-1  (+4 dB)
0:26.4  07 motorn tystnar (tuff-tuff-2, saktar och tonar ut)  MOTORSTOPP  (+2 dB)
0:32.2  LAMPAN 08, 13a, 16a, 20a, 22 klick A  lampa-klick/lampa-klick-1  (+1 dB)
0:33.3  B  lampa-klick/lampa-klick-2  (+0 dB)
0:34.5  STJÄRNAN 09, 13, 16, 20, 23 tänds A  tindra/tindra-2  (-6 dB)
0:37.2  B  tindra/tindra-3  (-7 dB)
0:39.2  KON 10 mu lågt A  mu/mu-15  (+10 dB)
0:41.8  B  mu/mu-11  (+10 dB)
0:44.4  11 gäspar (gaspning-2 lägre)  GASP_KO  (+2 dB)
0:47.6  12 lägger sig i halmen  prassel-ho/prassel-ho-1  (+17 dB)
0:49.9  GRISEN 14 nöff lågt  noff-sot/noff-sot-1  (-4 dB)
0:52.6  15 rullar ihop sig  prassel-gras/prassel-gras-1  (+3 dB)
0:55.4  vilan: snarkar lågt  snark-pip/snark-pip-1  (+2 dB)
1:00.4  LAMMET 17 bä lågt  ba-gullig/ba-gullig-1  (-10 dB)
1:02.3  18 litet gäsp (gaspning-2 ljusare, kort)  GASP_LAMM  (+2 dB)
1:04.6  19 lägger sig intill kon, mysigt  lamm-aah/lamm-aah-1  (-3 dB)
1:07.1  VILAN ugglan långt bort A  uggla/uggla-1  (-7 dB)
1:10.5  B (tydligare, sänks i filmen)  uggla/uggla-4  (-6 dB)
1:14.7  STJÄRNORNA 25 en per siffra  pop/pop-2  (-8 dB)
1:16.2  28 månen lyser upp  tindra/tindra-1  (-6 dB)
1:18.3  SLUTET 31 korten ner, pärmen  prassel-tyg/prassel-tyg-1  (+6 dB)
1:20.9  31 boken landar  landa-mjuk/landa-mjuk-1  (-3 dB)
```

## Nivåer i filmen (förslag)

- Nattmattan ca 0,15 under Malin, 0,25 i vilorna. Inget tickande (*tick-lagt*).
- Djurens ljud lågt och mjukt (0,3–0,5), aldrig plötsligt. Snarkningen 0,2 i grisens vila.
- Ugglan en gång i vilan efter lammet och en gång i slutet, 0,15–0,2.
- Musiken: bokens E (`kritans-bok.m4a`) i intro och slut med `produktion/three-rum/popupbok/musik.sh`.

## Nattmattan (ny, Openverse CC0, inte nedladdad än)

`syrsor-1` är bara 30 s, och en loop på 30 s hörs i 10 minuter och i timmen. Två kandidater:

| | Källa | Längd | Fil |
|---|---|---|---|
| A | [Crickets Night 2](https://freesound.org/people/PhilllChabbb/sounds/245834), PhilllChabbb, CC0 – **samma källa som `syrsor-1`**, hela inspelningen | 142 s | mp3, 3,3 MB |
| B | [crickets_night_2.aiff](https://freesound.org/people/patobottos/sounds/178503), patobottos, CC0 | 638 s | mp3, 15 MB |

Förslag: **A** till filmen (samma ljud som i 016 och samma källa, 142 s med överlappning räcker för 10 min), och **B** under timmen, där en längre inspelning gör att loopen inte hörs.
