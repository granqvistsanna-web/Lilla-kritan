# Kritans bok i fframes (Rust) – plan

Sanna 2026-12-18: *"i want to try it for future videos"*, första riktiga avsnittet är **072 Kaninen och isen i boken** (gjort om, samma manus, röst och ljud), och valet var **"Rewrite in Rust"**: avsnittet och de delade verktygen skrivs om i Rust, inte inspelade ur JS. Provet som visade att det går: `produktion/fframes-prov/bok/` (boken som GLB, kaninen som SVG-textur, matta material, färgmatris, skuggkroppar).

## Princip

- **JS är facit.** Varje del jämförs mot det JS-koden ger för samma t (`facit/`): kameran, korten, poserna, figurens SVG, kritans overlay, ljudlistan. En del är klar när Rust stämmer med facit, inte när den "ser rätt ut".
- **Boken (geometri och bilder) byggs fortfarande i three.js** och exporteras som GLB + JSON (namn, lägen, rader), som en modell. Allt som rör sig per bildruta är Rust.
- Den delade koden blir biblioteket `produktion/fframes-bok/` (crate `kritan`), avsnittet en egen crate i `avsnitt/NNN-namn/fframes/`.
- Det som bara 072 använder porteras inte till biblioteket i förväg (ponytail): bara det 072 anropar.

## Vad 072 använder (inventering 2026-12-18)

| JS | rader | vad 072 behöver | Rust |
|---|---|---|---|
| `avsnitt/072…/scener/boken/boken.js` | 590 | allt: kaninens väg, pose per rad, fågeln, spår och ring, glans, snö, drivan, kamera-vyerna, siffror, fartstreck, glimtar | `avsnitt/072…/fframes/src/` |
| `avsnitt/072…/storyboard/rader.mjs` (+ rostdata) | 150 | raderna, tider, ord (ORD), ljud per rad | exporteras som JSON |
| `avsnitt/072…/storyboard/uppslaget.js` | 133 | uppslaget (bygger geometrin) | stannar i JS → GLB |
| `produktion/three-rum/popupbok/uppslag.js` | 471 | rader, fallning (upp/ner/parm slag), vik/stall, figurKort (textur, boil, kant, BL, nick), vink, renaOgon, kritan (skarm, teckning, rita, glimt, RIT), ljuset, djupskarpa (fokus, aktiv), kamera (vy, glid, oppning, slutet, stangning, plan, fovJustera, kritiris), starta (ljudlistan) | `kritan::{rader, bok, figur, kamera, ljud, kritan}` |
| `produktion/three-rum/popupbok/bok-parm.js` | 245 | satt (pärmens vinkel), SIDA | `kritan::bok` |
| `verktyg/kamera3d.mjs` | 157 | kameraplan (glid/push/hold mellan vyer) | `kritan::kamera` |
| `verktyg/rigg-motor.js` | 1097 | blanda, blandaPose, POSER.sitter, ARMROR.satt, ROR.klappa, nicka (nick), vila (blickar), liv | `kritan::rigg` |
| `assets/karaktarer/kaninen-kanel/premium/uttryck.html` 35–361 | 327 | kaninens rigg: RIGG, uttryck (glad, kawaii, nyfiken, forvanad, tanker, ledsen, ivrig, fnissig, somnig), rita() med riktningspose, mun, sov, skak, benY, ben, sank, strack, bred | `kritan::rigg` + `figurer/kanin.json` |
| `verktyg/kritan-ritar.js` | 181 | teckningen (kontur → drag, fyllning, kritan in/ut, gnistor) | `kritan::kritan` |
| `verktyg/klistermarke.js` | 120 | siffrorna 1 och 2 | `kritan::klistermarke` |
| `verktyg/blinka.js`, `kant.js` | 126 | blinkningen, vita kanten | finns i provet (`fframes-prov/bok/src/kanin.rs`), flyttas |
| `avsnitt/043-…/fagel.js` | 67 | fågeln (kropp, vinge, näbb, ben, öga) | `avsnitt/072…/fframes` |
| `avsnitt/064-…/prov/trad/trad.js` | 68 | sittplats (fågelns gren) | ett tal i JSON |
| `produktion/three-rum/render.mjs` | 121 | ljudmixen (LJUD → wav) | fframes `AudioMap` |

## Faser

1. ✅ Inventering och plan (den här filen).
2. Crate-skelett, exporten av 072:s bok (GLB + uppslag.json + rader.json) och facit-dumpen ur JS.
3. Boken, korten och kameran i Rust, jämförda med facit (kameran per bildruta).
4. Riggmotorn i Rust: kaninens SVG för en pose ska ge samma bild som JS (pixeljämförelse).
5. 072:s egna rörelser: kaninens väg och poser, fågeln, spår, ring, glans, snö, drivan.
6. Kritan, klistermärkena, glimtarna, fartstrecken, slutets iris och ljudet.
7. Hela filmen, QA (`qa-film.sh`), jämförelse med den publicerade `film/avsnitt-072.mp4` och tiden.

Varje fas avslutas med en commit och en rad här.

## Logg

- 2026-12-18: fas 1, inventering.
- 2026-12-18: biblioteket `kritan` påbörjat: `src/rigg.rs` (blanda, blandaPose, ARMROR.satt, nicka, vila, klappa, blinkningen, renaOgon; talen ur `figurer/kaninen-kanel.json` som `figurer/hamta.mjs` läser ur uttryck.html), `src/kanel.rs` (kaninens rita() som SVG, med platser för avsnittets saker), `src/kamera.rs` (vy, glid, oppning, stangning, slutet, aktiv, fovJustera, kamera3d:s stall), `src/bok.rs` (pärmen och fallning). Riggprovet i `prov/rigg/`: samma 16 poser i JS (`facit.mjs`) och Rust (`cargo run --release -- frame …`), jämförda med `jamfor.py`.
- 2026-12-18: `src/fagel.rs` (043:s fagelSvg som `fagel()`, och 072:s ritaAnka som `anka()`: pick, små skridskor, vita kanten, eget SVG-dokument i FB, 660 px; bilderna `fagel-kropp-rod-kod.png` och `skridsko-r.png`) och `src/klistermarke.rs` (siffrorna 1–3 som 072:s siffror(), linjen genom `kritan_ritar::mat`/`ritfart`). Provet i `prov/fagel-klister/`: fågeln 14 lägen, medelfel 0,15 av 255 (värst 0,17); märket 13 tider i #ov 1920 × 1080, 0,00–0,02 i hela bilden, 0,1–1,4 inom märkets ruta (skillnaden är vaxkornets mönster i siffran).
- 2026-12-18: `src/kritan_ritar.rs` (kritan-ritar.js och uppslag.js kritan(): teckning, rita, glimt, RIT, det 072 använder). Strecken mäts som i webbläsaren (kurvorna delade till 0,001 px: Chrome mäter i praktiken exakt; med Skias 0,5 px blev längderna 0,6 px korta och _mjukD flyttade punkterna), så att _mjukD ger samma tal som JS på 0,1 när. Kameran räknas i avsnittet: `teckning()` tar `affin(mesh, r).m` som funktion av t; linjens färg (linjeFarg) och rutan (ruta) räknas i JS och ges som tal. Provet i `prov/kritan/`: skridskoparet med fast affin, 18 tider genom in/rit/vänta/fyll/ut och två glimtar, medelfel 0,28 av 255 (värst 0,62 när hela linjen syns; skillnaden är vaxkornets mönster, formen är densamma).
- 2026-12-18: 072:s första bilder i fframes (`avsnitt/072-…/fframes/src/video.rs`): boken, korten, kameran och kaninen (neutral pose tills `kanin.rs` finns) med pannband, vantar och skridskor. Tre fynd: (1) fframes ritar MASK-kort blandade utan alfagräns, så kortets genomskinliga del skriver djup och kort bakom som ritas efter får hål (072: skuggkroppen syntes som en ljus rektangel bakom granen); lagat i `vendor/fframes_three_d` (alfa under 0,5 kastas för blandade material som skriver djup, som three.js alphaTest), används med `[patch.crates-io]`. (2) Färgmatrisen ur fframes-prov/bok var passad mot det varma ljuset; 072:s vinterljus fick en egen (`passa.py`, fel 5 → 1–2,7 av 255). (3) glTF bär inte receiveShadow: exporten skriver `skugga` per kort i uppslag.json. Kvar: kaninens pose, snö, spår och ring, kontaktskuggor, glans, fågeln, kritan och märket i bilden, skärpedjup, ljud, iris.
- 2026-12-18: kaninens skådespel i 072 (`avsnitt/072-…/fframes/src/kanin.rs`): faceAt, titta, vink, rawPose, pose (0,25 s blandning vid radstart, renaOgon) och vridVantar (`vantar()` ger vantens x-skala k per arm, 0,26·k). `cargo run --release --bin kontroll_pose` jämför alla 66 talfält i Ansikte och Pose med facit vid 411 tider: största fel 1,9e-11. Fynd i `rigg.rs`: `mixv` blandade inte objekt (gav a tillbaka), så blanda/blandaPose av hela ansikten och poser gjorde ingenting; lagt till objektgrenen. FIG:s nick är `Rigg::nick`.
- 2026-12-18: 072:s effekter i fframes (`avsnitt/072-…/fframes/src/effekter.rs`): spåren och ringen (banden byggs en gång per längd), kontaktskuggorna, glansen, snöfallet, snöbitarna (yr) och snömolnet i dyket, och fågelns kastade skugga. Jämfört med boken.mp4 vid 16 tider: läge, form och tid stämmer. Fynd: (1) fframes kastade ingen skugga från urklipp; vendor-lapp 2 ger ett skuggpass med alfa. (2) Kaninens kort är FrontSide och three.js ritar då skuggan med baksidan, så kaninen kastar ingen skugga i 072 (bara kontaktskuggan); fågeln är DoubleSide och kastar. (3) En geometri utan UV gav fel bild på ett annat kort; banden har UV. Kvar: halvorna som poppar på fötterna, fartstrecken, skärpedjup, ljud, iris, sedan hela filmen.
- 2026-12-18: 072:s sista bitar i fframes: skridskohalvorna som poppar upp på fötterna, fartstrecken, skärpedjupet (vendor-lapp 3, `Camera::bokeh`), kritirisen, kaninkortets baksida (vitt papper som syns och kastar skugga när kortet fallit vid stängningen) och ljudet. Ljudet är sidans window.LJUD, som `facit.mjs` nu sparar i `data/ljud.json`; `video.rs` lägger det som AudioMap med samma volym som render.mjs (vol · 0,4 / 0,95 för alimiterns nivå, monofiler · 0,707 som ffmpeg sprider dem) och slingorna (skogen, kritans ritljud) som bitar efter varandra. Mot boken-effekter.wav: samma nivå (−24,58 dB), samma spektrum per band inom 0,1 dB, 5 ms tidigare (LJUD_SENT lägger till dem). Jämfört bild mot boken.mp4 vid 14 tider till; kvar: hel rendering och QA.
- 2026-12-18: utrullningen (`produktion/fframes-utrullning-plan.md`) steg 0–2. Steg 0: en gemensam byggmapp `target-rust/` (`.cargo/config.toml`), de gamla byggena borta (14 GB). Steg 1: 072:s allmänna delar lyfta till `kritan`: `rader`, `uppslag`, `ljus`, `bild` (renderaren, ramen, skärpan, kritirisen), `figur` och `ljud`; 072 gav samma 394 bilder (var 0,5 s) och samma effekter.wav bit för bit före och efter. Steg 2: mallen `avsnitt/_mall-kritans-bok/fframes/` med `--sprak`, ljudlistan ur raderna i Rust (`ljud::ur_rader`, provad mot 072:s ljud.json), exporten allmän (`U.KORT`, `U.MARK`, `--sprak`), receptet i `format/fframes.md`.
- 2026-12-18: hunden Hugo (`src/hugo.rs`, `Rigg::hugo()`, `figurer/hunden-hugo.json`; `hamta.mjs` tar också MUNY, MUNS, ORONS, ORONMAX, kaninens och Disas JSON oförändrade) för 091: hängöronen i kroppsgruppen (ORONS 0,4, högst ±12°), nosfläcken och nosen i ansiktet, gången (gang, sving) och `Plats::SistIKropp` (JS `.kropp` beforeend, 091:s bygghjälm). Gången är `Rigg::steg` (stegLuta 4, boj; samma tal som JS på 2e-16). Bilderna `hugo-*.png` i `avsnitt/091-…/fframes/media/`. Riggprovet i `prov/hugo/`: 18 fall (bl.a. vink 86°, rikt ±0,35, två gånglägen ur steg, 091:s gång, öronen klippta, hjälmen), medelfel 0,25–0,29 av 255.
- 2026-12-18: kycklingen Pip (097) i Rust: `src/pip.rs` (rita() som SVG, `Plats::FramArm(i)` före vingens framkopia för glassen, tungan ur kansloRita, gången med gang/sving), `Rigg::pip()` (blink 29), `Rigg::steg` + `StegTal` (steg() ur rigg-motor.js), `figurer/kycklingen-pip.json`. Provet `prov/pip/`: 31 fall (uttryck, poser, steg, nick, vila) mot JS i 097:s duk (1500 hög, kant 3), medelfel 0,19–0,25 av 255; steg/nicka/vila räknade i Rust stämmer med JS på 1e-15. hamta.mjs: KAWAII och HAND får saknas (Pip har dem inte). Fynd: `rust/` i ett prov med gamla filnamn (00.png) ger felpar i jamfor.py, rensa mappen.
