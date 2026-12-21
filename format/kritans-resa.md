# Kritans resa (utkast, 21/12)

En figur åker buss till ett nytt land eller en ny natur och tittar ut genom fönstret. Det som glider förbi är djur, växter och saker som hör till platsen, och varje sak får sitt ord. Bygger på 047 Katten åker buss (fönsterbilden), men med figuren i 3D och resan på en karta. En egen bil provades 21/12 och lades bort: *"lets do bus again more like ref image but no steering wheel"*.

**Bilden i bussen** (Sannas referensbild 21/12): en stor ruta nästan över hela bilden i en korallröd ram, figuren i profil nere till vänster vänd framåt (åt höger), sätets blå rygg bakom, tassarna på rutans nedre kant och benen dolda bakom väggen. Ansiktet syns hela tiden, så reaktionerna syns. Ingen ratt. Figuren visas inte rakt framifrån på sätet, men vänder huvudet mot tittaren när något glider förbi bakåt eller när den vinkar.

**Mål:** ordförråd och en första känsla för att världen ser olika ut. Inte fakta, inga flaggor, inga folk i dräkter (inga stereotyper): bara natur, djur, mat och ett eller två kända byggen.

## Titlar (förslag)

- **Bussen till savannen**, **Bussen till Australien**, **Bussen till Frankrike**, **Bussen till djungeln**, **Bussen till isen** (Arktis), **Bussen till öknen**.
- Serienamn: **Kritans resa** (som Kritans bok, Kritans musik). "Bussen till X" är sökbart och säger vad det är.

## Form (ca 4–5 min)

| Del | Tid | Vad |
|---|---|---|
| Intro | 1 s | logotyp, avsnittsnummer, titel |
| 1. Påstigning | ca 20 s | figuren (3D) väntar vid hållplatsen, bussen kommer, *pschhh*, kliver på, blipp, sätter sig |
| 2. Introt, lilla planeten | 10 s | träbussen åker över en liten kritplanet, kritan ritar den streckade vägen, platsens ikon poppar, kritövergången tar över (se **Introt, lilla planeten** under Bilder); ersatte pappers­kartan 21/12 |
| 3. Resan | 3–3,5 min | 5–6 stopp. Varje stopp: landskapet glider, saktar in, en sak glider in i fönstret och stannar mitt i bild → Malin frågar (*"Vem är det där?"*), paus 2–3 s → namnet (*"En giraff!"*), klistermärket poppar, sakens ljud → figuren i profil framför rutan reagerar i samma bild (öron, ansikte, vinkar) |
| 4. Framme | ca 20 s | bussen stannar, figuren kliver av, det sista djuret vinkar, hej då |
| Prenumerera | | kortet |
| Outro | | fast |

**Upprepning:** samma ordning vid varje stopp, så barnet lär sig rytmen (glida, stanna, gissa, namnet, ljudet, reaktionen). Sist en snabb återblick: alla klistermärken i rad, Malin säger orden igen (*"Giraffen, lejonet, elefanten …"*).

## Bilder

| Bild | Gjord i | Hur |
|---|---|---|
| **A, ut genom fönstret** (huvudbilden) | 2D + 3D | fönstret fyller nästan hela bilden, landskapet i krit­klistermärken i 2–3 lager som glider åt vänster i olika fart (parallax), figuren i profil nere till vänster (3D) som i referensbilden |
| **B, framifrån** | 3D | figuren på sätet, fönstret bakom (2D-remsan glider förbi även här), ansiktet ritat i kod som i Meshy-katten |
| **Introt, lilla planeten** (godkänt av Sanna 21/12) | 3D | samma intro i varje avsnitt, bara platsen byts: ett klot med blågrön kritkarta rullar under träbussen, kritan ritar den streckade vägen, platsens ikon poppar, kameran går in mot ikonen och kritövergången tar över. 10 s, ljusblå botten, inget hus, ingen text alls (namnmärket och titeln *Kritans resa* borttagna 21/12). Bussen landar på klotet från himlen på första slaget, 0,46 s. Modulen och hur en ny plats läggs till: [`produktion/kritans-resa/intro/`](../produktion/kritans-resa/intro/README.md). Ersatte pappers­kartan i del 2 den 21/12 |
| **Hållplats / framme** | 3D-figur på 2D-platta | samma hållplats varje gång; framme byts per land |

3D-figuren får jämn mörk kontur (konturskal med konturdjup) och mjuk 3D-skuggning: varma rosabruna skuggor utan hårda toonsteg och en svag glans på de ljusaste delarna, bara innanför konturen (`#toon` och `#glans` i `savann-prov/fframes/src/lib.rs`, Sanna 21/12). Ingen oljepastell, inget kritkorn och ingen line boil på figuren (kritkorn provat och avvisat 21/12). Figuren vänds aldrig runt i bild.

## Per land: 5–6 saker

| Resa | Saker (förslag) |
|---|---|
| Savannen | giraff, elefant, zebra, lejon, akacia, flodhäst i vattnet |
| Australien | känguru, koala i eukalyptus, kakadua, emu, rött berg |
| Frankrike | lavendelfält, solros, häst, baguette i fönstret på ett bageri, det höga järntornet (bara formen) |
| Isen | isbjörn, säl, pingvin på isflak (eller sydpolen separat), val som sprutar |

Djuren görs som dockor i profil med receptet [`djurdocka-profil.md`](djurdocka-profil.md) (Sanna 21/12). Regler: inga djurnamn, bara vad de är. Djur från sidan som ABC-djuren (vanliga djur, inte tvåbenta figurer). Högst 3 figurer gäller **figurer** (resenären + de som vinkar); djuren i fönstret är klistermärken.

## Ljud och röst

- Malin (v4, känslotaggar), pauser 0,6 s och reaktionsslag.
- Motorljud ur `assets/ljud/effekter/buss/` (047), tut med `leksakstut`, djurljud från Openverse först.
- **Ingen ny musik:** återanvänd en befintlig bädd (lågt).

## Avsteg från `format/regler.md`

- Platserna: hållplatsen + bussen + kartan = 3. Kartan räknas som övergång (som kritsvepet), men säg det.
- 3D-figur i 2D-värld är nytt; provet nedan avgör.

## Prov (innan något avsnitt)

Ett kort prov, ca 30–40 s, **Bussen till savannen**, bara tre delar:

1. **Figuren i bussen:** Meshy-katten (redan riggad, utan tröja) sitter i profil framför rutan som i referensbilden och tittar ut, öronen vrids mot fönstret, glad när något dyker upp. Prövar: sittposen med Mixamo-riggen och om 3D-katten passar mot en 2D-bakgrund.
2. **Fönstret (bild A):** savannremsa i 2–3 lager (himmel, långa kullar, akacior) som glider, en giraff glider in och stannar, klistermärket poppar, katten i profil nere till vänster. Prövar: parallax, stopp­rytmen, reaktionerna i profil.
3. **Kartan:** kritan ritar linjen, bussen åker längs den, akacian poppar. Prövar: övergången in i resan.

Ingen röst i provet, bara bussljud och giraffens ljud; Malins repliker skrivs efter att Sanna sett bilden.

**Vad Sanna tittar på:** smälter 3D-figuren ihop med krit­klistermärkena? Är fönsterbilden lugn nog? Läses kartan för en 2-åring? Sedan beslut om figuren (katten eller en ny, t.ex. tvättbjörnen i Meshy) och om resten av receptet.

**Tekniskt:** three.js-sida som Meshy-kattens riggtest (`index.html`, `seek(t)`, Playwright 24 bilder/s), `--snabb` lokalt, genom `verktyg/rendera-plats.sh`. Savannens klistermärken: Flow-bilder i krita (Sanna eller Claude, fråga före krediter), eller enkla former i kod för första provet.
