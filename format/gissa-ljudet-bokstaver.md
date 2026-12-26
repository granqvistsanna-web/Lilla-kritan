# Gissa ljudet: bokstäver – recept och plan (utkast)

**Status:** utkast 2026-12-26. Inga ord är godkända. **Bokstavssteget är godkänt** på provet med fåret och jetplanet (Sanna 2026-12-26: *"Ja, gå vidare"*, se *Provet* nedan). Receptet bygger på `format/gissa-ljudet.md` (omgången, siluetten, ljudet, musiken) och på hur bokstäverna redan görs i Gissa teckningen och ABC-pusslen (märket efter svaret, *"X börjar på X!"*). Frågorna till Sanna står sist.

## Idén

En vanlig Gissa ljudet-omgång per bokstav, i alfabetets ordning. Barnet hör ett ljud, ser kritsiluetten, gissar och får svaret. **Sedan** slås bokstavsmärket på och säger sin bokstav, och Malin säger *"Ko börjar på K!"*.

Ljudet kommer alltid först och bokstaven sist. Märket avslöjar alltså inget, och de minsta kan leka leken utan att bry sig om bokstaven.

Det är **inte** en film där barnet gissar hur en bokstav låter (*"sss"*). Ensamma bokstavsljud blir dåliga i ElevenLabs, utdragna ord är borttagna ur ABC, och det är för svårt för 1–4 år.

## Var det används

1. **Inslag i ABC-mixarna.** Efter varje bokstavsfilm kommer bokstavens ljudomgång bredvid Gissa teckningen, så att varje mellanrum får 2–3 inslag (Sanna 2026-12-25). Publicerade mixar byggs inte om (Mix 1, A–D, är live), så det börjar med nästa mix som byggs.
2. **Fristående filmer i 16:9.** *Gissa ljudet: bokstäver A–J* (9 saker, ca 5–6 min), sedan *K–T* (9 saker), och sist en samlingsfilm *A till Ö* med alla omgångar ur de två första plus U–Ö (ca 22 saker, 12–13 min). U–Ö har för få bra ljudord för en egen film.

## En omgång, ca 34 s

Steg 1–6 är exakt som i `format/gissa-ljudet.md`. Bara steg 7 är nytt.

| Steg | Bild | Ljud |
|---|---|---|
| 1. Lyssna | Tomt papper, kritan väntar | Ljudet, *"Hör du?"*, ljudet igen |
| 2. Fråga | Kritan väntar | *"Vem låter så?"* om djur, *"Vad låter så?"* om saker och fordon |
| 3. Rita | Kritan ritar konturen och fyller formen i sakens egen färg, 5–6 s | Mjukt kritljud |
| 4. Gissa | Siluetten står still, **minst 4 s** | Bara musiken |
| 5. Svar | Färgbilden tonar fram i samma kontur | *"En ko!"* |
| 6. Ljudet igen | Ett litet hopp | *"Kon säger muu."*, sedan ljudet |
| **7. Bokstaven** | Ett tomt klistermärke slås på uppe till vänster. Kritan, som har väntat kvar, flyger dit i en båge och ritar bokstaven (1,2 s) och lyfter sedan ut. Märket hoppar en gång på Malins sista ord | *Pop*, kritljud, märket säger sin bokstav (`x-ja`), 0,6 s paus, *"Ko börjar på K!"* |
| 8. Ut | Saken går, kör eller flyger ut. Märket tonar bort första gången saken lämnar bilden (bilen kommer tillbaka en gång från vänster, och då är märket borta) | Steg, motor eller vingar |

Sedan 0,6 s tomt papper, och nästa bokstav börjar på samma papper. I provet blev omgången ca 38 s.

## Regler för bokstaven

- **Märket kommer efter svaret, aldrig före.** Samma val som i Gissa teckningen (bokstavsserien) och pusslen.
- **Märket säger bara sin bokstav**, med bokstavens egen ton `x-ja.m4a` ur `assets/ljud/roster/alfabet/abc-<bokstav>-recept-3/`. Inga ord, inget *"K, k, ko!"*, inget utdraget.
- **Malin säger en enda rad:** *"Ko börjar på K!"*, taggad `[warm]`. Ordet utan artikel, som i pusslen.
- **Märket är det vanliga klistermärket** (`verktyg/klistermarke.js`: vit kant, ljust gyllene platta, bokstaven i brun krita, tre gnistor), samma som i Gissa teckningens bokstavsserie, och kritan ritar bokstaven på det. Inte bokstavens ABC-färg: gult på gyllene går inte att läsa.
- **Uppe till vänster.** Sakerna lämnar bilden åt höger. Med märket till höger gick fåret genom det.
- **Bokstavens vanliga ljud:** K bara med hårt k, C bara med s-ljud, G bara med hårt g, O som i *orm*. Samma regel som i ABC-filmerna.
- **Inget ur bokstavens egen film:** saken får inte vara ett av filmens tre ord eller det kritan ritar fel där. Saker ur andra filmer går bra.
- **Alfabetets ordning är låst.** Två saker som låter lika kan därför inte flyttas isär: byt den ena.
- Allt annat (siluettprovet, ljudprovet med stängda ögon, ett enda musikspår på jämn låg nivå, inga kritsvep mellan teckningarna, intro, prenumerera-kort och outro utan logotyp) gäller som i `format/gissa-ljudet.md`.

## Orden, förslag

**Finns** = bild, siluett och ljud är redan gjorda för en Gissa ljudet-film. Då behövs bara Malins nya rad och bokstavssteget.

### A–J

| | Sak | Ljud | Läge | Reserv | Anmärkning |
|---|---|---|---|---|---|
| A | ankan | kvack | finns (v2) | – | |
| B | bilen | tut tut | finns (v2) | båten, bussen | Inte biet: surret ligger för nära dammsugaren i D |
| C | cykelklockan | pling pling | ny bild, nytt ljud | cymbalen | C är svårast. Siluetten behöver styret för att gå att känna igen |
| D | dammsugaren | brum som startar | finns (hemma) | duvan | |
| E | elden | sprakar | ny bild, ljudet `brasa` finns | – | En mysig lägereld, inte farlig. Tunn bokstav: elefanten är filmens ord |
| F | fåret | bää | finns (v2) | flöjten, fiolen | |
| G | gräshoppan | spelar | bilden finns (`grashoppa-abc`, vänd åt höger), ljudet gjort av två drag ur `syrsa-kort` | gorillan | Inte gåsen: låter som ankan. Inte geten, göken eller gitarren: låter j |
| H | hästen | gnägg | finns (v2) | hönan | |
| I | – | – | hoppas över | isbjörnen | Inget I-ord har ett ljud som går att gissa. I hoppas också över i pusslen |
| J | jetplanet | swoosh | finns (v2:s flygplan är ett jetplan), ny svarsrad | jeepen | Frågan är om *"Ett jetplan!"* är ett ord små barn har |

### K–T

| | Sak | Ljud | Läge | Reserv | Anmärkning |
|---|---|---|---|---|---|
| K | kon | muu | finns (v2) | kranen | |
| L | lastbilen | backar, pip pip pip | bilden finns (`lastbil-brun`), nytt ljud | loket | Backljudet, inte motorn: traktorn brummar i T |
| M | mobilen | ringsignal | finns (hemma, telefonen), ny svarsrad | motorcykeln, måsen | *"En mobil!"* i stället för *"En telefon!"* |
| N | näsan | atjo! | ny bild, nytt ljud | – | Roligt ljud, men en näsa är en svag siluett. Tunn bokstav: nyckeln är filmens ord |
| O | orangutangen | oh-oh | ny bild, nytt ljud | – | Tunn bokstav. *Orgel* och *orkester* låter å |
| P | pianot | fem toner | finns (instrument) | popcornen, papegojan | |
| Q | – | – | hoppas över | – | |
| R | raketen | swoosh uppåt | finns (v2) | regnet | |
| S | sågen | sågar i trä | ny bild, nytt ljud | saxofonen | Inte syrsan: låter som gräshoppan |
| T | traktorn | motor | finns (v2) | trumpeten | Trumman är filmens ord |

### U–Ö

| | Sak | Ljud | Läge | Reserv | Anmärkning |
|---|---|---|---|---|---|
| U | ukulelen | plink plink | ny bild, nytt ljud | – | Tunn bokstav: ugglan är filmens ord |
| V | valrossen | grymt | finns (v2) | visselpipan | |
| X | xylofonen | toner uppåt | finns (instrument) | – | Enda bokstaven där X står först i ordet |
| Å | ångloket | tut tuut | ny bild, nytt ljud | åskan | Åskan bara mycket mjuk och på långt håll |
| W, Y, Z, Ä, Ö | – | – | hoppas över | yxan (Y) | Inga ljudord utanför filmernas egna (zebran, älgen, äpplet, örnen) |

**Räkningen:** 22 bokstäver har ett förslag. 13 finns redan, 2 har bild men saknar ljud (gräshoppan, lastbilen), 7 är nya. 7 hoppas över.

**Tunna bokstäver:** C, E, G, N, O och U har ett förslag men inget starkt. Det starkaste ljudet på flera bokstäver är filmens eget ord (elefanten, igelkotten, ugglan, zebran, åsnan, älgen, örnen). Se fråga 2.

## Bygget

- **Förlagan** är `produktion/youtube/mix/gissa-ljudet-v2/` (fframes). Ingen ny renderare. Bokstavssteget blir ett nytt fält per sak i datat (bokstav, färg, tonfil, Malins rad) och ett steg mellan *Ljudet igen* och *Ut*.
- **Sakerna som finns** renderas om ur samma bilder och siluetter, med det nya steget. Bara ljudet och bilden i steg 7–8 ändras.
- **Märket** tas ur ABC-mixarnas pussel (`produktion/youtube/mix/mix-abc-a-j/`), så att det är samma märke i alla ABC-delar.
- **Nya bilder** görs i Flow efter bildreglerna i `format/gissa-ljudet.md` och går genom `verktyg/kritsiluett.py`. Varje ny sak ska klara siluettprovet (helsvart, 200 px).
- **Nya ljud:** leta först i `assets/ljud/effekter/` och på Openverse, sedan ElevenLabs. Inga ord i prompterna.
- **Röst:** Malin i en tagning per film (v4, en tagg per rad), delad vid pauserna. A–J behöver 9 *"börjar på"*-rader, svar och sagorad för de tre nya sakerna och jetplanets nya svar, ca 17 korta rader.
- **Kontroll:** uppdrag B:s lista i `format/gissa-ljudet.md`, plus: märket syns aldrig före svaret, tonen och Malins rad går aldrig in i varandra, och rätt bokstav sitter på rätt sak.

## Provet (2026-12-26)

`bash produktion/youtube/mix/gissa-ljudet-bokstaver/prov.sh anka bil dammsugare far grashoppa hast flygplan` ger `prov/prov.mp4` (4:29): sju av A–J:s nio omgångar med bokstavssteget och filmens musik. Repliker som inte är inspelade visas som textremsa. Det första provet (fåret och jetplanet) godkände bokstavssteget.

- **Koden:** steget ligger i `gissa-ljudet-v2/fframes/src/lib.rs` och, för dammsugaren, i `gissa-ljudet-hemma/fframes/src/lib.rs` (samma steg, portat; `prov.sh` väljer rätt program). Det slås på med `BOKSTAVER=1`. Sakerna står i `gissa-ljudet-bokstaver/bokstaver.json` (bokstavens drag ur `MARKE_BOKSTAVER`, tonen, Malins rad, och svar och sagorad när de är nya). Nya röster läggs i `gissa-ljudet-bokstaver/rost/<sak>-<svar|saga|rad>.m4a`. Utan `BOKSTAVER` är klippen oförändrade (fåret och dammsugaren jämförda bild för bild och ljudet).
- **Gräshoppan** är ABC G:s engelska bild, vänd åt höger och utan klistermärkeskant (`gissa-siluett/original/grashoppa.jpeg`), med ansikte i kod och skutt ut som grodan. Ljudet `gissa-grashoppa-1.m4a` är två drag ur `syrsa-kort`. Sanna har inte hört eller sett den än.
- **Cykelklockan och elden saknas.** Flow gav ingen bild på sex försök 26/12 (användningsgräns och timeout i den delade kön, senast användningsgränsen igen). Prompterna står sist i det här stycket (4:3, 2 varianter, stilreferens `assets/rekvisita/tag-v2/original/tag-v2.jpeg`). Cykelklockan är förberedd i `sak_info`, `ljud.json` och `bokstaver.json`; elden är inte inlagd.
- **Musikinstrument** (pianot, xylofonen) och mobilen har bokstavssteget först när de byggs: mobilen ligger i hemma-koden, instrumenten i sin egen.
- **Tyst när saken går ut.** Stegen hörs nästan inte (redan i v2), och i v2 ligger lätet över början av gången. Här går saken ut i ca 4 s med bara musiken.
- **Dammsugarens munstycke** fortsätter gå fram och tillbaka under bokstavssteget, utan motorljud.
- **Undertexterna** (`SRT=`) klarar bokstavsläget i båda kodbaserna (lagat 26/12): bokstavens ton räknas inte som replik, raderna i `rost/` gör det, *"Ko börjar på K!"* läggs sist när den är inspelad, och en ny sak utan gammal film lånar ankans frågor. Alla rader i `rost/` måste vara inspelade, annars stannar den och säger det. Musiken sänks under de nya raderna och under bokstavens ton.
- **Malins tagning är inte inspelad.** Sanna sa ja 26/12, men ElevenLabs hade 0 krediter kvar (kvoten 622 707 slut). Manuset ligger i `gissa-ljudet-bokstaver/rost.txt` (elva rader, J skrivs *Ji*). När det finns krediter: `python3 verktyg/eleven-tagning.py produktion/youtube/mix/gissa-ljudet-bokstaver/rost.txt produktion/youtube/mix/gissa-ljudet-bokstaver/rost/tagning-1.mp3`, sedan `python3 verktyg/dela-tagning.py …/rost/tagning-1.mp3 …/rost.txt …/rost` och `prov.sh` igen.

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE classic bicycle bell mounted on a short piece of handlebar, seen exactly from the side. Its black silhouette alone must be instantly recognisable to a two year old: a big round shiny dome bell like half a ball sitting on top, a small flat thumb lever sticking clearly out to the right of the dome with open background under it, a short clamp under the dome, and below it a short thick horizontal handlebar tube that ends on the right in one chunky rounded rubber grip. Sunny golden yellow bell dome, silver-grey lever and clamp, silver-grey tube, red grip. The bell is the biggest part, about half of the picture height. No bicycle, no wheels, no hand, no face, no sound lines, no sparkles. Whole object in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE small cosy campfire, friendly and calm, seen from the side. Its black silhouette alone must be instantly recognisable to a two year old: three chunky brown logs laid in a clear criss-cross star at the bottom with their round ends sticking far out to the left and to the right, and above them one big soft flame shape made of three rounded pointed tongues, the middle tongue tallest, the two side tongues shorter and leaning outwards with gaps of background between the tips. Warm orange outer flame, sunny yellow inner flame, brown logs with lighter cut ends. No sparks, no smoke, no stones, no ground, no face, no people. Whole campfire in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

## Planen

| # | Steg | Vem | Klart när |
|---|---|---|---|
| 1 | Välja orden och svara på frågorna nedan | Sanna | Tabellen A–J är godkänd |
| 2 | **Prov med två omgångar:** en som finns (fåret) och en ny (cykelklockan), med bokstavssteget, `--snabb`, textremsa i stället för röst | Claude | ✅ 2026-12-26 (jetplanet i stället för cykelklockan) |
| 3 | Bilder och ljud för de nya sakerna i A–J (cykelklockan, elden, gräshoppans ljud) | Claude, Sanna väljer | Gräshoppan gjord 26/12, inte sedd av Sanna. Cykelklockan och elden väntar på Flow |
| 4 | Malins tagning för A–J | Claude, efter ja om krediterna | Ja 26/12 för de sju orden, väntar på ElevenLabs-krediter |
| 5 | Filmen A–J byggs, miniatyr och YouTube-texter | Claude | Den ligger under *Att granska* |
| 6 | K–T på samma sätt | | |
| 7 | U–Ö och samlingsfilmen *A till Ö* | | |
| 8 | Omgångarna läggs in i ABC-mixarna som byggs efter det | | |
| 9 | Engelska, med **egna ord** (cow börjar på C, inte K) | | Först när den svenska filmen är godkänd |

Kostnad för A–J: två Flow-bilder (cykelklockan och elden; gräshoppans ABC-bild görs om ifall den har ansiktet i bilden), två ljudeffekter (cykelklockan, gräshoppan) och en kort Malin-tagning. Ingen ny musik.

## Frågor till Sanna

1. **Märket efter svaret** (förslaget), eller ska bokstaven synas före som en ledtråd?
2. **Tunna bokstäver:** hoppa över dem, eller får filmens eget ord vara med där inget annat finns (elefanten på E, ugglan på U, åsnan på Å, örnen på Ö)?
3. **Sagoraden kvar?** *"Kon säger muu."* och sedan *"Ko börjar på K!"*, eller bara bokstavsraden så att omgången blir kortare?
4. **Vad först:** den fristående filmen A–J, eller omgångarna till nästa ABC-mix?
5. Orden i tabellerna: ja, eller byt?
