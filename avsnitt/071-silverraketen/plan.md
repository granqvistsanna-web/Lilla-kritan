# 071 Silversången – plan v2 (2026-12-02, utkast; Sanna: katten i stället för grisen, glitterregn i refrängen)

Ny färgsång i formen från `format/fargsang-v2.md` (förlaga 013, 007 v2). Sången finns (Sannas tagning), raketen och himlen görs i Flow, inga scener än. Mappen fylls från `avsnitt/_mall/` när Sanna sagt ja. Numret är 071 (bytt från 070 2026-12-02, så att det inte krockar med 070 Turkosa ubåten).

## Kort

**En mening:** katten åker silverraketen upp till månen, där det regnar glitter, och hem igen, och hittar allt som glittrar silver.

| | Förslag | Varför |
|---|---|---|
| Kroken | **Silver glittrar!** *(Glittrar!)* | Silver är "den färg som glittrar": ett påstående barnet kan se. "Glittrar" är ett ord små barn kan, och det blir en dansrörelse (vifta med fingrarna) |
| Fordon | **Silverraketen** (ny sak) | Raket är ett favoritord, och nedräkningen "Tre, två, ett … upp!" är en lek barnet kan vara med i från första gången. Inget fordon i färgsångerna har flugit rakt upp än |
| Figur | **Katten** (svart med gräddvita tassar, v2-rigg) | Inte silver eller grå (regeln: huvudfiguren har aldrig avsnittets färg). Svart syns mot både turkos och en stark himmel, och silvret blänker mot den svarta pälsen. Grisen byttes bort (Sanna 2026-12-02): en silverrosa flygande gris med glitter låg för nära en befintlig figur. Katten är en stor figur (SKALA 0,5), skala ner i raketen |
| Kompisar | **Ugglan** (löser missödet, flyger), **hunden** (vinkar av, är med i discot) | Båda har v2-rigg. Max 3 figurer |
| Hemma | **Dammen** (finns, turkos `#2BB7A6`, v2-platta och urklipp) | Motfärg till silvret |
| Refrängplats | **Resan upp, tre himlar ritade i kod** (Sanna 2026-12-02: "diffrent scenes rocket drives", "draw code bg no google flow"): koboltblå himmel med moln → het rosa himmel med de första stjärnorna och glitterregnet → ren rymd med bara stjärnor och silvermånen. `lager/himmel.py kobolt|rosa|rymd`, proven i `prov/` (`lager/prov.py`). Raketen lutar och flyger snett uppåt med rökpuffar, solgul insida bakom katten i fönstret | Rymden är mörk på Sannas begäran (avviker från "inget mörker i fantasiplatsen"): mörkblå-svart, inte svart, ljusa stjärnor och en glad måne. Flow-himlen `stjarnhimlen.jpg` används inte nu |
| Saker att hitta (3) | **sked, ring** + **raketen själv** (Sannas text) | Kända silversaker. Raketen sist, som lejonets svans i 011 |

**Silver i bild:** ljus kall grå med vita blänk, en vit glans som sveper över saken på "glittrar" och tre små krit-gnistor. Utan blänket ser silver ut som grått, så det är det viktigaste provet. ABC-discots kula har redan ett filter (`filter: url(#silver)` på 005:s kula), börja där. Inget annat i bakgrunden är silver eller grått, bara refrängens måne och stjärnor.

## Sången: Sannas tagning "Silver till månen" (2026-12-02)

`sang.m4a` (3:11,6, oklippt) är Sannas egen tagning på hennes text. Orden och tiderna står i `rader.txt`. Texten i `suno.md` (v2) användes inte. Sången klipps aldrig, och det är bilden som anpassas.

**Sakerna vi letar efter är nu sked, ring och raket.** Fisken och stjärnan sjungs inte. Glitterregnet sjungs inte heller, så det läggs på "glittrar så" i refrängen. Katten nämns inte i sången.

### Mot receptet (`format/fargsang-v2.md`)

| | Tagningen | Receptet | Vad bilden gör |
|---|---|---|---|
| Förspel | ca 12 s | kort | Kritan ritar raketen ovanpå förspelet: ritintrot och sångstarten går in i varandra, så att filmen inte väntar två gånger |
| Första refrängen | 25,4 s | högst 20 s | Går inte att rätta utan att klippa sången. Med ritintrot över förspelet kommer refrängen ca 26 s in i filmen efter sångintrot, ungefär som 013 (20,7 s) |
| Refrängen | 3 rader à ca 5 s, ca 15 s | 14–20 s | Bra. En plats och en handling per rad: åka upp, månen, vinka |
| Fråga och svar | sked, ring | minst tre saker, överraskning sist | Raketen kommer som tredje sak i slutet, i bild |
| Mellanspel | 1:15,6–ca 1:24, ca 9 s | 10–17 s | Missödet blir kort: stjärnan faller och fångas |
| Dansen | 1:24–1:59, två varv | 20–30 s, två varv | Rörelserna kommer tätt (klappa, hoppa, vinka på 3 s). En rörelse per rad, de korta raderna får en enkel rörelse |
| **"Snurra runt!"** | 1:49,5 | figurerna snurrar aldrig | Figurerna vickar från sida till sida och discokulan, stjärnorna och danstecknet snurrar. Så syns ordet utan att 2D-figurerna vänds |
| Samlingen | sked, ring, raket (2:13–2:25) | 4–6 saker | Tre saker, en per rad som sjungs. Inget extra i bild som inte sjungs |
| Slutet | instrumentalt 2:36–3:04, "Hej då" 3:04 | ingen lång svans | Som 012: raketen åker hem, kritirisen runt kattens ansikte, prenumerera-kortet och outrot ligger på det instrumentala slutet. Sista "Hej då" kommer i outrot |
| Längd | sång 3:11,6, film ca 3:30 | högst ca 3:40 | Bra |

Inga djurnamn sjungs. "Wiii!" efter nedräkningen är ett jubel, inte ett ljud som ska ersättas.

## Bilden, del för del

| Del | Plats | Bild |
|---|---|---|
| Sångintro | – | gemensamma jingeln, 8,7 s, svep i silver |
| Ritintro | papper | Kritan ritar **raketen** (kontur ca 2,8 s, sedan fönster och fenor). Malin: *"Titta!"* … *"Något spetsigt."* … *"En raket! En silverraket!"* Skogsljud under |
| Vers 1 | Dammen | Raketen står vid dammen. Katten hoppar in (kliver, inte snurrar), tittar ut genom det runda fönstret. Hunden vinkar. "Tre, två, ett": klistermärkena 3 · 2 · 1 slås upp på orden (`klistermarke.js`). "Upp!": raketen lyfter, rök-puffar |
| Refräng 1 | Stjärnhimlen | Obruten åkning upp genom ett molnband (011). "Silver, silver, glittrar så": månen skakar loss ett glitterregn, silvergnistor som singlar ner över raketen och blänker på pälsen, katten fångar några i tassen (lugnt, glest, inget blixtrande). "Upp till månen": raketen åker mot månen. "Hej, hej, månen! Här kommer vi!": katten vinkar, månen ler. Moln ner till dammen |
| Vers 2 | Dammen | Frågelek: "Titta här!" en sked ligger på filten och katten håller upp den, glansen sveper; "Titta där!" en ring blänker i gräset vid dammen. Raketen blänker i bakgrunden, den tredje silversaken |
| Refräng 2 | Stjärnhimlen | Samma handlingar, nya utsnitt (närmare, ugglan flyger med) |
| Mellanspel | Stjärnhimlen → Dammen | **Missödet utan ord:** en liten stjärna lossnar och faller, plask, ner i dammen. Katten ser ledsen ut. Ugglan dyker ner och hämtar den, flyger upp med den och sätter den på plats. Den blinkar tack |
| Dansen | Discot | Silverdisco: kulan i silver, tre dansare lika stora (katten, ugglan, hunden), två varv, flytande i takt (`lk-figur` 3c). Danstecknet uppe till höger. "Glittra": fingrarna viftar med gnistor |
| Sista refrängen | Discot | Samlingen: sked, ring och raket slås upp på sina ord (2:13–2:25) och flyger till raden, figurerna tittar upp mot varje |
| Hejdå | Discot → svart | Raketen landar mjukt in mellan dansarna, alla vinkar 0,25 s isär. Kritirisen runt kattens ansikte på sista tonen, sedan prenumerera-kortet och outrot |

Platser: Dammen och Stjärnhimlen (2), discot är det vanliga undantaget. Klipp inom platsen, moln mellan platserna, ett kritsvep in i vers 2. 8–14 hårda klipp per minut, filmen högst ca 3:40.

## Nytt att göra

Rekvisitan görs tillsammans med Sanna, så det här är förslag:

- **Silverraketen** (ny sak, Flow): rund och knubbig, ett stort runt fönster där katten syns från magen och upp, tre korta fenor, utan ansikte. Två lager (kroppen framför katten, fönsterkanten) så att inget går genom något.
- **Stjärnhimlen:** klar, het rosa (`bakgrunder/stjarnhimlen.md`). Månen och stjärnorna som egna urklipp, ansikten i kod.
- **Silverringen:** ny, en enkel blank ring utan sten.
- **Skeden** är ny. Månen och stjärnorna finns i Sannas ark.
- I kod: glitterregnet (silverprickar och små stjärnor som singlar ner, samma gnistor som klistermärkena), glanssvepet, gnistorna, rökpuffar, silverdiscot.

## Ordning (receptet: formen först, sedan sången, sedan bilden)

1. Sanna säger ja eller ändrar kroken, fordonet och figuren.
2. Suno-prompten skrivs av texten ovan (bara när Sanna ber om den; ny musik kostar).
3. Tagningen väljs och läses med whisper ord för ord (`rader.txt`). Inga scener innan dess.
4. Raketen och stjärnhimlen görs i Flow, sedan prov på silverglansen i en stillbild.
5. Storyboarden (`storyboard-v2/storyboard.md`) från tagningens tider, sedan scenerna från 013:s kod.

## Öppna frågor

- **Raketen:** Sannas B (korallröda fenor) ser bäst ut. Filen behöver läggas i `assets/rekvisita/silverraketen/original/`.
