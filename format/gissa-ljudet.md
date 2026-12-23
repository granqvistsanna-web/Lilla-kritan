# Gissa ljudet: format och plan för fler filmer

**Status:** uppdaterat 2026-12-22 efter bygget av version 2 av *Gissa ljudet: djur och fordon* (19 saker, 9:56 på svenska och 10:27 på engelska). Siluettstilen, musiken, fyllningens riktning och outrot utan logotyp är Sannas beslut. Själva filmen väntar på hennes godkännande. Förlaga: `produktion/youtube/mix/gissa-ljudet-v2/` (README:n där visar hur man bygger). Temana nedan är förslag, om inget annat står.

Filen går att ge som den är till Kimi eller Codex. Uppdragen att klistra in ligger sist.

## Idén

Barnet hör ett ljud, ser en kritsiluett växa fram, gissar och får svaret. Ljudet kommer alltid först. För barn 1–4 år, 16:9, på svenska (Lilla Kritan) och engelska (Tiny Crayon TV).

## En omgång, ca 30 s

| Steg | Bild | Ljud |
|---|---|---|
| 1. Lyssna | Tomt papper, kritan väntar | Ljudet, *"Hör du?"*, ljudet igen |
| 2. Fråga | Kritan väntar | *"Vem låter så?"* om djur, *"Vad låter så?"* om saker och fordon (Sanna 2026-12-23) |
| 3. Rita | Kritan ritar konturen i ett drag och fyller hela formen med samma krita, 5–6 s. Fyllningens drag går i **samma riktning som kritstrecken i siluetten (38°)** och har kritig kant. Kritan målar **bara inne i formen**, del för del (kroppen, sedan ett ben i taget, runt hålen), och lyfter i en liten båge mellan delarna (Sanna 2026-12-22: *"the crayon should draw in shape"*). `fyllning()` i v2:s `prep.py` och `Linje` med `lyft` i `lib.rs` | Mjukt kritljud |
| 4. Gissa | Siluetten står still, **minst 4 s** | Bara musiken |
| 5. Svar | Färgbilden tonar fram i exakt samma kontur | *"En ko!"* |
| 6. Ljudet igen | Ett litet hopp | *"Kon säger muu."*, sedan ljudet |
| 7. Ut | Den går, kör eller flyger ut | Steg, motor eller vingar |

Sedan ca 0,6 s tomt papper, och nästa omgång börjar på samma papper.

## Fasta regler

**Siluetten**
- Ren profil, huvudet skilt från kroppen, benen isär. Ett tydligt kännetecken per sak (kam, snabel, skorsten).
- Sakens egen färg som en enda krita, med svag skuggning (Sanna 2026-12-22: *"egen färg svag skuggning"*). Fläckar, vinge och öron anas, men ansiktet syns först i svaret. Inte svart. Alltid genom `verktyg/kritsiluett.py` och skillen `kritsiluett`, med samma mått i alla filmer.
- **Provet:** gör bilden helsvart och 200 px hög. Syns det inte direkt vad det är görs bilden om eller saken byts ut.
- Bilden görs först, teckningen räknas ur bildens kontur. Då stämmer de alltid.
- Ögon, näsborrar, kinder och mun ritas i koden ur `siluett.json`, bilden görs utan ansikte. Annars syns de i siluetten.
- **Varje djur har ögon, nos eller näsborrar och mun** (Sanna 2026-12-23: *"add nostrils, check eyes, mouth and noses all animals"*). Näsborrarna (`nasa`, `nas_farg`) är små ovaler i en mörkare ton av nosen eller näbben, aldrig svarta. Munnen ligger helt inne i nosen, minst en linjebredd från konturen.

**Ljudet**
- Ljudet ska passa just den bild som syns. Propellerljud till ett jetplan fick göras om. Skriv sorten i både bildprompten och ljudprompten.
- 1,2–2,5 s, nära, utan bakgrund, musik eller röst. Snällt, aldrig skarpt eller läskigt.
- **Provet:** ljudet ska gå att gissa med stängda ögon. En bussdörr som pyser gör det inte.
- Två saker i samma film får inte låta lika. Undvik till exempel anka och groda direkt efter varandra.
- Inga ord i ljudprompterna som kan läsas upp. Kontrollera varje tagning med whisper.

**Musiken**
- Ett enda långt spår under hela filmen, från introts slut till outrots slut. Det spelar vidare över flera teckningar och börjar **aldrig** om vid en ny teckning. **Jämn och låg volym hela filmen**, inga sänkningar och höjningar runt ljudet och rösten (Sanna 2026-12-22: *"keep music at an even low volume"*).
- **Spåret:** `assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a`, glatt men inte för piggt, 76 BPM, 4:13, loopas utan skarv. **Sannas val 2026-12-22, standard i alla Gissa-mixar** (`SPAR` i `gissa-ljudet-v2/musik.py`). `MUSIK=<fil>` väljer ett annat spår för en enda film.
- Reserver i samma mapp, används inte: `glad/gissa-glad-piano.m4a` (86 BPM), `lugn/gissa-ljudet-lugn.m4a` (70 BPM, glesare) och det första spåret `gissa-ljudet-bad.m4a` (75 BPM).
- Klippen renderas **utan** musik. Musiken läggs på en gång, när hela filmen är ihopsatt.
- Nivåer: hela filmen ca −17 LUFS, musiken jämnt ca −31 LUFS (`NIVA` i `musik.py`, sedan sänks hela mixen 1,5 dB med `NED` i `satt-ihop.sh`), gissningsljuden och rösten ca 15 dB över musiken, toppen högst −1 dBFS.
- Ingen ny musik per film. Spåren i `assets/ljud/musik/gissa-ljudet/` återanvänds.

**Övergångar**
- Inget kritsvep mellan teckningarna: rak skarv på samma tomma papper. Högst tre i filmen: efter introt, mellan två delar och före outrot.
- **Gäller också mixarna i 16:9 med Gissa teckningen** (Sanna 2026-12-22: *"for the mixes"*). `produktion/youtube/mix/gissa-bygg.sh` gör det själv: svep bara där en ny del börjar (en färg i `DELAR`) och ett enda musikspår. Klippens bild återanvänds, bara ljudet blandas om utan deras egen musik. Bygget stoppar om ett klipp eller en undertext är äldre än scenen, och säger vad som ska göras om. Publicerade mixar byggs inte om. ABC-mixarna har en egen ordning och påverkas inte.
- **Intro och prenumerera-kort, samma i alla Gissa ljudet-filmer** (Sanna 2026-12-22): introt i `gissa-ljudet-liggande/intro-v2/` och kortet i `gissa-ljudet-hemma/prenumerera/`, där irisen öppnas och sluts i filmens papper. Ordningen är intro, sakerna, prenumerera-kortet, outrot. Mall: `gissa-ljudet-hemma/satt-ihop.sh`.
- Outrot slutar när figurerna har sjunkit ner och papperet är tomt, **ingen logotyp** (Sanna 2026-12-22: *"this looks ugly remove it"*). `window.UTAN_LOGO = true` i `outro/index.html`.

**Språk och innehåll**
- Djur kallas vad de är, aldrig vid namn. Säg *"lada"*, inte *"ladugård"*.
- Använd inte *"Vad kan det vara?"* på svenska, och inte *"I wonder"* på engelska (Sanna 2026-12-23). Engelskan när kritan fyller: `roster/en/undrar-1`–`3`.
- Nämn inga serier, figurer eller varumärken, inte heller i prompter.
- Engelskan skrivs om till naturlig amerikansk engelska, inte ord för ord.
- Sången, rösten och bilderna får inte kallas "lugna" i YouTube-texter på svenska, och barnen kallas "små barn", inte "bebisar".

**Längd:** 10 saker ger ca 5–6 min, 19 saker ca 10 min. Lätta saker först, den roligaste sist.

**Miniatyren**
- Färgstrimman (skillen `miniatyrer`), samma röda strimma i hela serien. En figur ur filmen som tittar rakt fram, stor till höger, och en annan saks kritsiluett på ett pappersark bredvid. Djur från sidan får för litet ansikte i mobilstorlek.
- Mall: `produktion/youtube/mix/gissa-ljudet-v2/thumbnail/hjalte.py` och raden `gissa-ljudet-v2` i `verktyg/miniatyr.html`. Rätta `tid` efter den färdiga filmen.

## Fler filmer

I den här ordningen. De tre första är planerade sak för sak, resten är listor att bygga vidare på.

### 1. Gissa ljudet: hemma
**Läge 2026-12-22:** filmen är byggd på båda språken i `produktion/youtube/mix/gissa-ljudet-hemma/`.

Barnet känner redan ljuden, och ingen sak finns med i den första filmen.

| Sak | Ljud | Repliken efter svaret | Siluettens kännetecken |
|---|---|---|---|
| Klockan | Långsamt tick tack | Klockan säger tick tack. | Rund väckarklocka med två klockor och ben |
| Dörren | Knack knack knack | Någon knackar på dörren. | Dörr på glänt med handtag |
| Telefonen | Snäll mobilsignal | Telefonen ringer. | Mobiltelefon med ringstreck (inte gammaldags, Sanna 2026-12-23) |
| Dammsugaren | Mjukt brum som startar | Dammsugaren brummar. | Slang och hjul |
| Kranen | Droppar, sedan rinnande vatten | Vattnet rinner. | Böjd kran med en droppe |
| Tvättmaskinen | Skvalp som snurrar | Tvätten snurrar runt. | Fyrkant med rund lucka (hål) |
| Tandborsten | Borst borst borst | Tandborsten säger borst borst. | Långt skaft, borst uppåt |
| Nycklarna | Skrammel | Nycklarna skramlar. | Ring med två nycklar |
| Boken | Blad som vänds | Vi bläddrar i boken. | Uppslagen bok |
| Sängen | Knarr och en mjuk gäspning | Dags att sova. God natt! | Säng med kudde och täcke |

**Risker:** Kranen och tvättmaskinen låter båda som vatten, och tandborsten och boken är båda tysta och torra: gör dem tydligt olika och håll isär dem i ordningen. Klockan får bara ticka, aldrig ringa, eftersom telefonen ringer. Tvättmaskinen och boken kan vara svåra att känna igen i svart. Sängen är alltid sist.

### 2. Gissa ljudet: djur på savannen och i djungeln
**Läge 2026-12-22:** repliker, prompter och YouTube-texter finns i `produktion/youtube/mix/gissa-ljudet-savannen/`. Bilder och ljud återstår.

Starka siluetter och starka ljud.

| Sak | Ljud | Repliken efter svaret | Siluettens kännetecken |
|---|---|---|---|
| Elefanten | Mjuk trumpet | Elefanten trumpetar. | Snabel upp, stora öron |
| Lejonet | Vänligt, kort rytande | Lejonet säger roar. | Man och tofs på svansen |
| Apan | Oh-oh-ah-ah | Apan säger oh oh ah ah. | Lång krökt svans, en arm upp |
| Ormen | Mjukt väsande | Ormen säger sss. | S-form med tunga |
| Papegojan | Kort skrik, inga ord | Papegojan skriker kraa. | Krökt näbb, lång stjärt |
| Zebran | Gläfsande läte | Zebran säger kva-ha. | Uppstående man. Ränderna syns först i svaret |
| Flodhästen | Djupt grymtande | Flodhästen grymtar. | Vidöppen mun, tung kropp |
| Krokodilen | Käkar som klappar ihop | Krokodilen säger klapp. | Lång nos, taggig rygg |
| Syrsan | Mjukt spel | Syrsan spelar. | Långa bakben och spröt |
| Giraffen | Tuggar löv | Giraffen mumsar på löv. | Lång hals. Sist, eftersom siluetten avslöjar den |

**Risker:** Lejonet och flodhästen är båda djupa, och ormen och syrsan båda ljusa och tunna: håll isär dem. Zebran ser ut som en häst i svart. Krokodilens och giraffens ljud är svåra att gissa. Lejonet och krokodilen får inte bli läskiga.

### 3. Gissa ljudet: musikinstrument
**Läge 2026-12-22:** filmen byggs på båda språken i `produktion/youtube/mix/gissa-ljudet-musikinstrument/`.

Barnet kan spela med i luften.

| Sak | Ljud | Repliken efter svaret | Siluettens kännetecken |
|---|---|---|---|
| Trumman | Bom bom bom | Trumman säger bom bom. | Trumma med två pinnar |
| Pianot | Fem enkla toner | Pianot säger pling plong. | Flygel med uppfällt lock |
| Gitarren | Ett mjukt ackord | Gitarren säger plong. | Midja och lång hals |
| Trumpeten | Kort fanfar | Trumpeten säger tu-tu-tuu. | Tratt och tre ventiler |
| Flöjten | Ljus slinga | Flöjten säger tu-tu. | Blockflöjt, snedställd |
| Fiolen | En lång ton | Fiolen säger viii. | Fiol med stråke |
| Triangeln | En klar ton | Triangeln säger pling. | Triangel med pinne |
| Maracasen | Skaka skaka | De säger tjick tjick. | Två runda med skaft |
| Dragspelet | Ut och in | Dragspelet säger dum-di-dum. | Veckad bälg |
| Xylofonen | Toner uppåt | Xylofonen säger pling plang. | Stavar i trappa |

**Risker:** Triangeln och xylofonen plingar båda, och gitarren och fiolen har nästan samma form: håll isär dem. Triangeln är en tunn siluett och behöver pinnen och ett tydligt hål.

Musiken under måste vara lägre här, annars går instrumenten inte att höra: jämnt −33,5 LUFS hela filmen, `NIVA=-33.5` till `musik.py` (var −36, höjd av Sanna 2026-12-23).

### 4–8. Nästa listor
- **Bygget:** grävmaskin, lastbil som backar, hammare, såg, borr, betongblandare, lyftkran, spade i sand, traktor, tuta. Tar vid efter fordonen.
- **Skogen och ängen:** hackspett, räv, igelkott, ekorre, gök, uggla, groda, bi, älg, prasslande löv.
- **Havet och stranden:** val, delfin, säl, mås, krabba, ångbåt, segelbåt, vågor, snorkel, ank-badring.
- **Vädret:** regn, vind, åska på långt håll, hagel, pöl som plaskar, snö som knarrar. Kort film, 6 saker. Åskan ska vara mjuk.
- **Köket:** äpple som krasar, gryta som bubblar, brödrost, visp, smörgås, glas som fylls, ägg som knäcks, popcorn.

**Göra i en egen film efter provet:** brandbil, ambulans och polisbil. Sirenen är tidigare bortvald för att den var för skarp utan bild, så den behöver ett mjukare ljud först.

## Vem gör vad

| Steg | Vem | Klart när |
|---|---|---|
| 1. Välja tema och tio saker | Sanna | Listan är godkänd |
| 2. Repliker, bildprompter, ljudprompter, YouTube-texter | **Kimi** | Filerna i uppdrag A finns |
| 3. Bilder i Flow | Claude eller Sanna | Alla klarar siluettprovet |
| 4. Ljud och röster i ElevenLabs | Claude eller Sanna | Sanna har lyssnat |
| 5. Mäta bilder, bygga och rendera filmen | **Codex** | Kontrollistan i uppdrag B är grön |
| 6. Miniatyrer, svenska och engelska | Claude | De går att läsa i 168 px |
| 7. Granska filmen på feedbacksidan | Sanna | Hon säger ja |

Kimi får inte bilder, ljud eller inloggningar. Codex behöver repot på datorn, eftersom bilder och ljud inte alltid finns i git. Ingen av dem laddar upp, publicerar eller committar utan att Sanna ber om det.

---

## Uppdrag A: till Kimi

Prompten innehåller allt, så Kimi behöver inte läsa resten av filen. Fyll i de fyra platserna inom hakparentes: `[THEME]`, `[QUESTION]`, `[TABLE]` och `[RISKS]`. Tabellen och riskerna kopieras från temat ovan. `[QUESTION]` är *"Vem låter så?" / "Who makes that sound?"* för djur (redan inspelad) och *"Vad låter så?" / "What makes that sound?"* för saker (spelas in en gång, `vad-later-sa-1`).

````text
You are writing the content package for one film in the children's series "Gissa ljudet" (Swedish channel Lilla Kritan, English channel Tiny Crayon TV). You write text only. You do not make images, audio, video or code, and you do not upload or commit anything.

# THE FILM
Theme: [THEME]
Audience: children aged 1 to 4. Format: 16:9, about 5 to 6 minutes, ten things.

Each round takes 25 to 30 seconds:
1. Empty paper. A sound plays. Narrator: "Hör du?" The sound plays again.
2. Narrator: [QUESTION]
3. A crayon draws ONE silhouette in the thing's own main colour: the outline, then a solid crayon fill with only faint shading. No face.
4. The silhouette stands still for at least 4 seconds while the child guesses.
5. The colour picture appears in the same outline. Narrator says the answer, e.g. "En klocka!"
6. Narrator says one short line about it, e.g. "Klockan säger tick tack." The sound plays again.
7. The thing leaves the picture in a small, funny way that suits it.

The world has a faceless crayon that draws and a warm narrator (Malin in Swedish, Shanny in English). There is no host and there are no named characters.

# THE TEN THINGS (thing | sound | draft Swedish line | telling feature of the silhouette)
[TABLE]

The lines are drafts. Improve any that sound stiff or unnatural in Swedish.
Order: easiest first, funniest last, unless the risks below say otherwise.

# RISKS TO SOLVE
[RISKS]

# OUTPUT
Return exactly seven files. Before each file, write its name on a line of its own, then its content in one code block.

## 1. plan.md (Swedish)
A table with the ten things in final order: number, file name, thing, sound, silhouette feature, how it leaves the picture, what it could be confused with. Below it, two or three sentences on why the order works. The exits must be small, calm and physically possible, and each one different.

## 2. rost.txt (Swedish narrator)
One recording per line, in exactly this format, with no headings, comments or empty lines:
filename  [tag] Text
If the question is "Vad låter så?", the first line is: vad-later-sa-1  [curious] Vad låter så?
Then two lines per thing, in film order: <file name>-svar and <file name>-saga.
Example:
klocka-svar  [excited] En klocka!
klocka-saga  [playful] Klockan säger tick tack.
"Hör du?", "Vem låter så?" and "Hej då!" are already recorded, so leave them out.

## 3. rost-en.txt (American English narrator)
Same file names, format and number of lines. If the first line is vad-later-sa-1, its text is: [curious] What makes that sound?
Write what an American parent would really say to a toddler. Do not translate word for word.

Rules for both scripts:
- Every line has exactly one tag: [excited], [playful], [warm] or [curious]. Vary them.
- At most seven words per line, simple words, one idea.
- The answer line is only the thing: "En klocka!", "A clock!"
- Describe the thing. Do not give the child orders and do not cheer the action on.
- No stretched words such as "Klooockan".
- Animals are called what they are and never have names.

## 4. bilder.md (prompts in English, headings in Swedish)
One complete, self-contained image prompt per thing. Every prompt must contain all of this, written out each time:
- the single thing, whole and centred. Animals and vehicles: pure side profile facing right, head clearly apart from the body, legs apart. Objects: the angle that gives the clearest outline
- its telling feature, exaggerated, and any open holes clearly open
- flat 2D children's picture book style, simple rounded shapes, flat colours, soft wax crayon grain, few details, no white rim (it is added later)
- perfectly flat solid violet colour (#8B4DFF) as background, no shadow, no ground, no other objects, no text, letters or numbers
- objects: no face. Animals: no eyes, cheeks or mouth, they are added later
- one strong main colour, never violet, because it becomes the silhouette's colour; vary the main colours across the ten things
After each prompt, add one line in Swedish starting "Siluettprov:" that says what must be visible in solid black at 200 pixels high.

## 5. ljud.md (prompts in English, headings in Swedish)
One prompt per thing for a sound effect generator. For each, give the length in seconds (1.2 to 2.5) and the prompt.
- One sound source, close and dry, clear start, natural ending, friendly, never sharp or frightening.
- No background, room noise or music. For instruments: only that instrument, a few simple notes, no melody from an existing song.
- Name the exact kind shown in the picture (jet or propeller plane, steam train or electric train), in both the image prompt and the sound prompt.
- Describe the material or animal, speed and number of beats, e.g. "three slow knocks on a solid wooden door".
- Never include a phrase that could be read aloud, and no quotation marks.
- End every prompt with: absolutely no spoken words in any language

## 6. youtube.md
For Swedish and then English: title (at most 90 characters, with one or two emojis), description and about 15 tags.
- The description opens with two sentences saying what the child does and hears, then lists the ten things as chapters, all with the time 0:00, in film order.
- End the Swedish description with: Prenumerera på lilla kritan för fler sånger och små berättelser för de minsta.
- End the English description with a matching line for Tiny Crayon TV.
- Mention the age as 1 to 4 years.

## 7. osakert.md (Swedish)
An honest list of what you are unsure about: the weakest silhouettes, the sounds that are hardest to guess with closed eyes, and lines that may sound unnatural. For each thing you consider too weak, suggest ONE replacement within the theme, with its sound and silhouette feature. Do not swap it yourself.

# RULES THAT ALWAYS APPLY
- No existing series, characters, brands, artists or songs anywhere, including the prompts.
- Never write "Vad kan det vara?".
- In Swedish, never describe the film or its sounds as "lugn", and never write "bebis" or "bebisar". Write "små barn".
- File names use lower-case letters and hyphens only, never å, ä or ö. Normal Swedish text must use å, ä and ö correctly.
- Do not use "·" as a separator in titles.
- Do not claim that something has been recorded, drawn, tested or approved.

# BEFORE YOU ANSWER, CHECK
1. Ten things, the same ten and in the same order in every file.
2. rost.txt and rost-en.txt have identical file names and the same number of lines: 20, or 21 with vad-later-sa-1.
3. Every image prompt and sound prompt works on its own, without "same as above".
4. No line breaks the word limit or the rules above.
Fix anything that fails. Then return only the seven files, with no introduction or summary.
````

**När Kimi har svarat:** Claude granskar svenskan, siluetterna och `osakert.md` innan något spelas in eller ritas. Filerna läggs i `produktion/youtube/mix/gissa-ljudet-<tema>/`.

## Uppdrag B: till Codex

Kör i repots rot när bilder, ljud och röster finns:

```text
Build one new film in the "Gissa ljudet" format. Theme folder: [NAME].

Read first: CLAUDE.md, format/gissa-ljudet.md, format/fframes.md, and the reference film in produktion/youtube/mix/gissa-ljudet-v2/ (its README, fframes crate and satt-ihop.sh). Reuse that code. Do not write a new renderer, and do not change the look, timings or crayon.

Inputs: pictures and siluett.json in assets/rekvisita/[NAME]/, ljud.json and plan.md in produktion/youtube/mix/[NAME]/, narrator files as named in rost.txt. If an input is missing, list it and stop. Do not invent a replacement.

Do:
1. Measure the pictures into data files with the existing prep script. Make an overview with every silhouette in solid black at 200 px next to its colour picture.
2. Add the new things and how each one moves out. Keep changes to data where possible.
3. Render two things quickly and check them before rendering the rest.
4. Build the Swedish and English film with subtitles and chapters.

Accept only if all are true:
- Every silhouette is made with verktyg/kritsiluett.py, unchanged, in the thing's own colour and without a face, and the colour picture has exactly the same outline.
- The guessing pause is at least 4.0 s for every thing.
- The music starts once and never restarts, checked in the finished audio.
- No crayon sweep between drawings, at most three in the film.
- The crayon fill runs in the same direction as the strokes in the silhouette (38 degrees) and stays inside the shape: the crayon paints part by part and lifts between parts, never across empty paper. The outro has no logo.
- Every sound fits the exact picture shown (a jet picture has a jet sound).
- The music stays at one even, low level (about -31 LUFS) and never dips or swells around voices or sounds. Every guess sound is at least 12 dB louder than the music, the film is about -17 LUFS with peaks at -1 dBFS or lower, and no narrator line is cut or overlaps another.
- bash verktyg/qa-film.sh <film.mp4> gives no unexplained flags.

Limits: run heavy jobs through bash verktyg/rendera-plats.sh, at most two at a time. Check free disk space first. Never overwrite a published film or files used by other films. Do not commit, push, upload or publish.
Report: file paths, what you checked and how, what failed, and what Sanna needs to decide.
```
