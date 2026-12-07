# Räknefilm 05 – Tre ägg

Talet tre, i formen **berättelsen först** ([`format/rakna.md`](../../../../../format/rakna.md), Sanna 2026-12-06): en riktig liten berättelse i Kritans bok, **en** räkning ord för ord, och talet kommer igen i förbifarten. Förlagor: [01 Snögubbens knappar](../01-snogubbens-knappar/manus.md) och [02 Fyra morötter](../02-fyra-morotter/manus.md). Liggande 16:9, vårboken (065), musen (vår = musen), ca 90 s, sista bilden = första.

Kärnan *Tre ägg* i [`plan-tal-1-4.md`](../plan-tal-1-4.md) (fyra räkningar, smultron till ungarna) gäller inte längre. Äggen som kläcks finns kvar.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ förslag 6/12, väntar på Sanna | den här filen |
| 2 · Rekvisita | – inga nya bilder: boet (`fagelbo`), stegen (`assets/rekvisita/stege/`), småfåglarna (`smafaglar`) finns. Äggen och skalen i kod | |
| 3 · Röst | – väntar på grind 1. 13 nya repliker (krediter: fråga först), 6 lånas | |
| 4 · Ljud | knak saknas: sök på Openverse först | |
| 6a · Stillbilder | – | |
| 6b · Förhandsvisning | – | |

## Kärnan

| | |
|---|---|
| **Talet** | tre: tre ägg, tre små fåglar |
| **Figur, plats** | musen, våruppslaget i boken (065: busken, tulpanerna). Boet sitter i busken, en bit över musens huvud |
| **Statist** | fågelmamman, platt (01:s blå fågel) |
| **Problemet** | ett ägg har rullat ur boet och ligger i gräset. Musen kan inte nå upp |
| **Kritan hjälper** | ritar en liten stege mot busken. Musen klättrar upp och lägger tillbaka ägget |
| **Räkningen** | efteråt, i närbild i boet: *"Ett. Två. Tre."* Varje ägg vickar på sitt ord. Filmens enda räkning ord för ord |
| **Händelsen** | knak! Äggen kläcks ett i taget |
| **Det roliga** | den sista lilla fågeln har skalet kvar som en mössa och skakar det av sig |
| **Talet i förbifarten** | *"En till!"* när nästa ägg kläcks, och *"Tre små fåglar!"* en gång |
| **Slutbilden** | fågelmamman i boet med de tre ungarna, musen vinkar från stegen |

Barnets del: se ägget i gräset före musen (det syns redan när musen säger hej), och vänta på knaket.

## Så går det till (ca 90 s)

| Rad | Bild (16:9) | Malin |
|---|---|---|
| oppna | Boken öppnas, korten reser sig, kameran glider in till musen vid busken. Ett ljusblått ägg ligger i gräset till höger | – |
| hej | Halvbild. Musen vinkar och svarar med pip | Hej musen! |
| agget | Musen nosar i gräset, hittar ägget, stora ögon | Oj! Ett ägg! |
| varifran | Musen tittar upp. Kameran glider upp till boet i busken | Var kommer ägget ifrån? · Där är boet! |
| for-hogt | Musen håller ägget i famnen och sträcker sig, på tå. Når inte. Öronen sjunker | Ägget har rullat ur boet. |
| prat | Musen pratar och tittar upp mot boet | Vad sa du? · Ska kritan rita en stege? |
| bra | Ja! Ett litet skutt (försiktigt, med ägget). Kritan kommer in | Ja, bra idé! |
| stege | Kritan ritar en liten stege mot busken, kontur och sedan bilden | Tack, kritan! |
| klattra | Musen klättrar upp, ett steg i taget, ägget mot magen. Lägger det i boet | Försiktigt … Där! |
| rakna | Klipp till närbild i boet. Tre ägg sida vid sida, varje ägg vickar på sitt ord. Räknaren 1–3 | Hur många ägg ligger i boet? · Ett. Två. Tre. |
| tre | Äggen glimtar, räknaren tas bort. Musen fnissar | Tre ägg! |
| knak | Ett ägg vickar … knak! En liten fågel tittar upp och piper. Reaktionsslag: musen stora ögon | Oj! En liten fågel! |
| fler | Knak: en till. Knak: den sista, med skalet som mössa. Den skakar det av sig, musen fnissar | En till! · En till! · Tre små fåglar! |
| mamma | Fågelmamman flyger in (från sin egen sida, ovanför busken) och landar vid boet. Ungarna piper | Där kommer mamma! |
| tack | Fågelmamman nickar mot musen | Fågeln säger tack! |
| hejda | Alla i bild. Musen vinkar från stegen, fåglarna piper | Hej då, fåglarna! · Hej då, musen! |
| stang | Korten fälls ner, pärmen slår igen, samma bild som den första | – |

## Malins repliker

Nya (v4, Malin, en fil per replik med `verktyg/eleven-repliker.py`), i `assets/ljud/roster/rakna-tre-agg/`:

```
01-hej-musen  [happy] Hej musen!
02-ett-agg  [surprised] Oj! Ett ägg!
03-var-kommer-agget-ifran  [curious] Var kommer ägget ifrån?
04-dar-ar-boet  [happy] Där är boet!
05-rullat-ur-boet  [warm] Ägget har rullat ur boet.
06-ska-kritan-rita-stege  [curious] Ska kritan rita en stege?
07-forsiktigt-dar  [warm] Försiktigt … [happy] Där!
08-hur-manga-agg  [curious] Hur många ägg ligger i boet?
09-tre-agg  [happy] Tre ägg!
10-en-liten-fagel  [surprised] Oj! En liten fågel!
11-tre-sma-faglar  [happy] Tre små fåglar!
12-dar-kommer-mamma  [warm] Där kommer mamma! [happy] Fågeln säger tack!
13-hej-da-alla  [warm] Hej då, fåglarna! Hej då, musen!
```

Lånas ur `assets/ljud/roster/rakna-snogubbens-knappar/`: *"Vad sa du?"* (19), *"Ja, bra idé!"* (21), *"Tack, kritan!"* (ur `rakna-fyra-morotter/05`), *"Ett."* (02), *"Två."* (03), *"Tre."* (04), *"En till!"* (39).

## Regelkoll

- [x] Berättelsen först: problemet är ägget som rullat ur boet. En räkning ord för ord, inga gisspauser.
- [x] Räknaren bara under räkningen.
- [x] Inga djurnamn. 1 figur, fågelmamman och ungarna är statister.
- [x] Inget går genom något: ägget ligger i musens famn framför kroppen, läggs i boet bakom boets framkant (`fagelbo-fram.png`), stegen står mot busken, musen klättrar framför stegen.
- [x] Reaktionsslag efter knaket och mössan.
- [x] Inget läskigt: ägget är helt, mamman kommer tillbaka.
- [x] Ingen ny musik, inga nya bilder. Ett nytt ljud (knak) från Openverse.

## Teknik

- Ny scen i den här mappen från 01:s scen, med 065:s våruppslag och musens rigg (`musen-mille`). Boet flyttas ner i busken, i stegens höjd.
- Musens klättring och ägget i famnen är nya poser (tassarna framför magen som muggen i 022).
- Äggen sida vid sida, sprickan och skalen i kod (i bobilden ligger äggen ovanpå varandra).

## Öppet (Sannas val i grind 1)

1. **Stegen** eller enklare: boet sitter lågt, och musen räcker upp ägget på tå?
2. **"Fågeln säger tack!"** eller bara att fågelmamman nickar och musen fnissar?
