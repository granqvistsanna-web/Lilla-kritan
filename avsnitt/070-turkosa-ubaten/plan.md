# 070 Turkosa sången – plan v2 (2026-12-02, utkast)

Form: `format/fargsang-v2.md` (receptet med Sannas beslut 30/11) och `format/fargsangernas-refranger.md`. Förlagor: 013 (refrängen och filerna), 007 v2 (klipprytmen och nallen som passagerare), 011 (frågeleken), 012 v3 (planens upplägg). Inget är byggt: ingen sång, inga plattor, inga scener. Proven i `prov/` är kod. **Formen godkänns först, sedan Suno, sedan bilden.**

## Kärnan på en rad

Alpackan kör den turkosa ubåten med nallen som passagerare. De dyker ner till ett tropiskt rev och letar turkost: en fisk, en sjöstjärna, en manet. Vid stranden ramlar nallen i vattnet och elefanten sprutar tillbaka den med snabeln.

## Kroken: Turkos, turkos ubåt! *(Ubåten!)*

Som 013:s "Röd, röd brandbil!": fordonet bär färgen, fyra ord, går att ropa. Överraskningen på sista frågan är bubblan som alpackan blåser: den blir turkos.

**Hur vi kom hit (Sanna 2026-12-02):** ubåten provades i turkost hav och försvann (`prov/jamfor.jpg`). Orange valdes och sedan turkos igen, med blått hav i stället (`prov/jamfor-turkos.jpg`). Grisen byttes mot alpackan, nallen v2 kom med (leopardgosedjuret provades och valdes bort), och sakerna blev sådant som är turkost i naturen i stället för snäcka och hink.

## Figurer, platser, saker

- **Figurer (3):**
  - **alpackan** (gräddvit, `alpackan-alma`) kör ubåten och sitter i det stora fönstret. **Riggen är 🧪 inte godkänd än** (2026-11-16). I provet har hon kortare öron, lite utåt (skala 0,68 × 0,62 och ±14° kring öronens vridpunkter), och små rundade tänder under leendet (Sanna: "better ears", "teeth a bit cuter"). För in det i riggen med `lk-figur` innan scenerna byggs.
  - **elefanten** (gråblå) på stranden, räddar nallen med snabeln.
  - **apan** (brun) på stranden, tredje dansaren i discot.
- **Passagerare (rekvisita):** **nallen v2** (`nalle/cut/nalle-v2-ljus-tunn.png`) i det lilla fönstret, med kodansiktet `nalleAnsikte()` ur `produktion/youtube/shorts/godnatt/nalle-v2.js`. Den blinkar, tittar och jublar (007:s nalle).
- **Platser (2):**
  - **Stranden:** varm sand, aprikos/korall himmel (motfärgen), djupblått hav (`#4C7FD6` → `#1F3F93`).
  - **Revet** (under vattnet, refrängens och frågelekens plats): klart tropiskt blått (`#6BB4F5` → `#2D63C2`), ljusstrålar, ljus sandbotten, koraller i korallrosa, orange, gult och lila, sjögräs i limegrönt, små gula och orange fiskar. Inget turkost utom ubåten och de tre sakerna.
  - Discot är undantaget som i systersångerna.
- **Turkos (`#33CBBC`, buken `#1D9A8E`):** ubåten, papegojfisken, sjöstjärnan, maneten och bubblan på slutet.
- **Ubåten** (ny, utseendet i `prov/komposition.html`): rund och knubbig, ett stort runt fönster framtill och ett mindre bak, båda med gul ring och **varm korall inuti** (`#FF9E80`, så att den gräddvita alpackan och nallen syns; Sanna "colored bg in the ubåt"), torn med periskop, gul rand och gul propeller, vit kant. Utan ansikte. Passagerarna syns genom fönstren också under vattnet.
- **Nya saker (gör vi tillsammans, inget skapas förrän du säger ja):** ubåten; **papegojfisken** (turkos, ansikte i kod, kan utgå från `fisk-orange-v2`); **sjöstjärnan** (blå-turkos, som på tropiska rev); **maneten** (genomskinligt turkos). Koraller, bubblor, vattenstrålen och sjögräset ritas i kod.

**Proven (`prov/komposition.html?v=ytan|halvt|under`):** under vattnet och i ytan syns ubåten och passagerarna tydligt. Halvt under skär ytan ansiktena, så det blir bara en kort övergång när ubåten dyker.

## Ritintrot

Kritan ritar **papegojfisken** (kontur i ett drag, 2–6 detaljstreck, `kritan-ritar.js`), som kommer tillbaka i vers 2.
Malin: *"Titta!"* … *"Något som simmar."* … *"En fisk! En turkos fisk!"* … *"Nu kör vi!"*

## Bilden, del för del

| Del | Bild |
|---|---|
| Förspel och vers 1 | Ubåten kommer in i ytan vid stranden, alpackan vinkar i det stora fönstret, nallen i det lilla. Elefanten och apan på stranden |
| Refräng 1 | **Turkos, turkos ubåt:** halvnära på ubåten. **Ner under vågen:** den dyker, klipp till revet. **Upp igen:** den poppar upp med skum. **Blås en bubbla:** alpackan blåser en bubbla, bubblor stiger. En bild per rad, samma ordning varje gång |
| Vers 2 (frågeleken, revet) | *Fisk:* papegojfisken simmar fram till fönstret. *Sjöstjärna:* på sanden vid en korall. *Manet:* den guppar förbi, nallen tittar efter. Saken på ordet, närbild |
| Refräng 2 | Samma handlingar, nya utsnitt (närmare, fisken simmar med) |
| Mellanspel 1 (puzzled) | Ubåten poppar upp vid stranden, luckan i tornet öppnas, nallen kikar upp, trillar i och flyter iväg. Alpackan tittar efter, öronen sjunker |
| Mellanspel 2 (glad) | Elefanten sprutar: nallen far i en båge tillbaka ner i tornet och syns i fönstret igen. Alpackan jublar |
| Frågan | *"Vad mer är turkost? Kan du se?"* Alla tittar runt. Tyst takt. Alpackan blåser en bubbla, den blir turkos: *"En bubbla!"* |
| Discot | Alpackan, elefanten, apan (nallen sitter vid kanten). Simma, huka ner, hoppa upp, blås en bubbla. Två varv: en dansare per rörelse, sedan alla |
| Sista refrängen (samlingen) | Fisk, sjöstjärna, manet, bubbla slås upp som klistermärken (`klistermarken`) på sitt ord och flyger till raden. Figurerna tittar upp mot varje |
| Hejdå | Ubåten kör in mjukt mellan dansarna, alla vinkar 0,25 s isär. Kritirisen runt alpackans ansikte på sista tonen, prenumerera-kortet, outrot |

**Missödet:** litet, synligt, ordlöst, i mellanspelet, löst av en kompis. **Resan:** stranden → revet → stranden, sista bilden hemma.

**Klipp:** 8–14 hårda klipp per minut inom platsen, kameran still i klippen. Moln- eller bubbelövergång mellan ytan och revet. Ingen helbild längre än ca 5 s.

**Ljud i klippet (inte i Suno):** vågsus vid stranden, bubbelljud under vattnet, plopp när ubåten kommer upp, elefanttrumpet och vattenstråle, alpackans läten där ingen sjunger.

**Favoriter:** gosedjur (nallen), mun (blåsa bubbla).

## Text och Suno

Egen text och melodi. **Kostar en Suno-tagning eller flera; gör den bara när du sagt ja till formen.** Ca 95 ord utan ekon (gräns 200), ca 40 olika ord. Inga sjungna ljudord, inget "gunga".

Tider vid 108 bpm: förspel 2 takter (4,4 s) + vers 1 4 takter (8,9 s) → **första refrängen ca 13 s** (gräns 20). Sången ca 2:15, filmen ca 2:50 (gräns 3:40).

```
Title: Turkosa sången
```

```
Style: playful bouncy toddler pop, steady 108 bpm, unhurried, gentle wave-like sway, soft shaker and brushed snare, round plucky marimba, bright ukulele, warm upright bass, soft handclaps, glockenspiel on the chorus, very simple repetitive nursery melody, the same melody in every chorus, one warm friendly adult female singer, clear and smiling like a preschool teacher, she sings the echoes in parentheses herself as a soft harmony, the melody goes down low on "Ner under vågen" and jumps up bright on "Upp igen", "turkos" sung clearly as two syllables tur-KOS, clear Swedish diction, two short 4-bar instrumental breaks and one quiet 2-bar pause exactly where marked, dance part with clear space after each line, final chorus biggest and happiest, short ending. Sing only the lyrics given, word for word, in order, never add verses, never skip a section, same tempo throughout, about 2:15
```

```
Exclude: kids choir, children's voices, childlike vocals, high squeaky voice, male vocals, breathy, rock, heavy drums, loud drops, screaming, autotune, rap, reggae, country, funk, marching band, tempo changes, fast tempo, rushed vocals, long solo, long intro, spoken intro, water sounds, sound effects, english pronunciation, ballad, extra verses, singing in the instrumental breaks
```

```
[Intro - 2 bars, marimba and shaker]

[Verse 1 - playful, clear]
Här kommer ubåten! (Ubåten!)
Turkosa ubåten! (Turkosa!)

[Chorus - bouncy, hand claps]
Turkos, turkos ubåt! (Ubåten!)
Ner under vågen! (Ner, ner, ner!)
Upp igen! (Upp, upp, upp!)
Blås en bubbla! (Bubbla!)
Turkos, turkos ubåt! (Ubåten!)

[Verse 2 - question and answer, clear pauses]
Vad är turkost? (Vad är turkost?)
En fisk! (Turkos fisk!)
Vad är turkost? (Vad är turkost?)
En sjöstjärna! (Sjöstjärna!)
Vad är turkost? (Vad är turkost?)
En manet! (Turkos manet!)

[Chorus - same melody, full band]
Turkos, turkos ubåt! (Ubåten!)
Ner under vågen! (Ner, ner, ner!)
Upp igen! (Upp, upp, upp!)
Blås en bubbla! (Bubbla!)
Turkos, turkos ubåt! (Ubåten!)

[Instrumental - 4 bars, same tempo, thin and a little puzzled, marimba and bass, no vocals]

[Instrumental - 4 bars, same tempo, full band back, happy and bouncy, no vocals]

[Question - soft, only ukulele]
Vad mer är turkost?
Kan du se?
[Break - 2 bars, quiet held chord, no vocals]
En bubbla! (Turkos bubbla!)

[Dance - call and echo, same tempo, a short gap after each line]
Nu dansar vi! (Dansar vi!)
Simma, simma! (Simma, simma!)
Huka ner! (Ner, ner!)
Hoppa upp! (Upp, upp!)
Blås en bubbla! (Bubbla!)
En gång till! (En gång till!)
Simma, simma! (Simma, simma!)
Huka ner! (Ner, ner!)
Hoppa upp! (Upp, upp!)
Blås en bubbla! (Bubbla!)

[Final chorus - biggest and happiest, hand claps]
Turkos fisk! (Fisk!)
Turkos sjöstjärna! (Stjärna!)
Turkos manet! (Manet!)
Turkos bubbla! (Bubbla!)
Turkos, turkos ubåt! (Ubåten!)

[Outro - short and playful]
Hej då, ubåten! (Hej då!)
Hej då, ubåten! (Hej då!)

[End]
```

## Mot receptet

| Regel | Planen |
|---|---|
| Huvudfiguren har inte avsnittets färg | ja, gräddvit alpacka i turkos ubåt |
| Motfärg bakom (förslag) | aprikos/korall himmel, korall inne i ubåten, blått hav, korallfärgat rev |
| Inget i bakgrunden har färgen | ja |
| En refrängplats, 3–5 handlingar | revet: ner, upp, blåsa bubbla |
| 4–6 saker, en per rad | fisk, sjöstjärna, manet, bubblan (överraskningen) |
| Saken från ritintrot kommer tillbaka | papegojfisken |
| Missöde utan ord, kompis löser | nallen ramlar i, elefanten sprutar tillbaka den |
| Högst ca 200 ord utan ekon | ca 95 |
| Första refrängen inom 20 s | ca 13 s planerat; **mät "Turkos" med whisper innan något ritas** |
| Dans 20–30 s, två varv | 10 rader, ca 22–25 s |
| Filmen högst ca 3:40 | ca 2:50 |
| Max 3 figurer, 2 platser | 3 figurer (nallen är rekvisita), stranden + revet (+ discot) |

## Ordning

1. Sanna godkänner formen: kroken, alpackan och ubåten, nallen, de turkosa sakerna.
2. Alpackans rigg godkänns, med de nya öronen och tänderna.
3. Suno-tagningen (Sanna, eller Claude i webbläsaren efter ja). Whisper ord för ord → `rader.txt`.
4. Ubåten, papegojfisken, sjöstjärnan och maneten tillsammans med Sanna, plattorna i Flow.
5. Storyboard (`storyboard-v2/`, 013:s filer), sedan scener, `--snabb`, QA, molnrendering.
