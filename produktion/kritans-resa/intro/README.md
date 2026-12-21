# Kritans resa: introt (godkänt av Sanna 21/12)

Samma intro i varje avsnitt, bara platsen byts. 10 s, i fframes och 3D: ett klot med en blågrön kritkarta rullar under träbussen, kritan ritar den streckade vägen framför bussen, platsens ikon poppar upp när bussen är framme och kameran går in mot ikonen. Den enda texten är titeln *Kritans resa*: inget namnmärke (Sanna 21/12: *"remove the badge with name such as savannen"*). De sista 0,9 s täcks av kritövergången in i avsnittet.

Sannas val 21/12: skiss C, lilla planeten (*"Only C"*; skisserna ligger i `skisser/`), ljusblå botten (*"light blue bg not white stark"*), blågrön lekfull karta, bussen som träleksak, inget hus.

## Ny plats

Lägg till en `Plats` i `src/lib.rs` och en rad i `plats()`:

```rust
pub const HAVET: Plats = Plats { ikon: include_bytes!("../media/vag.png"), ikon_hb: 454. / 640., karta: [0.70, 0.70] };
```

- `ikon`: en png med vit kant i `media/` (Flow, klippt med `verktyg/egen_kant.py`), `ikon_hb` = höjd / bredd. Klara: `akacia`, `vag`, `gran`, `isberg`, `kaktus`, `palm`.
- `karta`: platsens punkt i `media/varldskarta.jpg`, u (0–1 från vänster) och v (0–1 uppifrån). Ikonen står på punkten. Minst ca 1,2 rad (70°) från `HEMMA`, annars säger `new()` ifrån.

## Rendera

```bash
cd produktion/kritans-resa/intro
PLATS=havet cargo run --release -- strip all -n 12 --columns 4 -o ark.png
PLATS=havet bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o film/intro-havet.mp4
bash ../../../verktyg/kritovergang/skarv.sh film/intro-havet.mp4 <avsnittet.mp4> b-3b8fe0 <ut.mp4>
```

Övergången är snurran (typ b), i en färg som hör till platsen.

## Delar

- **Klotet:** en kula med `media/varldskarta.jpg` (Flow, Nano Banana 2.1: `~/flow-mcp-out/kritans-resa-intro/scene-03-v2.jpeg`). Klotet rullas varje bildruta så att vägen går från vänster till höger över toppen.
- **Bussen:** `data/buss.glb` ur `produktion/sculta/resa-buss/` (bygg om med `python3 bygg.py` där och kopiera hit). Färgerna och ådringen sätts i `new()`, hjulen vrids runt mitten ur `rigg.json`.
- **Kritan:** `kritan::kritan_ritar` (in, spetsen i vägens ände, väntplats, ut). Strecken är 3D-lådor som växer fram ur spetsen.
- **Tiderna** (på jingelns slag, 0,46 + 0,5 k; Sanna 21/12: *"Re-time it"*, ikonen på ta-da:t):

  | Händelse | `T_*` | Nu | Förut |
  |---|---|---|---|
  | Titeln poppar | `T_TITEL` | 0,46 s | 0,46 s |
  | Kritan ritar vägen | `T_RIT` | 0,96–6,96 s | 0,96–5,46 s |
  | Bussen kör | `T_KOR` | 1,46–7,46 s (framme ett slag före ta-da:t) | 1,46–5,96 s |
  | Ikonen poppar, gnistor och pop | `T_IKON` | 7,96 s (ta-da:t) | 5,96 s |
  | Bussen hoppar och tutar | `T_TUT` | 8,46 s (sista ackordet) | 6,96 s |
  | Kameran går in mot ikonen, titeln åker upp | `T_ZOOM` | 8,46–9,96 s | 7,46–9,1 s |
  | Kritövergången täcker | | 9,1–10,0 s | 9,1–10,0 s |

  Ikonen syns fri 7,96–9,1 s. Längden är kvar, 10,0 s.
- **Jingeln:** `media/resa-jingel-c.m4a` (ElevenLabs Music, bara instrument, vald av Sanna 21/12; original, prompt och mätningar i `assets/ljud/musik/kritans-resa/`). 120 slag/min, första slaget 0,06 s i filen. Den börjar vid `T_JINGEL` = 0,40 s, så att slagen hamnar på 0,46 / 0,96 … där tiderna (`T_*`) ligger. Mätt med spektralflöde (onsets), i filmens tid: slutdelen börjar 7,41 s, ta-da:t (största klockslaget) 7,92 s, sista ackordet 8,42 s (klingar till ca 9,0 s).
- **Texten** (Sanna 21/12: *"polish intro of text more like kritans musik"*) följer Kritans musiks titel (`format/kritans-musik.md`, `titeln()` i 081:s `storyboard/flykt.js`):
  - **Typsnittet** är Fredoka 700, `media/Fredoka-Bold.ttf`: en statisk 700-instans (fontTools) av variabla Fredoka (OFL) ur `lillakritan-web/statiskt/typsnitt/fredoka-600-latin.woff2`, inget nedladdat.
  - **Titeln** *Kritans resa*: 160 px, baslinjen på y 204, mitt i bild. EN kritfärg (`#EE4B3B`, samma röda som 082 och 087) med kritkorn (filtret `#krita`: ljusa och mörka snedstreck bara i bokstäverna), krämvit kant `#FFFDF6` (12 % av teckenstorleken, som `lineWidth 24` vid 200 px), ingen skugga, lite extra luft mellan bokstäverna (0,07 em). Bokstäverna poppar fram en i taget med översläng från 0,46 s (0,07 s isär, 0,4 s var, klar ca 1,6 s) och gungar sedan i en våg på jingelns slag (±7 px, ±2°, som 087/089). Titeln åker upp ur bild när kameran går in (8,46 s). Storleken och höjden är valda så att kritan går fri: närmast ca 7,35 s, när den åker till väntplatsen, ca 80 px under sista *a*.
  - **Inget namnmärke:** platsens namn (*Savannen*, *Havet*) poppade förut som klistermärke 6,46 s med ett pop. Både märket och popet togs bort 21/12.
