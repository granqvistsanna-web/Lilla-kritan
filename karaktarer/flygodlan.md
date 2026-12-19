# Flygödlan

**Art:** flygödla (pteranodon), flyger · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Riggad 2026-12-19, flygprovet väntar på Sannas granskning

> Gäst i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)): syns först som en skugga på marken och visar vägen uppifrån. Kallas alltid **flygödlan** i det som sägs, aldrig ett namn. Det sanna som syns: en flygödla, inte en dinosaurie, och den har ingen tand. Inte med i 101; behövs i ett senare DA-avsnitt (planen nämner avsnitt 7, *Uppför berget*). Bildstilen är *Dis och motljus* ([`format/dinoaventyr-bildstil.md`](../format/dinoaventyr-bildstil.md)).

**Lagren** (`assets/karaktarer/flygodlan/`): Sannas helbild `original/hel-sanna-2.jpg` (Flow, 2026-12-19), klippt av `klipp.py` i `kropp.png` (med fötter och svans), `huvud.png` (kam och övernäbb, ögat bortmålat), `kake.png` (undernäbben) och `vinge.png` (den närmre). Alla i samma 1024-ruta, med runda leder (`lager.json`). Byts mot egna Flow-lager per del om de görs.

**Riggen** (`assets/karaktarer/flygodlan/rigg/`, canvas som dinons `dino-docka.js`):
- `flygodla-docka.js`: dockan. `FlygodlaDocka.ladda('../')`, `d.rita(ctx, läge, { kant })`, `d.lagst(läge)` (lägsta punkten, för marken), `d.fotter(läge)`, `UTTRYCK`, `blanda`. `skrog.js` (från `skrog.py`) är delarnas konturer.
- **Delarna, bak → fram:** bortre vingen, kroppen, närmre vingen, munnen, käken, huvudet, ögat och kinden.
- **Bortre vingen** är den närmre vingen spegelvänd i kod (axeln gömd bakom halsen vid (482, 508)), 0,9 gånger så stor och lite mörkare. Den följer 0,06 s efter.
- **Vridpunkter:** nacken (454, 523), axeln (526,5, 531,5), käkleden (394, 517). Huvud och vinge sitter med rund led: delen och kroppen delar en cirkel runt vridpunkten, så inget glipar när de vrids.
- **Käken** öppnas till 20°. En mörk kil med tunga syns i glipan.
- **Ögat i kod** vid (396, 439), rx 17, ry 24, med glans, blink och `^` när hon är glad. Kinden (432, 486) blir rosigare när hon är glad.
- **Uttryck:** `lugn glad forvanad nyfiken somnig` (`?ark=uttryck`).
- **Vikta vingar** (`fall` 0–1): vingen vrids bakåt och blir kortare och smalare längs sin egen axel, som när den viks ihop.
- **Vit kant** i kod: 3 px + 1 % av figurens höjd i bild (skillen `vita-kanter`). Kontrollen mäter den i bilden: 7 px vid 447 px höjd, regeln ger 7,5. Line boil: 2,5 px, ny brusbild 6 gånger/s.

**Flygprovet** (`rigg/rigg.html`, 14 s i en loop, `window.rita(t)`, `?nara` = närbild, `?vit` = enfärgad botten):
- **0–5,6 s, flyga och glida:** lugna vingslag ±22° med 1,2 s per slag. Hon lyfts lite på nedslaget, och huvudet följer 0,1 s efter. Mellan 2,4 och 4,4 s glider hon med vingarna lite uppe och sjunker 30 px.
- **5,6–7,6 s, landa:** ögonen tittar ner mot marken först. Sedan kommer två lugna bromsslag (±20°, 1 s per slag) med nosen upp. Fötterna når marken vid 7,6 s, och kroppen sjunker ihop lite.
- **7,6–8,2 s:** vingarna viks.
- **8–11 s, stå:** hon andas, tittar fram mot oss, ropar med öppen näbb och blir glad.
- **11–14 s, lyfta:** vingarna fälls ut, hon tar sats och flyger iväg. Fart och höjd går ihop med loopens början.
- **Flygprovet som film:** `prov/flygodlan-flyg.mp4` (`bash verktyg/rendera-plats.sh node assets/karaktarer/flygodlan/rigg/rendera.mjs`). Kontaktark: `node rigg/stills.mjs <ut.jpg> [fråga] t1 t2 …`.
- **Kontroll:** `node assets/karaktarer/flygodlan/rigg/kontroll.mjs` letar efter ryck (60 fps) och kollar att ingen del går under marken och att fötterna står i marken när hon står. Den kollar också att inget snurrar (kropp och huvud högst 15°, vingen högst ±30° och 130°/s) och mäter den vita kanten. Det ska stå `rent` under ryck, mark och lugnt.
- **Inte gjort än:** gå på alla fyra på marken (vingarna som framben). Lagren har fötterna i flygläge, så hon står på dem. Gången behöver troligen eget lager för vingen hopvikt.

## Utseende
- Form: liten rund kropp, runt huvud med lång, mjukt rundad näbb utan tänder och en lång rundad kam bakåt, två breda mjuka vingar med rundade spetsar, två små fötter under kroppen, kort svans.
- Färger: persikoorange kropp och huvud (`#F2A46C`), gräddvit bröst och vingar (`#FCEBD3`), kam och vingkanter i djupare varm orange (`#E07A3E`).
- Kännetecken: kammen och de breda vingarna. Siluetten känns igen som skugga på marken.

## Personlighet
- Glad och nyfiken. Ser allt uppifrån och visar vägen.

## Röst och repliker
- Röst: inga ord. Ett kort, mjukt rop med öppen näbb.
- Återkommande replik: inga (berättaren kallar den "flygödlan").
- Ljud: vingsus i lugn takt, ett mjukt rop.

## Cut out-delar
Klippta ur en helbild (`klipp.py`). Bortre vingen, ögat, kinden och munnen görs i kod.

```delar
body with feet and tail, head with crest and upper beak, lower beak, near wing
```

## Prompt
Sannas tagning i Google Flow 2026-12-19, med hjältens bild som referens för tekniken (`assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/figurer/prompter.md`).

```prompt
A friendly, gentle little flying reptile from the time of the dinosaurs, gliding through the air with both wings spread wide: a small plump body, a round head with a long softly rounded toothless beak and one long smooth rounded crest pointing backwards from the top of the head, two wide soft triangular skin wings with rounded tips, two tiny feet tucked under the body, a very short tail. Body and head soft peach orange (#F2A46C), pale cream chest and wing membranes (#FCEBD3), crest and wing edges in deeper warm orange (#E07A3E). Only three colours, no pattern. A black oval eye with one tiny white shine dot, a small happy smile and a soft blush cheek. Seen from the side, facing left, flying level. No teeth, no claws, nothing sharp, every tip softly rounded, no feathers.
```
