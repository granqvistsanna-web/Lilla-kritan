# Shorts på alla språk, 26 dec 2026

En rad per svensk short som är live, schemalagd, klar eller till granskning. Arkiverade är inte med. Skrivs av `produktion/youtube/shorts/sprak/tabell.py`.

## Överlämning, 26 december kl. 12 (läs det här först)

Skriven för en ny session som inte har sett den gamla. Uppdraget, med Sannas ord 26/12: *"se till att shorts finns för alla språk också"*: de svenska shortsen ska finnas på engelska (Tiny Crayon TV), tyska (Kleine Kreide) och polska (Mała Kredka) där filmen eller rösten finns. **Klart** = varje rad i tabellerna är ifylld, alla nya shorts är kontrollerade och ligger på feedbacksidan, och en kort svensk rapport finns (hur många per språk, vad som saknas och varför).

**Läget:** 56 av 157 shorts är gjorda (30 en, 13 de, 13 pl). 101 är kvar (11 en, 45 de, 45 pl), alla 2D-avsnitt. **Renderpaus sedan 11:45 på Sannas ord. Inget är igång och inget startar av sig självt.**

Alla kommandon körs från repots rot. Texten här ligger i `produktion/youtube/shorts/sprak/overlamning.md`. Ändra den där och kör `tabell.py`: ändringar direkt i `shorts-sprak-2026-12-26.md` skrivs över.

### Regler som gäller
- Bara Sanna bestämmer om: commit och push, uppladdning och schemaläggning på YouTube, nya inspelningar (ElevenLabs har 0 krediter till 28/12), musik och att ta bort filer för gott.
- Alla renderingar går genom `verktyg/rendera-plats.sh` (`ko.sh` och `gor.py` gör det själva). En arbetare på dagen, två 22–07. Under 17 GB ledigt väntar kön själv.
- Publicerade svenska shorts byts inte ut. Inga djurnamn på något språk.
- Filmerna (`*.mp4`) ligger inte i git, bara på den här datorn. Det gäller också `aldre/`.

### Starta kön igen (först när Sanna säger kör)
1. Pausen är filen `/tmp/lk-render-paus`. Den tas bort av MANAGER eller på Sannas ord. Den försvinner också om datorn startas om, och det betyder inte att hon har sagt kör.
2. Kolla att inget redan kör: `ps -axo pid,command | grep shorts/sprak`
3. Arbetare 1: `nohup nice bash produktion/youtube/shorts/sprak/ko.sh produktion/youtube/shorts/sprak/ko1.txt >/dev/null 2>&1 &`
   Vill man vänta på en lugn dator (belastning under 30 i tio minuter och ingen i kö): byt `ko.sh` mot `starta.sh`.
4. Kontrollen av varje färdig film: `nohup bash produktion/youtube/shorts/sprak/qa.sh produktion/youtube/shorts/sprak/ko1.txt.logg >/dev/null 2>&1 &`
5. Arbetare 2, bara om två arbetare är okej på natten: samma som punkt 3 med `ARB=2` före `nice`. Den väntar själv till kl. 22.

Kön hoppar över rader som har `KLAR ID SPRÅK` i `ko1.txt.logg` och provar det som föll en gång till sist. Loggen är alltså minnet av vad som är gjort: ta inte bort den. Sex rader står två gånger i `ko1.txt`; det gör inget. Ändra `ko.sh` bara genom att byta hela filen med `mv`, annars läser en igångvarande kö fel.

### Gjort och granskat
- **Boken:** 41 shorts, alla rader i den första tabellen utom 078 på tyska och polska, som väntar på film. Engelska har status `granska` (väntar på Sanna), utom 090-1 som är `pagar`. Tyska och polska är `klar` efter extra kontroll av en fristående subagent, utom 075-3 och 090-1 (se nedan).
- **2D, engelska:** 15 shorts: 020-3, 021-3, 022-2, 022-3, 023-2, 023-4, 024-1 till 024-4, 026-2 och 027-1 till 027-4. Alla är granskade och korten har status `granska`.
- **Kamerahoppet** på glidningens första ruta är rättat i `produktion/three-rum/popupbok/uppslag.js` (`sikta()`) och i alla stående bokshorts utom 075-3 en/de/pl.

### Kvar i kön
- **Görs om med nytt utsnitt, engelska:** 026-1, 026-3, 026-4, 028-1 och 028-2. En film med det gamla utsnittet ligger redan i mappen. Den ska inte användas och har inget godkänt läge; tabellen säger därför "saknas". Filmen skrivs över när kön går.
- **Nya, engelska:** 028-3 (föll en gång när kön stoppades), 028-4 och 029-1 till 029-4.
- **Tyska och polska:** alla 45 2D-shorts på varje språk.
- Titlar och texter för alla 101 finns redan i `texter.json`. De tyska och polska texterna till dem ska läsas i extrakontrollen.
- De nya utsnitten (026-1, 026-3, 026-4, 028-1 till 028-4, 029-1 till 029-3) är bara sedda på engelska stillbilder, inte i film. Titta extra på dem i första omgången, på alla tre språken.
- **Kör inte `gor.py plan` för de avsnitten** utan att köra `node produktion/youtube/shorts/sprak/sikte2d.mjs produktion/youtube/shorts/sprak/vyer-jobb.json` efteråt: planen skriver annars över utsnitten (`kam`) i `klipp.json`.

### Så granskas en omgång (ungefär tio filmer i taget)
1. `python3 produktion/youtube/shorts/sprak/koll.py ID-SPRÅK …` (t.ex. `028-3-en`): varje replik hörs hel och på rätt tid.
2. Rapporterna i `sprak/qa/*.txt` (raderna ska vara tomma efter kolon) och kontaktarken `sprak/qa/*-qa.jpg`. Titta på arken: syns det som sägs?
3. `python3 produktion/youtube/shorts/sprak/par.py 028-3 …` lägger den stående filmen bredvid det liggande avsnittet (bara engelska). Det visar om något viktigt hamnat utanför bilden.
4. `python3 produktion/youtube/shorts/sprak/texter.py skriv` skriver `texter.md`, och `texter.py kort ID-SPRÅK …` lägger korten (engelska `granska`, tyska och polska `pagar`).
5. Tyska och polska: en ny Claude-subagent som inte gjort filmerna kontrollerar bild, ljud, språk och text. Därefter `python3 verktyg/feedback.py status klar JP-short-ID-SPRÅK`. Kortet måste finnas innan status kan sättas. Tyska också med skillen `tysk-ljudkoll`.
6. `python3 produktion/youtube/shorts/sprak/tabell.py` uppdaterar tabellerna.

### Väntar på gårdsfilmerna (075, 076, 077, 080 och 090)
Rendera inget från dem förrän deras scener är klara. Gårds-QA:n (rapporter i `produktion/qa/bondgarden/`) skulle skicka ändrade tider, en film i taget. **Inga tider har kommit än.** 077 byggs dessutom om i fframes, så dess shorts kan behöva en annan väg än `gor.py`, som renderar three.js-scenen.
1. När en film är klar: jämför ändringarna med klippens tider i `klipp.json` (`a`–`b` i scentid, `off` till filmtid) och se vilka shorts som visar något gammalt. Gör bara om de bitarna med `foga-hopp.py`, eller hela shorten om tiderna flyttats. Det gäller även de svenska stående i `avsnitt/NNN-*/shorts/`.
2. **075-3 en, de och pl:** ett litet kamerahopp vid 0,6 s är kvar. Om scenens tider är oförändrade: `PYTHONDONTWRITEBYTECODE=1 python3 produktion/youtube/shorts/sprak/foga-hopp.py produktion/youtube/shorts/sprak/bitar-075-3.json`. Fogen vägrar inte själv om scenen ser annorlunda ut, så läs dB-talen den skriver ut (den svenska gav 44). Lägg sedan om korten. Tyska och polska är annars godkända av extrakontrollen och kan bli `klar`.
3. **090-1 en, de och pl:** underkänd bild. Släpvagnen är nästan utanför bilden när hon säger "rein in den Anhänger" / "na przyczepę". Rätta siktet när scenen är klar (den kan ändras fram till att 090 blir offentlig 10 januari). Den svenska 090-1 har troligen samma fel, inte kontrollerat. Korten ligger kvar som `pagar`.

### Språkfrågor som ingen har bedömt
Ljudkontrollen larmade på uttalet i de här orden. Ingen har lyssnat och bestämt om de är fel. Rösten kommer ur de färdiga avsnitten, så ett fel finns i avsnittet också.
- **Polska:** 066 *Chcesz*, 073 *prowadzą*, 075 *gdzie*, 076 *w stodole* och *pobawimy*, 077 *zjeść*, 080 *Ptaszek*, *Ojej! Ptaszek je marchewki!* och *Nie, nie, ptaszku!*
- **Tyska:** 077-1 *Napf*, *Hunger* och *Milch*, 077-2 *mampf*
- Uttalet i 075-3 och 090-1 (de, pl) är inte lyssnat på av extrakontrollen.

### Att ta upp med Sanna
- Sånger på tyska och polska: ska refrängerna översättas? Tills dess görs inga.
- Svenska 075-2 och 075-3 har ändrad text ("bakom höstacken", "bakom trädet"). Är de redan schemalagda på YouTube måste texten bytas där också.
- Tyska 066-1 och 073-3 länkar till avsnitt som blir offentliga 2 februari och 13 januari 2027. Ta bort länkraden om shorten går ut före.
- Svenska texten till 080-shortsen saknar krediten för ljudet (CC BY, jorickhoofd).
- De publicerade svenska 026, 028 och 029 har samma svaga utsnitt som rättats i språken (stickprov). De är lämnade.
- 021-3 kunde få ett bättre utsnitt, frivilligt.
- `aldre/` har ungefär 29 tidigare filmer som kan städas när hon godkänt de nya.

### Sist
`python3 verktyg/prompt.py --lista` är inte körd för det här arbetet. Kör den, uppdatera tabellen och skriv rapporten.

### Filerna i `produktion/youtube/shorts/sprak/`
`gor.py` (plan, stillbilder, rendering), `klipp.json` (planen, läses vid varje start), `sikte2d.json` och `sikte2d.mjs` (egna utsnitt i 2D), `ko.sh`, `starta.sh`, `ko1.txt` och loggen (kön), `qa.sh`, `koll.py`, `par.py`, `koll-hopp.py`, `mat-kamera.mjs` och `vyer.mjs` (kontroller), `foga-hopp.py` (byter korta bitar i en färdig film), `texter.json`, `avsnitt.json` och `texter.py` (YouTube-texter och kort), `tabell.py` (den här filen).


## Bokens shorts, stående i helskärm

| Short | sv går ut | en | de | pl |
|---|---|---|---|---|
| 064-2 rulla-rulla-snoboll | 26 dec | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd |
| 066-1 en-rod-pulka | 28 dec | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd |
| 073-3 vems-spar-ar-det | 30 dec | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: schemalagd |
| 075-1 en-rod-lada | 31 dec | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 080-1 vattna-vattna | 1 jan | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 076-1 tre-kattungar | 2 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 078-1 dropp-dropp | 4 jan | **gjord i natt**, kort: schemalagd | väntar på film | väntar på film |
| 077-1 skalen-ar-tom | 5 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 075-2 vem-sager-mu | 7 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 078-2 ett-lov-som-gar | 9 jan | **gjord i natt**, kort: schemalagd | väntar på film | väntar på film |
| 080-2 en-bla-och-en-rod-fagel | 10 jan | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 076-2 vad-ska-hunden-leka-med | 12 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 077-2 kon-vill-ata-forst | 14 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 075-3 vem-sager-noff | 16 jan | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 090-1 asnan-ater-det-gamla-hoet | från 18 jan | **gjord i natt**, kort: pagar | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |

## 2D-avsnitten (alla live på svenska)

| Short | sv | en | de | pl |
|---|---|---|---|---|
| 020-1 grisen-badar-1-i-badkaret | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 020-2 grisen-badar-2-var-ar-leran | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 020-3 grisen-badar-3-plask-plask | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 021-1 hunden-leker-2-en-stege | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 021-2 hunden-leker-1-var-ar-bollen | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 021-3 hunden-leker-3-kliv-kliv-hopp | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 022-1 kaninen-frukost-1-en-banan | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 022-2 kaninen-frukost-3-tittut | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 022-3 kaninen-frukost-4-var-ar-glaset | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 022-4 kaninen-frukost-2-mjolkmustasch | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 023-1 bjornen-hander-1-hal-tval | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 023-2 bjornen-hander-3-gnugga | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 023-3 bjornen-hander-2-var-ar-honungen | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 023-4 bjornen-hander-4-klapp-klapp | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 024-1 lammet-klar-1-en-rod-mossa | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 024-2 lammet-klar-2-tittut | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 024-3 lammet-klar-3-var-ar-stovlarna | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 024-4 lammet-klar-4-stamp-stamp | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 026-1 zebran-1-en-kudde | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 026-2 zebran-2-tittut | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 026-3 zebran-3-god-natt-lampan | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 026-4 zebran-4-var-ar-nallen | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 027-1 zebran-plockar-1-en-korg | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 027-2 zebran-plockar-2-en-radio | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: pagar | **gjord i natt**, kort: klar |
| 027-3 zebran-plockar-3-ett-tva-i-korgen | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 027-4 zebran-plockar-4-var-ar-bollen | live | **gjord i natt**, kort: schemalagd | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 028-1 sanden-1-en-hink | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 028-2 sanden-2-hinkhatt-och-sandkakor | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 028-3 sanden-3-var-ar-spaden | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 028-4 sanden-4-plask-plask | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 029-1 applen-1-en-korg | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 029-2 applen-2-vips-i-korgen | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 029-3 applen-3-var-ar-applet | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 029-4 applen-4-tittut | live | **gjord i natt**, kort: granska | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 046-1 doktorn-1-dunk-dunk | live | finns sedan tidigare | **gjord i natt**, kort: pagar | **gjord i natt**, kort: pagar |
| 046-2 doktorn-2-gapa-aaa | live | finns sedan tidigare | **gjord i natt**, kort: pagar | **gjord i natt**, kort: klar |
| 046-3 doktorn-3-var-ar-leoparden | live | finns sedan tidigare | **gjord i natt**, kort: pagar | **gjord i natt**, kort: pagar |
| 055-1 raven-tander-1-lagom-tandborste | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 055-2 raven-tander-2-borsta-ett-tva-tre | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 057-1 katten-hander-1-skumskagg | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 057-2 katten-hander-2-bla-flacken | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 059-1 raven-blabar-1-korgen-och-bla-tunga | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 059-2 raven-blabar-2-var-finns-fler | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 060-1 kaninen-pottan-1-du-kissade | live | finns sedan tidigare | **gjord i natt**, kort: klar | **gjord i natt**, kort: klar |
| 060-2 kaninen-pottan-2-var-ar-toarullen | live | finns sedan tidigare | **gjord i natt**, kort: pagar | **gjord i natt**, kort: pagar |

## Sånger

Sånger översätts inte till tyska och polska förrän Sanna bestämt det.

| Short | sv | en | de | pl |
|---|---|---|---|---|
| 081 Lilla morot, refrängen | 3 jan | saknas, filmen finns: kan göras efter böckerna och 2D | väntar på Sannas beslut | väntar på Sannas beslut |
| 082 Traktorn kör, refrängen | 6 jan | saknas, filmen finns: kan göras efter böckerna och 2D | väntar på Sannas beslut | väntar på Sannas beslut |
| 087 Flygplanet, refrängen | 8 jan | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 083 Tåget går, refrängen | 11 jan | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 084 Ett, två, tre, räkningen | 13 jan | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 089 Båten guppar, refrängen | 15 jan | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 085 Fyrkant, trekant, cirkel | 17 jan | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 008 Lila sången, 2 shorts | live | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |
| 012 Blå sången, 2 shorts | live | saknas, filmen finns: kan göras efter böckerna och 2D | väntar på Sannas beslut | väntar på Sannas beslut |
| 006, 007, 014 och 019, klipp utan kort på sidan | live | saknas, filmen finns: kan göras efter böckerna och 2D | väntar på Sannas beslut | väntar på Sannas beslut |
| 013 Röda sången, klipp utan kort på sidan | live | väntar på film | väntar på Sannas beslut | väntar på Sannas beslut |

## Gissa teckningen

| Short | sv | en | de | pl |
|---|---|---|---|---|
| anka | live | finns, live | finns, schemalagd | väntar på röst |
| apelsin (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| artskida (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| aubergine (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| banan (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| bat | live | finns, live | finns, schemalagd | väntar på röst |
| bi | live | väntar på röst | finns, schemalagd | väntar på röst |
| bil | live | finns, live | finns, schemalagd | väntar på röst |
| boll | live | finns, live | finns, schemalagd | väntar på röst |
| brandbil | live | finns, live | finns, schemalagd | väntar på röst |
| buss | live | finns, live | finns, schemalagd | väntar på röst |
| cykel | live | finns, live | finns, schemalagd | väntar på röst |
| ekorre | live | väntar på röst | finns, schemalagd | väntar på röst |
| far | live | finns, live | finns, schemalagd | väntar på röst |
| flygplan | live | finns, live | finns, schemalagd | väntar på röst |
| gris | live | finns, live | finns, schemalagd | väntar på röst |
| groda | live | gjord, arkiverad | finns, schemalagd | väntar på röst |
| gunga | live | finns, live | finns, schemalagd | väntar på röst |
| gungbrada | live | finns, live | finns, schemalagd | väntar på röst |
| hamburgare (16:9) | schemalagd | väntar på röst | väntar på röst | gjord, arkiverad |
| hast | live | finns, live | finns, schemalagd | väntar på röst |
| hink | live | finns, live | finns, schemalagd | väntar på röst |
| hona | live | finns, live | finns, schemalagd | väntar på röst |
| hund | live | finns, live | finns, schemalagd | väntar på röst |
| igelkott | live | gjord, arkiverad | finns, schemalagd | väntar på röst |
| katt | live | finns, live | finns, schemalagd | väntar på röst |
| ko | live | finns, live | finns, schemalagd | väntar på röst |
| kudde | klar | väntar på röst | väntar på röst | väntar på röst |
| lok (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| melon (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| mus | live | väntar på röst | finns, schemalagd | väntar på röst |
| pizza (16:9) | schemalagd | väntar på röst | väntar på röst | gjord, arkiverad |
| potatis (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| pumpa (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| pyjamas | klar | väntar på röst | väntar på röst | väntar på röst |
| rodbeta (16:9) | schemalagd | väntar på röst | väntar på röst | väntar på röst |
| rutschkana | live | finns, live | finns, schemalagd | väntar på röst |
| sandlada | live | finns, live | finns, schemalagd | väntar på röst |
| sang | klar | väntar på röst | väntar på röst | väntar på röst |
| spade | live | finns, live | finns, schemalagd | väntar på röst |
| spagetti (16:9) | schemalagd | väntar på röst | väntar på röst | gjord, arkiverad |
| tag | live | finns, live | finns, schemalagd | väntar på röst |
| traktor | live | finns, live | finns, live | väntar på röst |
| uggla | live | gjord, arkiverad | finns, schemalagd | väntar på röst |

## Övrigt

| Short | sv | en | de | pl |
|---|---|---|---|---|
| 109 Vad gör älgen?: rutschkanan | granska | väntar på röst | väntar på röst | väntar på röst |
| 109: gungar, gungar med kaninen, god natt älgen | granska | väntar på röst | väntar på röst | väntar på röst |
| ABC-shorts och tittut utan kort på sidan | live | väntar på röst | väntar på röst | väntar på röst |
| Julkalendern: lucka 1, 4, 6, 7, 8, 12, 15, 16, 22, 24 | live | hoppas över: julen är slut, tas inför nästa jul | samma | samma |

## Räknat

| | en | de | pl |
|---|---|---|---|
| Gjorda i natt | 41 | 58 | 58 |
| Kvar i kön | 0 | 0 | 0 |
