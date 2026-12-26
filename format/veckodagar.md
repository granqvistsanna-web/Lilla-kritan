# Veckodagarna – ett djur, sju väggar (utkast)

Receptet för filmer som lär ut veckans dagar. **Ett stort djur går längs en lång remsa med sju väggar, en färg per dag.** Framför varje vägg står en sak, och djuret gör en sak där. Formen är den i [kritans-ord-pa-papperet.md](kritans-ord-pa-papperet.md) (109 Vad gör älgen?): ett djur, en sak i taget, Malin gissar, ett klistermärke per ord och arket sist. Det nya är väggen, som byter färg när en ny dag börjar.

Idé: Sanna 2026-12-24 (*"lets have similar style to älgen gör saker but with new wall color for each weekday"*). Allt annat här är Claudes förslag.

Status: **utkast 2026-12-24**. Stillbilden med de sju väggarna finns (`produktion/veckodagar/stillbild/vaggar.jpg`, byggd med `bygg.mjs` ur 109:s JS-scen), och Sanna om den samma dag: *"i like it"*. Det gäller riktningen: vägg och golv, färgerna, prickarna, skarven med list och namnet på väggen syns alla i bilden, men ingen av punkterna under *Öppet* är avgjord var för sig. Inget är provat i rörelse.

**Det stillbilden visade:**

- Den bruna älgen syns tydligt mot alla sju väggarna, också korall och rött, tack vare den vita kanten.
- **Tisdagens korall och söndagens röda ligger nära varandra.** De står aldrig bredvid varandra i filmen, men på arket gör de det nästan.
- **Namnet får inte plats bredvid en hög sak.** Gungställningen fyller bilden, och *Måndag* hamnar på stolpen. Namnet skrivs därför medan djuret står ensamt framför väggen och tonas bort när djuret går fram till saken (ändrat under *Bilden*).
- Pappersvit text är svag mot den solgula väggen.

## Receptet i korthet

- **Sju väggar på rad**, måndag till söndag från vänster till höger. Att gå åt höger är att gå till nästa dag.
- **Dagen är det nya ordet.** Handlingen är kroken som barnet minns dagen med: något som hör dagen till (pannkakor på torsdagen, fredagsmys), sagt med lätta ord.
- **Samma mening varje dag:** *"På måndag gungar älgen."* Saken får följa med där det finns en: *"På tisdag äter älgen ett äpple."*
- **Dagens namn sägs fem gånger:** när väggen kommer, i frågan, i meningen, i hej då eller ordningsfrågan och på arket.
- Ingen bok, ingen sång, ingen ny musik. Ca 3 min. fframes.

## Så skiljer det sig från Kritans ord på papperet

| På papperet (109, 112) | Veckodagarna |
|---|---|
| benvitt papper i hela bilden, *"Papperet byter aldrig färg"* | en kraftig vägg per dag, benvitt golv |
| nio handlingsord, vart och ett fyra gånger | sju dagar, var och en fem gånger; handlingsordet sägs två gånger |
| marklinje med grästuvor | golvkanten, och väggens mönster ton i ton som glider förbi |
| märket: djuret i handlingen, pastellplatta | märket: **dagens sak, stor och ensam**, plattan i **dagens väggfärg** (Sanna 2026-12-26 om 115: *"no elk in every sticker, focus on thing"*; djuret i handlingen var för smått för att saken skulle synas) |
| djuret går åt vänster tillbaka en gång | djuret går bara åt höger, en dag går inte att gå tillbaka till |
| gisspaus vid varje ord | gisspaus vid varje dag, felgissning två gånger |

## Bilden

Bilden följer seriens vanliga plats, en färgad vägg och ett vitt golv (`bakgrunder/README.md`), och färgerna i `stil/art-direction-v2.md` (*Färgerna: ett utgångsläge*).

- **Väggen** fyller de övre ca 70 % av bilden: ett kraftigt, kritigt, mellanmörkt färgfält med stilla kritkorn. Ett svagt mönster i en ljusare ton av samma färg (förslag: glesa prickar), så att det syns att kameran rör sig.
- **Golvet** är benvitt `#FAF8F2`, de nedre ca 30 %. Väggen möter golvet i en rak, lite ojämn kritkant.
- **Djuret är stort**, som i 109: kroppen ca 55–60 % av bildens höjd, framför väggen. Den vita kanten ([vita-kanter](../.claude/skills/vita-kanter/SKILL.md)) gör att också ett brunt djur syns mot en varm vägg. Kolla varje dag i en stillbild.
- **En sak per vägg**, v2-urklipp med vit kant och en mjuk kritskugga på golvet. Inga tavlor, fönster eller möbler: väggen är dagen, och inget annat ska tävla med färgen.
- **Skarven** mellan två väggar är en rak, lodrät kant med en smal benvit list (förslag 24 px). Ingen dörr.
- **Före måndagen och ovanför väggarna är det papper utan vägg.** Filmen börjar på benvitt papper som 109, och veckan börjar när den första väggen glider in. Väggen har en överkant med samma kritkant som mot golvet, så att kameran kan glida upp till papperet för arket.
- **Dagens namn står på väggen** i pappersvit krita (Fredoka, samma kritfilter som titeln i 109), uppe till vänster om djuret. Det skrivs fram på Malins ord, medan djuret står ensamt framför väggen, och tonas bort när djuret går fram till saken (en hög sak som gungan lämnar ingen plats åt det). Texten kommer ur data per språk.
- Line boil 2,5 px i bild som vanligt. Inget korn på saker.

### Väggfärgerna

**Samma färg för samma dag i alla filmer**, så att barnet känner igen dagen på färgen. Startvärden att prova i en stillbild med djuret framför. De som redan är väggfärger i serien är märkta.

| Dag | Färg | Startvärde |
|---|---|---|
| måndag | solgul | `#F2B53A` |
| tisdag | korall (hallen) | `#F07A5F` |
| onsdag | grön (skogen) | `#5DB85C` |
| torsdag | teal (äppelbacken) | `#2A8C7A` |
| fredag | blå (sovrummet) | `#3F6EA6` |
| lördag | lila | `#8A6BBE` |
| söndag | röd, som kalenderns röda dag | `#D9534A` |

Grannar ska skilja sig tydligt: varm, varm, kall, kall, kall, kall, varm är inte perfekt, och tisdag och söndag ligger nära varandra. Det avgörs i stillbilden med alla sju bredvid varandra.

## Vandringen

Remsan är sju väggar på rad, var och en ca 2,5 bildbredder, med saken mitt på. Nästa vägg syns inte förrän djuret går dit.

1. Djuret blir färdigt, tittar åt höger (ögonen först, sedan kroppen) och går.
2. Kameran följer med. **Skarven glider genom bilden** på ca 1,5 s: den gamla färgen ut åt vänster, den nya in från höger. Malin säger hej då till dagen medan den glider ut, eller frågar från onsdagen vad som kommer sedan (se *Ordningsfrågan*).
3. Reaktionsslag framför den nya väggen: djuret stannar och ser sig om, förvånat eller glatt ([[reaktionstid-for-sma-barn]]).
4. Dagens namn. Sedan ser djuret saken och går fram till den.

Inga klipp vid skarvarna: att väggen byter färg i en rörelse är hela idén. Klipp bara inne i en dag (närbild, helbild). Figuren vänds aldrig runt i bild ([[figurer-snurrar-inte]]). Inget går genom något.

**Ett annat djur** leker redan vid en av sakerna, som kaninen i 109. Högst tre figurer i filmen (`regler.md`).

## Dagslingan (ca 20 s)

| Tid | Bild | Ljud och röst |
|---|---|---|
| 0,0 | djuret går in framför den nya väggen, stannar, reaktionsslag | steg |
| 2,0 | namnet skrivs på väggen | `[happy]` *"Måndag!"* |
| 3,5 | djuret ser saken och går dit, börjar | handlingens ljud |
| 6,0 | halvnära, handlingen pågår | `[curious]` *"Vad gör älgen på måndag?"* |
| 7,5–10,0 | **gisspaus 2,5 s**, handlingen fortsätter | inget tal |
| 10,0 | djuret tittar på tittaren | `[happy]` *"Jag vet! Gungar!"* (eller en felgissning) |
| 11,5 | helbild. **Klistermärket slås upp**, sitter 1,5 s och flyger upp ur bild | `pop` |
| 13,0 | halvnära | `[warm]` *"På måndag gungar älgen."* |
| 15,5 | **djurets svar:** glatt hopp, fniss eller mallig | djurets ljud |
| 17,0 | djuret tittar åt höger och går, skarven glider in | `[warm]` *"Hej då, måndag!"*, från onsdagen ordningsfrågan |

Handlingen kommer först och Malin efter ([[malin-efter-handlingen]]). Undantaget är frågan, som kommer medan handlingen pågår.

**Felgissningen** följer 109: `[curious]` *"Sover älgen?"*, djuret vaggar nej och fnissar, `[playful]` *"Nej!"*, sedan rätt ord. Två av sju dagar. Det felaktiga ordet är ett som filmen redan har haft, aldrig på måndagen och aldrig två dagar i rad.

**Ordningsfrågan** (Sanna 2026-12-24: *"Lägg in båda"*). Måndag och tisdag slutar med *"Hej då, måndag!"*, så att barnet får höra hur dagarna byts. Från onsdagen frågar Malin i stället `[curious]` *"Efter onsdag kommer …"* medan djuret går. Nästa färg tittar fram i bildens högerkant som ledtråd, **paus 2 s**, och svaret är dagens namn när väggen glider in: *"Torsdag!"* Fyra gånger per film.

**Söndagen** är vilodagen och filmens lugna slut: djuret lägger sig på sidan på golvkudden och blundar ([[sova-liggande]]). *"På söndag vilar älgen."* Ingen *"Hej då, söndag!"*, kameran glider upp till arket i stället.

Språket: presens, djuret kallas vad det är, inga stödrepliker, inga rörelsefrågor till barnet, aldrig *"Vad kan det vara?"*, inget *du* i berättelsen, inga utdragna ord. Malin med v4 och en tagg per replik.

### Fasta repliker

Spelas in en gång och används i alla filmer, en fil per replik:

- de sju namnen: *"Måndag!"* … *"Söndag!"*
- de två hej då: *"Hej då, måndag!"* och *"Hej då, tisdag!"*
- de fyra ordningsfrågorna: *"Efter onsdag kommer …"* … *"Efter lördag kommer …"*
- arkets ramsa, ett ord per fil: *"Måndag. Tisdag. Onsdag. Torsdag. Fredag. Lördag. Söndag."*
- *"En gång till!"*, *"Jag vet!"*, *"Nej!"* och *"En hel vecka!"*

Nytt per film är ca 35 repliker (35 i piloten): hej, sju frågor, sju handlingsord, sju meningar, två felgissningar med sina *"Nej!"*, gästen, arkets två frågor med svar och hej då.

## Klistermärkesarket

Efter söndagen glider kameran upp över väggen till benvitt papper. Sju märken faller in, fyra över tre, i veckans ordning. Varje märke är dagens sak, stor och ensam, på en rund platta i dagens väggfärg (inte djuret, Sanna 2026-12-26).

`[happy]` *"En gång till!"* Sedan bara dagarna, ca 2,5 s var, och varje märke studsar till på sitt ord (tiderna ur whisper, aldrig för hand). De två sista lugnt.

**Två frågor på arket** (Sanna 2026-12-24: *"Lägg in båda"*): `[curious]` *"Vilken dag badar älgen?"*, gisspaus 2,5 s med alla märken stilla, `[happy]` *"På lördag!"*, och lördagens märke studsar. Två frågor, på filmens två tydligaste dagar, i veckans ordning. Frågan heter *"Vilken dag …?"* och inte *"När …?"*, så att barnet hör att svaret är en dag.

Sist `[warm]` *"En hel vecka!"*

Kameran glider ner till djuret som sover: *"Hej då, älgen. Vi ses!"* Prenumerera-kortet och outrot som vanligt. Inget långt intro ([[intro-bara-langa-mixar]]): titeln står på väggen i början.

## Längden

Ca 3:40 före prenumerera-kortet och outrot (pilotens manus): början 12 s, sju dagar à 20–30 s, arket 36 s med de två frågorna, hej då 6 s. Räkna om ur raderna innan något lovas. 109 växte från 3:41 till 3:53 när rörelserna fick tid.

## Ljudet

- Musik: ingen ny ([[ingen-ny-musik]]). `gissa-ljudet/glad/gissa-glad-plockig.m4a` på 0,2 under hela filmen, som i 109, halverad på söndagen.
- Allt annat ur ljudbanken. Djurets ljud ett i taget och aldrig under Malin. Kolla att inget ljud säger ett ord ([[sfx-sager-hej]]).

## Piloten: Älgens vecka (avsnitt 115)

Manuset: [`avsnitt/115-algens-vecka/manus.md`](../avsnitt/115-algens-vecka/manus.md) med `rost.txt`. Version 1 (109:s sysslor) godkändes 2026-12-24; version 2 nedan skrevs samma dag och godkändes av Sanna (*"Godkänn version 2"*).

**Sysslorna hör dagen till** (Sanna 2026-12-24: *"maybe we can come up with things more typical for the weekdays also?"*). Barnet minns dagen på något det känner igen från sin egen vecka, inte på en lek som kunde ha varit vilken dag som helst.

| Dag | Vägg | Sak | Älgen | Det som hör dagen till | Malin gissar |
|---|---|---|---|---|---|
| måndag | solgul | ryggsäcken, klädhängaren | går till förskolan | veckan börjar | rätt |
| tisdag | korall | papperet på väggen, penseln | målar ett hjärta | pyssel | rätt |
| onsdag | grön | sandlådan, **kaninen** gräver redan där | gräver i sanden | leker med en kompis | fel: *"Målar älgen?"* |
| torsdag | teal | pallen med pannkakorna | äter pannkakor | pannkakor på torsdagar | rätt |
| fredag | blå | yllefilten | myser under filten | fredagsmys | rätt |
| lördag | lila | badkaret med ankan | badar | *lögardag*, baddagen | fel: *"Äter älgen?"* |
| söndag | röd | golvkudden | vilar | vilodagen | rätt |

- **Titel:** *Älgens vecka*. YouTube-titel (förslag): *Veckans dagar för små barn \| Älgens vecka \| Lilla Kritan*.
- Nytt: tre små rörelser (hänger upp ryggsäcken, målar, drar upp filten) och en sak, pannkakorna, som är klar (`rekvisita/pannkakor.md`). Resten finns från 109 och 112.
- Onsdagen har två figurer, men frågan gäller älgen som de andra dagarna: älgen gräver bredvid kaninen från början, så att frågan och meningen har samma form alla sju dagarna.
- Lördagsgodis är valt bort: filmen är för barn på 1–4 år.
- **Andra språk:** pannkakor på torsdagar och bad på lördagar är svenskt. En översättning behöver egna sysslor för de dagarna, alltså nya bilder och inte bara en ny röst.

## Serien

**Fast i varje film:** de sju väggfärgerna, ordningen, dagslingan, meningen *"På [dag] [gör] [djuret]."*, de fasta replikerna, arket, musiken.

**Byts per film:** djuret, de sju sakerna och handlingarna, gästen. Titeln är alltid *[Djurets] vecka*.

Tre filmer blir en mix på ca 10 min, byggd som ABC-mixarna ([[abc-mix-struktur]]).

## Pedagogiska idéer (förslag 2026-12-24, två valda)

Sanna 2026-12-24: *"any more pedagogic ideas on how to learn weekdays"*. Det här är Claudes förslag. En snabb sökning samma dag gav lite som gick att belägga: små barn säger *i dag* före *i morgon* och *i går*, och förstår dem först vid 4–6 år (bara sökträffar, inga lästa källor). Därför håller filmen sig till *i dag*.

1. ✅ **Inlagd** (se *Ordningsfrågan*). ***"Efter måndag kommer …"*** (paus) ***"tisdag!"*** Från onsdagen frågar Malin vad som kommer härnäst innan väggen glider in. Ordningen är det barnet ska lära sig, och en paus före svaret gör att barnet får försöka själv. Ersätter då *"Hej då, måndag!"*.
2. **Natten i skarven.** En smal nattblå remsa med en måne mellan väggarna, och älgen gäspar när den går förbi. Det visar vad en dag är: det ligger en natt mellan varje.
3. ✅ **Inlagd** (se *Klistermärkesarket*). **En fråga på arket.** I stället för att bara säga dagarna en gång till: *"När badar älgen?"* (paus) *"På lördag!"*, och lördagens märke studsar. En eller två frågor, på de tydligaste dagarna.
4. **Ramsan i takt.** De sju dagarna sägs på musikens slag, i samma rytm i varje film, så att den går att säga med.
5. **Veckoraden i hörnet.** Sju prickar i dagarnas färger uppe i bild, och dagens prick lyser. Barnet ser var i veckan vi är.
6. **Veckosången sist** (Sanna 2026-12-24: *"maybe end with a short song or something to help learning?"*). En sång på ca 40 s på arket, dagarna i ordning två gånger och *"Söndag somnar, natten lång. Måndag vaknar med en sång!"*, samma i alla veckofilmer. Text och Suno-prompt i [`avsnitt/115-algens-vecka/suno.md`](../avsnitt/115-algens-vecka/suno.md). **Sången är gjord** (Sanna i Suno 2026-12-24, *Det blir sju*, 38,0 s): `assets/ljud/musik/veckodagar/det-blir-sju.m4a`. Kvar: ordens tider, och sången in i manuset och scenen. **Bilden (115, 2026-12-25 kväll, väntar på Sanna):** veckoremsan, sju pappersremsor bredvid varandra med dagens märke och namn, och djuret hoppar från dag till dag på orden, går ut till höger efter söndagen och kommer in från vänster till måndagen. En rad små märken över en tom vägg med ett litet djur under var *"boring and not very balanced composition"* (Sanna 25/12).
7. **Till de vuxna** i YouTube-beskrivningen: *"Vilken dag är det i dag? Vad gör ni på torsdagar?"*

**Inte:** *i går* och *i morgon*, och vardag mot helg. Det är för svårt för 1–4 år.

**Skolans dagfärger, inte belagt:** Claude minns ett svenskt schema från skola och bildstöd (måndag grön, tisdag blå, onsdag vit, torsdag brun, fredag gul, lördag rosa, söndag röd), men sökningen hittade ingen källa för det. Stämmer det skulle barn känna igen färgerna från förskolan, men vitt och brunt är svåra väggar (vitt är golvets färg, och älgen är brun). Fråga Sanna, eller kolla hos SPSM, innan något byggs på det.

## Andra språk

Engelska först när den svenska är godkänd ([[engelska-bara-godkanda]]), sedan tyska och polska. Namnen på väggen och på replikerna kommer ur data. Veckan går från måndag till söndag i alla språk, också på engelska där många kalendrar börjar på söndag: söndagen är filmens slut.

## Bygget

fframes ([[fframes-framtida-videor]]). Börja från 109:s `fframes/`: `video.rs` (papperet blir golv, väggen är en rektangel per dag i världens koordinater), `marken.rs` (märkena och arket, plattan får dagens färg), `alg.rs` (rörelserna rad för rad). Det som flera filmer delar (väggarna, skarven, dagens namn) flyttas till craten `kritan` när den andra filmen använder det.

**Grindar:** 1 manus och `rost.txt` · 2 stillbild med alla sju väggarna och djuret framför var och en · 3 rösten · 4 ljudet · 5 animatik · 6 scenen i fframes, `--snabb` till feedbacksidan under Att granska.

## Checklista

- [ ] Sju väggar i veckans ordning, samma färger som i tabellen, benvitt golv.
- [ ] Djuret syns tydligt mot alla sju väggarna (stillbild per dag).
- [ ] Inga klipp vid skarvarna, djuret går bara åt höger.
- [ ] Varje dag sägs fem gånger, och namnet står på väggen när det sägs.
- [ ] Meningen är densamma varje dag: *"På [dag] [gör] [djuret]."*
- [ ] Gisspaus 2,5 s varje dag, två felgissningar på ord som filmen redan har haft.
- [ ] Ordningsfrågan fyra gånger från onsdagen, med nästa färg i kanten under pausen. Två frågor på arket.
- [ ] Märket visar dagens sak utan djuret, plattan har dagens väggfärg, och arket ligger i veckans ordning.
- [ ] Saker som ligger på golvet (en sandlåda, en matta) ligger under golvets kant mot väggen, inte uppe på väggen (Sanna 2026-12-26 om 115).
- [ ] Söndagen slutar lugnt, djuret ligger på sidan.
- [ ] Inga djurnamn, inga stödrepliker, inget *du*, inga utdragna ord.
- [ ] Klövar och tassar syns alltid, inget går genom något, ingen figur vänds runt.
- [ ] `qa-film.sh`, whisper på hela filmen, täta bilder vid varje skarv och varje sak.

## Öppet (väntar på Sanna)

1. **Väggfärgerna:** de sju i tabellen, eller andra? Avgörs i en stillbild med alla sju.
2. **Väggens mönster:** glesa prickar ton i ton (förslaget), eller helt slät vägg?
3. **Dagens namn på väggen:** text i krita (förslaget), eller bara Malins röst och märket?
4. **Natten:** ingen (förslaget, väggbytet är dagbytet). Ett alternativ är en smal nattblå remsa med en måne i varje skarv, som djuret går förbi.
5. **Piloten:** älgen med 109:s rörelser (förslaget), eller ett annat djur?
6. **Lördagen:** *läser* (ny liten rörelse) eller något som redan finns?
7. **En sak som följer med** genom veckan (t.ex. nallen under armen): nej (förslaget, enklare), eller ja?
8. **Namnet på serien** i bild och på YouTube.
