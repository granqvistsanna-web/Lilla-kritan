# Kritans ord – handlingsord för små barn (utkast)

**Kritans ord** är en serie bokfilmer där barnet lär sig fler ord, först **handlingsord** (hoppar, äter, sover). Djuren gör en sak i taget i Kritans bok, Malin frågar *"Vad gör kaninen?"*, barnet får en gisspaus, och sedan kommer ordet ensamt och i en kort mening. **Tio ord per film** (Sanna 2026-12-20: *"lets do your idea 10 words"*), varje ord fyra gånger, och ett kort hej då. Filmerna samlas i långa mixar.

Status: **utkast 2026-12-20**, inget är godkänt av Sanna. Beslut som väntar står under *Öppet* sist.

## Förebilden (bara formatet lånas)

Sanna 2026-12-20 pekade på tre engelska ordfilmer från en stor kanal för små barn: 100 handlingsord (27 min, 12 mn visningar), frukter som gissningslek (11 min, 8,3 mn) och 100 djur (34 min, 5 mn). Det som gör dem bra, och som vi tar:

| Förebilden gör | Vi gör |
|---|---|
| ett ord i taget, en sak i bild | ett djur och en handling i bild, klipp mellan orden |
| samma mening för varje ord (*"I am …"*) | samma mening för varje ord: *"Kaninen hoppar."* |
| gissningslek före svaret (frukterna) | *"Vad gör kaninen?"* + gisspaus, sedan svaret |
| ordet först ensamt, sedan i meningen | *"Hoppar!"* → *"Kaninen hoppar."* |
| riktiga filmklipp och en programledare | våra djur i Kritans bok, Malin berättar, ingen programledare |
| 100 ord i en lång film | 10 ord per film (ca 3 min), de långa filmerna blir **mixar** och **100 djur** (se nedan) |

Vi nämner aldrig kanalen eller filmerna i manus, titlar eller beskrivningar.

## Formen

Kritans bok ([kritans-bok.md](kritans-bok.md)), ett uppslag, högst tre djur.

**Från piloten 103 (Sanna 2026-12-20):**
- **Plats:** 097:s lekplats (röda rutschkanan v2, staketet v2, träden, gungan), med sandlådan en bit från rutschkanan (−0,74 mot rutschkanan −0,12). Kameran får inte se förbi bokens kant: flyttas något mot kanten, flytta vyerna med.
- **Ljuset:** neutralt dagsljus, `ljuset(scen, BONDGARD)` och grå vinjett, aldrig det varma standardljuset (*"looks a bit too warm"*). Börja från mallen, inte från ett äldre avsnitts `scen.js`. `qa-scen.py` kollar det.
- **Förgrunden:** två sorter, fyra gånger (*"only use 2 fg assets x4"*): de gula blommorna `lag-gul` och grästuvan `tuva-bred`, i kanterna långt från figurerna.
- **Kritan ritar en sak när ordet behöver den** (*"put on radio and dance to musik, kritan ritar"*): före *dansar* ritar kritan radion (`rekvisita/radio`, konturen finns), *"Kritan ritar något. Vad blir det?"* – *"En radio! Nu blir det musik."*, ett klick, och radions låt (`stada-radion.m4a`, ingen ny musik) går under hela dansen. Samma mönster för andra ord: spaden före *gräver*, en boll före *sparkar*. Närmast är **096 Motsatser i boken**, som redan lär ut ord i boken. Allt som inte står här görs som där: rösten, ljuden, grindarna, QA och YouTube.

| Del | Innehåll | Tid |
|---|---|---|
| Boken öppnas | som alla böcker, pärmen med en siluett (förslag: en sko som springer, eller djurets tass) | 0–8 s |
| Frågan | *"Titta! En bok."* – *"Vad gör djuren i dag?"* Djuren poppar upp | 8–14 s |
| **Tio ordslingor** | se nedan, ca 14 s var, djuren turas om | 14 s–2:35 |
| En gång till | snabb samling: samma bilder i samma ordning, ca 2,5 s var, Malin säger bara ordet | ca 25 s |
| Hej då | **kort** (Sanna 2026-12-20): djuren vinkar, *"Hej då! Vi ses!"* En replik, inte bokens långa hej då | ca 3 s |
| Boken stängs | som alla böcker, prenumerera-kortet, outrot | ca 4 s |

**Längden:** ca 3:00–3:15. Räkna ur raderna innan du lovar något (röstfilerna + `GLES` × raderna + gisspauserna), som `kritans-bok.md` säger.

## Ordslingan (ca 14 s per ord)

Samma ordning för alla tio. Handlingen kommer först, Malin efter ([[malin-efter-handlingen]]), och ordet sägs när det syns ([[bilden-pa-orden]]).

| Tid | Bild | Ljud och röst |
|---|---|---|
| 0,0 | klipp till djuret i halvnära, handlingen börjar | handlingens ljud |
| 0,6 | handlingen pågår | `[curious]` *"Vad gör kaninen?"* |
| 2,0–4,5 | **gisspaus 2,5 s**, handlingen fortsätter, djuret gör sitt ljud | inget tal |
| 4,5 | helbild, handlingen landar | `[happy]` *"Hoppar!"* |
| 5,5 | **närbild** på det som rör sig (fötterna, munnen, tassarna) | handlingens ljud |
| 6,3 | halvnära | `[warm]` *"Kaninen hoppar."* |
| 8,0 | handlingen en gång till, lite annorlunda | ljudet |
| 9,5 | helbild | `[happy]` **utbyggnaden**: *"Kaninen hoppar högt!"* |
| 11,5 | reaktionsslag: djuret glatt, tittar på barnet | djurets glada ljud |
| 13–14 | klipp till nästa ord | – |

Det blir fyra bilder per ord, en ny ungefär var tredje sekund, som `regelbok.md` vill ha.

**Varje ord hörs fem gånger:** svaret, meningen, utbyggnaden och samlingen.

**Utbyggnaden** är det som gör ordförrådet större: ett nytt ord på samma handling, alltid ett av tre slag:
- *hur:* högt, fort, långsamt, tyst
- *vad:* äter **en banan**, sparkar **bollen**
- *var:* hoppar **i sandlådan**, gömmer sig **bakom trädet**

Samma ord ska inte vara utbyggnad två gånger i samma film.

## Språket

- **Presens hela tiden:** *"Vad gör kaninen?"* – *"Hoppar!"* – *"Kaninen hoppar."* Svaret och meningen har samma form, så barnet hör ordet likadant varje gång. Ingen dåtid, inte heller i samlingen.
- **Samma mening varje gång:** *[djuret] [ordet].* Inga synonymer i samma slinga.
- **Djuren kallas vad de är:** kaninen, lammet, kycklingen, aldrig namnen.
- **Barnets del är att gissa och säga ordet i pausen.** Malin ber inte barnet göra rörelsen: *"Kan du också hoppa?"* ströks 2026-11-20, och *"Säg du"* och *"Lyssna!"* är förbjudna.
- **Inga stödrepliker:** Malin hejar inte på handlingen (*"Hopp, hopp, hopp!"*, *"Gräv, gräv … där!"*). Ljudet gör det jobbet ([[inga-stodrepliker]]).
- **Inga utdragna ord** (*"Hooppar!"*) och aldrig *"Vad kan det vara?"*.
- En v4-tagg per rad, aldrig `[excited]`, `[softly]` eller `[gently]`. Hela manuset i **en** tagning, delad vid pauserna.

### Fasta repliker

```
[happy] Titta! En bok.
[curious] Vad gör djuren i dag?
[curious] Vad gör kaninen?
[happy] Hoppar!
[warm] Kaninen hoppar.
[happy] Kaninen hoppar högt!
[curious] Och lammet? Vad gör lammet?
[happy] En gång till!
[warm] Hej då! Vi ses!
```

*"Och lammet?"* används när djuret byts. Samlingen börjar med *"En gång till!"* och sedan bara orden: *"Hoppar! Går! Springer! …"*.

## Ordlistorna

Tio ord per film, de vanligaste och lättaste först. Ord som våra riggar redan klarar står först i varje lista. Allt ska gå att visa utan att en figur snurrar eller vänder sig ([[figurer-snurrar-inte]]) och utan att något går genom något annat.

### Film 1 · Vad gör djuren? (lekplatsen, 091:s uppslag)

| # | Ordet | Utbyggnad | Visas så | Finns? |
|---|---|---|---|---|
| 1 | hoppar | högt | riggens hopp | ✅ |
| 2 | vinkar | – (*"Kaninen vinkar hej!"*) | vink bakom kroppen ([[vinkande-arm-bakom-kroppen]]) | ✅ |
| 3 | klappar | händerna | klapp framför kroppen | ✅ |
| 4 | går | långsamt | gången | ✅ |
| 5 | springer | fort | gången snabbare, damm bakom | nästan |
| 6 | dansar | – | dansen ur lk-figur 3c | ✅ |
| 7 | åker | rutschkana | figuren glider nerför rutschkanan | 091 |
| 8 | gräver | i sandlådan | spaden framför tassen, sand som skvätter | 091 |
| 9 | gömmer sig | bakom … | tittut-mönstret, öronen sticker upp | ✅ tittut |
| 10 | sitter | på gungan | sittpose | ny pose? |

### Film 2 · Hemma hos djuren (förslag)

äter, dricker, gäspar, sover (liggande, [[sova-liggande]]), tvättar sig, borstar tänderna, badar, torkar sig, kramar, skrattar. Mycket finns redan i 020, 030, 046 och 096.

### Film 3 · Djuren leker (förslag)

rullar (bollen), sparkar (bollen), kastar, bygger, plaskar, blåser (såpbubblor), ritar, letar, hittar, lyssnar. *Kastar* och *sparkar* kräver en boll som rör sig rätt: tassen når bollen, bollen far iväg, inget går igenom.

### Senare: saker i stället för handlingar

Samma slinga fungerar för sakord, som i frukt- och djurfilmerna i förebilden: *"Vad är det?"* (aldrig *"Vad kan det vara?"*) → *"En banan!"* → *"Kaninen äter en banan."* Teman: frukt (finns i 094 och 095), djur på bondgården, kläder, fordon. Saker på ett ord blir klistermärken ([[klistermarken]]).

## Mixarna

Förebilderna är 11–34 min långa. Vi når dit med mixar: Kritans ord 1–3 i följd blir ca 10 min, och tillsammans med 100 djur mer. Bygg dem som ABC-mixarna ([[abc-mix-struktur]]): kritövergång mellan filmerna, ett enda hej då sist, prenumerera före outrot.

## 100 djur (förslag, Sanna 2026-12-20: *"the strength … is that there are 100"*)

Hundra är det som säljer förebilden: föräldern sätter på en lång film och barnet hör väldigt många ord. Hundra **handlingsord** går inte för oss, eftersom riggarna klarar ca 15–20 handlingar. Hundra **djur** går, om djuren är kort och inte riggade figurer.

**Kritans stora djurbok:** en bok med tio uppslag, tio djur per uppslag, och en sidvändning mellan uppslagen som i 075.

| Uppslag | Exempel |
|---|---|
| 1 Bondgården | kon, grisen, hästen, fåret, hönan, ankan … |
| 2 Hemma | katten, hunden, kaninen, hamstern, guldfisken … |
| 3 I skogen | räven, igelkotten, ekorren, älgen, ugglan … |
| 4 I dammen | grodan, svanen, trollsländan, sköldpaddan … |
| 5 Småkryp | nyckelpigan, fjärilen, humlan, snigeln, myran … |
| 6 I havet | valen, fisken, krabban, sälen, bläckfisken … |
| 7 På savannen | lejonet, elefanten, giraffen, zebran, flodhästen … |
| 8 I djungeln | apan, tigern, papegojan, ormen, krokodilen … |
| 9 I det kalla | pingvinen, isbjörnen, valrossen, renen … |
| 10 I luften | duvan, örnen, kråkan, fladdermusen … |

**Djurslingan (ca 12 s):** kortet fälls upp med `pop` → djurets ljud om det har ett → `[curious]` *"Vad är det?"* → gisspaus 2 s → `[happy]` *"En giraff!"* → kortet gör en enda rörelse (vickar, hoppar, böjer sig ner) → `[warm]` *"Giraffen äter."* Meningen är ett handlingsord ur temana ovan, så djurfilmen övar verben också. Inga ord om fakta.

**Längden:** 100 × 12 s + tio sidvändningar ≈ **22–25 min**. Varje uppslag är också en egen film på ca 2:30 (*"Djuren på bondgården"*), så **arbetet blir tio korta filmer som sätts ihop**, inte en lång.

**Blir det tråkigt?** Inte för barnen: förebilden med 100 djur har 5 mn visningar, och upprepningen är poängen. Det som håller filmen levande är att uppslaget byts var 2,5 min, att djuren låter olika, och att uppslaget slutar med att alla tio vinkar.

**Hur mycket arbete?**
- **Bilder:** ca 45 av djuren finns redan (figurerna i `karaktarer/` och ABC-djuren). Ca 55 nya bilder från Flow, i ABC-djurens stil från sidan ([[abc-djur-vanliga-inte-figurer]]). Det är den stora delen.
- **Rösten:** Malin, en tagning per uppslag, ca 30 korta repliker var.
- **Ljuden:** ljudbanken och Openverse först. Djur utan läte (snigeln, giraffen) får bara rörelsen.
- **Kod:** ett uppslag byggs en gång, och de andra nio är samma kod med andra kort och en annan bakgrund.
- Ingen ny musik.

**Bryter mot `regler.md`:** högst tre figurer och två platser per avsnitt. Djuren här är kort som poppar upp och vickar, inte riggade figurer med röst, så de räknas som statister. Det måste Sanna godkänna.

## YouTube

- Titeln säger vad barnet lär sig, utan "·" ([[ingen-punkt-som-avdelare]]): *"Vad gör djuren? Hoppar, går, dansar | Första orden för små barn | Lilla Kritan"*
- "små barn", aldrig "bebisar" ([[inte-bebisar-i-texter]]).
- Beskrivningen räknar upp alla tio orden, så att föräldrar som söker på "första ord", "verb för barn" eller "språkutveckling" hittar filmen, och slutar med prenumerera-raden.
- Engelska, tyska och polska versioner först när den svenska är godkänd ([[engelska-bara-godkanda]]). Den engelska ligger närmast förebilden och kan bli den viktigaste.

## Kontroll före grind 1

- [ ] Tio ord, alla visas med något som redan finns eller med högst **en** ny pose per figur och högst **två** nya saker (`regler.md`)
- [ ] Högst tre djur, ett uppslag
- [ ] Varje ord: fråga → paus 2,5 s → ordet → mening → utbyggnad, i den ordningen
- [ ] Ingen utbyggnad två gånger, ingen rörelsefråga till barnet, inga stödrepliker
- [ ] Längden räknad ur raderna

## Öppet (väntar på Sanna)

1. **Var filmen utspelar sig.** Förslag **A**: Kritans bok, 091:s lekplats (allt finns, 096 visar att ord fungerar i boken). **B**: djuren på ren tonbotten i Kritans musiks papper, en färg per ord, som klossarna ([[klossar-tonbotten]]). B ligger närmare förebildens rena bilder men har inga lekplatssaker till *åker* och *gräver*.
2. **Djuren i film 1.** Förslag: kaninen (bästa riggen), lammet och kycklingen (som i 096). Varannat ord byter djur.
3. **Gisspausen:** 2,5 s (förslaget) eller 3 s som i gissningarna i boken.
4. **Ordet på skärmen?** Förebilden visar ordet i text. Förslaget är nej: barnen läser inte, och bilden ska bära ordet.
5. **Film 1:** de tio orden i tabellen – godkänn eller byt.
6. **100 djur:** göra det, och i så fall vilket uppslag som blir piloten (förslag: bondgården, där flest djur finns).
