# Räknefilm 05 – Tre ägg

Talet tre, i formen **berättelsen först** ([`format/rakna.md`](../../../../../format/rakna.md), Sanna 2026-12-06): en riktig liten berättelse i Kritans bok, **en** räkning ord för ord, och talet kommer igen i förbifarten. Förlagor: [01 Snögubbens knappar](../01-snogubbens-knappar/manus.md) (omgång 12) och [02 Fyra morötter](../02-fyra-morotter/manus.md). Liggande 16:9, vårboken (065), musen (vår = musen), ca 90 s, sista bilden = första.

Kärnan *Tre ägg* i [`plan-tal-1-4.md`](../plan-tal-1-4.md) (fyra räkningar, smultron till ungarna) gäller inte längre. Äggen som kläcks finns kvar.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ Sanna 7/12: *"Go with your suggestion on every open question in 03, 04 and 05, then record the new Malin lines in ElevenLabs v4"*. Stegen kvar, ingen *"Fågelmamman säger tack!"*, kort hej då som i 02 (se *Beslut*) | den här filen |
| 2 · Rekvisita | – inga nya bilder: boet, äggen, ungarna och fågelmamman finns i 065:s kod (`fagelungar.js`), stegen i `assets/rekvisita/stege/` (konturen för kritan görs med `kontur.py`) | |
| 3 · Röst | ⏳ inspelad 7/12, väntar på Sannas lyssning. 16 nya med `eleven-repliker.py` (v4, Malin `zyfJspwEDo0sxPeFmtsn`, `--sprak sv`), `qa-scen.py --rost` utan anmärkningar. Whisper hör "kitan": lyssna på 07. 9 lånade kopierade (17–25) | [`rost.txt`](rost.txt), [`provlyssna.m4a`](provlyssna.m4a) (nya replikerna, 0,6 s mellan), `assets/ljud/roster/rakna-tre-agg/` |
| 4 · Ljud | – bara befintliga, också knacket (065) | |
| 6a · Stillbilder | – | |
| 6b · Förhandsvisning | – | |

## Kärnan

| | |
|---|---|
| **Talet** | tre: tre ägg, tre små fåglar |
| **Figur, plats** | musen, våruppslaget i boken (065: tulpanerna, busken). Boet sitter lågt i busken, en bit över musens huvud, i stegens höjd |
| **Statister** | fågelmamman och de tre ungarna ur 065 (`fagelungar.js`, `mamma()`), inga nya |
| **Problemet** | ett ägg har rullat ur boet och ligger helt i det mjuka gräset. Musen kan inte nå upp |
| **Kritan hjälper** | ritar en liten stege mot busken. Musen kliver upp och lägger tillbaka ägget |
| **Räkningen** | när ägget är tillbaka, i närbild i boet: *"Ett. Två. Tre."* Varje ägg vickar på sitt ord. Filmens enda räkning ord för ord |
| **Händelsen** | knack! Äggen kläcks ett i taget |
| **Det roliga** | ägget som musen räddade kläcks sist, och den lilla fågeln har skalet kvar som en mössa. Den skakar av sig den |
| **Talet i förbifarten** | *"En till!"* när nästa ägg kläcks, och *"Tre små fåglar!"* en gång |
| **Slutbilden** | fågelmamman på boets kant med de tre ungarna, musen vinkar i gräset nedanför |

Barnets del: se ägget i gräset före musen (det ligger där från första bilden), se den tomma platsen i boet, säga *"kliv"* med Malin och vänta på knacket.

## Så går det till (ca 90 s, tiderna räknas ur raderna)

0,9 s luft mellan Malins repliker (01 omgång 7), och efter varje händelse ett reaktionsslag utan ord på 0,8–1,5 s innan Malin säger något (`kritans-bok.md`, *Chock och paus*).

| Rad | Bild (16:9) | Malin |
|---|---|---|
| oppna | Boken öppnas, korten reser sig, kameran glider in till musen i gräset till vänster. Ett ljusblått ägg ligger helt i gräset till höger, en bit bort | – |
| hej | Halvbild. Musen vinkar (armen bakom kroppen, högt) och svarar med pip. Ägget syns till höger | Hej musen! |
| agget | Musen nosar i gräset och går med små steg till ägget. Stannar: stora ögon, öronen upp. Reaktionsslag | Oj! Ett ägg! |
| varifran | Närbild: musen lutar huvudet och tittar upp. Kameran glider efter blicken upp till boet i busken: två ägg och en tom plats | Var kommer ägget ifrån? · Där är boet! |
| rullat | Samma bild, boet står still. Den tomma platsen glimtar svagt | Ägget har rullat ur boet. |
| nar-inte | Halvbild. Musen böjer sig och tar upp ägget, håller det med tassen framför magen, går till busken och sträcker sig på tå. Når inte. Öronen sjunker, trumpet pip. Paus 1 s | Musen når inte upp. |
| prat | Musen tittar på oss och pratar | Vad sa du? · Ska kritan rita en stege? |
| bra | Musen nickar med ett glatt pip (inget skutt med ägget). Kritan kommer in | Ja, bra idé! |
| stege | Kritan ritar en liten stege som lutar mot busken, under boet: konturen, sedan bilden. Kritan flyger ut. Musen får glada ögon | Tack, kritan! |
| klattra | Halvbild. Musen kliver upp en pinne i taget, ett kliv på varje *"kliv"*, ägget i tassen framför magen, fötterna på pinnarna. Högst upp lyfter musen ägget **över** boets framkant och lägger ner det på den tomma platsen | Försiktigt … kliv … kliv … kliv! · Där! Ägget är tillbaka i boet. |
| rakna | Klipp till närbild på boet, ingen mus i bilden. Tre ägg sida vid sida, lika stora, står still. 1 s paus efter frågan. Varje ägg vickar och glimtar på sitt ord, från vänster. Räknaren 1–3 uppe till vänster | Hur många ägg ligger i boet? · Vi räknar! · Ett. Två. Tre. |
| tre | Alla tre glimtar, räknaren visar 3 och tas bort. Klipp: musen på stegen fnissar | Tre ägg! |
| knack | Boet. Det vänstra ägget vickar (0,8 s), knack-knack inifrån, sprickan, ungen kikar ut och dyker ner, ägget darrar, sedan kommer den upp och piper (065:s kläckning). Klipp: musen med stora ögon, 1 s utan ord | Oj! En liten fågel! |
| fler | Mitten: knack, ungen kommer upp. Sist det högra, ägget som musen bar: knack, ungen kommer upp med skalet kvar på huvudet. Reaktionsslag. Ungen skakar av mössan, den faller ner i boet. Musen fnissar | En till! · En till! · Ha ha! Den lilla fågeln har en mössa! |
| faglar | Alla tre ungarna piper och tittar på varandra | Tre små fåglar! |
| mamma | Musen kliver ner till gräset (inga ord). Sedan flyger fågelmamman in från sin sida, ovanför busken, och landar på boets kant. Ungarna piper | Där kommer fågelmamman! |
| tack | Halvbild: mamman nickar mot musen (tack utan ord), musen fnissar och vickar på svansen | – |
| hejda | Klipp till boet: ungarna och mamman piper och glimtar på sitt ord. Närmare vy på musen, som vinkar | Hej då, fåglarna! · Och hej då, musen! Vi ses! |
| stang | Korten fälls ner, pärmen slår igen, samma bild som den första | – |

Musen bär ägget hela vägen, så ingen sak flyttar sig själv. Musen står på marken när fågelmamman landar och när den vinkar, aldrig på stegen.

## Malins repliker

Nya (v4, Malin, `--rost zyfJspwEDo0sxPeFmtsn --sprak sv`, en fil per replik med `verktyg/eleven-repliker.py`, grannarnas text som sammanhang), i `assets/ljud/roster/rakna-tre-agg/`:

```
01-hej-musen  [happy] Hej musen!
02-ett-agg  [surprised] Oj! Ett ägg!
03-var-kommer-agget-ifran  [curious] Var kommer ägget ifrån?
04-dar-ar-boet  [happy] Där är boet!
05-rullat-ur-boet  [warm] Ägget har rullat ur boet.
06-musen-nar-inte-upp  [warm] Musen når inte upp.
07-ska-kritan-rita-stege  [curious] Ska kritan rita en stege?
08-forsiktigt-kliv  [warm] Försiktigt … kliv … kliv … kliv!
09-tillbaka-i-boet  [happy] Där! Ägget är tillbaka i boet.
10-hur-manga-agg  [curious] Hur många ägg ligger i boet?
11-tre-agg  [happy] Tre ägg!
12-en-liten-fagel  [surprised] Oj! En liten fågel!
13-en-mossa  [happy] Ha ha! Den lilla fågeln har en mössa!
14-tre-sma-faglar  [happy] Tre små fåglar!
15-dar-kommer-fagelmamman  [warm] Där kommer fågelmamman!
16-hej-da-faglarna  [happy] Hej då, fåglarna!
```

Kopieras in i samma mapp (originalen ligger kvar), som i 02:

```
17-vad-sa-du        Vad sa du?                   (rakna-snogubbens-knappar/19-vad-sa-du)
18-bra-ide          Ja, bra idé!                 (rakna-snogubbens-knappar/21-bra-ide)
19-tack-kritan      Tack, kritan!                (rakna-fyra-morotter/05-tack-kritan)
20-vi-raknar        Vi räknar!                   (rakna-snogubbens-knappar/68-vi-raknar)
21-ett              Ett.                         (rakna-snogubbens-knappar/02-ett)
22-tva              Två.                         (rakna-snogubbens-knappar/03-tva)
23-tre              Tre.                         (rakna-snogubbens-knappar/04-tre)
24-en-till          En till!                     (rakna-snogubbens-knappar/39-en-till, två gånger)
25-hej-da-musen     Och hej då, musen! Vi ses!   (varen-i-boken/64-hej-da-musen-vi-ses)
```

Alla lånade är v4. Äggen räknas med *"Ett."* (ett ägg). 01 bytte till *"En."* för knapparna (en knapp), så här används 01:s gamla `02-ett`.

`08-forsiktigt-kliv`: tiderna för de tre *"kliv"* tas med whisper när scenen byggs (`ORD`), så att musen kliver på sitt ord.

## Sakerna (inga nya bilder)

| Sak | Fil | Hur |
|---|---|---|
| Boet, äggen, ungarna | 065: `produktion/three-rum/popupbok/bilder/fagelbo.png` med `avsnitt/065-varen-i-boken/scener/boken/fagelungar.js` | boet i lager: äggen och ungarna ligger bakom boets flätade framkant. Äggen läggs sida vid sida, lika stora och utan överlapp (i 065 står mitten framför och är större). Bara det högra har mössan kvar |
| Ägget i gräset | samma ägg som i `fagelungar.js` (`kritYta` i bildens blå) | ett eget litet kort i gräset, helt och utan spricka |
| Fågelmamman | 065: `mamma()` i `boken.js` | flyger in och landar på kanten, nickar |
| Stegen | `assets/rekvisita/stege/cut/stege.png` (den lutande, reserven från 021) | kritan ritar den genom `verktyg/kritan-ritar.js`. Konturen saknas och görs med `verktyg/kontur.py` |
| Uppslaget | 065:s våruppslag | busken med boet lågt. Inte rörigt bakom musen |

## Ljud (bara befintliga)

`mus-hej`, `mus-nyfiken`, `mus-trumpen`, `mus-pratar`, `mus-fortjust`, `mus-fniss`, `mus-hejda`, `smasteg` när musen går och kliver, `krita-ritar`, `glimt` på räkneorden, och 065:s kläckning: `knack` (två dova inifrån per spricksteg), `knaster` när skalet går, `pop` när ungen kommer upp, `fagelunge-pip-1…3`, `vingflax` när mamman kommer. `fagelkvitter` lågt som matta. Kritans boks musik (`produktion/three-rum/popupbok/musik.sh`, som 01 omgång 12). Ett djurljud i taget, aldrig under Malin.

## Regelkoll

- [x] Berättelsen först: problemet är ägget som rullat ur boet. En räkning ord för ord, inga gisspauser, ingen omräkning.
- [x] Räknaren bara under räkningen. Äggen står still, lika stora och utan överlapp, och musen är inte i bilden när de räknas.
- [x] Inga djurnamn: *musen*, *fågeln*, *fåglarna*, *fågelmamman*. 1 figur, fågelmamman och ungarna är statister ur 065.
- [x] Aldrig *"Vad kan det vara?"*, inga utdragna ord, inget tomt beröm, inget *"du"* i berättelsen (*"Musen når inte upp"*; frågorna till musen går bra).
- [x] Taggar `[happy]`, `[curious]`, `[warm]`, `[surprised]`, aldrig `[excited]`, `[softly]` eller `[gently]`.
- [x] *"Tack, kritan!"* direkt, ingen tack-fråga.
- [x] Malin efter handlingen: *"Oj! Ett ägg!"* när musen har hittat det, *"Där!"* när ägget ligger i boet, *"En till!"* när ungen är uppe.
- [x] Tydliga repliker: Malin säger vad som händer och saken (*"Ägget är tillbaka i boet."*, *"Musen når inte upp."*).
- [x] Bilden på orden: den tomma platsen glimtar på *"rullat ur boet"*, ett kliv per *"kliv"*, varje ägg på sitt räkneord.
- [x] Reaktionsslag efter ägget, knacket och mössan.
- [x] Inget läskigt: ägget faller aldrig i bild, det ligger helt i gräset från början. Musen hoppar inte med ägget, kliver försiktigt och står på marken när den vinkar. Mamman kommer tillbaka.
- [x] Inget går genom något: ägget lyfts över boets framkant och ner, äggen och ungarna står bakom framkanten, stegen lutar mot busken under boet, musens fötter på pinnarna, mamman landar på kanten, mössan faller ner i boet.
- [x] Hej då till alla som är med, kort som i 02 (Sanna 7/12).
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.

**Avsteg, medvetna:** boken öppnas på 2,6 s, inget prenumerera-kort eller outro (som 01 och 02).

## Teknik

- Ny scen i den här mappen från 01:s scen (räknaren `RAKNARE`, `serie()`, `marke()`, kritan), med 065:s våruppslag, musens rigg (`musen-mille`) och kläckningen ur 065 (`fagelungar.js`, `mamma()`, ljudlistan i `boken.js`). 065 ändras inte.
- Ägget i tassen följer 065:s kanna (*hålla en sak*): tassen framför, ägget i tassens spets.
- Klättringen är musens **enda nya pose**: ett kliv per pinne, kroppen framför stegen, fötterna på pinnarna. Täta bilder (6/s) i QA där musen kliver, där ägget går över kanten och där mössan faller.
- Boet sitter lågt: i busken, eller trädets gren (`trad-gren.png`) så lågt att stegen når. Välj det som ger minst rörigt bakom musen.
- Förhandsvisning lokalt med `--snabb` genom `bash verktyg/rendera-plats.sh`.

## Beslut (Sanna 7/12, grind 1)

1. **Stegen** är kvar.
2. **Ingen *"Fågelmamman säger tack!"*:** mamman nickar mot musen och musen fnissar. Handlingen visar tacket.
3. **Kort hej då som i 02:** *"Hej då, fåglarna!"* och *"Och hej då, musen! Vi ses!"*. Bokens vårdag och vila är borta. Ca 90 s.
