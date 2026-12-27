# Kritans ord på papperet – charader och motsatser på rent papper (utkast)

Ett enklare recept för ordfilmerna, i stället för boken i [kritans-ord.md](kritans-ord.md) (103) och Motsatser i boken (096, 097). **Ett stort djur på ett rent, benvitt papper.** Djuret går åt höger och vänster och hittar en sak i taget: ett äpple, en rutschkana, en sandlåda där ett annat djur leker. Inget annat finns i bild, så barnet ser bara djuret och det djuret gör.

Två sorters filmer i samma papper:

- **Charaden** (handlingsord): djuret gör något, Malin gissar vad.
- **Motsatserna**: en liten berättelse där varje motsatspar visas rent, båda halvorna i samma bild.

Idé: Sanna 2026-12-23 (*"simpler approach"*, *"clean off white paper bg"*, *"kind of like charader where malin guess what animal does"*, *"animal can walk to the right and left and discover objects"*, *"maybe there will be a sticker element which can be repeated at end of video"*, *"motsatser is also a way to show clean different motsatser with some story and clean bg"*). Arbetsnamnet *på papperet* är Claudes.

Status: **utkast 2026-12-23**, inget är godkänt. Besluten står under *Öppet* sist.

## Så skiljer det sig från boken

| Boken (103, 096, 097) | På papperet |
|---|---|
| pop-up-bok, uppslag, kort, förgrund, ljus, vinjett | ett papper, ett djur, en sak i taget |
| tre djur som turas om | **ett** djur bär filmen, ett till dyker upp vid en sak |
| lekplatsen står framme hela tiden | saken kommer in i bild när djuret går dit |
| Malin frågar och svarar | Malin **gissar**, djuret svarar med kroppen |
| samling: samma bilder en gång till | samling: **klistermärkena** |
| kamera och sikt måste passa bokens kanter | inga kanter att passa |

## Bilden

- **Papperet:** benvitt `#FAF8F2` (samma vita som klistermärkeskanten och golvet i art direction v2), svagt, stilla papperskorn. Ingen himmel, ingen horisont, inga träd, ingen förgrund.
- **Marken:** en tunn, ljus kritlinje som djuret och sakerna står på, med några få grästuvor i samma ljusa krita. Den behövs: utan något som glider förbi ser det ut som om djuret går på stället när kameran följer med.
- **Djuret är stort:** kroppen ca 55–60 % av bildens höjd i grundbilden (halvnära i [bildutsnitt.md](bildutsnitt.md)). Närbild på det som rör sig, helbild bara när saken är hög (rutschkanan, gungan).
- **Sakerna** är v2-urklipp med vit kant ([vita-kanter](../.claude/skills/vita-kanter/SKILL.md)) och en mjuk kritskugga på marken. En sak i bild åt gången.
- **Färgen** kommer från djuret och saken, och från väggen i de filmer som har en. Papperet (golvet) byter aldrig färg.
- Line boil 2,5 px i bild som vanligt. Inget korn på saker ([[inget-korn-pa-saker]]).

### Väggen och golvet (från avsnitt 117)

Sanna 2026-12-25: *"add color wall bg with subtle pattern"*, *"instead of list edge at bottom wall can we do like crayon stroke? so we get some texture"*, *"more same color as wall"*, *"commit this wall and floorstyle and add in recept"*. Nya filmer görs så här, även 112; 109 har kvar det rena papperet. Så ser det ut: [117](../avsnitt/117-raven-och-kaninen-gor-tvartom/grepp/vagg-kritstreck.jpg).

- **Väggen:** en jämn, kraftig färg per film med svagt kritkorn. 117 har teal `#3E9C97`. Välj en färg som djuren och alla saker syns mot, och visa Sanna tre färger på samma stillbilder.
- **Mönstret:** små prickar och treklöver av blad i väggens egen ton, 17 % ljusare, varannan rad förskjuten, ca 150 px emellan. Det ska knappt synas, och visar också att kameran rör sig när djuret går.
- **Nederkanten:** ett kritstreck, ca 34 px tjockt, i **nästan samma färg som väggen** (10 % mörkare) med vaxkorn och ojämn kant där golvet lyser igenom. Ingen golvlist.
- **Golvet:** benvitt `#FAF8F2`. Väggen slutar på y 862 och figurerna står på 930, så fötterna och skuggorna är på golvet. Ingen marklinje och inga grästuvor.
- **Titeln och klistermärkena** ligger på väggen.
- **Koden:** [`vaggen.py`](../avsnitt/117-raven-och-kaninen-gor-tvartom/fframes/vaggen.py) ritar väggen som en bild och `vaggen()` i `src/video.rs` lägger in den. Byt färg i `FARGER`. Är filmen en lång remsa måste bilden räcka hela vägen utan synlig skarv.

## Vandringen

Papperet är en lång remsa. Sakerna står på rad med ca 1,5 bildbredd emellan.

1. Djuret blir färdigt vid en sak, tittar åt sidan och **ser något utanför bild** (ögonen först, sedan kroppen).
2. Det går dit, 2–3 s. Kameran följer med, saken glider in från kanten.
3. Reaktionsslag: djuret stannar, blir förvånat eller glatt ([[reaktionstid-for-sma-barn]]).
4. Handlingen börjar. Malin kommer efter ([[malin-efter-handlingen]]).

Djuret går mest åt höger, och **åt vänster tillbaka** minst en gång (till en sak det redan varit vid, t.ex. rutschkanan *en gång till*). Figuren vänds aldrig runt i bild; den byter riktning med riktningsposen ([[figurer-snurrar-inte]]). Inget går genom något.

**Ett annat djur:** vid en av sakerna leker redan någon (kaninen gräver i sandlådan). Malin gissar först på det djuret, sedan gör huvuddjuret samma sak: *"Älgen gräver också."* Högst tre figurer i filmen (`regler.md`).

## Charaden – en ordslinga (ca 15 s)

| Tid | Bild | Ljud och röst |
|---|---|---|
| 0,0 | djuret börjar göra saken, halvnära | handlingens ljud |
| 0,6 | handlingen pågår | `[curious]` *"Vad gör älgen?"* |
| 2,0–4,5 | **gisspaus 2,5 s**, handlingen fortsätter | inget tal |
| 4,5 | djuret tittar på tittaren | **Malins gissning** (se nedan) |
| 6,0 | helbild, handlingen landar. **Klistermärket slås upp** | `[happy]` *"Gräver!"* |
| 7,0 | närbild på det som rör sig | handlingens ljud |
| 8,0 | halvnära | `[warm]` *"Älgen gräver."* |
| 10,0 | handlingen en gång till, lite annorlunda | `[happy]` utbyggnaden: *"Älgen gräver i sanden!"* |
| 12,5 | **djurets svar:** glatt hopp, fniss eller mallig | djurets ljud |
| 14–15 | djuret ser nästa sak | – |

**Malins gissning** är det nya. Två sorter:

- **Rätt direkt** (de flesta orden): `[happy]` *"Jag vet!"* och sedan ordet.
- **Fel först** (ungefär vart tredje ord, ✅ Sanna 2026-12-23: *"Wrong sometimes"*): `[curious]` *"Sover älgen?"* Djuret stannar, ser skeptiskt ut och vaggar nej (älgens `skeptisk`), fnissar. `[playful]` *"Nej!"* Handlingen fortsätter, och sedan kommer rätt ord.

Regler för felgissningen:
- Det felaktiga ordet är **alltid ett ord som filmen redan har lärt ut**, så felet blir en repetition och inget nytt ord att blanda ihop.
- Det ska vara uppenbart fel för ett litet barn (djuret gungar, Malin gissar *sover*).
- Aldrig två felgissningar i rad, och aldrig på filmens första ord.

**Djurets svar** bär charaden: älgens godkända humör (`gladhopp`, `fnissar`, `mallig`, `klurig`, `skeptisk`, `overraskad`) används här, ett olika efter varje ord.

Språket följer [kritans-ord.md](kritans-ord.md): presens, samma mening varje gång, djuret kallas vad det är, inga stödrepliker, inga rörelsefrågor till barnet, aldrig *"Vad kan det vara?"*, inget *du* i berättelsen. Utbyggnaden är ett nytt ord på samma handling (hur, vad, var), aldrig samma två gånger.

## Motsatserna – en liten berättelse

Samma papper och samma vandring, men två djur som är olika (älgen stor, kycklingen liten) och en enkel berättelse som bär 4–5 par.

Varje par visas i tre steg:

1. **Första halvan ensam i bild:** *"Älgen är stor."*
2. **Andra halvan ensam i bild:** *"Kycklingen är liten."*
3. **Båda i samma bild, sida vid sida:** *"Stor … och liten."* Det djur eller den sak som ordet gäller rör sig på sitt ord ([[bilden-pa-orden]]).

Det rena papperet gör att skillnaden är det enda som syns: två djur, eller en sak i två lägen, och inget annat.

Berättelsen är att djuren vill göra samma sak men är olika, och att det löser sig med en kompis (`regler.md`). Kritan får rita **en** hjälpsak (som den stora rutschkanan i 097), med gissning: *"Kritan ritar något. Blir den stor eller liten?"*

Par som går att visa med det som finns:

| Par | Visas så |
|---|---|
| stor / liten | älgen och kycklingen bredvid varandra |
| uppe / nere | på rutschkanans topp, nere på marken |
| snabbt / långsamt | kycklingen åker snabbt, älgen långsamt |
| högt / lågt | gungan, eller ett högt och ett litet hopp |
| glad / ledsen | humören i riggen |
| vaken / sover | sist, älgen lägger sig på sidan ([[sova-liggande]]) |

## Klistermärkena

Varje ord får **ett klistermärke** ([klistermarken](../.claude/skills/klistermarken/SKILL.md), `verktyg/klistermarke.js`).

- **I filmen:** märket slås upp på ordet (*"Gräver!"*), ovanför djuret, sitter i ca 1,5 s och flyger sedan upp ur bild. Bilden är ren igen innan nästa sak kommer.
- **I slutet – klistermärkesarket:** djuret går ur bild, och alla märken ligger i två rader på papperet. Malin säger `[happy]` *"En gång till!"* och sedan bara orden; varje märke studsar till på sitt ord, ca 2,5 s var. I motsatsfilmen ligger paren bredvid varandra och sägs ihop: *"Stor … och liten."*
- Sist kommer djuret in och vinkar: *"Hej då, älgen! Vi ses!"* Prenumerera-kortet och outrot som vanligt. Inget långt intro ([[intro-bara-langa-mixar]]): titeln står på papperet i början.

**På märket: djuret som gör handlingen** (✅ Sanna 2026-12-23: *"Animal doing it"*), en stillbild ur riggen i handlingens tydligaste läge, med saken om den hör till (älgen på gungan). Det är ett undantag från skillens regel *bara saken, inga figurer på märket* och gäller bara handlingsord i det här receptet.

## Film 1 (förslag): Vad gör älgen?

Älgen ([`algen-ella`](../karaktarer/algen-ella.md)) har redan alla rörelserna, godkända 2026-12-23.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar | Finns? |
|---|---|---|---|---|---|
| 1 | – | går | långsamt | rätt | gången |
| 2 | äpple | äter | ett äpple | rätt | `apple` |
| 3 | rutschkanan (stegen) | klättrar | upp | fel: *"Äter älgen?"* | `rutschkana` |
| 4 | rutschkanan | åker | rutschkana | rätt | `rutschkana` |
| 5 | gungan | gungar | högt | rätt | `gunga` |
| 6 | sandlådan, **kaninen** gräver | gräver | i sanden, sedan *"Älgen gräver också."* | fel: *"Gungar kaninen?"* | `grava`, kaninens rigg |
| 7 | – | hoppar | tillsammans med kaninen | rätt | `gladhopp` |
| 8 | – | gäspar | – | rätt | ny liten rörelse |
| 9 | – | sover | *"Sov gott, älgen."* | fel: *"Hoppar älgen?"* | `lagga` |

Nio ord, ca 3:20 (9 × 15 s + 8 vandringar à 3 s + början 8 s + arket 25 s + hej då 6 s). Räkna om ur raderna innan något lovas.

Sedan samma film med andra djur och andra saker, se *Serien* nedan.

## Serien – fler filmer (förslag 2026-12-24)

Sanna 2026-12-24: *"plan more vad gör älgen episodes"*. Allt här är Claudes förslag, inget är godkänt. Inga avsnittsmappar och inga rader i `harriets-favoriter.md` förrän Sanna valt en film. Film A är vald och är avsnitt 112. **Nyare förslag från 2026-12-25** (motsatser, pandan, elefanten och kycklingen) står under *Nästa omgång* nedan och ersätter B och E. **Nyast, 2026-12-27:** *Räven och lammet: tre filmer till*.

**Fast i varje film:** papperet, marklinjen, slingan med gisspaus 2,5 s, Malin som gissar (*"Jag vet!"*, fel ungefär vart tredje ord), ett klistermärke per ord och arket sist, `gissa-glad-plockig` lågt under, nio ord, ca 3:50, fframes.

**Byts per film:** djuret, temat (sakerna på remsan), orden, gästen och slutet. Titeln är alltid *Vad gör [djuret]?*, så att varje film får sitt eget sökord.

**Stafetten:** gästen i en film får bära en senare film. Kaninen grävde i 109 och bär film A, grisen läser i A och bär film D. Barnet känner igen djuret från förra filmen.

| | Film | Tema | Gäst | Nytt som behövs | Arbete |
|---|---|---|---|---|---|
| A | **Vad gör kaninen?** → 112 | kvällen hemma | grisen | sju små rörelser, inga nya saker | medel |
| B | **Vad gör elefanten?** | kroppen | musen | nästan inget, poserna finns | minst |
| C | **Vad gör älgen i snön?** | vinter | kaninen | snön på vitt papper (bildprov först) | medel |
| D | **Vad gör grisen?** | leker | lammet | boll som far rätt, cykel, såpbubblor (ny sak) | mest |
| E | **Stor och liten** | motsatser, se ovan | kycklingen | – | medel |

Förslag på ordning: A, B, C, D, E. Ska vinterfilmen ut medan det är vinter går C först. Alla sakerna i tabellerna finns i `rekvisita/` om inget annat står; att v2-bilden duger kollas i grind 2.

### A · Vad gör kaninen? (kvällen hemma) → avsnitt 112

Vald först av Sanna 2026-12-24 (*"Kaninen first"*). Manuset ligger i [`avsnitt/112-vad-gor-kaninen/manus.md`](../avsnitt/112-vad-gor-kaninen/manus.md) och grind 1 är godkänd 2026-12-24.

Kaninen går från handfatet till sängen: tvättar sig, dricker (välling), badar, plaskar, torkar sig, borstar, kramar (nallen), läser (grisen är gäst), blundar. Felgissningar på badar, borstar och läser. Inga nya saker, sju nya små rörelser.

### B · Vad gör elefanten? (kroppen)

Elefanten ([`elefanten-elsa`](../karaktarer/elefanten-elsa.md)) och en liten mus. Nästan inga saker: orden är det kroppen gör. Poserna `stampar`, `lyssnar`, `pekar`, `strack`, klappen, gömman (`GOM`, `UT`) och vinken finns redan i alla v2-riggar.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | – | stampar | hårt | rätt |
| 2 | – | klappar | snabbt | rätt |
| 3 | en liten fågel som sjunger | lyssnar | på fågeln | fel: *"Stampar elefanten?"* |
| 4 | en röd ballong svävar in | pekar | på ballongen | rätt |
| 5 | ballongen stiger | sträcker sig | högt, och når snöret med snabeln | rätt |
| 6 | stubben, **musen** gömmer sig | gömmer sig | bakom stubben, sedan *"Elefanten gömmer sig också."* | fel: *"Klappar musen?"* |
| 7 | blå hinken med vatten | sprutar | vatten | rätt |
| 8 | – | skrattar | tillsammans | rätt |
| 9 | – | vinkar | hej då | fel: *"Sprutar elefanten?"* |

- **Skämtet:** elefanten gömmer sig bakom den lilla stubben och syns överallt. Det leder vidare till *Stor och liten*.
- **Slut:** vaken, båda vinkar (armen bakom kroppen).
- **Nytt:** snabeln som sprutar finns i 096 men inte i Rust.

### C · Vad gör älgen i snön? (vinter)

Älgen igen, med kaninen som gäst som i 109. Älgens rörelser är redan räknade i Rust, så det mesta av arbetet är de nya orden.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | snöflingor faller | fryser | *"Brr!"* | rätt |
| 2 | mössan, halsduken | klär på sig | varmt | rätt |
| 3 | snöbollen | rullar | en stor snöboll | rätt |
| 4 | snögubben | bygger | en snögubbe | fel: *"Fryser älgen?"* |
| 5 | **kaninen** bakom snögubben | kastar | snöbollar, sedan *"Älgen kastar också."* | rätt |
| 6 | pulkan, kaninen sitter på | drar | pulkan | fel: *"Kastar älgen?"* |
| 7 | snöflingor | fångar | en snöflinga på tungan | rätt |
| 8 | – | skakar | av sig snön | rätt |
| 9 | muggen | dricker | varm choklad | fel: *"Rullar älgen?"* |

- **Skämtet:** mössan hamnar på hornet först.
- **Slut:** vaken, älgen och kaninen vinkar.
- **Måste provas först:** snö syns inte på benvitt papper. Förslag: flingor, snöbollar och en mjuk snökant i ljusblå krita, papperet oförändrat. En stillbild till Sanna före manus.

### D · Vad gör grisen? (leker)

Grisen ([`grisen-greta`](../karaktarer/grisen-greta.md)) leker sig över papperet, lammet bygger med klossar.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | – | springer | fort | rätt |
| 2 | röda bollen | rullar | bollen | rätt |
| 3 | bollen | sparkar | långt | rätt |
| 4 | bollen | kastar | högt | fel: *"Springer grisen?"* |
| 5 | klossarna, **lammet** bygger | bygger | ett torn, sedan *"Grisen bygger också."* | rätt |
| 6 | vaxkritan | ritar | en sol, rakt på papperet | fel: *"Bygger grisen?"* |
| 7 | såpbubblorna (**ny sak**) | blåser | bubblor | rätt |
| 8 | – | dansar | tillsammans | rätt |
| 9 | cykeln, hjälmen | cyklar | med hjälm | fel: *"Dansar grisen?"* |

- **Slut:** grisen cyklar ur bild, och kommer in och vinkar efter arket.
- **Tyngst av filmerna:** tassen ska nå bollen och bollen fara rätt utan att gå genom något, och grisen ska sitta och trampa på cykeln.
- *Rullar*, *kastar* och *bygger* finns också i C. Görs båda byts de tre i den som görs sist.

### Nästa omgång: motsatser och fler handlingsord (förslag 2026-12-25)

Sanna 2026-12-25: *"plan more älgen gör saker videor showing motsatser and more action verbs, maybe use panda and elephant + chick"*. Filmerna, orden och raderna är Claudes förslag, inget är godkänt. F och B2 är valda (117 och 118). Inga mappar för G och H förrän Sanna valt; nästa lediga nummer stod då på 119, nu 134.

| | Film | Figurer | Vad den lär ut | Arbete |
|---|---|---|---|---|
| **F** → 117 | **Räven och kaninen gör tvärtom** | räven, kaninen | 6 par handlingsord som är varandras motsats (12 ord) | medel |
| **B2** → 118 | **Vad gör elefanten?** | elefanten, kycklingen | 9 nya handlingsord med kroppen | minst |
| **G** | **Elefanten och kycklingen: högt och tyst** | elefanten, kycklingen | 5 nya motsatspar | medel |
| **H** | **Vad gör pandan?** | pandan, älgen | 9 nya handlingsord, en liten berättelse om ett äpple | medel |

Föreslagen ordning: F, B2, G, H. F visar både motsatser och handlingsord. B2 ersätter B (kycklingen i stället för musen). G ersätter E: elefanten och kycklingen har redan stor/liten, upp/ner, full/tom, våt/torr, varm/kall och snabbt/långsamt i 086, 096 och 097, så G har bara par som de filmerna inte övar.

#### F · Räven och kaninen gör tvärtom → avsnitt 117

Vald av Sanna 2026-12-25 (*"1 use fox and bunny"*, i stället för älgen och pandan). Manuset ligger i [`avsnitt/117-raven-och-kaninen-gor-tvartom/manus.md`](../avsnitt/117-raven-och-kaninen-gor-tvartom/manus.md) och grind 1 är godkänd 2026-12-25. Räven gör något, kaninen gör tvärtom: går/stannar, öppnar/stänger, tar på/tar av, drar/stoppar, bygger/river, somnar/vaknar.

#### B2 · Vad gör elefanten? (med kycklingen) → avsnitt 118

Vald av Sanna 2026-12-25 (*"do Vad gör elefanten? in subsession"*). Manuset skrivs i `avsnitt/118-vad-gor-elefanten/`.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | – | stampar | hårt | rätt |
| 2 | ett pip utanför bild | lyssnar | med stora öron | rätt |
| 3 | stubben, **kycklingen** bakom | gömmer sig | bakom stubben, sedan *"Elefanten gömmer sig också."* | fel: *"Stampar kycklingen?"* |
| 4 | – | lyfter | kycklingen, upp på huvudet | rätt |
| 5 | röd ballong | pekar | på ballongen | rätt |
| 6 | ballongen stiger | sträcker sig | högt, kycklingen når snöret | fel: *"Lyssnar elefanten?"* |
| 7 | blå hinken med vatten | sprutar | vatten | rätt |
| 8 | en fjäder | nyser | högt, fjädern flyger iväg | fel: *"Sprutar elefanten?"* |
| 9 | – | skrattar | tillsammans | rätt |

- **Skämtet:** elefanten gömmer sig bakom den lilla stubben och syns överallt.
- **Nytt:** snabelsprutet (finns i 096, inte i Rust), ett nysljud för elefanten (ElevenLabs Sound Effects) och en liten fjäder i kod.
- *Gömmer sig* finns också i 103, i boken. De andra åtta är nya i serien.

#### G · Elefanten och kycklingen: högt och tyst

Varje par visas i receptets tre steg: ena halvan ensam, andra halvan ensam, båda i samma bild.

| # | Par | Visas så |
|---|---|---|
| 1 | högt / tyst | elefanten tutar högt, kycklingen piper tyst |
| 2 | långa / korta | elefantens steg är långa, kycklingens är korta: ett kliv mot fem tultande |
| 3 | tung / lätt | gungbrädan: elefantens sida åker ner, kycklingen far upp |
| 4 | framför / bakom | kycklingen går framför elefanten, sedan bakom |
| 5 | nära / långt borta | kycklingen springer bort och blir liten, kommer tillbaka nära |

- **Berättelsen:** kycklingen piper så tyst att elefanten inte hör. Efter alla lekar tutar elefanten tyst och kycklingen piper högt, och båda skrattar.
- **Längd:** ca 3 min. **Saker:** bara `gungbrada`. **Ljud:** `elefant-trut`, `elefant-fniss`, `pip` finns. Trutet hålls mjukt, det får inte skrämma.
- *Tung* och *lätt* sjungs på en rad i 086, men övas inte där.

#### H · Vad gör pandan? (äpplet)

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | blomman | luktar | på blomman | rätt |
| 2 | vattenkannan | vattnar | blomman | rätt |
| 3 | äppelträdet | plockar | ett äpple | rätt |
| 4 | korgen | bär | korgen | fel: *"Vattnar pandan?"* |
| 5 | – | tappar | äpplet, det rullar ur bild | rätt |
| 6 | – | letar | bakom korgen | fel: *"Plockar pandan?"* |
| 7 | **älgen** har äpplet | hittar | äpplet | rätt |
| 8 | – | delar | med älgen | rätt |
| 9 | – | smakar | *"Mums!"* | fel: *"Letar pandan?"* |

- Alla nio orden är nya i serien. Orden följer på varandra som en berättelse, så barnet kan gissa vad som kommer.
- **Saker:** äppelträdet finns (`assets/bakgrunder/lekplatsen-saker/appeltrad.png`), liksom `blomma-rod`, `vattenkanna`, `korg` och `applet-rott`. Ett delat äpple är en ny bild, som görs ihop med Sanna.

#### Krockar att undvika

*Drar* finns också i C och *bygger* i C och D. Görs F först byts de orden där.

#### Öppet om omgången

G eller H härnäst?

### Räven och lammet: tre filmer till (förslag 2026-12-27)

Sanna 2026-12-27: *"plan more but with fox and lamm 109-ny Vad gör älgen? (slutfilmen)"*, *"use recept"*. Förlagan är slutfilmen av 109. Filmerna, orden och raderna är Claudes förslag, inget är godkänt. **I är vald av Sanna 2026-12-27** (*"Vad gör räven?"*) och är avsnitt 133. Inga mappar för J och K förrän Sanna valt; nästa lediga nummer är 134.

| | Film | Bär filmen | Gäst | Tema | Arbete |
|---|---|---|---|---|---|
| **I** → 133 | **Vad gör räven?** | räven | lammet | leker i skogen | medel |
| **J** | **Vad gör lammet?** | lammet | räven | kalaset | medel |
| **K** | **Vad gör räven och lammet?** | båda | – | kompisar | mest |

Föreslagen ordning: I, J, K. Stafetten går vidare: lammet är gäst i I och bär J, räven är gäst i J, och i K bär de filmen ihop.

**Som i 109:** slingan, gisspausen 2,5 s, nio ord, tre felgissningar, ett klistermärke per ord, arket sist, `gissa-glad-plockig` lågt, prenumerera-kortet som slut, ca 4 min, fframes. **Skiljer från 109:** färgad vägg och benvitt golv enligt *Väggen och golvet* ovan (109 har rent papper), och alla tre slutar vakna, eftersom 109 och 112 slutar med sömn.

#### I · Vad gör räven? → avsnitt 133

Manuset ligger i [`avsnitt/133-vad-gor-raven/manus.md`](../avsnitt/133-vad-gor-raven/manus.md), grind 1 är godkänd 2026-12-27. Räven kastar kottar över en kulle och någon kastar tillbaka dem: smyger, gömmer sig, balanserar, ramlar, kastar, fångar, springer (lammet är gäst), skakar på sig, viftar.

#### J · Vad gör lammet? (kalaset)

Lammet gör i ordning ett kalas, och räven kommer. Varje ord är nästa steg i kalaset.

| # | Sak på papperet | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|
| 1 | vaxkritan | ritar | ett hjärta | rätt |
| 2 | röda ballongen | blåser | upp ballongen, större och större | rätt |
| 3 | bordet, två muggar | dukar | bordet | fel: *"Ritar lammet?"* |
| 4 | tårtan | bär | tårtan till bordet | rätt |
| 5 | dörren, **räven** står där | knackar | på dörren | fel: *"Blåser räven?"* |
| 6 | paketet | ger | räven ett paket | rätt |
| 7 | trumman, ur paketet | trummar | räven först, sedan *"Lammet trummar också."* | rätt |
| 8 | – | sjunger | högt | fel: *"Knackar lammet?"* |
| 9 | – | dansar | tillsammans | rätt |

- **Skämtet:** dörren står helt ensam på golvet. Räven knackar artigt och går sedan runt den. Då behövs ingen bild av dörren öppen.
- **Åt vänster:** lammet hämtar tårtan till höger och bär den tillbaka till bordet.
- **Slut:** räven får hjärtat, båda vinkar.
- **Saker:** `vaxkrita`, `ballong-rod`, `bordet`, `muggen`, `kalaskaka-abc` (utan låga), `dorr-abc`, `paket` (en färg som inte känns som jul), `trumma`. Inga nya. Hjärtat ritas i kod.
- **Nya rörelser:** ritar, blåser, dukar, bär, ger, trummar, sjunger. *Knackar* och *trummar* gör räven också.
- **Ljud:** `krita-ritar`, `mugg-klink`, `knack`, `trumma-bom`, `ba` finns. **Saknas:** en ballong som blåses upp; sök på Openverse först. Lammet sjunger med sina bä, inga ord och ingen känd melodi.
- *Dansar* finns i 103. De andra åtta är nya i serien.
- **Titel (förslag):** *Vad gör lammet? Ritar, blåser, trummar | Första orden för små barn | Lilla Kritan*

#### K · Vad gör räven och lammet? (kompisar)

Nio ord som man gör med någon annan. **Avvikelse från receptet:** två djur bär filmen, och Malin frågar växelvis *"Vad gör räven?"*, *"Vad gör lammet?"* och *"Vad gör de?"*.

| # | Sak på papperet | Vem | Ord | Utbyggnad | Malin gissar |
|---|---|---|---|---|---|
| 1 | – | de | hälsar | på varandra | rätt |
| 2 | – | räven | viskar | i lammets öra | rätt |
| 3 | gungan, lammet sitter på | räven | puttar | på gungan | fel: *"Viskar räven?"* |
| 4 | rutschkanan, lammet åker först | räven | väntar | på sin tur | rätt |
| 5 | mössan och halsduken | de | byter | mössan mot halsduken | fel: *"Väntar de?"* |
| 6 | nallen är borta | lammet | gråter | lite | rätt |
| 7 | – | räven | tröstar | lammet | rätt |
| 8 | stubben, ett nalleöra sticker upp | räven | hjälper | lammet att få fram nallen | fel: *"Gråter räven?"* |
| 9 | nallen | de | kramas | alla tre | rätt |

- **Berättelsen:** lammet har nallen med sig från början och ställer ifrån sig den före gungan. Barnet kan se örat bakom stubben före räven.
- **Gråter:** kort (ca 2 s), en tår och ett litet läte. Räven är framme direkt.
- **Åt vänster:** de går tillbaka för att leta efter nallen.
- **Slut:** kramen, sedan vinkar båda. Lammet håller nallen.
- **Saker:** `gungstallning`, `rutschkana-gul-v2`, `mossa-oronhal`, `halsduk`, `nalle`, `stubbe`. Inga nya bilder, men mössan måste provas på lammet och halsduken på båda.
- **Tyngst av de tre:** i sju av nio ord rör figurerna vid varandra eller vid samma sak, och ingen arm får gå genom någon.
- **Titel (förslag):** *Vad gör räven och lammet? Viskar, puttar, kramas | Första orden för små barn | Lilla Kritan*

#### Arbetsgång

Manus → stillbilder av de svåraste greppen och tre väggfärger → röst → animatik → scen. Stillbilderna kommer före rösten, så att ett ord som inte går att visa byts innan det spelas in. Räven i 133 fick blå `#5A93C0` (Sanna 2026-12-27). Till lammet: prova plommon först (ballongen, dörren och trumman är röda). Lila, teal och grön är tagna av 112, 117 och 118.

#### Krockar att undvika

*Kastar* och *skakar* finns också i C, *kastar*, *ritar* och *dansar* i D, *bär* i H. Alla tre är ogjorda, så orden byts där om I och J görs först.

#### Öppet

1. ~~Vilken först?~~ ✅ I (Sanna 2026-12-27).
2. **Orden i J och K:** godkänn eller byt.
3. ***Gråter* i K:** behåll, eller byt mot *letar*?

### Mixen

109 + A + B blir ca 12 min: **Första orden**, 27 handlingsord. Byggs som ABC-mixarna ([[abc-mix-struktur]]): kritövergång mellan filmerna, ett enda hej då sist, hela introt först ([[intro-bara-langa-mixar]]). A läggs sist, eftersom den slutar med god natt.

### Öppet om serien

1. **Ett djur per film** (förslaget) eller älgen i alla?
2. **Vilken först:** A kaninen (förslaget), eller C snön medan det är vinter?
3. **Nya saker:** såpbubblorna i D och snön i C görs ihop med Sanna.
4. **När:** manus för nästa film kan skrivas nu. Scenen byggs helst efter att 109:s grind 6 är godkänd, så att det som ändras där följer med.

## Öppet (väntar på Sanna)

1. ~~Felgissningarna~~ ✅ Malin gissar fel ibland, ungefär vart tredje ord (Sanna 2026-12-23).
2. ~~Klistermärkena~~ ✅ djuret i handlingen på märket (Sanna 2026-12-23).
3. **Marklinjen:** tunn kritlinje med några grästuvor (förslaget), eller helt tomt papper med bara skuggan?
4. **Kritan:** står sakerna redan på papperet (förslaget, enklast), eller ritar kritan en av dem per film?
5. **Film 1:** älgen och de nio orden i tabellen – godkänn eller byt.
6. **Namnet:** egen serie eller nästa del av Kritans ord?
7. **Musik:** ingen ny ([[ingen-ny-musik]]). Vilket befintligt lugnt spår ligger lågt under?
8. **Teknik:** fframes ([[fframes-framtida-videor]]). Piloten (109): riggen ritas i Rust (`kritan::ella`) och rörelserna räknas i Rust (`avsnitt/109-vad-gor-algen/fframes/src/alg.rs`, riggens gemensamma rörelser i `kritan::rigg`); JS-scenen finns kvar som facit som `cargo test` jämför med, se 109:s manus, *Scenen*.
