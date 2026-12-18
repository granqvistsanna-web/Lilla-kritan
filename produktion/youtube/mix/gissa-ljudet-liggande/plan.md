# Gissa ljudet: djur och fordon (plan, Sanna valde A 2026-12-17)

Ur USA-researchen 17/12 (`kanal-en/usa-research-2026-12-17.md`, idé 10). Lägst prioritet. Bara formatet är lånat.

**Formatet:** Gissa teckningen-Shortsen i mixläget med ljudet först (`render.mjs --liggande --mix --ljudforst`, `?ljudforst` i `gissa.js`):
tomt papper, kritan väntar och gungar → lätet → *"Hör du?"* → lätet igen → *"Vem låter så?"* → kritan ritar (ledtrådarna, utan *"Vad blir det?"*) → gisspaus → svaret → säga-raden → lätet → den blir levande. Ca 32 s per sak (kon: 24,4 s → 31,9 s).

**Ordning:** del 1 med djuren (ko, gris, får, häst, höna, anka, katt, hund, groda, mus, bi, uggla), del 2 med fordonen (traktor, bil, buss, tåg, båt, flygplan, cykel, sist med hej då). 19 saker, ca 10,5 min med intro och outro. Ekorren (lånat ljud), igelkotten (svårt att gissa på) och brandbilen (sirenen är för skarp utan bild) är inte med, inte heller påfågeln och raketen (inte godkända på svenska, ingen engelska än; kan läggas till sedan).

## Kvar
1. ~~Röst~~ inspelad 17/12 (eleven_v4). sv hor-du-1 kan låta som "Hör du!" (whisper); tagning b i `ljud/`.
2. ~~Ugglan~~ redan löst: `ljudniva.json` byter uggla-1 mot det nära uggla-4.
4. Rendera 19 Shorts × sv/en med `--ljudforst` (sista med `--sist`), `srt.mjs --mix --ljudforst`, rendera intro/outro (`intro/`: "Gissa ljudet", "Djur och fordon"; kolla att titeln får plats), sedan `satt-ihop.sh`. Slutrendering i molnet om datorn är upptagen.

**fframes och v2-bilder (Sanna 2026-12-18: *"rebuild in rust and more v2 images"*):** 14 av 19 saker är ombyggda i Rust (`fframes/`, se README) med v2-bilderna; de gamla three.js-filmerna ligger i varje saks `aldre/*-threejs.mp4` och mixen i `aldre/`. Kvar: v2-bilder för anka, bi, uggla, tåg och båt i Flow (prompterna är köade i Flow-projektet `gissa-ljudet-v2`, Flow var vid sin gräns), sedan in i `prep.py`/`lib.rs` och `rendera.sh`.

**Titlar:** `Guess the Animal Sound! 🐄🚂 | 10 Min Toddler Learning Video | Tiny Crayon TV` · `Gissa ljudet! 🐄🚂 | Djur och fordon för små barn | lilla kritan`
