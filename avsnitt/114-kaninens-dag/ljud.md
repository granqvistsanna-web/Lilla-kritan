# 114 Kaninens dag – ljudkoll

**Mätt, inte avlyssnat.** Allt nedan kommer från `ffprobe` och `ffmpeg` (`volumedetect`, `silencedetect` −45 dB / 0,15 s), 2026-12-24. Hur ljuden *låter* kommer från `assets/ljud/effekter/README.md`. Ingen har lyssnat på valen.

**Nivåerna** är `vol` i samma skala som `LJUD` i `fframes/src/video.rs` (och 112): `kritan::ljud::las` lägger själv på 0,4. 109:s tal i `rader.json` är en annan skala (toppen jämnad till −6 dBFS, `vol × 10^((−6 − topp)/20)` ger vår skala), så kopiera dem inte rakt. Förkortningar: *riggprovet* = nivån i 114:s `video.rs`. Djurljud ett i taget.

`ljud::las` kan inte hoppa in i en fil. Tyst början klaras genom att lägga starten motsvarande tid tidigare.

## Ändrat 2026-12-30 kväll

Dagsarket, klockans hörn och klistermärkena är borta ur filmen, och deras ljud med dem (rader i tabellen nedan som nämner rad 13, 14, 20–21, 32–33, 38, 40, 48–53, 60–62, 66 och 69–71 gäller inte längre). Nytt, allt ur banken och inget avlyssnat:

| var | ljud | nivå |
|---|---|---|
| skutten mellan scenerna | `hopp-mjuk` 1–3, `landa-mjuk` 1–2 | 0,35 (0,6 i det stora hoppet), sedan `kanin-ny-fortjust-2` 0,6 |
| hatten (19h) | `hopp-mjuk-1`, `landa-mjuk-1`, `boing-1`, `plopp-1`, `kanin-ny-fniss-4`, `plopp-1` | 0,4–0,7 |
| tittut i skummet (75t) | `plopp-1`, `kanin-ny-fniss-2`, `plask-2`, `kanin-ny-fortjust-1` | 0,5–0,8 |
| **gäspningen före vällingen (90)** | `gaspning-2`, samma som på morgonen | 0,6 |
| ögat som kikar (47) | `kanin-gullig-2` | 0,35 |
| **rumston inne** (0:08–2:20 och 2:57–slutet) | `rumston-1`, brus utan klocka och utan musik, så att pauserna inte blir helt döda | 0,15 |

## Per användning

| ljud i manus | rader | fil att använda | nivå | längd s | anmärkning |
|---|---|---|---|---|---|
| `glimt` (titeln) | – | `assets/ljud/effekter/glimt/glimt-1.m4a` | 0,6 | 2,16 | 112:s nivå för glimt. Toppen är låg (−21,9), så den blir svag; 109 hade motsvarande ca 1,9 |
| `glimt` (tänderna) | 37 | `assets/ljud/effekter/glimt/glimt-2.m4a` | 0,6 | 2,20 | riggprovet |
| `glimt` (dagsarket) | 48 | `assets/ljud/effekter/glimt/glimt-2.m4a` | 0,5 | 2,20 | förslag |
| `snark-pip` lågt | 02 | `assets/ljud/effekter/snark-pip/snark-pip-1.m4a` | 0,4 | 4,00 | riggprovet (klippt till 1,6 s). Ljudet börjar vid 0,38: lägg start 0,38 s tidigare eller klipp bort det |
| `snark-pip` | 54 | `assets/ljud/effekter/snark-pip/snark-pip-1.m4a` | 0,45 | 4,00 | riggprovet. Samma 0,38 s tystnad först |
| `krita-ritar` | 04 | `assets/ljud/effekter/krita-ritar/krita-ritar-1.m4a` | 0,5 | 4,00 | förslag (ingen förlaga). Klipp till ritandets längd, tona ut |
| `krita-ritar` | 26 | `assets/ljud/effekter/krita-ritar/krita-ritar-2.m4a` | 0,5 | 4,00 | förslag |
| `pop` | 05, 10, 16, 24, 27, 35, 44, 48 | `assets/ljud/effekter/pop/pop-1.m4a` | 0,5 | 0,49 | riggprovet. På dagsarket (49–53) 0,3 när märket slås upp på ordet, och klockans ding 0,3 när siffran tänds (sedan 25/12 kl. 13) |
| pop (rad 40, plattorna; står inte i manus ljudkolumn) | 40 | `assets/ljud/effekter/pop/pop-1.m4a` | 0,25 | 0,49 | riggprovet |
| `tick` | 06, 07, 13, 20, 32, 38 | `assets/ljud/effekter/tick/tick-1.m4a` | 0,3 | 0,09 | valt. Ett per siffra, aldrig högre |
| `tick` (vicket) | 45 | `assets/ljud/effekter/tick/tick-1.m4a` | 0,25 | 0,09 | förslag |
| ding | 08, 14, 21, 33 | `assets/ljud/effekter/ding/ding-4.m4a` | 0,4 | 0,59 | valt, riggprovets nivå |
| `gaspning` | 10 | `assets/ljud/effekter/gaspning/gaspning-2.m4a` | 0,6 | 1,67 | ersätter trasiga `gaspning-1`; riggprovet |
| `gaspning-2` | 41 | `assets/ljud/effekter/gaspning/gaspning-2.m4a` | 0,6 | 1,67 | samma fil |
| `gaspning` lågt | 49 | `assets/ljud/effekter/gaspning/gaspning-2.m4a` | 0,3 | 1,67 | ersätter `gaspning-1` |
| `kanin-gullig-2` | 10, 29 | `assets/ljud/effekter/kanin-gullig/kanin-gullig-2.m4a` | 0,6 | 1,08 | riggprovet. Tyst de sista 0,2 s, ofarligt. Rad 10: efter gäspningen och poppet |
| `kanin-gullig-3b` | 11, 42 | `assets/ljud/effekter/kanin-gullig/kanin-gullig-3b.m4a` | 0,6 | 1,08 | riggprovet |
| `hopp-mjuk` | 12 (även hoppet i 24 och 44 i riggen) | `assets/ljud/effekter/hopp-mjuk/hopp-mjuk-1.m4a` | 0,6 | 0,10 | riggprovet (`-2` i rad 24, `-3` i rad 44) |
| `landa-mjuk` | 12 (även 24, 44) | `assets/ljud/effekter/landa-mjuk/landa-mjuk-1.m4a` | 0,6 | 0,26 | riggprovet (`-2` på 0,5 i rad 24, 0,6 i rad 44) |
| `smasteg` | 15, 24, 34, 43 | `assets/ljud/effekter/`: `tass/tass-1 … tass-6` | 0,25 | 0,18 styck | **ersätter trasiga `smasteg-1/-2`.** Ett tass per steg, ca 0,35 s mellan, växla tagning |
| `plopp` | 16, 17 | `assets/ljud/effekter/plopp/plopp-1.m4a` | 0,6 | 0,50 | riggprovet |
| `plopp` lågt | 50 | `assets/ljud/effekter/plopp/plopp-1.m4a` | 0,3 | 0,50 | förslag |
| `tra-knarr` lågt | 18 | `assets/ljud/effekter/tra-knarr/tra-knarr-2.m4a` | 0,35 | 0,50 | riggprovet |
| `kanin-ny-fortjust` | 19 | `assets/ljud/effekter/kanin-ny/kanin-ny-fortjust-1.m4a` | 0,8 | 1,60 | riggprovet. Börjar tyst 0,16 s: lägg start 0,16 s tidigare |
| (extra i riggen, moroten poppar) | 27 | `assets/ljud/effekter/kanin-ny/kanin-ny-fortjust-2.m4a` | 0,7 | 1,60 | står inte i manus; riggprovet |
| `kurr` | 22 | `assets/ljud/effekter/kurr/kurr-1.m4a` | 0,4 | 2,04 | riggprovet, klippt till 1,7 s |
| `knaper-morot` | 30 | `assets/ljud/effekter/`: `knaper-morot/knaper-morot-1, -2, -3` | 0,6 | 0,36–0,40 | riggprovet: en per bett, fem bett (1, 2, 3, 1, 2) |
| `knaper-morot` lågt | 51 | `assets/ljud/effekter/knaper-morot/knaper-morot-1.m4a` | 0,3 | 0,40 | förslag |
| `kanin-ny-mmm` | 30 | `assets/ljud/effekter/kanin-ny/kanin-ny-mmm-1.m4a` | 0,8 | 1,60 | riggprovet. Efter sista bettet, inte ovanpå |
| `borsta` | 36 | `assets/ljud/effekter/`: `borsta/borsta-1 och borsta-2` | 0,6 | 2,20 (klipps 1,5 / 1,4) | 112 och riggprovet. CC BY 4.0: kreditrad i YouTube-texten |
| `borsta` lågt | 52 | `assets/ljud/effekter/borsta/borsta-1.m4a` | 0,3 | 2,20 (klipp ca 1,2) | förslag; samma kreditrad |
| `kran` | 37 | `assets/ljud/effekter/kran/kran-1.m4a` | 0,5 | 13,37 | 112:s nivå. Klipp till ca 2 s och tona ut |
| `godnatt-pling` | 39 | `assets/ljud/effekter/glimt/glimt-1.m4a` | 0,6 | 2,16 | **ersätter trasiga `godnatt-pling-1`** (mjukt klockspel). Alternativ: `ding-4` på 0,4, som riggprovet har |
| `lagga-sig` | 44 | `assets/ljud/effekter/prassel-tyg/prassel-tyg-1.m4a` | 0,7 | 1,60 | **ersätter trasiga `lagga-sig-1`** (tygprassel, "täcket skakar"). Lägg efter hoppet |
| `lagga-sig` | 47 | `assets/ljud/effekter/prassel-tyg/prassel-tyg-1.m4a` | 0,5 | 1,60 | samma, svagare |

## Trasiga eller oanvändbara tagningar

| fil | vad mätningen visar |
|---|---|
| `gaspning/gaspning-1` | tyst efter 0,09 s (topp −46) |
| `smasteg/smasteg-1` | helt tyst (topp −49) |
| `smasteg/smasteg-2` | ett klick, sedan tystnad från 0,02 s |
| `godnatt-pling/godnatt-pling-1` | ett klick, sedan tystnad |
| `lagga-sig/lagga-sig-1` | ett klick, sedan tystnad (112 lägger den ändå på 0,6) |
| `pop/pop-3` | tyst (topp −45). 112 använder den |
| `steg/steg-1` … `-4` | mycket tysta råa (medel −53 till −65), därför inte ersättare för `smasteg` |

Mycket tysta men med ljud: `snark-pip-3` och `-4` (medel −45 och −42). Ingen fil når 0 dB. `tick-2` är en 2 s slinga och används inte.

## Musiken

`assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a`: **252,6 s (4:13)**, topp −4,4 dB, medel −21,9 dB, ingen tystnad på 0,15 s eller mer. Filmen är ca 3:30, så **ingen loop behövs**: börja från 0 och tona ut vid slutet (räcker även med prenumerera-kort och outro upp till 4:13). Enligt `assets/ljud/musik/gissa-ljudet/README.md` loopas hela filen; skarven är inte mätt här. Nivå: **0,5**, halverad **0,25** från rad 38 (109:s `MUSIKVOL` 0,2 i vår skala), toning in 1,5 s, ut 3 s.

## Alla mätta tagningar

| fil | längd s | topp dB | medel dB | tystnad (s, under −45 dB) | flagga |
|---|---|---|---|---|---|
| `glimt/glimt-1` | 2,16 | −21,9 | −36,0 | – |  |
| `glimt/glimt-2` | 2,20 | −16,8 | −31,2 | – |  |
| `snark-pip/snark-pip-1` | 4,00 | −13,8 | −35,7 | 0,00–0,38; 0,62–2,22; 3,19–4,00 | tyst början, klipp 0,38 |
| `snark-pip/snark-pip-2` | 4,00 | −9,0 | −30,9 | 0,00–0,58; 0,82–2,82; 3,66–4,00 | tyst början, klipp 0,58 |
| `snark-pip/snark-pip-3` | 4,00 | −19,6 | −45,0 | 0,00–1,61; 1,95–4,00 | mycket tyst, tyst början, klipp 1,61 |
| `snark-pip/snark-pip-4` | 4,00 | −19,4 | −41,7 | 0,00–0,40; 0,93–1,88; 2,15–3,00 | mycket tyst, tyst början, klipp 0,40 |
| `krita-ritar/krita-ritar-1` | 4,00 | −12,1 | −34,6 | – |  |
| `krita-ritar/krita-ritar-2` | 4,00 | −16,2 | −34,6 | – |  |
| `krita-ritar/krita-ritar-3` | 4,00 | −18,8 | −34,7 | – |  |
| `krita-ritar/krita-ritar-4` | 4,00 | −16,9 | −34,6 | – |  |
| `krita-ritar/krita-ritar-5` | 4,00 | −13,9 | −34,6 | – |  |
| `krita-ritar/krita-ritar-6` | 4,00 | −16,4 | −34,6 | – |  |
| `krita-ritar/krita-ritar-7` | 4,00 | −12,8 | −34,6 | – |  |
| `krita-ritar/krita-ritar-8` | 4,00 | −15,7 | −34,8 | – |  |
| `pop/pop-1` | 0,49 | −1,3 | −23,9 | 0,11–0,49 |  |
| `pop/pop-2` | 0,49 | −3,8 | −27,1 | 0,00–0,20; 0,28–0,49 | tyst början, klipp 0,20 |
| `pop/pop-3` | 0,49 | −44,9 | −73,1 | 0,01–0,49 | **trasig** |
| `pop/pop-4` | 0,49 | −13,5 | −34,0 | 0,08–0,49 |  |
| `tick/tick-1` | 0,09 | −12,1 | −32,9 | – |  |
| `tick/tick-2` | 2,04 | −12,1 | −39,5 | 0,03–0,20; 0,49–0,66; 0,73–0,91; 0,93–1,10; 1,18–1,36; 1,38–1,55; 1,62–1,81; 1,83–2,01 |  |
| `ding/ding-1` | 1,00 | −5,6 | −22,8 | – |  |
| `ding/ding-2` | 1,00 | −4,9 | −28,3 | 0,84–1,00 |  |
| `ding/ding-3` | 0,43 | −6,3 | −27,2 | – |  |
| `ding/ding-4` | 0,59 | −6,0 | −18,8 | – |  |
| `gaspning/gaspning-1` | 3,10 | −46,3 | −83,3 | 0,09–3,10 | **trasig** |
| `gaspning/gaspning-2` | 1,67 | −13,8 | −23,8 | – |  |
| `kanin-gullig/kanin-gullig-1` | 0,82 | −3,0 | −16,7 | – |  |
| `kanin-gullig/kanin-gullig-1b` | 0,88 | −2,9 | −16,9 | – |  |
| `kanin-gullig/kanin-gullig-2` | 1,08 | −2,8 | −18,2 | 0,89–1,08 |  |
| `kanin-gullig/kanin-gullig-2b` | 1,08 | −3,3 | −17,8 | – |  |
| `kanin-gullig/kanin-gullig-3` | 1,03 | −2,7 | −19,1 | – |  |
| `kanin-gullig/kanin-gullig-3b` | 1,08 | −2,7 | −19,2 | – |  |
| `kanin-gullig/kanin-gullig-4` | 1,41 | −3,1 | −13,7 | – |  |
| `kanin-gullig/kanin-gullig-4b` | 1,43 | −3,0 | −12,6 | – |  |
| `kanin-gullig/kanin-gullig-5` | 1,75 | −3,2 | −23,8 | – |  |
| `kanin-gullig/kanin-gullig-5b` | 1,83 | −3,2 | −24,9 | – |  |
| `kanin-gullig/kanin-gullig-6` | 1,52 | −3,0 | −23,0 | 0,51–1,14 |  |
| `kanin-gullig/kanin-gullig-6b` | 1,70 | −3,1 | −18,3 | 0,48–0,89; 0,89–1,36 |  |
| `kanin-gullig/kanin-gullig-7` | 1,00 | −3,6 | −19,4 | 0,75–1,00 |  |
| `kanin-gullig/kanin-gullig-7b` | 1,00 | −3,4 | −20,1 | 0,81–1,00 |  |
| `kanin-gullig/kanin-gullig-8` | 1,93 | −3,3 | −18,5 | – |  |
| `kanin-gullig/kanin-gullig-8b` | 1,93 | −2,7 | −17,1 | 0,71–1,07 |  |
| `kanin-gullig/kanin-hejda-1` | 0,97 | −3,2 | −15,5 | – |  |
| `kanin-gullig/kanin-hejda-2` | 1,08 | −3,4 | −16,7 | – |  |
| `kanin-gullig/kanin-hejda-3` | 0,95 | −3,3 | −15,0 | – |  |
| `kanin-gullig/kanin-hejda-4` | 1,28 | −3,4 | −14,8 | 0,85–1,28 |  |
| `kanin-gullig/kanin-hej-1` | 0,88 | −3,2 | −17,4 | – |  |
| `kanin-gullig/kanin-hej-2` | 0,84 | −3,3 | −18,3 | – |  |
| `kanin-gullig/kanin-hej-3` | 0,81 | −3,7 | −18,2 | – |  |
| `kanin-gullig/kanin-hej-4` | 0,79 | −3,3 | −16,6 | – |  |
| `kanin-ny/kanin-ny-brr-1` | 1,60 | −3,0 | −22,2 | 1,33–1,60 |  |
| `kanin-ny/kanin-ny-brr-2` | 1,60 | −3,1 | −21,3 | 1,37–1,60 |  |
| `kanin-ny/kanin-ny-fniss-1` | 1,60 | −2,9 | −22,7 | 1,21–1,60 |  |
| `kanin-ny/kanin-ny-fniss-2` | 1,60 | −2,9 | −22,7 | 1,38–1,60 |  |
| `kanin-ny/kanin-ny-fniss-3` | 1,60 | −3,0 | −23,3 | 1,42–1,60 |  |
| `kanin-ny/kanin-ny-fniss-4` | 1,60 | −3,0 | −21,7 | 1,42–1,60 |  |
| `kanin-ny/kanin-ny-fortjust-1` | 1,60 | −3,1 | −21,5 | 0,00–0,16; 1,07–1,60 | tyst början, klipp 0,16 |
| `kanin-ny/kanin-ny-fortjust-2` | 1,60 | −2,8 | −20,4 | 1,38–1,60 |  |
| `kanin-ny/kanin-ny-fragande-1` | 1,60 | −3,0 | −15,7 | 0,48–0,90 |  |
| `kanin-ny/kanin-ny-fragande-2` | 1,60 | −3,0 | −16,5 | 0,79–1,60 |  |
| `kanin-ny/kanin-ny-hej-1` | 1,60 | −3,0 | −21,7 | 0,42–0,97; 1,42–1,60 |  |
| `kanin-ny/kanin-ny-hej-2` | 1,60 | −3,2 | −21,2 | 1,39–1,60 |  |
| `kanin-ny/kanin-ny-hej-3` | 1,60 | −3,1 | −18,6 | 0,49–0,78 |  |
| `kanin-ny/kanin-ny-hej-4` | 1,60 | −3,2 | −19,5 | 0,51–0,96 |  |
| `kanin-ny/kanin-ny-ja-1` | 1,60 | −3,0 | −14,6 | 1,35–1,60 |  |
| `kanin-ny/kanin-ny-ja-2` | 1,60 | −3,0 | −18,8 | 0,59–0,81; 1,39–1,60 |  |
| `kanin-ny/kanin-ny-ja-3` | 1,60 | −3,0 | −15,4 | 0,59–0,88; 1,38–1,60 |  |
| `kanin-ny/kanin-ny-jippi-1` | 1,60 | −2,9 | −15,9 | 1,31–1,60 |  |
| `kanin-ny/kanin-ny-jippi-2` | 1,60 | −2,9 | −18,5 | 1,38–1,60 |  |
| `kanin-ny/kanin-ny-mmm-1` | 1,60 | −3,0 | −14,1 | 1,34–1,60 |  |
| `kanin-ny/kanin-ny-mmm-2` | 1,60 | −3,1 | −14,2 | 1,42–1,60 |  |
| `kanin-ny/kanin-ny-mmm-3` | 1,60 | −3,1 | −13,8 | 1,36–1,60 |  |
| `kanin-ny/kanin-ny-sniff-1` | 1,60 | −3,0 | −23,1 | – |  |
| `kanin-ny/kanin-ny-sniff-2` | 1,60 | −3,5 | −23,9 | – |  |
| `kanin-ny/kanin-ny-trumpen-1` | 1,60 | −3,3 | −21,0 | 0,33–1,01; 1,29–1,60 |  |
| `kanin-ny/kanin-ny-trumpen-2` | 1,60 | −2,9 | −21,8 | 0,32–0,99; 1,30–1,60 |  |
| `kanin-ny/kanin-ny-trumpen-3` | 1,60 | −3,0 | −18,9 | 0,46–1,15; 1,41–1,60 |  |
| `kanin-ny/kanin-ny-trumpen-4` | 1,60 | −3,0 | −21,4 | 0,35–1,07; 1,39–1,60 |  |
| `hopp-mjuk/hopp-mjuk-1` | 0,10 | −6,0 | −21,2 | – |  |
| `hopp-mjuk/hopp-mjuk-2` | 0,10 | −6,0 | −23,3 | – |  |
| `hopp-mjuk/hopp-mjuk-3` | 0,08 | −6,0 | −26,6 | – |  |
| `hopp-mjuk/hopp-mjuk-4` | 0,09 | −6,0 | −22,9 | – |  |
| `hopp-mjuk/hopp-mjuk-5` | 0,08 | −6,1 | −23,8 | – |  |
| `hopp-mjuk/hopp-mjuk-6` | 0,08 | −5,9 | −20,8 | – |  |
| `landa-mjuk/landa-mjuk-1` | 0,26 | −6,0 | −25,0 | – |  |
| `landa-mjuk/landa-mjuk-2` | 0,26 | −6,0 | −24,5 | – |  |
| `landa-mjuk/landa-mjuk-3` | 0,26 | −6,0 | −25,7 | – |  |
| `landa-mjuk/landa-mjuk-4` | 0,26 | −6,1 | −26,7 | – |  |
| `landa-mjuk/landa-mjuk-5` | 0,26 | −6,0 | −24,7 | – |  |
| `landa-mjuk/landa-mjuk-6` | 0,26 | −6,0 | −23,8 | – |  |
| `landa-mjuk/landa-mjuk-7` | 0,26 | −6,1 | −27,9 | – |  |
| `landa-mjuk/landa-mjuk-8` | 0,26 | −6,2 | −28,4 | – |  |
| `smasteg/smasteg-1` | 3,80 | −49,3 | −85,5 | 0,00–3,80 | **trasig** |
| `smasteg/smasteg-2` | 4,00 | −20,9 | −58,1 | 0,02–4,00 | **trasig** |
| `plopp/plopp-1` | 0,50 | −3,1 | −26,4 | 0,18–0,50 |  |
| `tra-knarr/tra-knarr-1` | 0,66 | −6,5 | −34,6 | – |  |
| `tra-knarr/tra-knarr-2` | 0,50 | −5,9 | −28,6 | – |  |
| `kurr/kurr-1` | 2,04 | −9,1 | −20,7 | – |  |
| `kurr/kurr-1-ljus` | 1,59 | −9,2 | −20,7 | – |  |
| `knaper-morot/knaper-morot-1` | 0,40 | −8,5 | −32,6 | – |  |
| `knaper-morot/knaper-morot-2` | 0,36 | −9,0 | −35,3 | – |  |
| `knaper-morot/knaper-morot-3` | 0,38 | −9,0 | −39,9 | – |  |
| `borsta/borsta-1` | 2,20 | −9,0 | −32,9 | – |  |
| `borsta/borsta-2` | 2,20 | −9,0 | −32,5 | – |  |
| `borsta/borsta-3` | 2,20 | −9,0 | −34,7 | – |  |
| `borsta/borsta-4` | 2,20 | −9,0 | −32,5 | – |  |
| `kran/kran-1` | 13,37 | −12,7 | −35,5 | – |  |
| `godnatt-pling/godnatt-pling-1` | 3,90 | −12,5 | −46,9 | 0,01–3,90 | **trasig** |
| `lagga-sig/lagga-sig-1` | 2,53 | −2,0 | −34,5 | 0,02–2,53 | **trasig** |
| `prassel-tyg/prassel-tyg-1` | 1,60 | −17,2 | −36,2 | 1,28–1,47 |  |
| `tass/tass-1` | 0,18 | −6,1 | −21,4 | – |  |
| `tass/tass-2` | 0,18 | −6,2 | −22,7 | – |  |
| `tass/tass-3` | 0,18 | −6,0 | −21,6 | – |  |
| `tass/tass-4` | 0,18 | −6,1 | −22,7 | – |  |
| `tass/tass-5` | 0,18 | −6,1 | −21,6 | – |  |
| `tass/tass-6` | 0,18 | −6,0 | −22,2 | – |  |
