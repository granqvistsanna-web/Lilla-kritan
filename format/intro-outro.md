# Intro och outro

Görs **en gång** och sparas i `assets/format/`. Varje avsnitt byter bara titeln och numret på titelkortet.

## Intro (8,7 sekunder)

**Sångintro v2 (godkänt av Sanna 2026-12-22)** är `produktion/youtube/sang-intro-v2/` och gäller nya sångavsnitt, svenska och engelska. Samma 8,7 s och samma jingel som förut, ny bild:

- **Kritan skriver namnet.** LILLA KRITAN i versaler, med `verktyg/kritan-ritar.js` (0,55–4,0 s). Varje bokstav blir ett gräddvitt klistermärke med kant och djup i avsnittets färg: strecket sväller ut med en liten översväng på nästa sextondel efter att draget är klart.
- **Titeln.** Kritan klottrar fläcken (4,47–4,95 s) och titeln poppar tecken för tecken på "Kom och se!" (4,95 s). En mjuk våg går genom namnet då och på varje halvnot efter.
- **Fia** (ur `premium/cut-slat/`) hoppar ett hopp per fjärdedel på de färdiga bokstäverna och flyger iväg när kritsvepet börjar.
- **Bakgrunden.** Himmel, solen utan vit kant (`sol-gul-fyll.png`), moln i tre djup, två rader kullar, suddigt gräs i förgrunden, 3 % inåkning. Tre blommor poppar på slagen efter titeln. Kritsvepet på slutet är det gamla, i avsnittets färg.
- **Inte med:** kritsmulor (såg ut som smuts), stjärnglimtar på bokstäverna och utropsstreck.
- **Putsat 2026-12-25 (Sanna: *"nice use these"*), gäller nya filmer:** himlen och kullarna har en svag krittextur, olika i varje lager (mest korn, nästan inga streck), och titelfläcken är bara klottret med en mjuk skugga, utan ljus kant. **Årstid:** `--var` (lila tulpaner), sommar som standard (gula blommor), `--host` (orange löv), `--vinter` (snöflingor), `--kvall` och `--vinterkvall`. En sorts blomma per årstid. **Tema:** `--tema fordon|djur|berattelser` byter blommorna mot en enda sak på kullen (tåget, kon, boken); flera saker blev rörigt. **Kritsvepet i mixar:** rendera med `--utan-svep` och foga ihop med nästa klipp med `verktyg/kritovergang/skarv.sh`, så har svepet samma textur hela vägen. Se `produktion/youtube/sang-intro-v2/fframes/README.md`. Publicerade filmer rörs inte.

- **Vita avsnittet** (`vit`): kritan, strecket, titelfläcken och kritsvepet är vita; bokstävernas kant är blågrön (`#3f8f7c`) och titeln mörkt blågrön (`#2f6f60`), som i det äldre introt.
- **Engelska** (`?en`, 7,75 s, jingeln `format/jingel-en.m4a`): kritan skriver TINY CRAYON TV fram till 5,25 s och titeln poppar på "TV!" (6,2 s). Blommorna kommer före titeln (4,44, 5,05 och 5,66 s), för efter "TV!" är det bara 0,75 s till kritsvepet. Kritan stannar på väntplatsen och svepet går över den. Fia håller sig två bokstäver bakom kritan och ligger framför den, så att kritan aldrig täcker henne när den byter rad.

Introt renderas i fframes (porten godkänd av Sanna 2026-12-22), `produktion/youtube/sang-intro-v2/fframes/`, med färg, titel och fil som argument:

```bash
bash produktion/youtube/sang-intro-v2/fframes/render.sh rod "Röda sången" avsnitt/NNN/intro/intro.mp4
```

Engelska: `--en` sist (TINY CRAYON TV, 7,75 s). **Nytt för engelska, tyska och polska (Sanna 22/12: kort, *"around 5s max"*, och instrumentalt för alla; svenska är som förut):** `--en`, `--de` eller `--pl` med `--kort` ger 5,5 s med en jingel utan sång (TINY CRAYON TV, KLEINE KREIDE, MAŁA KREDKA). Det är en **förhandsvisning tills Sanna har godkänt den**: `fframes/film/ny-jingel/intro-turkos-<en|de|pl>-jingel-c-kort.mp4`. Tidigare prov med långa och sjungna jinglar ligger i samma mapp. Mått och prompter: `format/jingel-en.md` och `format/jingel-instrumental/README.md`. En rendering tar ca en halv minut och väntar själv på en ledig renderingsplats. **Filmen är en enda fil med jingeln och effekterna färdigmixade**, inte `intro.mp4` och `intro-effekter.wav` var för sig: ett `satt-ihop.sh` som lägger på jingeln själv får den två gånger. Färgerna står i `FARGER` i `fframes/src/lib.rs`. HTML-scenen (`index.html` i mappen ovanför) ligger kvar som förlaga och ändras inte längre för sig; en ändring görs i fframes. Publicerade avsnitt rörs inte.

Det äldre sångintrot är `produktion/youtube/sang-intro/` (8,7 s, engelska 7,75 s); nya avsnitt använder v2. **Hela jingeln spelas, introt kortas inte** (Sanna 2026-12-01, 012 och 008: "dont shorten the intro"). I `satt-ihop.sh`: `-i intro/jingel.m4a` med `atrim=0:8.7,afade=t=out:st=8.35:d=0.35`. Mellan 2026-11-26 och 2026-12-01 användes `jingel-kort.m4a` (7,3 s, två taktslag bortklippta); publicerade avsnitt rörs inte. Fia hoppar lugnt längs bokstäverna (ett hopp per fjärdedel), landar på sista bokstaven och flyger iväg när kritsvepet börjar (8,7 − 0,8 s); inget varv runt kortet. Bilderboksintrot är redan 3,3 s. Tabellen nedan är den första versionen.

| Tid | Bild | Ljud |
|---|---|---|
| 0:00–0:04 | Vitt papper. En krita (bara kritan, utan ansikte) ritar fram **logotypen *lilla kritan*** (alltid gemener), bokstav för bokstav, varje bokstav i en egen kritfärg. | Introjingeln (3–4 s) + *skrrrrt* |
| 0:04–0:08 | Kritsvep till ett **färgglatt titelkort**: en stark kritvägg (t.ex. gul), avsnittets nummer överst, titeln stort i mitten och en liten bild av dagens sak. | Titeln syns, ingen röst läser den + *pling* |

**Titelkortets text** (läggs på i redigeringen, inte i bildgenereringen):
```
Avsnitt 1
Glassbussen
```
- Typsnitt: *Fredoka* 600 (gratis på Google Fonts), som har å, ä och ö. Använd inte Gaegu: det saknar å, ä och ö. Titelns bokstäver får olika kritfärger (rött, turkos, lila, rosa, grönt, orange) med en vit kant, och numret skrivs i vitt. Eller handskriv titeln med krita och skanna in den.
- Numret skrivs alltid med siffror och titeln är kort, högst 3 ord.
- Den lilla bilden av dagens sak är samma bild som kritan ritar direkt efteråt.

### Introjingel (egen text och melodi, 3–4 s)
> *Rita, rita, ett, två, tre –*
> *lilla kritan! Kom och se!*

## Outro (ca 10 sekunder)

| Tid | Bild | Ljud |
|---|---|---|
| 0:00–0:03 | Vitt papper med dagens teckning. Avsnittets figurer tittar fram vid kanten och vinkar. | Musik, ingen röst |
| 0:03–0:10 | Logotypen *lilla kritan* syns stort och kritsvepet fyller bilden. | Outrojingeln |

### Outrojingel (egen text och melodi, ca 5 s)
> *Nu är kritan trött och glad –*
> *hej då, vi ses en annan dag!*

> ℹ️ På YouTube går det inte att lägga till slutskärmar och kort på videor som är markerade *Made for Kids*. Därför är outrot kort och utan rutor för "nästa video". Länka till andra avsnitt via spellistor istället.

## Filer i `assets/format/`

| Fil | Beskrivning |
|---|---|
| `logotyp.png` | Logotypen *Lilla Kritan*, handritade krit-bokstäver i olika färger, genomskinlig bakgrund |
| `papper.png` | Vitt/krämvitt papper med textur (bakgrund för intro, kritan ritar och outro) |
| `titelkort-mall.png` | Färgglatt titelkort utan text: kritvägg med färgprickar i kanterna |
| `intro.mov` / `outro.mov` | Färdiga intro och outro med genomskinlig ruta för titeln |
| `kritsvep.mov` | Övergången (se overgangar-och-maner.md) |
| `jingel-intro.wav` / `jingel-outro.wav` | Jinglarna |

## Prenumerera (standard i alla videor, från 2026-11-25)

**I bild:** `produktion/youtube/prenumerera/prenumerera.mp4` (6,7 s, engelska `prenumerera-en.mp4`) läggs precis **före outrot**, efter avsnittets kritiris och svart i varje avsnitt och en gång på slutet av varje mix. Inte i Shorts. Dinoland har ett eget kort (`produktion/da2/outro/`) och Kritans resa har alltid sitt (`produktion/kritans-resa/nalle-flow/kort/kort-resa.mp4`, Sanna 2026-12-27). Sedan 2026-12-22 i sångintro v2:s värld, byggt i fframes (tyska `-de`, polska `-pl`). Kritirisen öppnar sig ur svart, kritan klottrar fram en röd knapp med djup, ordet poppar, Fia landar på knappen så att den trycks ner och klockan ringer, och kritirisen sluter sig runt Fias ansikte. Bara ordet "Prenumerera", ingen fråga och ingen röst. Putsat som introt 2026-12-25 (godkänt av Sanna): samma svaga kritstruktur på himlen och kullarna, ingen ljus kant runt knappen (en tunn i kvällsljus), och årstid och tema väljs med samma flaggor (`--var`, `--host`, `--vinter`, `--kvall`, `--vinterkvall`, `--tema fordon|djur|berattelser`). Välj samma som i avsnittets intro. Se `produktion/youtube/prenumerera/README.md`.

**I beskrivningen:** sista stycket före hashtaggarna i varje YouTube-beskrivning (avsnitt, mixar och Shorts):
```
Prenumerera gärna på lilla kritan, så hittar ni nya sånger och små berättelser för de minsta.
```
Engelska:
```
Subscribe to tiny crayon tv to find new songs and little stories for the youngest ones.
```
