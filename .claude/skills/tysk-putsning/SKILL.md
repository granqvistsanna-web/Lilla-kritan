---
name: tysk-putsning
description: German language polisher for Lilla Kritan's translated videos on the channel Kleine Kreide. Takes a German narrator script (avsnitt/NNN/de/rost.txt), a title, a thumbnail text or a YouTube description and makes it sound like original German spoken by a warm parent to a 1–4 year old, not like a translation from Swedish or English. Checks grammar (gender, weak nouns, cases), particles (mal, denn, ja), sound words, crayon and animal vocabulary, rhythm, v4 emotion tags and the words the picture waits for, then shows every change with a Swedish gloss so Sanna can judge it without knowing German. Use when the user says "tysk putsning", "putsa tyskan", "polish the German", "german polisher", "granska tyska manuset", "låter det tyskt?", "does this sound German", "tyska manus", "German script", or when any German text for Kleine Kreide is about to be recorded, rendered or uploaded. Also when writing a new German script, since the same rules apply to the first draft.
---

# Tysk putsning

Målet: en tysk förälder ska inte kunna höra att texten är översatt.

**Det finns få färdiga tyska manus (077, 064, 065), och ingen tysktalande har godkänt dem. De är inte facit.** Ett uttryck är inte rätt bara för att det står där. Bedöm mot tyskan som den talas med små barn. Bara det som står som **låst** i `ordlista.md` följs utan omprövning.

## Läs först

1. `de/rost.txt`, och `en/rost.txt` + det svenska manuset för samma avsnitt. Svenskan och engelskan säger **vad som händer**, inte hur det ska låta.
2. `storyboard/rader.mjs`: vad bilden visar på varje rad, och vilka ord den väntar på (räkning, plask, plopp). De står i `ORD`, annars som fasta tider i `RADER` (065 har ingen `ORD`; ibland räknas tiden från replikens slut, då måste ordet stå sist). Orden får bytas, men då ska tiden mätas om. Skriv ut det i svaret.
3. `ordlista.md` i den här mappen.

Saknas den tyska texten: skriv den från händelserna, med reglerna nedan, och putsa sedan.

## Fyra genomläsningar

Gör dem var för sig. Blandas de ihop missas felen i den första.

### 1. Rätt tyska
- **Genus, även i tilltal:** *kleiner Fuchs, liebe Kuh, kleines Lamm*. Pronomen följer ordet: *die Maus … sie/ihr*, *das Zebra … es/sein*.
- **Svaga maskulina ord får -(e)n** utom i nominativ: *der Hase/Bär/Leopard/Löwe/Affe/Elefant* → *den Hasen, dem Bären, für den Leoparden*. Vanligaste felet när ett djur är objekt. *Fuchs, Frosch, Hund, Igel* böjs inte så.
- **Riktning eller läge:** *in den Eimer* (dit), *im Eimer* (där). *Auf den Kopf / auf dem Kopf.*
- **Kroppsdelar med dativ:** *Der Fuchs putzt sich die Zähne. Wasch dir die Pfoten.* Inte *seine Zähne*. Gäller bara när någon gör något med en kropp: *auf deinem Kopf* är rätt.
- **Känsla med dativ:** *Ist dir kalt?* *Frierst du?* går också. Aldrig *Bist du kalt?*
- *lila, rosa, orange* böjs inte i tal till barn: *die lila Blume*.
- *eins* när man räknar, *ein/eine* före ett ord: *Eins, zwei, drei!* men *Ein Vogel!*
- Dåtid i perfekt: *hat gezwinkert*, inte *zwinkerte*. Undantag: *war, hatte* och modalverben (*wollte, konnte, musste, durfte*).

### 2. Låter det tyskt?
Säg raden högt. Skulle en mamma i en tysk lekpark säga precis så? Annars skriv om från händelsen, byt inte bara ord.

- **Småord gör tyskan levande:** *Schau mal! Was ist denn da? Der Eimer ist ja schon voll! Erst mal fressen.* 
  - *denn* bara i frågor. *ja* när man upptäcker något. *mal* vid uppmaning. *wohl* vid undran.
  - Högst ett eller två per rad, och inte på varje rad. För många låter lika konstigt som inga.
- **Talspråk:** *was* (etwas), *rein, raus, rauf, runter* (hinein, hinaus …). Men ingen dialekt och inget slarv: *nicht*, inte *nich*; inget *nix, kriegste*.
- **Infinitiv och korta utrop i stället för påståenden:** *Pfoten waschen! Und jetzt aufsetzen! Rein mit der Milch! Ab ins Bett!* Det är tyskans bästa verktyg här, och det löser regeln om att inte säga "du" om en handling när det är oklart vem som menas.
- **Prata med djuret, berätta inte om det.** Frågor med *du* till djuret går bra när djuret nämns eller syns i bild: *Na, hast du Hunger?*
- **Korta djurord som tilltal låter hårda utan adjektiv:** *Hallo, Katze!* → *Hallo, liebe Katze!* / *kleiner …*. Gäller huvudfigurerna. Saker, långa ord och flera på en gång klarar sig: *Tschüss, Eimer! Tschüss, Schmetterling! Tschüss, ihr Vögel!*
- **Svensk eller engelsk mall:** kontrollera tabellen "Översättningsfällor" i ordlistan.

### 3. Hur det låter
- En eller två korta fraser per rad. Högst en kort bisats, och bara om den låter som tal (*Hör mal, wie der Schnee knirscht!*).
- **Ljudord är verbstammen utan ändelse:** *knirsch, schrubb, mampf, spritz, tropf*. Det gäller bara verb som låter. *Gieß, gieß* är en order: välj *tropf, tropf* eller *plitsch, platsch* (kanna), *gluck, gluck* (flaska, hink). För rörelser utan ljud går infinitiven (*rollen, rollen*).
- **Rätt läte för rätt djur:** möss och fåglar *piepsen/piepen*, kattungar *miauen*, kor *muhen*.
- Upprepning som bär berättelsen behålls exakt (räkning, "plopp … plopp", hejdåraden). Slumpmässig upprepning varieras: inte *Schau mal* i två rader efter varandra.
- Tyska är längre. Blir raden klart längre än den engelska: stryk ord, snabba inte upp rösten.
- Sluta inte på "…" (ElevenLabs klipper slutet). Siffror skrivs med bokstäver. Inga förkortningar.
- Ord som ska höras tydligt ska inte ligga sist i en lång rad.

### 4. Hela manuset i ett svep
Läs i filmens ordning (`RADER`), inte manusfilens: rader ligger i annan ordning och en del spelas flera gånger. En rad som återkommer ska tåla det.

- Samma sak heter samma sak hela vägen (*Napf* blir inte *Schüssel*), och som i andra avsnitt enligt ordlistan.
- Räkna *Schau mal*, *Oh!*, *Hm…* och *so ein*. Står samma inledning på mer än var sjätte rad, variera.
- Frågan och svaret hänger ihop: *Wollen wir …?* → *Ja, …!*
- Ingen rad får säga något bilden inte visar.

## Husets regler gäller på tyska

- **Inga djurnamn:** *der kleine Hase*, aldrig ett namn.
- **Aldrig "Was kann das sein?"** Kritans fråga är *Was wird das wohl?*
- Varje rad har en v4-tagg på engelska: `[happy] [warm] [curious] [playful] [cheerful] [surprised] [laughs] [chuckles] [happy sigh] [shivers]`. Aldrig `[excited]`, `[softly]`, `[gently]`.
- Ingen *Sagt man danke?*-fråga: tacka direkt.
- Inget läskigt, inget skäll. Hellre *Ups!*, *Huch!*, *Oje!* än ett ensamt *Nein!* eller *Pass auf!* (*Oh nein!* går bra).
- Inga ord eller läten som hör till en känd serie. Elefanten får inte säga *töröö*; skriv *trööt*.
- Radnamnen (`08-kritan-ritar`) och ordningen ändras aldrig. `rostdata.mjs` läser dem.

## Putsa lagom

Varje ändring får en grad:

| Grad | Betyder | Gör |
|---|---|---|
| **Fel** | fel grammatik, fel ord, dubbelmening | rättas alltid |
| **Översatt** | rätt, men ingen säger så till ett barn | skrivs om |
| **Ordlista** | rätt tyska, men annat ord än i de andra avsnitten | byts överallt i manuset. Redan inspelat: låt stå, säg till |
| **Smak** | båda går bra | **ändra inte.** Nämn högst tre om de är värda det |

En bra rad lämnas i fred. Om nästan alla rader ändras är det antingen en dålig översättning (säg det) eller smak (sluta). Är du osäker på om något är idiomatiskt: skriv *osäker* i stället för att låta säker.

## Oberoende granskning

Före inspelning läser en fristående Claude-subagent manuset utan att se dina ändringar eller motiv. Briefen: manuset, vad som händer på varje rad, den här skillens fyra genomläsningar, och *"hitta inte på ändringar på rader som redan är bra"*. Gemini kan ge ett andra svar **om språket**, inte om berättelsen. I 077 gav de tillsammans 28 omskrivna rader av 48. Väg svaren själv, låsta ord står kvar.

Allt detta är ändå maskiner. Första gången en ny sorts avsnitt görs: föreslå att en tysktalande lyssnar på förhandsvisningen.

## Svara så här

Sanna ska kunna ta ställning utan att kunna tyska.

1. En mening: hur bra texten var och hur många rader som ändrats.
2. Tabell, bara ändrade rader: `rad | grad | förut | nu | betyder (svenska) | varför`. **Fel** först.
3. Osäkra ställen och ord vars tid ska mätas om.
4. Vid putsning: hela manuset i ett kodblock, färdigt att spela in. Vid ren granskning behövs det inte.

Skriv in ändringarna i `de/rost.txt` när Sanna bett om putsning av filen. Ber hon om granskning: bara svaret. Spela inte in något, det kostar krediter och Sanna säger till per omgång. Är raden redan inspelad: skriv ut vilka rader som behöver ny tagning, och ändra inte filen förrän hon sagt ja, annars stämmer den inte med ljudet.

## Titlar och YouTube-texter

- Titel: presens, kort, som en bilderbok: *Der Fuchs putzt sich die Zähne*. Inte *Wie der Fuchs …*.
- Skriv det föräldrar söker på: *Bilderbuch, Geschichte für Kleinkinder, ab 2 Jahren, Zähne putzen*.
- Tilltala föräldern neutralt eller med *ihr*, aldrig *Sie*.
- *Kleinkinder* eller *kleine Kinder*, aldrig *Babys* om publiken. Kalla inte sånger *ruhig*. Ingen "·" som avdelare.
- Kanalen heter *Kleine Kreide*, inte Tiny Crayon TV.
- Tysk typografi: „…“ som citattecken, *ß* efter lång vokal och diftong (*groß, Füße, weiß*) men *Tschüss, Nuss*. Sammansatta ord skrivs ihop: *Bilderbuchgeschichte*.
- Sammanfattningen får ha hela meningar, men samma ord för sakerna som i filmen.

## Lär skillen

När Sanna eller en tysktalande avgör något: skriv in det i `ordlista.md` med datum och vem. Det du själv kommit fram till läggs som *förslag*, aldrig som låst.
