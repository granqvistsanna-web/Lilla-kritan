# Ljudlista, 104 Bussen till savannen

Alla ljudspår i avsnittet på filmens klocka (min:s), ur scenernas egen kod (`gor-lista.py` skrev den första listan; kör den inte igen, då försvinner fikapausen). Sedan 22/12 är formleken bytt mot fikapausen, så allt från zebran ligger 20,93 s senare än i `avsnitt-104.mp4`. dB är nivån före mastringen, offset är var i filen spåret börjar.

**B** = bussljud som det nya bussljudet ska ersätta. Tutet (T) och allt annat ligger kvar. Filerna ligger i `media/` i respektive scen (`../intro`, `../utsidan`, `../stopp`).

## När bussen kör och står

| från | till | längd | bussen |
|---|---|---|---|
| 0:01.46 | 0:07.46 | 6,00 s | kör över klotet (introt) |
| 0:10.00 | 0:11.80 | 1,80 s | rullar in och bromsar, sett utifrån |
| 0:11.80 | 0:21.90 | 10,10 s | står still (motorn på tomgång) |
| 0:21.90 | 0:23.60 | 1,70 s | tutar och kör i väg (full fart 1,5 s senare) |
| 0:23.60 | 0:26.60 | 3,00 s | kör |
| 0:26.60 | 0:28.60 | 2,00 s | bromsar, står still vid slutet |
| 0:28.60 | 0:30.97 | 2,37 s | står |
| 0:30.97 | 0:32.97 | 2,00 s | kryper ca 40 px (djuret kliver fram) |
| 0:32.97 | 0:46.52 | 13,55 s | står |
| 0:46.52 | 0:48.02 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 0:48.02 | 0:52.80 | 4,78 s | kör |
| 0:52.80 | 0:55.80 | 3,00 s | kör |
| 0:55.80 | 0:57.80 | 2,00 s | bromsar, står still vid slutet |
| 0:57.80 | 1:00.34 | 2,54 s | står |
| 1:00.34 | 1:02.74 | 2,40 s | kryper ca 40 px (djuret kliver fram) |
| 1:02.74 | 1:16.46 | 13,72 s | står |
| 1:16.46 | 1:17.96 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 1:17.96 | 1:22.73 | 4,77 s | kör |
| 1:22.73 | 1:23.13 | 0,40 s | kör |
| 1:23.13 | 1:25.13 | 2,00 s | bromsar, står still vid slutet |
| 1:25.13 | 2:32.75 | 67,62 s | står, motorn nästan tyst (fikapausen) |
| 2:32.75 | 2:34.25 | 1,50 s | kör i väg, full fart vid slutet |
| 2:34.25 | 2:34.77 | 0,51 s | kör |
| 2:34.76 | 2:37.76 | 3,00 s | kör |
| 2:37.76 | 2:39.76 | 2,00 s | bromsar, står still vid slutet |
| 2:39.76 | 2:42.86 | 3,10 s | står |
| 2:42.86 | 2:45.06 | 2,20 s | kryper ca 40 px (djuret kliver fram) |
| 2:45.06 | 2:48.00 | 2,94 s | står |
| 2:48.00 | 2:56.31 | 8,31 s | rullar sakta (fart 0,4), zebran travar bredvid; upp på 0,8 s, ner på 0,8 s |
| 2:56.31 | 2:58.88 | 2,57 s | står |
| 2:58.88 | 3:00.38 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 3:00.38 | 3:05.36 | 4,98 s | kör |
| 3:05.36 | 3:08.36 | 3,00 s | kör |
| 3:08.36 | 3:10.36 | 2,00 s | bromsar, står still vid slutet |
| 3:10.36 | 3:11.86 | 1,50 s | står |
| 3:11.86 | 3:14.26 | 2,40 s | kryper ca 40 px (djuret kliver fram) |
| 3:14.26 | 3:32.18 | 17,92 s | står |
| 3:32.18 | 3:33.68 | 1,50 s | tutar och kör i väg, full fart vid slutet |
| 3:33.68 | 3:38.63 | 4,95 s | kör |
| 3:38.63 | 3:54.68 | 16,05 s | kör, sett utifrån |
| 3:54.68 | 3:57.18 | 2,50 s | bromsar, står still vid slutet |
| 3:57.18 | 3:57.98 | 0,80 s | står, motorn stängs av (dörrens pschhh i början) |
| 3:57.98 | 4:19.90 | 21,92 s | står, motorn av |

Inifrån bussen: 0:19,8–0:23,6, alla fyra stoppen och fikapausen (1:22,73–2:34,77, rullgardinen nere 1:36–2:30). Utifrån: introt, 0:10–0:19,8 och slutet.

## Ljud som läggs på när delarna fogas ihop

- **0:09,1–0:11,2**: kritövergången (`skrrrrt-kort-1` till `-4` och `swoosh-1`, −10 dB, `verktyg/kritovergang/skarv.sh`). Före skarven tonas ljudet ut 0,5 s, efter den in 0,1 s.
- **4:16.93**: jingeln `resa-jingel-f.m4a`, −9 dB, in 0,2 s, fram till slutet (toningen ut de sista 0,5 s).
- **4:19.90–4:26.60**: prenumerera-kortet med sitt eget ljud (`produktion/youtube/prenumerera/prenumerera.mp4`).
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

## Vägen in, 0:10.00–0:23.60

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:10.00 | 0:11.80 | B | `buss-brum.m4a` | 0,00 | −7,96 | 0,20 | 0,80 |
| 0:10.00 | 0:11.90 | B | `hjul-rull.m4a` | 0,00 | −13,15 | 0,10 | 0,70 |
| 0:10.00 | filens slut | B | `leksak-broms.m4a` | 0,30 | 0,00 | 0,15 | 0,00 |
| 0:10.00 | 0:12.25 |  | `savannmatta-1.m4a` | 0,00 | −13,15 | 0,40 | 0,30 |
| 0:11.00 | 0:23.40 | B | `buss-brum.m4a` | 1,00 | −16,48 | 0,80 | 1,50 |
| 0:11.90 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:11.95 | 0:14.97 |  | `savannmatta-1.m4a` | 1,95 | −18,42 | 0,30 | 0,30 |
| 0:12.20 | filens slut | Malin | `malin-01.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:14.67 | 0:15.95 |  | `savannmatta-1.m4a` | 4,67 | −13,15 | 0,30 | 0,30 |
| 0:14.95 | filens slut |  | `swoosh-1.m4a` | 0,00 | −13,98 | 0,20 | 0,00 |
| 0:15.65 | 0:19.07 |  | `savannmatta-1.m4a` | 5,65 | −18,42 | 0,30 | 0,30 |
| 0:15.90 | filens slut | Malin | `malin-02.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:18.45 | filens slut |  | `brum-hej-1.m4a` | 0,00 | 0,00 | 0,00 | 0,40 |
| 0:18.77 | 0:20.15 |  | `savannmatta-1.m4a` | 8,77 | −13,15 | 0,30 | 0,30 |
| 0:19.85 | 0:21.82 |  | `savannmatta-1.m4a` | 9,85 | −18,42 | 0,30 | 0,30 |
| 0:20.10 | filens slut | Malin | `malin-03.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:21.52 | 0:22.25 |  | `savannmatta-1.m4a` | 11,52 | −13,15 | 0,30 | 0,30 |
| 0:21.90 | 0:23.60 | B | `buss-brum.m4a` | 11,90 | −7,96 | 1,50 | 0,30 |
| 0:21.90 | 0:23.60 | B | `buss-skrammel.m4a` | 0,00 | −6,02 | 1,50 | 0,30 |
| 0:21.90 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:21.95 | 0:23.54 |  | `savannmatta-1.m4a` | 11,95 | −18,42 | 0,30 | 0,30 |
| 0:22.20 | filens slut | Malin | `malin-04.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:23.24 | 0:23.60 |  | `savannmatta-1.m4a` | 13,24 | −13,15 | 0,30 | 0,60 |

## Stopp 1, giraffen, 0:23.60–0:52.80

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:23.60 | 0:28.60 | B | `buss-brum.m4a` | 13,60 | −7,96 | 0,00 | 2,00 |
| 0:23.60 | 0:28.60 | B | `buss-skrammel.m4a` | 1,70 | −6,02 | 0,00 | 2,00 |
| 0:23.60 | 0:29.00 |  | `savannmatta-1.m4a` | 13,60 | −13,15 | 0,01 | 0,30 |
| 0:26.50 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:26.60 | 0:48.02 | B | `buss-brum.m4a` | 16,60 | −16,48 | 2,00 | 1,50 |
| 0:28.70 | 0:31.02 |  | `savannmatta-1.m4a` | 18,70 | −18,42 | 0,30 | 0,30 |
| 0:28.95 | filens slut | Malin | `malin-05.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:30.72 | 0:34.52 |  | `savannmatta-1.m4a` | 20,72 | −13,15 | 0,30 | 0,30 |
| 0:31.07 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 0:33.77 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 0:33.82 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 0:33.87 | filens slut |  | `giraff-hum-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 0:34.22 | 0:35.85 |  | `savannmatta-1.m4a` | 24,22 | −18,42 | 0,30 | 0,30 |
| 0:34.47 | filens slut | Malin | `malin-06.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:35.55 | 0:36.75 |  | `savannmatta-1.m4a` | 25,55 | −13,15 | 0,30 | 0,30 |
| 0:36.45 | 0:38.59 |  | `savannmatta-1.m4a` | 26,45 | −18,42 | 0,30 | 0,30 |
| 0:36.50 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 0:36.70 | filens slut | Malin | `malin-07.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:38.29 | 0:40.99 |  | `savannmatta-1.m4a` | 28,29 | −13,15 | 0,30 | 0,30 |
| 0:39.99 | filens slut |  | `brum-gullig-3.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 0:40.69 | 0:43.32 |  | `savannmatta-1.m4a` | 30,69 | −18,42 | 0,30 | 0,30 |
| 0:40.94 | filens slut | Malin | `malin-08.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:43.02 | 0:44.72 |  | `savannmatta-1.m4a` | 33,02 | −13,15 | 0,30 | 0,30 |
| 0:44.42 | 0:46.17 |  | `savannmatta-1.m4a` | 34,42 | −18,42 | 0,30 | 0,30 |
| 0:44.67 | filens slut | Malin | `malin-09.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:45.87 | 0:47.17 |  | `savannmatta-1.m4a` | 35,87 | −13,15 | 0,30 | 0,30 |
| 0:45.97 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 0:46.42 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 0:46.52 | 0:52.80 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 0:46.52 | 0:52.80 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 0:46.87 | 0:48.26 |  | `savannmatta-1.m4a` | 36,87 | −18,42 | 0,30 | 0,30 |
| 0:47.12 | filens slut | Malin | `malin-10.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:47.96 | 0:52.80 |  | `savannmatta-1.m4a` | 37,96 | −13,15 | 0,30 | 0,60 |
| 0:50.42 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Stopp 2, lejonet, 0:52.80–1:22.73

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 0:52.80 | 0:57.80 | B | `buss-brum.m4a` | 10,29 | −7,96 | 0,00 | 2,00 |
| 0:52.80 | 0:57.80 | B | `buss-skrammel.m4a` | 16,29 | −6,02 | 0,00 | 2,00 |
| 0:52.80 | 0:58.20 |  | `savannmatta-1.m4a` | 42,81 | −13,15 | 0,01 | 0,30 |
| 0:55.70 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 0:55.80 | 1:17.96 | B | `buss-brum.m4a` | 13,29 | −16,48 | 2,00 | 1,50 |
| 0:57.90 | 1:00.39 |  | `savannmatta-1.m4a` | 47,91 | −18,42 | 0,30 | 0,30 |
| 0:58.15 | filens slut | Malin | `malin-11.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:00.09 | 1:03.89 |  | `savannmatta-1.m4a` | 50,10 | −13,15 | 0,30 | 0,30 |
| 1:00.44 | filens slut |  | `prassel-gras-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:03.14 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 1:03.19 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 1:03.24 | filens slut |  | `lejon-muller-3.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 1:03.59 | 1:05.33 |  | `savannmatta-1.m4a` | 53,60 | −18,42 | 0,30 | 0,30 |
| 1:03.84 | filens slut | Malin | `malin-12.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:05.03 | 1:06.23 |  | `savannmatta-1.m4a` | 55,04 | −13,15 | 0,30 | 0,30 |
| 1:05.93 | 1:08.56 |  | `savannmatta-1.m4a` | 55,94 | −18,42 | 0,30 | 0,30 |
| 1:05.98 | filens slut |  | `lejon-gasp-1.m4a` | 0,00 | −16,48 | 0,00 | 0,00 |
| 1:06.18 | filens slut | Malin | `malin-13.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:08.26 | 1:10.96 |  | `savannmatta-1.m4a` | 58,27 | −13,15 | 0,30 | 0,30 |
| 1:09.46 | filens slut |  | `nalle-gasp-3.m4a` | 0,00 | −14,89 | 0,00 | 0,00 |
| 1:10.66 | 1:13.27 |  | `savannmatta-1.m4a` | 60,67 | −18,42 | 0,30 | 0,30 |
| 1:10.91 | filens slut | Malin | `malin-14.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:12.97 | 1:14.67 |  | `savannmatta-1.m4a` | 62,98 | −13,15 | 0,30 | 0,30 |
| 1:14.37 | 1:16.11 |  | `savannmatta-1.m4a` | 64,38 | −18,42 | 0,30 | 0,30 |
| 1:14.42 | filens slut |  | `prassel-gras-1.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 1:14.62 | filens slut | Malin | `malin-15.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:15.81 | 1:17.11 |  | `savannmatta-1.m4a` | 65,82 | −13,15 | 0,30 | 0,30 |
| 1:15.91 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 1:16.36 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 1:16.46 | 1:22.73 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 1:16.46 | 1:22.73 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 1:16.81 | 1:18.20 |  | `savannmatta-1.m4a` | 66,82 | −18,42 | 0,30 | 0,30 |
| 1:17.06 | filens slut | Malin | `malin-16.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:17.90 | 1:22.73 |  | `savannmatta-1.m4a` | 67,91 | −13,15 | 0,30 | 0,60 |
| 1:20.36 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Fikapausen, 1:22.73–2:34.77

Malins filer ligger i `assets/ljud/roster/bussen-till-savannen-fika/` (en egen tagning). Tiderna kommer ur `../fika/src/main.rs`.

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 1:25.63 | filens slut | Malin | `17a-bussen-tar-paus.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:27.93 | filens slut | Malin | `17b-vill-du-fika.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:30.83 | filens slut |  | `brum-gullig-2.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 1:32.86 | filens slut | Malin | `17c-ja-vad-kul.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:34.51 | filens slut |  | `prassel-tyg-1.m4a` | 0,00 | −6,00 | 0,00 | 0,00 |
| 1:36.61 | filens slut | Malin | `17-kritan-ritar.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:36.71 | 1:38.91 |  | `krita-ritar-1.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 1:38.51 | 1:40.71 |  | `krita-ritar-2.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 1:41.11 | filens slut | Malin | `18-vad-blir-det.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:45.87 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 1:47.07 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 1:47.12 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 1:47.32 | filens slut | Malin | `19-en-sol.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:49.25 | filens slut | Malin | `20-solen-ar-varm.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 1:53.67 | 1:55.87 |  | `krita-ritar-2.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 1:55.47 | 1:57.67 |  | `krita-ritar-3.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 1:58.07 | filens slut | Malin | `21-vad-blir-det-nu.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:02.04 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 2:03.24 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:03.49 | filens slut | Malin | `22-ett-trad.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:04.82 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 2:05.42 | filens slut | Malin | `23-platt-topp.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:08.83 | 2:11.03 |  | `krita-ritar-3.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:10.63 | 2:12.83 |  | `krita-ritar-1.m4a` | 0,00 | 1,58 | 0,30 | 0,40 |
| 2:13.23 | filens slut | Malin | `24-och-vad-blir-det-nu.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:17.42 | filens slut |  | `pling-1.m4a` | 0,00 | −0,92 | 0,00 | 0,00 |
| 2:18.62 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:18.67 | filens slut |  | `blubb-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 2:18.87 | filens slut | Malin | `25-vatten.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:20.16 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 2:22.16 | filens slut |  | `slurp-3.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 2:22.36 | filens slut | Malin | `26-har-dricker-djuren.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:23.46 | filens slut |  | `blubb-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:25.49 | filens slut | Malin | `26b-nallen-dricker-kakao.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:28.57 | filens slut | Malin | `27a-tack-kritan.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:29.97 | filens slut |  | `prassel-tyg-1.m4a` | 0,00 | −6,00 | 0,00 | 0,00 |
| 2:31.67 | filens slut | Malin | `27-nu-aker-vi-4.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:32.65 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |

## Stopp 3, zebran, 2:34.76–3:05.36

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 2:34.76 | 2:39.76 | B | `buss-brum.m4a` | 10,29 | −7,96 | 0,00 | 2,00 |
| 2:34.76 | 2:39.76 | B | `buss-skrammel.m4a` | 16,29 | −6,02 | 0,00 | 2,00 |
| 2:34.76 | 2:36.71 |  | `savannmatta-1.m4a` | 72,76 | −13,15 | 0,01 | 0,30 |
| 2:36.41 | 2:39.56 |  | `savannmatta-1.m4a` | 74,41 | −18,42 | 0,30 | 0,30 |
| 2:36.66 | filens slut | Malin | `malin-28.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:37.66 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:37.76 | 3:00.38 | B | `buss-brum.m4a` | 13,29 | −16,48 | 2,00 | 1,50 |
| 2:39.26 | 2:40.16 |  | `savannmatta-1.m4a` | 77,26 | −13,15 | 0,30 | 0,30 |
| 2:39.86 | 2:42.91 |  | `savannmatta-1.m4a` | 77,86 | −18,42 | 0,30 | 0,30 |
| 2:40.11 | filens slut | Malin | `malin-29.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:42.61 | 2:46.41 |  | `savannmatta-1.m4a` | 80,61 | −13,15 | 0,30 | 0,30 |
| 2:42.96 | filens slut |  | `prassel-buske-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:45.66 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 2:45.71 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 2:45.76 | filens slut |  | `gnagg-gullig-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 2:46.11 | 2:47.85 |  | `savannmatta-1.m4a` | 84,11 | −18,42 | 0,30 | 0,30 |
| 2:46.36 | filens slut | Malin | `malin-30.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:47.55 | 2:48.75 |  | `savannmatta-1.m4a` | 85,55 | −13,15 | 0,30 | 0,30 |
| 2:48.10 | 2:56.51 |  | `trav-3.m4a` | 0,00 | −9,12 | 0,40 | 0,60 |
| 2:48.45 | 2:50.70 |  | `savannmatta-1.m4a` | 86,45 | −18,42 | 0,30 | 0,30 |
| 2:48.70 | filens slut | Malin | `malin-31.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:50.40 | 2:53.10 |  | `savannmatta-1.m4a` | 88,40 | −13,15 | 0,30 | 0,30 |
| 2:51.84 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:52.61 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:52.80 | 2:55.06 |  | `savannmatta-1.m4a` | 90,80 | −18,42 | 0,30 | 0,30 |
| 2:53.05 | filens slut | Malin | `malin-32.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:53.38 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:54.15 | filens slut |  | `klapp-1.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:54.76 | 2:57.16 |  | `savannmatta-1.m4a` | 92,76 | −13,15 | 0,30 | 0,30 |
| 2:56.61 | filens slut |  | `gnagg-gullig-8.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 2:56.86 | 2:58.53 |  | `savannmatta-1.m4a` | 94,86 | −18,42 | 0,30 | 0,30 |
| 2:57.11 | filens slut | Malin | `malin-33.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 2:58.23 | 2:59.53 |  | `savannmatta-1.m4a` | 96,23 | −13,15 | 0,30 | 0,30 |
| 2:58.33 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 2:58.78 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 2:58.88 | 3:05.36 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 2:58.88 | 3:05.36 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 2:59.23 | 3:00.82 |  | `savannmatta-1.m4a` | 97,23 | −18,42 | 0,30 | 0,30 |
| 2:59.48 | filens slut | Malin | `malin-34.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:00.52 | 3:05.36 |  | `savannmatta-1.m4a` | 98,52 | −13,15 | 0,30 | 0,60 |
| 3:02.78 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Stopp 4, elefanten, 3:05.36–3:38.63

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 3:05.36 | 3:10.36 | B | `buss-brum.m4a` | 10,49 | −7,96 | 0,00 | 2,00 |
| 3:05.36 | 3:10.36 | B | `buss-skrammel.m4a` | 16,49 | −6,02 | 0,00 | 2,00 |
| 3:05.36 | 3:07.31 |  | `savannmatta-1.m4a` | 103,37 | −13,15 | 0,01 | 0,30 |
| 3:05.96 | filens slut |  | `elefant-trut-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 3:07.01 | 3:08.17 |  | `savannmatta-1.m4a` | 105,02 | −18,42 | 0,30 | 0,30 |
| 3:07.26 | filens slut | Malin | `malin-35.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:07.87 | 3:10.76 |  | `savannmatta-1.m4a` | 105,88 | −13,15 | 0,30 | 0,30 |
| 3:08.26 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:08.36 | 3:33.68 | B | `buss-brum.m4a` | 13,49 | −16,48 | 2,00 | 1,50 |
| 3:08.46 | filens slut |  | `elefant-trut-1.m4a` | 0,00 | −9,90 | 0,00 | 0,00 |
| 3:10.46 | 3:11.91 |  | `savannmatta-1.m4a` | 108,47 | −18,42 | 0,30 | 0,30 |
| 3:10.71 | filens slut | Malin | `malin-36.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:11.61 | 3:15.41 |  | `savannmatta-1.m4a` | 109,62 | −13,15 | 0,30 | 0,30 |
| 3:11.96 | filens slut |  | `steg-stor-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 3:14.66 | filens slut |  | `pop-2.m4a` | 0,00 | −3,10 | 0,00 | 0,00 |
| 3:14.71 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 3:14.76 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 3:15.11 | 3:16.91 |  | `savannmatta-1.m4a` | 113,12 | −18,42 | 0,30 | 0,30 |
| 3:15.36 | filens slut | Malin | `malin-37.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:16.61 | 3:21.41 |  | `savannmatta-1.m4a` | 114,62 | −13,15 | 0,30 | 0,30 |
| 3:17.81 | filens slut |  | `slurp-5.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:19.46 | 3:20.46 |  | `slang-spruta-2.m4a` | 0,00 | −7,96 | 0,08 | 0,35 |
| 3:19.81 | filens slut |  | `plask-stor-4.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:20.01 | filens slut |  | `nalle-oj-1.m4a` | 0,00 | −13,98 | 0,00 | 0,00 |
| 3:21.11 | 3:24.55 |  | `savannmatta-1.m4a` | 119,12 | −18,42 | 0,30 | 0,30 |
| 3:21.36 | filens slut | Malin | `malin-38.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:24.25 | 3:26.35 |  | `savannmatta-1.m4a` | 122,26 | −13,15 | 0,30 | 0,30 |
| 3:24.45 | filens slut |  | `nalle-fniss-3.m4a` | 0,00 | −9,12 | 0,00 | 0,00 |
| 3:26.05 | 3:28.96 |  | `savannmatta-1.m4a` | 124,06 | −18,42 | 0,30 | 0,30 |
| 3:26.30 | filens slut | Malin | `malin-39.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:28.66 | 3:30.36 |  | `savannmatta-1.m4a` | 126,67 | −13,15 | 0,30 | 0,30 |
| 3:29.26 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:30.06 | 3:31.83 |  | `savannmatta-1.m4a` | 128,07 | −18,42 | 0,30 | 0,30 |
| 3:30.31 | filens slut | Malin | `malin-40.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:31.53 | 3:32.83 |  | `savannmatta-1.m4a` | 129,54 | −13,15 | 0,30 | 0,30 |
| 3:31.63 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
| 3:32.08 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:32.18 | 3:38.63 | B | `buss-brum.m4a` | 4,00 | −7,96 | 1,50 | 0,60 |
| 3:32.18 | 3:38.63 | B | `buss-skrammel.m4a` | 10,00 | −6,02 | 1,50 | 0,60 |
| 3:32.53 | 3:34.08 |  | `savannmatta-1.m4a` | 130,54 | −18,42 | 0,30 | 0,30 |
| 3:32.78 | filens slut | Malin | `malin-41.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:33.78 | 3:38.63 |  | `savannmatta-1.m4a` | 131,79 | −13,15 | 0,30 | 0,60 |
| 3:36.08 | filens slut |  | `fagel-pip-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |

## Slutet, 3:38.63–4:19.90

| start | slut | | fil | offset | dB | in | ut |
|---|---|---|---|---|---|---|---|
| 3:38.63 | 3:57.18 | B | `buss-brum.m4a` | 4,00 | −7,96 | 0,10 | 2,50 |
| 3:38.63 | 3:57.18 | B | `buss-skrammel.m4a` | 2,00 | −7,96 | 0,10 | 2,50 |
| 3:38.63 | 3:39.28 |  | `savannmatta-1.m4a` | 16,64 | −13,15 | 0,10 | 0,30 |
| 3:38.98 | 3:41.57 |  | `savannmatta-1.m4a` | 16,99 | −18,42 | 0,30 | 0,30 |
| 3:39.23 | filens slut | Malin | `malin-42.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:41.27 | 3:42.18 |  | `savannmatta-1.m4a` | 19,28 | −13,15 | 0,30 | 0,30 |
| 3:41.88 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:41.88 | 3:43.42 |  | `savannmatta-1.m4a` | 19,89 | −18,42 | 0,30 | 0,30 |
| 3:42.13 | filens slut | Malin | `malin-43.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:43.07 | filens slut |  | `giraff-hum-1.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 3:43.12 | 3:44.33 |  | `savannmatta-1.m4a` | 21,13 | −13,15 | 0,30 | 0,30 |
| 3:44.03 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:44.03 | 3:45.66 |  | `savannmatta-1.m4a` | 22,04 | −18,42 | 0,30 | 0,30 |
| 3:44.28 | filens slut | Malin | `malin-44.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:45.31 | filens slut |  | `lejon-muller-3.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 3:45.36 | 3:46.48 |  | `savannmatta-1.m4a` | 23,37 | −13,15 | 0,30 | 0,30 |
| 3:46.18 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:46.18 | 3:47.73 |  | `savannmatta-1.m4a` | 24,19 | −18,42 | 0,30 | 0,30 |
| 3:46.43 | filens slut | Malin | `malin-45.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:47.38 | filens slut |  | `gnagg-gullig-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:47.43 | 3:48.63 |  | `savannmatta-1.m4a` | 25,44 | −13,15 | 0,30 | 0,30 |
| 3:48.33 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:48.33 | 3:49.95 |  | `savannmatta-1.m4a` | 26,34 | −18,42 | 0,30 | 0,30 |
| 3:48.58 | filens slut | Malin | `malin-46.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:49.60 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:49.65 | 3:50.78 |  | `savannmatta-1.m4a` | 27,66 | −13,15 | 0,30 | 0,30 |
| 3:50.48 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:50.48 | 3:51.98 |  | `savannmatta-1.m4a` | 28,49 | −18,42 | 0,30 | 0,30 |
| 3:50.53 | filens slut |  | `glimt-1.m4a` | 0,00 | −6,94 | 0,00 | 0,00 |
| 3:50.73 | filens slut | Malin | `malin-47.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:51.68 | 3:54.23 |  | `savannmatta-1.m4a` | 29,69 | −13,15 | 0,30 | 0,30 |
| 3:53.93 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:53.93 | 3:55.47 |  | `savannmatta-1.m4a` | 31,94 | −18,42 | 0,30 | 0,30 |
| 3:53.98 | filens slut |  | `prassel-lov-1.m4a` | 0,00 | −7,96 | 0,00 | 0,00 |
| 3:54.18 | filens slut | Malin | `malin-48.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:54.68 | 3:57.98 | B | `buss-brum.m4a` | 20,05 | −16,48 | 2,50 | 0,60 |
| 3:55.08 | filens slut | B | `leksak-broms.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:55.17 | 3:56.38 |  | `savannmatta-1.m4a` | 33,18 | −13,15 | 0,30 | 0,30 |
| 3:56.08 | filens slut |  | `pop-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 3:56.08 | 3:57.63 |  | `savannmatta-1.m4a` | 34,09 | −18,42 | 0,30 | 0,30 |
| 3:56.13 | filens slut |  | `blubb-1.m4a` | 0,00 | −1,94 | 0,00 | 0,00 |
| 3:56.33 | filens slut | Malin | `malin-49.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 3:57.23 | filens slut | B | `buss-dorr-pschhh-2.m4a` | 0,00 | −10,46 | 0,00 | 0,00 |
| 3:57.33 | 3:58.03 |  | `savannmatta-1.m4a` | 35,34 | −13,15 | 0,30 | 0,30 |
| 3:57.73 | 4:01.14 |  | `savannmatta-1.m4a` | 35,74 | −18,42 | 0,30 | 0,30 |
| 3:57.98 | filens slut | Malin | `malin-50.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:00.84 | 4:01.54 |  | `savannmatta-1.m4a` | 38,85 | −13,15 | 0,30 | 0,30 |
| 4:01.24 | 4:02.86 |  | `savannmatta-1.m4a` | 39,25 | −18,42 | 0,30 | 0,30 |
| 4:01.49 | filens slut | Malin | `malin-51.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:02.56 | 4:04.56 |  | `savannmatta-1.m4a` | 40,57 | −13,15 | 0,30 | 0,30 |
| 4:02.81 | filens slut | T | `leksakstut-2.m4a` | 0,00 | −6,02 | 0,00 | 0,00 |
| 4:04.26 | 4:06.75 |  | `savannmatta-1.m4a` | 42,27 | −18,42 | 0,30 | 0,30 |
| 4:04.51 | filens slut | Malin | `malin-52.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:06.45 | 4:08.55 |  | `savannmatta-1.m4a` | 44,46 | −13,15 | 0,30 | 0,30 |
| 4:06.60 | filens slut |  | `brum-gullig-4.m4a` | 0,00 | −11,70 | 0,00 | 0,00 |
| 4:08.25 | 4:10.08 |  | `savannmatta-1.m4a` | 46,26 | −18,42 | 0,30 | 0,30 |
| 4:08.50 | filens slut | Malin | `malin-53.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:09.78 | 4:11.18 |  | `savannmatta-1.m4a` | 47,79 | −13,15 | 0,30 | 0,30 |
| 4:10.88 | 4:12.68 |  | `savannmatta-1.m4a` | 48,89 | −18,42 | 0,30 | 0,30 |
| 4:11.13 | filens slut | Malin | `malin-54.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:12.38 | 4:14.83 |  | `savannmatta-1.m4a` | 50,39 | −13,15 | 0,30 | 0,30 |
| 4:12.68 | filens slut |  | `gnagg-gullig-8.m4a` | 0,00 | −15,92 | 0,00 | 0,00 |
| 4:12.88 | filens slut |  | `elefant-trut-2.m4a` | 0,00 | −13,15 | 0,00 | 0,00 |
| 4:14.53 | 4:17.02 |  | `savannmatta-1.m4a` | 52,54 | −18,42 | 0,30 | 0,30 |
| 4:14.78 | filens slut | Malin | `malin-55.m4a` | 0,00 | 0,00 | 0,00 | 0,00 |
| 4:16.72 | 4:19.90 |  | `savannmatta-1.m4a` | 54,73 | −13,15 | 0,30 | 0,60 |
| 4:16.82 | filens slut |  | `brum-gullig-8.m4a` | 0,00 | −12,40 | 0,00 | 0,00 |
