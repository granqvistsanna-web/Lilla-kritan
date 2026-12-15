---
name: sang-oversattning
description: Translate Lilla Kritan's Swedish songs into other languages (English, German, Polish …) as singable kids' songs, not word-for-word translations. Keeps the song's structure, syllables and stresses on the beat, the hook words the picture waits for, true rhymes, short simple words an AI singer (Suno) pronounces cleanly, and phrasing a native parent would actually sing to a 1–4 year old. Ends with a native-speaker review pass that shows every line with a Swedish gloss so Sanna can judge it without knowing the language. Use when the user says "översätt sången", "sångtext på engelska/tyska/polska", "english lyrics", "translate the song", "lyrics in German", "sångöversättning", "sang-oversattning", or when a Swedish song episode (Kritans musik, färgsånger, ABC) gets a version for Tiny Crayon TV, Kleine Kreide or Mała Kredka.
---

# Sångöversättning

Målet: ett barn i det andra landet ska tro att sången skrevs på deras språk. Mening och bild går före ordagrannhet.

## Läs först

1. **Den svenska texten som den sjungs.** I första hand texten inbäddad i sångfilen: `ffprobe -v error -show_entries format_tags=lyrics -of default=nw=1:nk=1 avsnitt/NNN-*/sang.m4a`. Annars `## Sångtexten` i `manus.md`. Står det (?) på en rad är den inte avlyssnad: lyssna eller fråga.
2. **Vad bilden väntar på:** `storyboard/takt.mjs` (`ORD`) och tabellen *Bild för bild* i `manus.md`. Ord som en handling ligger på (*väx*, *dra*, *plask*, *mums*, räkning, en sak som kommer in i bild) är **bildord**. De måste finnas kvar på samma rad och helst på samma slag.
3. **Refrängens koreografi** (`format/kritans-musik.md`): kroken är ett ord som upprepas och går att göra med kroppen. Översättningen behöver ett lika kort ord som går att göra likadant (*väx, väx* → *grow, grow*; *kör, kör* → *go, go*).
4. Finns det redan en översättning i `avsnitt/NNN-*/en/` (eller `de/`, `pl/`)? Utgå från den och säg vad du ändrar.

## Husregler (gäller alla språk)

- **Översätt bara godkända avsnitt** (status live, schemalagd, klar eller approved i `videos.json`). Utkast till andra går bra, men säg att avsnittet inte är godkänt än.
- **Skapa ingen ny musik i Suno utan att Sanna ber om det.** Det kostar. Skillen levererar text och stilruta, Sanna genererar.
- **Inga djurnamn.** Djuren är *the bunny, the horse, der Hase, króliczek*, aldrig ett namn.
- **Inga sjungna ljudeffekter.** Kören får upprepa ord (*vroom, vroom*, *choo, choo* som krok), men inga läten som ska låta som saken. Ljuden läggs i klippet.
- **Inga ord som är svåra att sjunga** för AI-sångaren: långa sammansättningar, konsonantkluster (*strengths*, *Pflanzschaufel*), ord som lätt uttalas fel eller betonas fel. Suno hade svårt med *gunga*; byt ord i stället för att hoppas.
- **Samma form som originalet:** samma delar, i samma ordning, med samma antal rader per del. Då passar den färdiga filmens bild nästan rakt av. Blir en rad längre eller kortare, säg det.
- **Inte "lugn"** i texter om sången, och inte "bebisar". Skriv "små barn" / "little ones".

## Fem genomläsningar

Gör dem var för sig, i ordning. Blandas de ihop missas felen i den första.

### 1. Karta
Skriv för varje rad: antal stavelser, var tyngden ligger (slagen), rimljudet och bildordet. Exempel: *Väx, väx, lil-la mo-rot* → 7 stavelser, tyngd på *Väx, väx, mo-*, bildord *väx* (×2).

### 2. Mening, rad för rad
Vad **händer** på raden? Skriv det med egna ord på målspråket, inte svenskans ord. Radpar får byta ordning inuti om bildordet stannar på sin rad. En liten ny bild går bra om den passar filmen (*kasta upp moroten* → *see it in the air*).

### 3. Sjungbarhet
- Stavelserna ±1 mot originalet, och tyngden på samma slag. Klappa raden.
- Betonade stavelser på långa, öppna vokaler när det går (*grow, go, high, see*).
- Kroken först och oförändrad i varje refräng.
- Läs högt i sångens tempo. Snubblar tungan, skriv om.

### 4. Rim
- **Äkta rim** på konkreta ord, i par (AABB) eller som originalet. Nära rim (*seed/me*) bara när inget äkta passar utan att meningen blir konstig.
- Olika rimljud i olika radpar. Inte samma fyllnadsord sist (*so, too, now*).
- Hellre en rimmad rad med lite annat innehåll än ett exakt innehåll utan rim. Men bildordet får inte offras för rimmet.

### 5. Naturligt och för små barn
- Skulle en förälder där sjunga precis så i en lekpark? Annars skriv om.
- Korta meningar, vardagsord, upprepning. Ett barn på 2 år ska kunna sjunga kroken.
- Inga idiom som bara vuxna förstår, inget skämt på ordlek, ingen ironi.
- Talspråk men ingen dialekt eller slang (*y'all*, *nix*, *gonna* bara om det sjungs så naturligt).

## Leverans

Per sång, i chatten:

1. **Stilrutan** i en kodruta (bara stiltexten, ingen etikett, aldrig Exclude). Ta originalets stil och lägg till språket: *"English children's song, …"*. Riktningar som *soft*, *no singing*, längder står här, inte i taggarna.
2. **Texten** i en kodruta, bara enkla taggar: `[Intro]`, `[Verse]`, `[Chorus]`, `[Bridge]`, `[Instrumental Break]`, `[Final Chorus]`, `[Outro]`, `[End]`.
3. En kort lista över ändrade bildord och rader som blivit längre eller kortare, så att takten kan mätas om.

Spara texten i `avsnitt/NNN-*/<språk>/sangtext.md` när Sanna säger ja.

## Modersmålsgranskning (sist, alltid)

När texten är färdig: läs den en gång till **som en förälder med målspråket som modersmål**, som aldrig sett den svenska. Leta efter:

- grammatikfel, fel genus eller böjning, fel betoning i ord;
- ord eller vändningar som låter översatta, gammaldags eller vuxna;
- rim som bara rimmar i stavning eller på fel uttal;
- rader som är svåra att sjunga i takt;
- något som kan låta konstigt, olämpligt eller dubbeltydigt för barn eller föräldrar.

Visa resultatet som en tabell så att Sanna kan bedöma det utan att kunna språket:

| Rad | Svensk betydelse | Ändring och varför |
|---|---|---|

Rader utan anmärkning behöver inte stå med. Skriv sist en rad: *"Låter som original på [språk]: ja / nästan (rad …) / nej"*.

**Tyska:** kör också skillen `tysk-putsning` (ordlistan där är låst). **Efter inspelningen** i Suno: whisper-kolla tagningen mot texten (klippta ord, fel betoning). För tyska med `tysk-ljudkoll`.

## Exempel

`exempel.md`: engelska utkast till 081–088 (2026-12-15), med kommentarer om vad som ändrades och varför. `exempel-de.md`: tyska versioner av samma sånger efter alla fem genomläsningarna, med stilrutor, bildord och modersmålsgranskning: det är så en färdig leverans ser ut. Ingen av dem är godkänd av någon med språket som modersmål, så de är exempel på arbetssättet, inte facit.
