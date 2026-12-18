# Dinovärlden: Ormbunksängen (utseendeprov i fframes)

Ett prov på första platsen i *Kritans dinoäventyr*, så att världen och kameran kan bedömas innan ett avsnitt byggs.
Inget ljud, inget manus. Lila dinon står in för hjälten och 099:s långhalsmamma är med i kranen.

- `prov/stillbilder.jpg`: en bild per lager och per kamerarörelse (16 bilder)
- `prov/dino-varld-draft.mp4`: hela provet, 40 s, halv upplösning (`--draft`)

```bash
cd produktion/fframes-prov/dino-varld
cargo build --release
bash ../../../verktyg/rendera-plats.sh ../../../target-rust/release/dinovarld render --draft -o prov/dino-varld-draft.mp4
```

## Vad som finns i bild

**Lagren** (bakifrån): ren mättad himmel med två nästan stilla moln, Vattenfallsberget (lila topp med vitt vattenfall) i en sänka
mellan kullarna och vulkanen långt bort med en liten vit puff, två rader höga kullar, mellanlagret (palmer, solfjädersblad,
ormbunkar, en platt sten), spelplanet (grön mark utan grästuvor, mjuka fläckar), två stora mjuka blad i förgrunden, pappersbrus
och grå vinjett 0,13 överst. Allt är papperskort utan ljus, så färgerna blir exakt de i paletten. Bara de två 3D-sakerna har ljus.

**Djupet**: riktig parallax (korten står på riktiga avstånd), skärpedjup på figuren, en kontaktskugga per sak (två under mamman).

**Kamerarörelserna**, tider i provet:

| tid | rörelse |
| --- | --- |
| 0–6 s | ner från himlen: titeln mitt i himlen i en färg, tonar ut och glider upp när kameran börjar sjunka |
| 6,2–12,6 s | följet: dinon går, landet rullar under henne, kameran 0,4 s efter med lite luft framför |
| 13,3–15,5 s | trycket in till närbild, hon tittar upp nyfiket |
| 17–21,7 s | (klipp) kranen från mammans fot uppför benet och halsen till det glada ansiktet |
| 23–27,4 s | (klipp) genom förgrundsbladen: två blad öppnas som dörrar mot helbilden |
| 27,4–31,6 s | utsikten: över axeln mot Vattenfallsberget, bågen 10° |
| 31,8–40 s | lyftet rakt upp: korten fälls ner mot marken och landskapet blir kritans karta, en prickad väg ritas in, ett klistermärke (ägget) landar och vänds från platt till 3D |

## Vad som fungerade

- Allt som provet bad om gick att göra i fframes. Ingenting stoppade.
- Skärpedjupet med `bokeh` och kort som skriver djup: förgrundsbladen blir mjuka och figuren skarp.
- Kartan: varje kort har vridpunkten i nederkanten och fälls bakåt, lite förskjutet bakifrån. Det ser ut som att landskapet lägger sig platt på papperet.
- Klistermärket från platt till 3D: kortet vänds, och vid 90° (när det syns från kanten) byts det mot ett 3D-ägg som landar med en liten studs.
- Gången med fötter som står still: foten på marken går bakåt i exakt samma fart som kroppen går framåt. Kontrollerat med stillastående kamera: stövelns mitt rör sig 0–6 px under ett steg.

## Vad som inte fungerade, eller saknas

- **Kottepalmer och trädormbunkar saknas.** 099:s palmer och solfjädersblad står i deras ställe. Det är den största luckan i bilden. Tre Flow-bilder (kottepalm, trädormbunke, en stor ormbunksruska till förgrunden) skulle räcka. Inga är gjorda, och inga krediter är använda.
- **Fredoka saknas på datorn.** Titeln är i Arial Rounded som platshållare. Att hämta Fredoka från Google Fonts kräver ett ja.
- **Vägen på kartan är prickar, inte ritad av kritan.** `kritan-ritar.js` finns bara i JS. Den behöver en Rust-motsvarighet innan kritan kan rita vägen i fframes.
- **Gången var först fel:** med benets hela längd (87 riggpx) som hävarm gled ståfoten med 55 % av farten, för ögat följer stövelns mitt, som bara sitter ca 39 riggpx under höften. Nu räknas vinkeln mot 39, och hon går hälften så fort (ca 5 cm/s), vilket ändå blir lugnt.
- **En bugg att komma ihåg:** `sin(π)` i f32 blir lite negativ, och upphöjt till 1,4 blir det NaN. Det gjorde ett hål i skuggan under mammans fot. Klampa alltid med `.max(0.)` före `powf`.
- **Dinon är ett kort som tittar rakt fram**, även i utsikten över axeln. Där syns hon framifrån fast kameran står bakom henne. En baksida eller en vy snett bakifrån behövs för den bilden.
- **Mamman fälls stor på kartan** och de vikta palmerna och ormbunkarna syns längs papperets överkant. Det går för provet, men i ett avsnitt bör figurerna bli små klistermärken och de höga korten tonas bort innan de fälls.

## Bitar som bör flyttas till `kritan` (fframes-bok)

1. `kort()`: ett papperskort utan ljus med vridpunkten i nederkanten, genomskinligt med djup (för skärpedjupet), och `fall()` som fäller det mot kartan (`varld.rs`)
2. `form()`: en form i en färg med vit kant, mätt i px längs lutningen, för berg, kullar och kartfläckar (`varld.rs`)
3. Kontaktskuggan som bild och som kort under en sak (`skuggbild`)
4. Himlen som gradient och kullraderna ur en profil i världens x (`kulle_a`, `kulle_b`)
5. Kartan: papperet, platsfläckarna, prickvägen längs en spline och klistermärket från platt till 3D (`video.rs`: `vag`, märket)
6. Gången med fötter som står still (`figur.rs`: `ga`, `fart`, `L_VIS`), och `staende()` och `KORT_VB` för mamman (`mamma.rs`)
7. Ersättningen av FigurKorts material mot ett kort utan ljus som skriver djup, så att figurerna får exakta färger och skärpedjup
8. Kamerarörelserna som byggstenar: följ, tryck, kran längs en Catmull-Rom-spline i figurens egna punkter, bladdörrar, båge högst 10°, lyft till karta (`video.rs`: `kam`)
9. Ramen: pappersbrus och grå vinjett ovanpå 3D-bilden (`ram()`)

## Så görs nästa plats av den här

Det som byts är färgen, platsens egen sak och vyerna. Resten är samma kod.

1. **Färgen:** en ny `Palett` (himmel, mark, närmaste och bortre kullar, platsens nästa färg på kartan). Platsens färg bär marken och kartfläcken.
2. **Kullarna:** nya profiler för `kulle_a` och `kulle_b`. Sänkan läggs alltid så att Vattenfallsberget syns genom den. Berget flyttas närmare och blir större för varje avsnitt.
3. **Mellanlagret och platsens sak:** en ny `MELLAN`-lista (bild, x, z, höjd, spegling) med platsens egna växter och stenar, och platsens egen sak (en sjö, en grotta, ett bo) som ett kort eller en 3D-sak med skugga.
4. **Vyerna:** samma sju rörelser, men tiderna, var hon går och vem kranen klättrar på sätts efter manuset. Följet och utsikten pekar mot berget.
5. **Kartan:** platsens fläck där hon står, förra platsen och nästa plats som fläckar runt den, och vägen dras från förra platsen.

## Förslag till bibeln (`format/kritans-dinoaventyr.md`)

Inget är ändrat där. Det här bör läggas till i utseende- och kameradelarna:

- Vattenfallsberget syns bara om kullraderna har en sänka åt det hållet. Skriv in sänkan som en regel.
- Titeln i himlen tonar ut och glider upp när kameran börjar sjunka, annars hamnar den över palmkronorna.
- Kartan görs bäst så: korten fälls ner mot papperet bakifrån och framåt, och kameran glider samtidigt in över kartans mitt. Ett rakt lyft utan glidning lägger hjälten i bildkanten.
- Förgrundsbladen behöver mer oskärpa än resten (större maxblur) för att kännas nära. De fungerar bra som dörrar som öppnas.
- Utsikten över axeln kräver en baksida på hjälten, eller så görs den som en vy från sidan.
- Gången: farten räknas från stövelns mitt, inte från benets längd.
