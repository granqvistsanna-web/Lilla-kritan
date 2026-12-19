# Vrida huvudet, vända sig och gå mot kameran – prov 19/12

Utforskning, inte riggen. Sidan `vrid-prov.html` (`?prov=namn`), rendering `node vrid-render.mjs [prov …]` → `prov/vrid/<prov>.mp4` och `<prov>-kontakt.jpg` (2,5 bilder/s). Filmerna är inte i git (*.mp4), kontaktarken är det.
**I riggen sedan 19/12:** h2 = `tittaKamera` (4,5 s) och POSER.kamera, h3 = `tittaBakat` (5 s) och POSER.bakat, båda i poser.html. Krok i `dino-docka.js` (bara tillägg): `ansX` (ansiktet glider, px), `ansSk` (ansiktet trycks ihop i x), `huvSpeg` (> 0,5 = huvudlagret spegelvänt, tittar bakåt).

| Prov | Vad | Bedömning |
|---|---|---|
| h1_ogon | ögonen + liten nick mot kameran | fungerar, minsta steget |
| h2_ansikte | ansiktet glider 44 px mot huvudets mitt, trycks ihop 12 % | fungerar: huvudet läses som vridet mot tittaren. Huvudlagret är redan 3/4, så det bär |
| h3_bakat | halsen bakåt, huvudet byts till spegelvänt i ett blink | fungerar bra: piggarna hamnar på rätt sida (bakhuvudet) |
| v1_klipp | går vänster, klipp, går höger | fungerar, billigast |
| v2_bakom_buske | byter sida bakom en buske | fungerar men tar ca 10 s i gångtakt (hela kroppen måste in) |
| v3_hoppvand | byte i luften, i ett blink, med kritgnistor | huvudet hoppar från vänster till höger på en bild; bryter nog mot "snurrar inte" |
| g1_diagonalt | går i profil snett mot kameran, växer, stannar, tittar (h2) | fungerar som fusk; fötterna glider lite när den växer |
| g2_fusk_framifran | profilen ihoptryckt som framvy | ser fel ut, visar varför nya lager behövs |

Sidofynd: i `hoppa` (lyft 74) klipps huvudets topp i lagrens 1344×756-duk (huvudet når y ≈ 0). Provet sänker hoppet till 75 %.

## Nya lager för en riktig framvy (om Sanna vill gå rakt mot kameran)
Samma stil, vit kant, lång rot på allt som går in bakom kroppen:
1. **kropp-fram** – päronformad kropp framifrån med den ljusa magen i mitten och halsens rot uppe i mitten (halsen kan vara egen bit: **hals-fram**, rak, lång rot ner i kroppen).
2. **huvud-fram** – symmetriskt, tomt ansikte (ögon och mun ritas i kod som nu), piggkammen som tittar upp bakom huvudet.
3. **ben-fram-v / ben-fram-h** – två korta framben framifrån (tassarna mot kameran), lång rot uppåt.
4. **ben-bak-v / ben-bak-h** – bakbenen, bara fötterna syns ut bredvid/bakom frambenen.
5. **svans-fram** – svansspetsen som sticker ut bakom kroppen åt ena sidan (vickar).
Bakifrån (går ifrån kameran) behöver samma uppsättning bakifrån. En 3/4-uppsättning (kropp, huvud, fyra ben, svans snett framifrån) räcker ofta längre än en rak framvy och kan blandas med profilen.
