# Kritans resa: introt (godkänt av Sanna 21/12)

Samma intro i varje avsnitt, bara platsen byts. 10 s, i fframes och 3D: ett klot med en blågrön kritkarta rullar under träbussen, kritan ritar den streckade vägen framför bussen, platsens ikon poppar upp när bussen är framme och kameran går in mot ikonen. Den enda texten är platsens namnmärke (se **Namnmärket** nedan). De sista 0,9 s täcks av kritövergången in i avsnittet.

Sannas val 21/12: skiss C, lilla planeten (*"Only C"*; skisserna ligger i `skisser/`), ljusblå botten (*"light blue bg not white stark"*), blågrön lekfull karta, bussen som träleksak, inget hus.

## Ny plats

Lägg till en `Plats` i `src/lib.rs` och en rad i `plats()`:

```rust
pub const HAVET: Plats = Plats { namn: "Havet", ikon: include_bytes!("../media/vag.png"), ikon_hb: 454. / 640., karta: [0.70, 0.70] };
```

- `namn`: texten på märket ovanför ikonen, kort (`Savannen`, `Nordpolen`: en plats man kan peka på, Sanna 23/12: *"isen is not very clear"*).
- `ikon`: en png med vit kant i `media/` (Flow, klippt med `verktyg/egen_kant.py`), `ikon_hb` = höjd / bredd. Klara: `akacia`, `vag`, `gran`, `isberg`, `kaktus`, `palm`, `baobab` (123, med egen kopia av kartan där ön finns).
- `karta`: platsens punkt i `media/varldskarta.jpg`, u (0–1 från vänster) och v (0–1 uppifrån). Ikonen står på punkten. Minst ca 1,2 rad (70°) från `HEMMA`, annars säger `new()` ifrån.
- **`isen`** (106, 22/12): rakt norrut från `HEMMA` är vägen för kort, så punkten ligger på andra sidan Nordpolen (u 0,035, v 0,165, ca 1,24 rad) och bussen kör över polen. Isberget har tunn, slät vit kant (6 px av 640) och en mjuk skugga bakom (Sanna 22/12: *"polish white rim of iceberg a bit more polished and thin and shadow behind"*). Skuggan är ett eget kort, `Plats::skugga`, eftersom ikonens kort kastar alfa under 0,5.
- **`sydpolen`** (119, 25/12): isgrottan med tunn vit kant och skugga, söder om Afrika. Platser med v över 0,85 får `varldskarta-syd.jpg`, en kopia av kartan med vit is längst ner. Bilderna byggs av `avsnitt/119-bussen-till-sydpolen/intro/bygg.py`.
- **`paris`** (124, 26/12): platsen ligger bara 0,4 rad från `HEMMA`, så Paris har en egen startpunkt, `HEMMA_SYD` i södra Afrika, och bussen kör norrut. Tornet klipps av `avsnitt/124-bussen-till-paris/intro/bygg.py`.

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
- **Bussen:** `data/buss.glb` ur `produktion/sculta/resa-buss/` (bygg om med `python3 bygg.py` där och kopiera hit). Sedan 21/12 med två breda fönster, list i ljust trä och korallröd insida; den gamla med tre fönster ligger kvar som `data/buss-tre-fonster.glb`. Färgerna och ådringen sätts i `new()`, hjulen vrids runt mitten ur `rigg.json`.
- **Kritan:** `kritan::kritan_ritar` (in, spetsen i vägens ände, väntplats, ut). Strecken är 3D-lådor som växer fram ur spetsen.
- **Tiderna** (på jingel F:s slag, 0,47 + 0,5 k; ikonen på ta-da:t och tutan på sista ackordet, som Sanna valde för jingel C: *"Re-time it"*):

  | Händelse | `T_*` | Nu (jingel F) | Med jingel C |
  |---|---|---|---|
  | Bussen landar från himlen, tut och pop | `T_LAND` | 0,46 s (första slaget) | (titeln poppade 0,46 s) |
  | Kritan ritar vägen | `T_RIT` | 0,96–6,96 s | 0,96–6,96 s |
  | Bussen kör | `T_KOR` | 1,46–7,46 s (framme 0,2 s före ta-da:t) | 1,46–7,46 s |
  | Ikonen poppar med ett pop | `T_IKON` | 7,66 s (ta-da:t, på ett halvslag) | 7,96 s |
  | Bussen hoppar och tutar | `T_TUT` | 7,92 s (sista ackordet) | 8,46 s |
  | Kameran går in mot ikonen | `T_ZOOM` | 7,92–9,96 s (lugnare, 2 s) | 8,46–9,96 s |
  | Kritövergången täcker | | 9,1–10,0 s | 9,1–10,0 s |

  Ikonen syns fri 7,66–9,1 s. Längden är kvar, 10,0 s. I den färdiga filmen hamnar ljudets anslag på 0,42 s (landningen), 7,64 s (ta-da:t) och 7,91 s (ackordet och tutan).
- **Bakgrundsljud** (Sanna 21/12: *"need more bg sounds for video"*), under jingeln: `savannljud-1` (0,4, från 20 s in i filen) hela introt, varm vind och fåglar långt bort (`assets/ljud/effekter/savannljud/`); `hjul-rull` (0,22) medan bussen kör, trähjulen som rullar (`rull-1`, ElevenLabs, loopad till 8 s och lågpassad 3 kHz: `ffmpeg -i assets/ljud/effekter/rull/rull-1.m4a -af "aloop=loop=3:size=200000,atrim=0:8,lowpass=f=3000" media/hjul-rull.m4a`); `swoosh-1` (0,22) när kameran går in, 8,27 s (efter ackordet, så att det inte täcker det). Bädden är savannens också för andra platser tills en plats får en egen. Ingen har lyssnat än.
- **Jingeln:** `media/resa-jingel-f.m4a` (ElevenLabs Music, melodika och banjo, bara instrument; Sanna 21/12: *"f"*, efter att C var *"a bit too boring"*; original, prompt och mätningar i `assets/ljud/musik/kritans-resa/`). 120 slag/min, första slaget 0,07 s i filen. Den börjar vid `T_JINGEL` = 0,40 s, så att slagen hamnar på 0,47 / 0,97 … Mätt med spektralflöde (onsets), i filmens tid: ta-da:t 7,63–7,66 s (på ett halvslag), sista ackordet 7,90 s (starkast), nästan tyst 8,4 s. F är 1,3 dB starkare än C (−12,4 mot −13,7 LUFS), så volymen är 0,48 (C hade 0,55). Introt: −15,7 LUFS, toppen −3,2 dBTP (med C −16,2 och −1,9). `media/resa-jingel-c.m4a` ligger kvar men används inte.
- **Början** (Sanna 21/12: *"intro text is not needed and start is a bit too still"*): bussen rör sig från första bildrutan. Den kommer ner från himlen (0,30 klotradie över vägen) med hjulen snurrande och nosen lite uppåt, skuggan växer, och kameran börjar lite närmare och högre och glider ut till sin plats till 1,6 s. På första slaget, 0,46 s (`T_LAND`), landar bussen på vägen med en mjuk tryckning och studs, en leksakstut (`leksakstut-2`, 0,4) och ett mjukt pop (`pop-2`, 0,3). Sedan flyger kritan in (0,51–0,96 s) och börjar rita, och bussen kör iväg 1,46 s.
- **Namnmärket** (tillbaka 23/12, Sanna: *"add back the badge with the place … above the image"*): platsens namn på en gul bricka med vit kant (Fredoka 700, brun, lite på sned) mitt ovanför ikonen. Poppar på sista ackordet, 7,92 s (`T_NAMN`), utan eget ljud, så filmernas färdiga ljud gäller. Texten är `namn` i `Plats`. Borttaget 21/12 till 23/12.
- **Ingen titel:** *Kritans resa* (Fredoka, poppade 0,46 s) togs bort 21/12. Namnmärket är introts enda text.
- **Inga gnistor** (Sanna 21/12: *"remove sparkle from intro"*): gnistorna när bussen landar och när ikonen poppar är borttagna, liksom glimtljudet; popet och tutet är kvar.

- **Klotet högre** (Sanna 21/12: *"raise glob a bit in intro and make less blue white space top"*): kameran sänks 0,14 (`KLOT_UPP`), mindre ju närmare ikonen den går, så att slutet är som förut.
- **Himlen** (Sanna 21/12: *"add a bit of gradient subtle to intro sky"*): övertoning #74BDEE upptill (blåare sedan 22/12, Sanna: *"a bit more blue on top"*; förut #A6D6F2), #CDEAF8 i mitten, ljus och lite varm #F2F8F4 vid horisonten.

**Nallen och ryggsäcken i bussen (21/12, Sanna: *"can bear sit inside the bus in intro and backpack too"*):** två platta kort (`media/nalle-sitter.png`, `media/ryggsack-brun.png`) innanför bussens vägg mot kameran, på samma ställen som i Vägen in (nallen till vänster i det bakre fönstret, ryggsäcken i det främre). De är barn till bussen, så de följer guppen och väggarna skymmer dem. `nalle-sitter.png` görs ur utsidan: rendera en bild med `NALLE_ENSAM=svart` och en med `NALLE_ENSAM=vitt` och räkna alfa ur skillnaden.

- **Upphöjda länder** (Sanna 22/12: *"the country stick up a little bit, like it has a slight 3d effect, raised"*): länderna står 0,022 klotradier (`LAND_H`) över havet. Höjden kommer ur `data/hojd.bin`, som `python3 hojd.py` gör av `varldskarta.jpg` (kör om om kartan byts). Bussens axlar, vägstrecken, kritans spets och ikonen följer höjden. Gäller alla platser. 104:s färdiga film har det gamla introt (platt karta, ljusare himmel) tills `film/del-intro.mp4` renderas om.
