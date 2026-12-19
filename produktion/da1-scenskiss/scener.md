# DA-1: åtta nya scener i Dis och motljus (skiss 2026-12-19)

Nyckelbilder att välja bland för kommande avsnitt av Kritans dinoäventyr. Stilen är exakt 101:s (`format/dinoaventyr-bildstil.md`): världen ritas av `avsnitt/101-var-ar-mamma/utkast-2/varld.js` (oförändrad), figurerna med samma tunna kant, ljuskant och line boil. Sidan med växlare: `index.html` (0 = alla, 1–8 = en scen, pilarna bläddrar). Kontaktark: `kontaktark-collage.jpg` (valt) och `kontaktark.jpg` (utan collage); `c` på sidan växlar.

**Collage (Sanna 19/12: "keep this"):** varje stort lager i landskapet (kullar, markremsor, sand, klippor) är ett eget pappersark med eget papper (fibrerna i `verktyg/papper-textur.png` med kontrast 3,2, soft-light 0,7, förskjutet och vridet per ark, varannat ark en aning ljusare) och en mjuk skugga längs överkanten (alfa 0,3, oskärpa 12 px, 4 px åt höger och 3 px upp). Figurer, gräs, saker och vatten får inget (inget korn på saker). `scen.html?c=1`, `rendera.mjs --collage`.

**Figurerna närmare kameran** (Sanna 19/12: annars ser de ut att sväva): 70 px lägre än gräsraden och 1,1 gånger högre, skuggan följer med (`NARA`, `STORRE`).

| # | Plats | Ljus | Berättelse den kan bära |
|---|---|---|---|
| 1 | **Vattenhålet** | mitt på dagen, svalt blått vatten som speglar himlen | triceratopsen dricker, dinon ser sig själv i vattnet; spegelbild, ringar |
| 2 | **Ormbunksskogen** | grön skugga, solkatter, ljusstrålar snett uppifrån | plattor sticker upp över buskarna: vem är det? stegosaurusen (gisspausen) |
| 3 | **Stranden** | ljus förmiddag, turkost hav, varm sand | spår i sanden, vågor som kommer och går, flygödlan visar vägen |
| 4 | **Grottan med ljus inifrån** | dagsljus ute, varmt guldljus inne genom ett hål i taket | vad lyser där inne? dinon tutar och ekot svarar; inte mörk |
| 5 | **Kvällen** | solnedgång, persika och rosa, lila berg, första stjärnan | sitta och titta på solen, godnatt, vila |
| 6 | **Regn och regnbåge** | svalt grått som ljusnar, regnbåge över Vattenfallsberget | regnet går förbi, pölar, regnbågens färger; stegosaurusen |
| 7 | **Boet med äggen** | tidig morgon, dagg som glittrar | räkna tre ägg, ett gungar: vems bo är det? |
| 8 | **Utsikten från berget** | högt och luftigt, molnen under oss | se långt: floden, ängen, vattenfallet; flygödlan flyger förbi |

## Att veta

- **Stegosaurusen och flygödlan** är platshållare: lagren ur `assets/karaktarer/stegosaurusen/` och `flygodlan/` staplade, utan rigg och ansikte i kod. Byts när riggarna är klara.
- **Kväll, regn och morgon** (5–7) ändrar paletten för riktning c bara i den här sidan (`PAL` i `scener.js`) och bygger om världen. Kvällen har dessutom en varm ton över bilden: den bryter mot "solen värmer högst 0,03", vilket seriebibeln tillåter för kvällsavsnittet.
- **Ormbunksskogen** har trädormbunkar: lång stam och en krona av åtta breda släta blad. Stilen stänger av ormbunkar i ängen, men en skog är en ny plats; säg om de ska se ut som palmerna i stället.
- **Grottan och boet är Flow-bilder (19/12).** Grottan: Sannas klippvägg och insida (`saker/original/`), urklippta med `saker/klipp.py` (väggen med genomskinlig öppning, `grotta-oppning.png` som mask för insidan). Bakom grottan står bergväggen ur Flow (`saker/bergvagg.png`, 1,45 gånger, foten vid marken, lite dis över). Det varma ljuset, strålen från hålet i taket och ljuset ut på marken ritas i kod. Boet: jordboet ur 099 (`assets/rekvisita/dinobo/original/dinobo-4-klipp.png`, utan vit kant; Sanna: *"use nest we used in prvious dino video"*), med Sannas tre ägg (`saker/agg-1..3.png`) mellan boet och dess främre kant. Boet och äggen går genom `iBild` (tunn kant, line boil); grottan ritas utan vit kant (Sanna 19/12: *"no white outline for cave"*). Prompterna står i `flow-prompter.md`.
- Stranden, skogen och utsikten har egna lager i `scener.js` (vatten, klippor, sand, hav, molnen under oss) i samma ordförråd: mjuka toningar, få stora former, dis mellan lagren, sol från vänster.
- Inga nya Flow-bilder eller ljud har gjorts.

## Rendera om

```
bash verktyg/rendera-plats.sh node produktion/da1-scenskiss/rendera.mjs [--bara 3,5] [--collage]
```
