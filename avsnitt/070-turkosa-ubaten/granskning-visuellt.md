# 070 Turkosa sången – visuell granskning (2026-12-02)

Underlag: grovklippet `film/avsnitt-070-grovklipp.mp4` (200,4 s), en bild per 2 s i `granskning/visuellt/ark-grovklipp-1…4.jpg` (tiderna i arken är avsnittstid), jämfört med de färdiga 008, 012 och 013.

**Huvudfyndet:** i systersångerna står fordonet mot en **komplementfärg** och en annan valör: lila cykel mot gult, röd brandbil mot turkos och rosa, blå tåg mot grönt. I 070 står den turkosa ubåten nästan överallt mot **blått i samma ljushet**. Mätt i grovklippet: skrovet har L\* 73, revets vatten bakom ubåten L\* 64–72 och discots vägg L\* 67. Turkost är hjälten i varje bild, men det syns inte, eftersom ingenting kring det är mörkare eller varmare.

Proven ligger i `prov/visuellt/<namn>-fore|efter/`. Varje efter-sida är en kopia av scensidan plus en `over.js` som laddas efter `kit.js` (eller efter discots `scen.js`) och bara ändrar i webbläsaren. Scenerna, `kit.js` och `satt-ihop.sh` är orörda. Stillbilderna gör man med `node scener/render.mjs prov/visuellt/<namn> <scentid…>`. Tiderna räknas från scenens början, inte i sångtid.

---

## 1. Revet: mörkare vatten, varma koraller bakom ubåten och ubåten på en tredjedel ★ prov

**Före** (ark 1–2, 0:54–0:58, 1:04, 1:16, 2:42–2:48): ubåten flyter mitt i bild i tomt, ljust blått vatten. I halvnära bilderna syns korallerna bara som spetsar i nederkanten. Två tredjedelar av bilden är en jämn gradient, och skrovet har samma ljushet som vattnet.

**Varför:** turkost syns tydligare mot mörkare blått, och de korallrosa och orange korallerna är komplementfärgen. När båda ligger bakom ubåten lyfter den, som brandbilen mot det turkosa i 013.

**Provet:** `granskning/visuellt/fore-efter-1-revet.jpg` (vers 2, bild 11–16). Vattnet bakom ubåten går från L\* 69 till 46–54.

**Ändra i `scener/kit.js`:**
- `UR = { x: 900, y: 440, k: 0.7 }` → `{ x: 760, y: 500, k: 0.7 }`. Ubåten hamnar på vänstra tredjedelen med plats framför nosen, och närmare revet.
- `REV_BAK`: skala ×1,7 (t.ex. `korall-rosa … .62` → `1.05`). Lägg till `['korall-orange', 160, 992, 1.0, 6]`, `['hjarnkorall', 1080, 996, .85, 7]` och `['korall-rosa', 1800, 992, 1.05, 8]`.
- I `_sida/index.html`, `#dis-rev`: `flood-opacity=".38"` → `".2"`, så att korallerna i mitten blir varma i stället för blågrå.
- Lägg ett nytt lager **mellan `revplatta` och `revljus`** i `revBak`: en rektangel som täcker vattnet (y ≤ 958) med `mix-blend-mode:multiply` och en lodrät gradient `#FFFFFF` 0 → `#D3E2F5` .22 → `#9DBBE2` .6 → `#86A8DA` 1. Ytan och strålarna överst förblir ljusa. Koden finns i `prov/visuellt/revet-efter/over.js`.
- Kontrollera bild 08 (ubåten glider ner uppifrån), 18 (korallbågen) och fiskbågen i 09 efter flytten. `UR.x` styr också närbilderna via `narStor`.

## 2. Discot: väggen mörkare än golvet, så att dansarna och bubblan syns ★ prov

**Före** (ark 3, 1:50–2:16): väggen och golvet har samma mellanturkos (L\* 66–67). Den turkosa såpbubblan, som är överraskningen, försvinner mot väggen (2:06), och bilden blir platt. I 008 och 013 är väggen ljus och golvet mättat; i 012 är väggen djupblå.

**Provet:** `granskning/visuellt/fore-efter-2-discot.jpg` (`?v=mork`, standard). Väggen går ner till L\* 45 med en varm glöd mot golvet. Discoljusets varmvita käglor och prickar syns då av sig själva, utan mer färgat ljus. Bubblans kant står mot mörkt.
Alternativet `?v=ljus` (ljus mintvägg och mättat golv, som Lila och Röda) finns på samma sida (`prov/visuellt/discot-efter/index.html?v=ljus`) men är inte renderat. Jag rekommenderar den mörka väggen för bubblans skull.

**Ändra i `scener/discot/index.html`:** direkt efter `<image href="../lager/disco/disco-turkos.png">` lägger du
`<rect width="1920" height="691" fill="url(#morkvagg)" style="mix-blend-mode:multiply" clip-path="url(#vaggen)"/>`
med gradienten `morkvagg` `#3F7E86` 0 → `#5A9CA2` .7 → `#8CC4C2` 1. Gör `#sapa` tydligare: stoppen vid .86 → `stop-opacity .42`, vid 1 → `.75`.

## 3. Stranden: klarblå himmel, med diset bara vid horisonten ★ prov

**Före** (ark 1, 0:20–0:40, och ark 4, 2:54–3:04): halvnära bilderna klipper bort himlens topp, så att bara diset syns bakom tornet, och det läses som grått (`#E1DDDC`, L\* 88). Strandbilderna ser blekta ut, mot regeln om kraftiga bakgrunder.

**Provet:** `granskning/visuellt/fore-efter-3-stranden.jpg`. Bakom tornet syns nu blått (`#B2D5F5`), och diset ligger kvar som ett varmt band vid horisonten.

**Ändra i `scener/_sida/index.html`, `#himmel`:** `#A9D2FF 0 / #CFE6FF .5 / #FFE6D0 1` → `#4FA6F2 0 / #93CCFF .6 / #CDE7FF .86 / #FFE6CF 1`. Kör sedan `bash scener/ny-sida.sh`. Havet (`HAV`, L\* 39) är redan bra mot skrovet; låt det vara.

---

## 4. 3-2-1-märkena krockar med solen

0:36 och 2:24: de gyllene märkena (x0 690, y 230) hamnar bredvid den gula solen, och i helbild läses solen som ett fjärde märke. **Ändra:** flytta solen i `strandBak` från `[330, 200, 80]` till `[1640, 150, 64]` (motsatt sida och mindre), eller lägg märkena på `tre21(…, x0 = 1140, y = 200)` när kameran är i helbild.

## 5. Djupet ska synas i färgen: strand → rev → djupt → disco → strand

Refräng 2 ska vara "djupare, blåare ljus", men `revFram` lägger bara `#1C3F9E` med opacitet `.2 * djup`, och det syns knappt (ark 2, 1:16–1:34 mot 0:46). **Ändra:** `.2` → `.38` och strålarna `(1 - .5 * djup)` → `(1 - .7 * djup)`. Med förslag 1 blir rytmen ljus strand → mellanblått rev → mörkblått djup → mörkt turkost disco med varmt ljus → varm strand vid kvällen (`o.kvall` i hej då).

## 6. Bubbelövergången är en blek tom bild

2:50 (och 0:42, 1:36): en hel bildruta i ljust gråblått med några ringar. **Ändra** i `bubbelvagg` (`kit.js` rad 271): väggens fyllning `#BFE6FA` (både rektangeln och kantcirklarna) → `#7FD9CC`, och de små bubblorna `fill="#E8F7FF"` → `fill="url(#bubbelglans)"`. Övergången bär då avsnittets färg, som kritsvepen gör.

## 7. Vinjett i revet och på stranden

Ingen vinjett syns i sångscenerna, så blicken glider ut mot de ljusa kanterna (premium-finputs: högst 0,14). **Ändra:** en radiell `#0E2A5A` med opacitet 0 i mitten och 0,10 i hörnen i `over` (kit.js `O()`), i revet och på stranden, men inte i discot (där finns papperstexturen och ljuset redan).

## 8. Halvnära på elefanten och alpackan: luft till höger, för trångt till vänster

0:18–0:20 och 3:00–3:04: paret står till vänster och skär varandra. Höger halva är tomt hav. **Ändra** i `stranden/film.js` och `hejda/film.js`: kameran till cx +120, så att paret hamnar på vänstra tredjedelen och ubåten skymtar ute på havet till höger. Det ger ett djup i tre lager: figurer, ubåt och horisont.

---

**Det som redan fungerar:** närbilderna i fönstret (0:48–0:52, 1:12–1:14) är starka. Kritirisen mot `#0E3A37` på slutet är snygg. Havets mörkblå mot skrovet på stranden ger bra kontrast. De vita kanterna ser jämna ut i alla utsnitt. Jag har inte rört dramatiken eller mjukheten; det granskar drama-070.
