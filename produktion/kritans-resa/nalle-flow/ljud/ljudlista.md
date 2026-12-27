# Ljudlista, 104 Bussen till savannen

Alla ljudspår i avsnittet på filmens klocka (min:s), ur scenernas egen kod (`gor-lista.py` skrev den första listan; kör den inte igen, då försvinner fikapausen). Sedan 22/12 är formleken borttagen, glidet genom fönstret (0:19,8–0:21,0) har lagt till 1 s och fikapausen ligger mellan zebran och elefanten, så från elefanten ligger allt 22,70 s senare än i `avsnitt-104.mp4`. dB är nivån före mastringen, offset är var i filen spåret börjar.

**Borta sedan 27/12 (Sanna):** `gnagg-gullig-8` (zebran sa "Sleepy! Sweet baby!", 1:45,58 och 4:14,45) och `brum-gullig-2` (nallens "jaa", 2:02,43). `bygg-ljud.py` hoppar över raderna.

**B** = bussljud som det nya bussljudet ska ersätta. Tutet (T) och allt annat ligger kvar. Filerna ligger i `media/` i respektive scen (`../intro`, `../utsidan`, `../stopp`).

## När bussen kör och står

| från | till | längd | bussen |
|---|---|---|---|
| 0:01.46 | 0:07.46 | 6,00 s | kör över klotet (introt) |
| 0:10.00 | 0:11.80 | 1,80 s | rullar in och bromsar, sett utifrån |
| 0:11.80 | 0:22.90 | 10,10 s | står still (motorn på tomgång) |
| 0:22.90 | 0:24.60 | 1,70 s | tutar och kör i väg (full fart 1,5 s senare) |
| 0:24.60 | 0:27.60 | 3,00 s | kör |
| 0:27.60 | 0:29.60 | 2,00 s | bromsar, står still vid slutet |
| 0:29.60 | 0:31.97 | 2,37 s | står |
| 0:31.97 | 0:33.97 | 2,00 s | kryper ca 40 px (djuret kliver fram) |
| 0:33.97 | 0:47.52 | 13,55 s | står |
| 0:47.52 | 0:49.02 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 0:49.02 | 0:53.80 | 4,78 s | kör |
| 0:53.80 | 0:56.80 | 3,00 s | kör |
| 0:56.80 | 0:58.80 | 2,00 s | bromsar, står still vid slutet |
| 0:58.80 | 1:01.34 | 2,54 s | står |
| 1:01.34 | 1:03.74 | 2,40 s | kryper ca 40 px (djuret kliver fram) |
| 1:03.74 | 1:17.46 | 13,72 s | står |
| 1:17.46 | 1:18.96 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 1:18.96 | 1:23.73 | 4,77 s | kör |
| 1:23.73 | 1:26.73 | 3,00 s | kör |
| 1:26.73 | 1:28.73 | 2,00 s | bromsar, står still vid slutet |
| 1:28.73 | 1:31.83 | 3,10 s | står |
| 1:31.83 | 1:34.03 | 2,20 s | kryper ca 40 px (djuret kliver fram) |
| 1:34.03 | 1:36.97 | 2,94 s | står |
| 1:36.97 | 1:45.28 | 8,31 s | rullar sakta (fart 0,4), zebran travar bredvid; upp på 0,8 s, ner på 0,8 s |
| 1:45.28 | 1:47.85 | 2,57 s | står |
| 1:47.85 | 1:49.35 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 1:49.35 | 1:54.33 | 4,98 s | kör |
| 1:54.33 | 1:54.73 | 0,40 s | kör |
| 1:54.73 | 1:56.73 | 2,00 s | bromsar, står still vid slutet |
| 1:56.73 | 3:05.14 | 68,41 s | står, motorn nästan tyst (fikapausen) |
| 3:05.14 | 3:06.64 | 1,50 s | kör i väg, full fart vid slutet |
| 3:06.64 | 3:07.13 | 0,49 s | kör |
| 3:07.13 | 3:10.13 | 3,00 s | kör |
| 3:10.13 | 3:12.13 | 2,00 s | bromsar, står still vid slutet |
| 3:12.13 | 3:13.63 | 1,50 s | står |
| 3:13.63 | 3:16.03 | 2,40 s | kryper ca 40 px (djuret kliver fram) |
| 3:16.03 | 3:33.95 | 17,92 s | står |
| 3:33.95 | 3:35.45 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 3:35.45 | 3:40.40 | 4,95 s | kör |
| 3:40.40 | 3:56.45 | 16,05 s | kör, sett utifrån |
| 3:56.45 | 3:58.95 | 2,50 s | bromsar, står still vid slutet |
| 3:58.95 | 3:59.75 | 0,80 s | står, motorn stängs av (dörrens pschhh i början) |
| 3:59.75 | 4:21.67 | 21,92 s | står, motorn av |

Inifrån bussen: 0:20,8–0:24,6, alla fyra stoppen och fikapausen (1:54,33–3:07,13, rullgardinen nere 2:08–3:02). Utifrån: introt, 0:10–0:20,8 och slutet.

## Ljud som läggs på när delarna fogas ihop

- **0:09,1–0:11,2**: kritövergången (`skrrrrt-kort-1` till `-4` och `swoosh-1`, −10 dB, `verktyg/kritovergang/skarv.sh`). Före skarven tonas ljudet ut 0,5 s, efter den in 0,1 s.
- **4:18.70**: jingeln `resa-jingel-f.m4a`, −9 dB, in 0,2 s, fram till slutet (toningen ut de sista 0,5 s).
- **4:21.67–4:28.37**: prenumerera-kortet med sitt eget ljud (`produktion/youtube/prenumerera/prenumerera.mp4`).
- Sist mastras allt till −14 LUFS och −1,5 dBTP (`avsnitt/104-bussen-till-savannen/film/satt-ihop.sh`). Den färdiga filmens ljud är alltså en blandning: för att byta bussljudet mixas spåren i listan om utan B-raderna.

## Introt, 0:00.00–0:10.00

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:00.00 | 0:10.00 |  | `savannljud-1.m4a` | 20,00 | −7,96 | 0,30 | 1,00 |
| 0:00.40 | 0:10.00 |  | `resa-jingel-f.m4a` | 0,00 | −6,38 | 0,00 | 1,20 |
| 0:00.46 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 0:00.46 | filens slut |  | `pop-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 0:00.96 | 0:03.46 |  | `krita-ritar-1.m4a` | 0,00 | −6,94 | 0,20 | 0,40 |
| 0:01.16 | 0:07.86 | B | `buss-brum.m4a` | 0,00 | −10,46 | 0,40 | 0,60 |
| 0:01.36 | 0:07.66 | B | `hjul-rull.m4a` | 0,00 | −13,15 | 0,40 | 0,50 |
| 0:03.16 | 0:06.96 |  | `krita-ritar-1.m4a` | 0,00 | −6,94 | 0,30 | 0,40 |
| 0:07.66 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 0:07.92 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:08.27 | filens slut |  | `swoosh-1.m4a` | 0,00 | −13,15 | 0,20 | 0,00 |

## Vägen in, 0:10.00–0:24.60

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:10.00 | 0:11.80 | B | `buss-brum.m4a` | 0,00 | −7,96 | 0,20 | 0,80 |
| 0:10.00 | 0:11.90 | B | `hjul-rull.m4a` | 0,00 | −13,15 | 0,10 | 0,70 |
| 0:10.00 | filens slut | B | `leksak-broms.m4a` | 0,30 | 0,00 | 0,15 | 0,00 |
| 0:10.00 | 0:12.25 |  | `savannmatta-1.m4a` | 0,00 | −13,15 | 0,40 | 0,30 |
| 0:11.00 | 0:24.40 | B | `buss-brum.m4a` | 1,00 | −16,48 | 0,80 | 1,50 |
| 0:11.90 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:11.95 | 0:14.97 |  | `savannmatta-1.m4a` | 1,95 | −18,42 | 0,30 | 0,30 |
| 0:12.20 | filens slut | Malin | `malin-01.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:14.67 | 0:15.95 |  | `savannmatta-1.m4a` | 4,67 | −13,15 | 0,30 | 0,30 |
| 0:14.95 | filens slut |  | `swoosh-1.m4a` | 0,00 | −13,98 | 0,20 | 0,00 |
| 0:15.65 | 0:19.07 |  | `savannmatta-1.m4a` | 5,65 | −18,42 | 0,30 | 0,30 |
| 0:15.90 | filens slut | Malin | `malin-02.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:18.45 | filens slut |  | `brum-hej-1.m4a` | 0,00 | 0,00 | 0,00 | 0,40 |
| 0:18.77 | 0:21.15 |  | `savannmatta-1.m4a` | 8,77 | −13,15 | 0,30 | 0,30 |
| 0:20.85 | 0:22.82 |  | `savannmatta-1.m4a` | 9,85 | −18,42 | 0,30 | 0,30 |
| 0:19.95 | filens slut |  | `swoosh-1.m4a` | 0,00 | −20,00 | 0,30 | 0,30 |
| 0:21.10 | filens slut | Malin | `malin-03.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:22.52 | 0:23.25 |  | `savannmatta-1.m4a` | 11,52 | −13,15 | 0,30 | 0,30 |
| 0:22.90 | 0:24.60 | B | `buss-brum.m4a` | 11,90 | −7,96 | 1,50 | 0,30 |
| 0:22.90 | 0:24.60 | B | `buss-skrammel.m4a` | 0,00 | −6,02 | 1,50 | 0,30 |
| 0:22.90 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:22.95 | 0:24.54 |  | `savannmatta-1.m4a` | 11,95 | −18,42 | 0,30 | 0,30 |
| 0:23.20 | filens slut | Malin | `malin-04.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:24.24 | 0:24.60 |  | `savannmatta-1.m4a` | 13,24 | −13,15 | 0,30 | 0,60 |

## Stopp 1, giraffen, 0:24.60–0:53.80

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:24.60 | 0:29.60 | B | `buss-brum.m4a` | 13,60 | −7,96 | 0,00 | 2,00 |
| 0:24.60 | 0:29.60 | B | `buss-skrammel.m4a` | 1,70 | −6,02 | 0,00 | 2,00 |
| 0:24.60 | 0:30.00 |  | `savannmatta-1.m4a` | 13,60 | −13,15 | 0,01 | 0,30 |
| 0:27.50 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:27.60 | 0:49.02 | B | `buss-brum.m4a` | 16,60 | −16,48 | 2,00 | 1,50 |
| 0:29.70 | 0:32.02 |  | `savannmatta-1.m4a` | 18,70 | −18,42 | 0,30 | 0,30 |
| 0:29.95 | filens slut | Malin | `malin-05.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:31.72 | 0:35.52 |  | `savannmatta-1.m4a` | 20,72 | −13,15 | 0,30 | 0,30 |
| 0:32.07 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 0:34.77 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 0:34.82 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 0:34.87 | filens slut |  | `giraff-hum-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 0:35.22 | 0:36.85 |  | `savannmatta-1.m4a` | 24,22 | −18,42 | 0,30 | 0,30 |
| 0:35.47 | filens slut | Malin | `malin-06.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:36.55 | 0:37.75 |  | `savannmatta-1.m4a` | 25,55 | −13,15 | 0,30 | 0,30 |
| 0:37.45 | 0:39.59 |  | `savannmatta-1.m4a` | 26,45 | −18,42 | 0,30 | 0,30 |
| 0:37.50 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 0:37.70 | filens slut | Malin | `malin-07.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:39.29 | 0:41.99 |  | `savannmatta-1.m4a` | 28,29 | −13,15 | 0,30 | 0,30 |
| 0:40.99 | filens slut |  | `brum-gullig-3.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 0:41.69 | 0:44.32 |  | `savannmatta-1.m4a` | 30,69 | −18,42 | 0,30 | 0,30 |
| 0:41.94 | filens slut | Malin | `malin-08.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:44.02 | 0:45.72 |  | `savannmatta-1.m4a` | 33,02 | −13,15 | 0,30 | 0,30 |
| 0:45.42 | 0:47.17 |  | `savannmatta-1.m4a` | 34,42 | −18,42 | 0,30 | 0,30 |
| 0:45.67 | filens slut | Malin | `malin-09.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:46.87 | 0:48.17 |  | `savannmatta-1.m4a` | 35,87 | −13,15 | 0,30 | 0,30 |
| 0:46.97 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 0:47.42 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:47.52 | 0:53.80 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 0:47.52 | 0:53.80 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 0:47.87 | 0:49.26 |  | `savannmatta-1.m4a` | 36,87 | −18,42 | 0,30 | 0,30 |
| 0:48.12 | filens slut | Malin | `malin-10.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:48.96 | 0:53.80 |  | `savannmatta-1.m4a` | 37,96 | −13,15 | 0,30 | 0,60 |
| 0:51.42 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Stopp 2, lejonet, 0:53.80–1:23.73

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:53.80 | 0:58.80 | B | `buss-brum.m4a` | 10,29 | −7,96 | 0,00 | 2,00 |
| 0:53.80 | 0:58.80 | B | `buss-skrammel.m4a` | 16,29 | −6,02 | 0,00 | 2,00 |
| 0:53.80 | 0:59.20 |  | `savannmatta-1.m4a` | 42,81 | −13,15 | 0,01 | 0,30 |
| 0:56.70 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:56.80 | 1:18.96 | B | `buss-brum.m4a` | 13,29 | −16,48 | 2,00 | 1,50 |
| 0:58.90 | 1:01.39 |  | `savannmatta-1.m4a` | 47,91 | −18,42 | 0,30 | 0,30 |
| 0:59.15 | filens slut | Malin | `malin-11.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:01.09 | 1:04.89 |  | `savannmatta-1.m4a` | 50,10 | −13,15 | 0,30 | 0,30 |
| 1:01.44 | filens slut |  | `prassel-gras-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:04.14 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 1:04.19 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 1:04.24 | filens slut |  | `lejon-muller-3.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 1:04.59 | 1:06.33 |  | `savannmatta-1.m4a` | 53,60 | −18,42 | 0,30 | 0,30 |
| 1:04.84 | filens slut | Malin | `malin-12.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:06.03 | 1:07.23 |  | `savannmatta-1.m4a` | 55,04 | −13,15 | 0,30 | 0,30 |
| 1:06.93 | 1:09.56 |  | `savannmatta-1.m4a` | 55,94 | −18,42 | 0,30 | 0,30 |
| 1:06.98 | filens slut |  | `lejon-gasp-1.m4a` | 0,00 | −16,48 | 0,00 | 0,00 |
| 1:07.18 | filens slut | Malin | `malin-13.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:09.26 | 1:11.96 |  | `savannmatta-1.m4a` | 58,27 | −13,15 | 0,30 | 0,30 |
| 1:10.46 | filens slut |  | `nalle-gasp-3.m4a` | 0,00 | −14,89 | 0,00 | 0,00 |
| 1:11.66 | 1:14.27 |  | `savannmatta-1.m4a` | 60,67 | −18,42 | 0,30 | 0,30 |
| 1:11.91 | filens slut | Malin | `malin-14.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:13.97 | 1:15.67 |  | `savannmatta-1.m4a` | 62,98 | −13,15 | 0,30 | 0,30 |
| 1:15.37 | 1:17.11 |  | `savannmatta-1.m4a` | 64,38 | −18,42 | 0,30 | 0,30 |
| 1:15.42 | filens slut |  | `prassel-gras-1.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 1:15.62 | filens slut | Malin | `malin-15.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:16.81 | 1:18.11 |  | `savannmatta-1.m4a` | 65,82 | −13,15 | 0,30 | 0,30 |
| 1:16.91 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 1:17.36 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:17.46 | 1:23.73 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 1:17.46 | 1:23.73 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 1:17.81 | 1:19.20 |  | `savannmatta-1.m4a` | 66,82 | −18,42 | 0,30 | 0,30 |
| 1:18.06 | filens slut | Malin | `malin-16.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:18.90 | 1:23.73 |  | `savannmatta-1.m4a` | 67,91 | −13,15 | 0,30 | 0,60 |
| 1:21.36 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Stopp 3, zebran, 1:23.73–1:54.33

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 1:23.73 | 1:28.73 | B | `buss-brum.m4a` | 10,29 | −7,96 | 0,00 | 2,00 |
| 1:23.73 | 1:28.73 | B | `buss-skrammel.m4a` | 16,29 | −6,02 | 0,00 | 2,00 |
| 1:23.73 | 1:25.68 |  | `savannmatta-1.m4a` | 72,76 | −13,15 | 0,01 | 0,30 |
| 1:25.38 | 1:28.53 |  | `savannmatta-1.m4a` | 74,41 | −18,42 | 0,30 | 0,30 |
| 1:25.63 | filens slut | Malin | `malin-28.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:26.63 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:26.73 | 1:49.35 | B | `buss-brum.m4a` | 13,29 | −16,48 | 2,00 | 1,50 |
| 1:28.23 | 1:29.13 |  | `savannmatta-1.m4a` | 77,26 | −13,15 | 0,30 | 0,30 |
| 1:28.83 | 1:31.88 |  | `savannmatta-1.m4a` | 77,86 | −18,42 | 0,30 | 0,30 |
| 1:29.08 | filens slut | Malin | `malin-29.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:31.58 | 1:35.38 |  | `savannmatta-1.m4a` | 80,61 | −13,15 | 0,30 | 0,30 |
| 1:31.93 | filens slut |  | `prassel-buske-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:34.63 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 1:34.68 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 1:34.73 | filens slut |  | `gnagg-gullig-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 1:35.08 | 1:36.82 |  | `savannmatta-1.m4a` | 84,11 | −18,42 | 0,30 | 0,30 |
| 1:35.33 | filens slut | Malin | `malin-30.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:36.52 | 1:37.72 |  | `savannmatta-1.m4a` | 85,55 | −13,15 | 0,30 | 0,30 |
| 1:37.07 | 1:45.48 |  | `trav-3.m4a` | 0,00 | −9,12 | 0,40 | 0,60 |
| 1:37.42 | 1:39.67 |  | `savannmatta-1.m4a` | 86,45 | −18,42 | 0,30 | 0,30 |
| 1:37.67 | filens slut | Malin | `malin-31.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:39.37 | 1:42.07 |  | `savannmatta-1.m4a` | 88,40 | −13,15 | 0,30 | 0,30 |
| 1:40.81 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:41.58 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:41.77 | 1:44.03 |  | `savannmatta-1.m4a` | 90,80 | −18,42 | 0,30 | 0,30 |
| 1:42.02 | filens slut | Malin | `malin-32.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:42.35 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:43.12 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:43.73 | 1:46.13 |  | `savannmatta-1.m4a` | 92,76 | −13,15 | 0,30 | 0,30 |
| 1:45.58 | filens slut |  | `gnagg-gullig-8.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 1:45.83 | 1:47.50 |  | `savannmatta-1.m4a` | 94,86 | −18,42 | 0,30 | 0,30 |
| 1:46.08 | filens slut | Malin | `malin-33.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:47.20 | 1:48.50 |  | `savannmatta-1.m4a` | 96,23 | −13,15 | 0,30 | 0,30 |
| 1:47.30 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 1:47.75 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:47.85 | 1:54.33 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 1:47.85 | 1:54.33 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 1:48.20 | 1:49.79 |  | `savannmatta-1.m4a` | 97,23 | −18,42 | 0,30 | 0,30 |
| 1:48.45 | filens slut | Malin | `malin-34.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:49.49 | 1:54.33 |  | `savannmatta-1.m4a` | 98,52 | −13,15 | 0,30 | 0,60 |
| 1:51.75 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Fikapausen, 1:54.33–3:07.13

Malins filer ligger i `assets/ljud/roster/bussen-till-savannen-fika/` (en egen tagning). Tiderna kommer ur `../fika/src/main.rs`.

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 1:57.23 | filens slut | Malin | `17a-bussen-tar-paus.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:59.53 | filens slut | Malin | `17b-vill-du-fika.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:02.43 | filens slut |  | `brum-gullig-2.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 2:04.46 | filens slut | Malin | `17c-ja-vad-kul.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:06.11 | filens slut |  | `prassel-tyg-1.m4a` | 0,00 | −6,00 | 0,00 | 0,00 |
| 2:08.21 | filens slut | Malin | `17-kritan-ritar.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:08.31 | 2:10.51 |  | `krita-ritar-1.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:10.11 | 2:12.31 |  | `krita-ritar-2.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:12.71 | filens slut | Malin | `18-vad-blir-det.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:17.47 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 2:18.67 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:18.72 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 2:18.92 | filens slut | Malin | `19-en-sol.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:20.85 | filens slut | Malin | `20-solen-ar-varm.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:25.27 | 2:27.47 |  | `krita-ritar-2.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:27.07 | 2:29.27 |  | `krita-ritar-3.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:29.67 | filens slut | Malin | `21-vad-blir-det-nu.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:33.64 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 2:34.84 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:35.09 | filens slut | Malin | `22-ett-trad.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:36.42 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 2:37.02 | filens slut | Malin | `23-platt-topp.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:40.43 | 2:42.63 |  | `krita-ritar-3.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:42.23 | 2:44.43 |  | `krita-ritar-1.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:44.83 | filens slut | Malin | `24-och-vad-blir-det-nu.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:49.02 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 2:50.22 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:50.27 | filens slut |  | `blubb-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 2:50.47 | filens slut | Malin | `25-vatten.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:51.76 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 2:53.76 | filens slut |  | `slurp-3.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 2:53.96 | filens slut | Malin | `26-har-dricker-djuren.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:55.06 | filens slut |  | `blubb-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:56.59 | filens slut |  | `slurp-5.m4a` | 0,00 | −14,00 | 0,00 | 0,10 |
| 2:57.39 | filens slut | Malin | `26b-nallen-dricker-varm-mjolk.m4a` | 0,00 | 2,00 | 0,00 | 0,00 |
| 3:00.96 | filens slut | Malin | `27a-tack-kritan.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:02.36 | filens slut |  | `prassel-tyg-1.m4a` | 0,00 | −6,00 | 0,00 | 0,00 |
| 3:04.06 | filens slut | Malin | `27-nu-aker-vi-4.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:05.04 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |

## Stopp 4, elefanten, 3:07.13–3:40.40

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 3:07.13 | 3:12.13 | B | `buss-brum.m4a` | 10,49 | −7,96 | 0,00 | 2,00 |
| 3:07.13 | 3:12.13 | B | `buss-skrammel.m4a` | 16,49 | −6,02 | 0,00 | 2,00 |
| 3:07.13 | 3:09.08 |  | `savannmatta-1.m4a` | 103,37 | −13,15 | 0,01 | 0,30 |
| 3:07.73 | filens slut |  | `elefant-trut-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 3:08.78 | 3:09.94 |  | `savannmatta-1.m4a` | 105,02 | −18,42 | 0,30 | 0,30 |
| 3:09.03 | filens slut | Malin | `malin-35.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:09.64 | 3:12.53 |  | `savannmatta-1.m4a` | 105,88 | −13,15 | 0,30 | 0,30 |
| 3:10.03 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:10.13 | 3:35.45 | B | `buss-brum.m4a` | 13,49 | −16,48 | 2,00 | 1,50 |
| 3:10.23 | filens slut |  | `elefant-trut-1.m4a` | 0,00 | −9,90 | 0,00 | 0,00 |
| 3:12.23 | 3:13.68 |  | `savannmatta-1.m4a` | 108,47 | −18,42 | 0,30 | 0,30 |
| 3:12.48 | filens slut | Malin | `malin-36.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:13.38 | 3:17.18 |  | `savannmatta-1.m4a` | 109,62 | −13,15 | 0,30 | 0,30 |
| 3:13.73 | filens slut |  | `steg-stor-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 3:16.43 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 3:16.48 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 3:16.53 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 3:16.88 | 3:18.68 |  | `savannmatta-1.m4a` | 113,12 | −18,42 | 0,30 | 0,30 |
| 3:17.13 | filens slut | Malin | `malin-37.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:18.38 | 3:23.18 |  | `savannmatta-1.m4a` | 114,62 | −13,15 | 0,30 | 0,30 |
| 3:19.58 | filens slut |  | `slurp-5.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:21.23 | 3:22.23 |  | `slang-spruta-2.m4a` | 0,00 | −7,96 | 0,08 | 0,35 |
| 3:21.58 | filens slut |  | `plask-stor-4.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:21.78 | filens slut |  | `nalle-oj-1.m4a` | 0,00 | −13,98 | 0,00 | 0,00 |
| 3:22.88 | 3:26.32 |  | `savannmatta-1.m4a` | 119,12 | −18,42 | 0,30 | 0,30 |
| 3:23.13 | filens slut | Malin | `malin-38.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:26.02 | 3:28.12 |  | `savannmatta-1.m4a` | 122,26 | −13,15 | 0,30 | 0,30 |
| 3:26.22 | filens slut |  | `nalle-fniss-3.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 3:27.82 | 3:30.73 |  | `savannmatta-1.m4a` | 124,06 | −18,42 | 0,30 | 0,30 |
| 3:28.07 | filens slut | Malin | `malin-39.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:30.43 | 3:32.13 |  | `savannmatta-1.m4a` | 126,67 | −13,15 | 0,30 | 0,30 |
| 3:31.03 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:31.83 | 3:33.60 |  | `savannmatta-1.m4a` | 128,07 | −18,42 | 0,30 | 0,30 |
| 3:32.08 | filens slut | Malin | `malin-40.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:33.30 | 3:34.60 |  | `savannmatta-1.m4a` | 129,54 | −13,15 | 0,30 | 0,30 |
| 3:33.40 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 3:33.85 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:33.95 | 3:40.40 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 3:33.95 | 3:40.40 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 3:34.30 | 3:35.85 |  | `savannmatta-1.m4a` | 130,54 | −18,42 | 0,30 | 0,30 |
| 3:34.55 | filens slut | Malin | `malin-41.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:35.55 | 3:40.40 |  | `savannmatta-1.m4a` | 131,79 | −13,15 | 0,30 | 0,60 |
| 3:37.85 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Slutet, 3:40.40–4:21.67

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 3:40.40 | 3:58.95 | B | `buss-brum.m4a` | 4,00 | −7,96 | 0,10 | 2,50 |
| 3:40.40 | 3:58.95 | B | `buss-skrammel.m4a` | 2,00 | −7,96 | 0,10 | 2,50 |
| 3:40.40 | 3:41.05 |  | `savannmatta-1.m4a` | 16,64 | −13,15 | 0,10 | 0,30 |
| 3:40.75 | 3:43.34 |  | `savannmatta-1.m4a` | 16,99 | −18,42 | 0,30 | 0,30 |
| 3:41.00 | filens slut | Malin | `malin-42.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:43.04 | 3:43.95 |  | `savannmatta-1.m4a` | 19,28 | −13,15 | 0,30 | 0,30 |
| 3:43.65 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:43.65 | 3:45.19 |  | `savannmatta-1.m4a` | 19,89 | −18,42 | 0,30 | 0,30 |
| 3:43.90 | filens slut | Malin | `malin-43.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:44.84 | filens slut |  | `giraff-hum-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 3:44.89 | 3:46.10 |  | `savannmatta-1.m4a` | 21,13 | −13,15 | 0,30 | 0,30 |
| 3:45.80 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:45.80 | 3:47.43 |  | `savannmatta-1.m4a` | 22,04 | −18,42 | 0,30 | 0,30 |
| 3:46.05 | filens slut | Malin | `malin-44.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:47.08 | filens slut |  | `lejon-muller-3.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 3:47.13 | 3:48.25 |  | `savannmatta-1.m4a` | 23,37 | −13,15 | 0,30 | 0,30 |
| 3:47.95 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:47.95 | 3:49.50 |  | `savannmatta-1.m4a` | 24,19 | −18,42 | 0,30 | 0,30 |
| 3:48.20 | filens slut | Malin | `malin-45.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:49.15 | filens slut |  | `gnagg-gullig-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:49.20 | 3:50.40 |  | `savannmatta-1.m4a` | 25,44 | −13,15 | 0,30 | 0,30 |
| 3:50.10 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:50.10 | 3:51.72 |  | `savannmatta-1.m4a` | 26,34 | −18,42 | 0,30 | 0,30 |
| 3:50.35 | filens slut | Malin | `malin-46.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:51.37 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:51.42 | 3:52.55 |  | `savannmatta-1.m4a` | 27,66 | −13,15 | 0,30 | 0,30 |
| 3:52.25 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:52.25 | 3:53.75 |  | `savannmatta-1.m4a` | 28,49 | −18,42 | 0,30 | 0,30 |
| 3:52.30 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 3:52.50 | filens slut | Malin | `malin-47.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:53.45 | 3:56.00 |  | `savannmatta-1.m4a` | 29,69 | −13,15 | 0,30 | 0,30 |
| 3:55.70 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:55.70 | 3:57.24 |  | `savannmatta-1.m4a` | 31,94 | −18,42 | 0,30 | 0,30 |
| 3:55.75 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:55.95 | filens slut | Malin | `malin-48.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:56.45 | 3:59.75 | B | `buss-brum.m4a` | 20,05 | −16,48 | 2,50 | 0,60 |
| 3:56.85 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:56.94 | 3:58.15 |  | `savannmatta-1.m4a` | 33,18 | −13,15 | 0,30 | 0,30 |
| 3:57.85 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:57.85 | 3:59.40 |  | `savannmatta-1.m4a` | 34,09 | −18,42 | 0,30 | 0,30 |
| 3:57.90 | filens slut |  | `blubb-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 3:58.10 | filens slut | Malin | `malin-49.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:59.00 | filens slut | B | `buss-dorr-pschhh-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:59.10 | 3:59.80 |  | `savannmatta-1.m4a` | 35,34 | −13,15 | 0,30 | 0,30 |
| 3:59.50 | 4:02.91 |  | `savannmatta-1.m4a` | 35,74 | −18,42 | 0,30 | 0,30 |
| 3:59.75 | filens slut | Malin | `malin-50.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:02.61 | 4:03.31 |  | `savannmatta-1.m4a` | 38,85 | −13,15 | 0,30 | 0,30 |
| 4:03.01 | 4:04.63 |  | `savannmatta-1.m4a` | 39,25 | −18,42 | 0,30 | 0,30 |
| 4:03.26 | filens slut | Malin | `malin-51.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:04.33 | 4:06.33 |  | `savannmatta-1.m4a` | 40,57 | −13,15 | 0,30 | 0,30 |
| 4:04.58 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 4:06.03 | 4:08.52 |  | `savannmatta-1.m4a` | 42,27 | −18,42 | 0,30 | 0,30 |
| 4:06.28 | filens slut | Malin | `malin-52.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:08.22 | 4:10.32 |  | `savannmatta-1.m4a` | 44,46 | −13,15 | 0,30 | 0,30 |
| 4:08.37 | filens slut |  | `brum-gullig-4.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 4:10.02 | 4:11.85 |  | `savannmatta-1.m4a` | 46,26 | −18,42 | 0,30 | 0,30 |
| 4:10.27 | filens slut | Malin | `malin-53.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:11.55 | 4:12.95 |  | `savannmatta-1.m4a` | 47,79 | −13,15 | 0,30 | 0,30 |
| 4:12.65 | 4:14.45 |  | `savannmatta-1.m4a` | 48,89 | −18,42 | 0,30 | 0,30 |
| 4:12.90 | filens slut | Malin | `malin-54.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:14.15 | 4:16.60 |  | `savannmatta-1.m4a` | 50,39 | −13,15 | 0,30 | 0,30 |
| 4:14.45 | filens slut |  | `gnagg-gullig-8.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 4:14.65 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 4:16.30 | 4:18.79 |  | `savannmatta-1.m4a` | 52,54 | −18,42 | 0,30 | 0,30 |
| 4:16.55 | filens slut | Malin | `malin-55.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:18.49 | 4:21.67 |  | `savannmatta-1.m4a` | 54,73 | −13,15 | 0,30 | 0,60 |
| 4:18.59 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
