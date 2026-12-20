# Flygödlan

**Internt namn:** Flisa (Sanna 2026-12-20). Bara i filer och anteckningar, sägs aldrig i film, sång eller YouTube-text.

**Art:** flygödla (pteranodon), flyger · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Riggad 2026-12-19, flygprovet väntar på Sannas granskning

> Gäst i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)): syns först som en skugga på marken och visar vägen uppifrån. Kallas alltid **flygödlan** i det som sägs, aldrig ett namn. Det sanna som syns: en flygödla, inte en dinosaurie, och den har ingen tand. Inte med i 101; behövs i ett senare DA-avsnitt (planen nämner avsnitt 7, *Uppför berget*). Bildstilen är *Dis och motljus* ([`format/dinoaventyr-bildstil.md`](../format/dinoaventyr-bildstil.md)).

**Lagren** (`assets/karaktarer/flygodlan/`, alla i samma 1024-ruta med runda leder, `lager.json`):
- **Ur Sannas helbild** `original/hel-sanna-2.jpg` (Flow, 2026-12-19), klippt av `klipp.py`: `kropp.png`, `huvud.png` (kam och övernäbb, ögat bortmålat), `kake.png` (undernäbben) och `vinge.png` (den närmre).
- **Svansen:** `klipp-svans.py` klipper ut `svans.png` ur kroppen, med rund led vid (683, 650), så att den kan vicka.
- **Munvrån och munnen:** `klipp-mun.py` målar bort leendets uppåtböj ur huvud och käke; vrån ritas i kod från (347, 507), där näbbens linje slutar. Skriptet tar också bort undernäbbens gamla kontur ur huvudlagret och fyller käkens urtag bakom mungipan med hud, så att munnen öppnar sig som ett rent V framför mungipan. Provsida: `rigg/mun-prov.html`.
- **Stående lager** ur en egen Flow-tagning, `original/hopvikt-flow-1.jpg` (Nano Banana 2.1, 0 krediter, 2026-12-19, prompten i `klipp-sta.py`). `klipp-sta.py` lägger dem i riggens ruta med ögat som fästpunkt (skala 0,964):
  - `vinge-vikt.png`: den hopvikta vingen med arm och hand.
  - `ben-sta.png`: två stående ben med platta fötter och långa rötter uppåt bakom magen.
  - `fotter.png`: flygfötterna, klippta ur kroppen.
- **Original:** de oklippta lagren ligger kvar i `original/` (`kropp-med-svans.png`, `kropp-med-fotter.png`, `huvud-med-mun.png`, `kake-med-mun.png`).

**Riggen** (`assets/karaktarer/flygodlan/rigg/`, canvas som dinons `dino-docka.js`):
- `flygodla-docka.js`: dockan. `FlygodlaDocka.ladda('../')`, `d.rita(ctx, läge, { kant })`, `d.lagst(läge)` (lägsta punkten, för marken), `d.fotter(läge)`, `UTTRYCK`, `blanda`. `skrog.js` (från `skrog.py`) är delarnas konturer.
- **Delarna, bak → fram:** bortre vingen, fötterna (`fotter` i luften, `ben-sta` när hon står, `sta` 0/1), svansen, kroppen, närmre vingen (eller `vinge-vikt` när vingarna är vikta), munnen, käken, huvudet. Ögat, brynet, munvrån, kinden och tåren ritas i kod.
- **Byten:** fötterna byts mot de stående benen när hon når marken (benen sträcks ner). Vingen byts till det hopvikta lagret mitt i vikningen (`fall` ≥ 0,6), och då göms bortre vingen bakom kroppen.
- **Bortre vingen** är den närmre vingen spegelvänd i kod (axeln gömd bakom halsen vid (482, 508)), 0,9 gånger så stor och lite mörkare. Den följer 0,06 s efter.
- **Vridpunkter:** nacken (454, 523), axeln (526,5, 531,5), käkleden (394, 517). Huvud och vinge sitter med rund led: delen och kroppen delar en cirkel runt vridpunkten, så inget glipar när de vrids.
- **Käken** öppnas till 20°. En mörk kil med tunga syns i glipan.
- **Ögat i kod** vid (396, 439), rx 17, ry 24, med glans, blink och `^` när hon är glad. Kinden (432, 486) blir rosigare när hon är glad.
- **Uttryck:** `lugn glad jatteglad kawaii forvanad orolig ledsen arg nyfiken somnig`.
  - `?ark=uttryck`: alla uttryck som stillbilder.
  - `?uttryck&nara`: hon står och byter uttryck, 1,8 s vart.
  - Uttrycken styr ögat (rund, kawaii, ledsen), brynet (`bryn`, `brynV`, `brynY`), munvrån (smil, stort, rak, ledsen, arg, orolig, o), käken, ögonlocket, kinden och en tår.
  - Arg är surt, inte läskigt: tunga lock, brynet ner framtill, rosiga kinder.
- **Vikta vingar** (`fall` 0–1): först viks den utfällda vingen i kod (vrids bakåt, blir kortare och smalare), sedan byts den till det riktiga hopvikta lagret.
- **Svansen** (`svans`, + = spetsen ner) gungar lugnt ±3° i vila och följer gungningen efter i flykten. Den dippar när hon landar och viftar lite när hon är glad.
- **Vit kant** i kod: 3 px + 1 % av figurens höjd i bild (skillen `vita-kanter`). Kontrollen mäter den i bilden: 7 px vid 447 px höjd, regeln ger 7,5. Line boil: 2,5 px, ny brusbild 6 gånger/s.

**Flygprovet** (`rigg/rigg.html`, 14 s i en loop, `window.rita(t)`, `?nara` = närbild, `?vit` = enfärgad botten):
- **0–5,6 s, flyga och glida:** lugna vingslag ±22° med 1,2 s per slag. Hon lyfts lite på nedslaget, och huvudet följer 0,1 s efter. Mellan 2,4 och 4,4 s glider hon med vingarna lite uppe och sjunker 30 px.
- **5,6–7,6 s, landa:** ögonen tittar ner mot marken först. Sedan kommer två lugna bromsslag (±20°, 1 s per slag) med nosen upp. De stående benen sträcks ner när hon når marken, och kroppen sjunker ihop lite.
- **7,6–8,2 s:** vingarna viks till det hopvikta lagret.
- **8–11 s, stå:** hon andas, tittar fram mot oss, ropar med öppen näbb och blir glad.
- **11–14 s, lyfta:** vingarna fälls ut, hon tar sats och flyger iväg. Fart och höjd går ihop med loopens början.
- **Filmer:** `prov/flygodlan-flyg.mp4` (`bash verktyg/rendera-plats.sh node assets/karaktarer/flygodlan/rigg/rendera.mjs`) och `prov/flygodlan-uttryck.mp4` (samma skript med `<ut.mp4> 18 "uttryck&nara"`).
- **Kontaktark:** `node rigg/stills.mjs <ut.jpg> [fråga] t1 t2 …`.
- **Kontroll:** `node assets/karaktarer/flygodlan/rigg/kontroll.mjs` letar efter ryck (60 fps) och kollar att ingen del går under marken och att fötterna står i marken när hon står. Den kollar också att inget snurrar (kropp och huvud högst 15°, vingen högst ±30° och 130°/s) och mäter den vita kanten. Det ska stå `rent` under ryck, mark och lugnt.
- **Inte gjort än:** gå på marken (pteranodon gick på alla fyra, med vingarnas händer som framben).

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
Klippta ur två helbilder, flygande (`klipp.py`, `klipp-svans.py`, `klipp-mun.py`) och stående (`klipp-sta.py`). Bortre vingen, ögat, brynet, munvrån, kinden och tåren görs i kod.

```delar
body, tail, head with crest and upper beak, lower beak, near wing, folded wing, standing legs, flying feet
```

## Prompt
Sannas tagning i Google Flow 2026-12-19, med hjältens bild som referens för tekniken (`assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/figurer/prompter.md`).

```prompt
A friendly, gentle little flying reptile from the time of the dinosaurs, gliding through the air with both wings spread wide: a small plump body, a round head with a long softly rounded toothless beak and one long smooth rounded crest pointing backwards from the top of the head, two wide soft triangular skin wings with rounded tips, two tiny feet tucked under the body, a very short tail. Body and head soft peach orange (#F2A46C), pale cream chest and wing membranes (#FCEBD3), crest and wing edges in deeper warm orange (#E07A3E). Only three colours, no pattern. A black oval eye with one tiny white shine dot, a small happy smile and a soft blush cheek. Seen from the side, facing left, flying level. No teeth, no claws, nothing sharp, every tip softly rounded, no feathers.
```
