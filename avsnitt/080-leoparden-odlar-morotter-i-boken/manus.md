# Avsnitt 080 – Leoparden odlar morötter i boken (plan)

Nästa bondgårdsbok i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), efter 075, 076 och 077. **Enklare än de tre:** ett uppslag, inga sidvändningar, leoparden och en fågel. Ingen sång.

Berättelsen är Sannas egen (2026-12-13): leoparden vattnar morötterna, fågeln äter av dem varje gång leoparden vänder sig om, kritan ritar en fågelskrämma och en fröpåse i trädet, nästa dag skördar leoparden och räknar morötterna. Den ersätter Claudes förslag med tomat, gurka och pumpa. [079 Leoparden säger god natt](../079-leoparden-sager-god-natt-i-boken/manus.md) är pausad.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-13 (*"Yes, scarecrow 4"*), omskrivet efter Sannas berättelse | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ✅ fågelskrämman tagning 4 vald av Sanna 2026-12-13, stillbilderna i boken godkända av Sanna 2026-12-13 (*"Yes, record Malin"*) | [`bildlista.md`](bildlista.md), [`grind2/stillbilder.jpg`](grind2/stillbilder.jpg) |
| 3 · Röst | ✅ godkänd av Sanna 2026-12-13 (*"Yes, gate 4"*). Tagning 1 (Eleven v4, Malin, hela manuset i ett), 08 ur tagning 2 (*"med"* var otydligt i tagning 1). 41 filer i `assets/ljud/roster/leoparden-odlar-morotter-i-boken/`, original och `normalisera.py` i `produktion/ljud-original/roster/leoparden-odlar-morotter-i-boken/` | [`ljud/provlyssna-080-rost.m4a`](ljud/provlyssna-080-rost.m4a) |
| 4 · Ljud | ✅ godkänd av Sanna 2026-12-13 (*"Yes, gate 5"*). Allt ur ljudbanken; kurret B (ljusare), vattnet A, moroten i kärran B | [`ljud-effekter.md`](ljud-effekter.md), [`ljud/provlyssna-080-ljud.m4a`](ljud/provlyssna-080-ljud.m4a) |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-13 (*"Yes, gate 6"*). 4:06, 54 bilder, med tio nya leopardljud (Sanna 2026-12-13: *"create some more leo sounds"*) | [`storyboard/animatik.mp4`](storyboard/animatik.mp4), [`storyboard/storyboard.md`](storyboard/storyboard.md), [`ljud/provlyssna-nya-spinn.m4a`](ljud/provlyssna-nya-spinn.m4a) |
| 6a | ✅ godkänd av Sanna 2026-12-13 (*"Yes, preview"*), en stillbild per rad ur filmscenen | [`stillbilder-6a.jpg`](stillbilder-6a.jpg), scenen i `scener/boken/` |
| 6b | ✅ förhandsvisning 1 (4:13) godkänd av Sanna 2026-12-13 (*"Approve, render final"*), slutrendering i molnet. Rättat efter egen genomgång: fågeln äter vidare på rad 13, månen hel, moroten bärs under ansiktet | [`film/forhandsvisning-080-6b.mp4`](film/forhandsvisning-080-6b.mp4) |

## Kort

| | |
|---|---|
| **Titel** | Leoparden odlar morötter i boken (avsnitt 80) |
| **Pärm och siluett** | **turkos** pärm (förslag `#3FA7A0`), siluetten är **fågelskrämman** |
| **Figur (1)** | **Leoparden** ([`leoparden-lova`](../../karaktarer/leoparden-lova.md), låst), v2-riggen i 075:s hängselbyxor och halmhatt |
| **Statist (1, finns)** | **den lilla blå fågeln** (`smafaglar`). Blå, så att den syns tydligt mot de orange morötterna |
| **Plats (1)** | **bondgårdens uppslag ur 075** (Sanna 2026-12-13: *"use kritans bok farm"*): ladugården och skottkärran till vänster, odlingen i mitten, trädet till höger. Dag, kväll och nästa morgon |
| **Kritans två teckningar** | 1) **fågelskrämman** (**ny**) · 2) **fröpåsen i trädet** (`fropase`, finns) |
| **Kärna** | Leoparden vattnar morötterna. En fågel kommer och äter av dem. Leoparden jagar bort den, men varje gång hon vänder sig om är fågeln tillbaka. Kritan ritar en fågelskrämma, och en påse frön till den hungriga fågeln. Nästa dag har morötterna växt, och leoparden fyller skottkärran. |
| **Känslan** | Barnet ser fågeln före leoparden. Och alla får mat till slut |
| **Musik** | ingen ny. Bokens E i intro och slut |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 068 Musen och moroten | musen sår frön, regnmolnet vattnar, mullvaden, tre morötter i tre storlekar, *"Dra, dra … upp!"* | morötterna är redan sådda, hela berättelsen är fågeln. Fem morötter. **Likt:** morötter som växer över natten |
| 065 Våren | *"Vattna, vattna … upp!"* på blommor | samma kanna, frasen slutar *"dropp, dropp!"* |
| 043 Grisen matar fåglarna | fröpåsen i handen | fröpåsen hänger i trädet |
| 075 | skottkärran full med mat | samma kärra, full med verktyg och sedan morötter |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, kullarna, fälten, solen, molnen och **ladugården** (flyttad till x −0,62) | 075:s uppslag 1, utan traktor, staket, buske och halmbal | finns |
| **Odlingen**, en bred jordyta med **fem** morotsplantor på en rad | jorden i kod, blasten och morötterna ur 068 | finns + kod |
| **Skylten**, en pinne med en liten tavla med en morot på | kod + `morot.png` | kod |
| **Skottkärran** till vänster med vattenkannan, spaden och krattan | `skottkarra`, `vattenkanna`, `spade`, `kratta` | finns |
| **Trädet** till höger, med en gren där fågeln sitter och påsen hänger | `trad-gren.png` (065) | finns |
| **Fågelskrämman** | Flow, ansiktet i kod | **ny** |

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Vattna | Leoparden går längs raden med kannan, dropparna faller ur strilen, jorden blir mörk, blasten reser sig lite |
| Fågeln äter | Landar på jorden, två skutt, nafsar i blasten: ett litet hack i bladet per *pick* |
| Jaga bort | Leoparden går dit och viftar med armarna (raka, från axeln). Fågeln flaxar upp till grenen i trädet. Aldrig rädd, bara snopen |
| **Vända sig om** | Leoparden går mot kärran med ryggen mot odlingen. **Utan ord** hoppar fågeln ner igen, tittar på oss, nafsar. Barnet ser det först |
| Fågelskrämman | Leoparden trycker ner stången i jorden bakom raden. Glatt, snällt ansikte. Den är en sak och pratar aldrig |
| Fågeln möter den | Flyger ner, bromsar i luften, vänder och sätter sig på grenen igen |
| Natten | Solen ner, månen upp. **4 s utan ord:** blasten växer, morötternas orange axlar sticker upp ur jorden. Fågeln sover på grenen |
| Skörda | Tar tag i blasten, drar upp, bär till kärran och lägger ner över kanten. De två första visas hela, tre till i snabbare bilder |

**Prov i grind 2:** åtta stillbilder i boken, se [`bildlista.md`](bildlista.md).

## Rader

✱ = leoparden svarar i pausen. *(nr)* är repliken i `rost.txt` när den skiljer sig från raden.

| # | Bild (en rörelse) | Malin säger | Ljud |
|---|---|---|---|
| 01 | Skrivbordet, den stängda boken med fågelskrämman i siluett | En bok! | `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp, kameran glider in. Repliken när allt står uppe | Titta, ett stort fält! | `prassel-tyg`, `pop` |
| 03 | Leoparden står vid skottkärran på fältet och vinkar | Hej, leoparden! Hej, hej! | `spinn-gullig-2` |
| 04 | Kameran glider in mot kärran: kannan, spaden, krattan glimtar en i taget | Leoparden har en skottkärra full med saker. | `glimt` × 3 |
| 05 | Närbild på skylten i jorden, moroten syns. **Gisspaus 3 s** | Titta på skylten! Vad växer här? | – |
| 06 | Kameran glider från skylten till de fem små blasttofsarna, de vajar till | Morötter! Här växer morötter. | `prassel-gras` |
| 07 ✱ | Halvbild. *Pausen:* nick, spinn | Ska du vattna morötterna, leoparden? | `spinn-gullig-7b` |
| 08 | Kärran med de tre sakerna. **Gisspaus 3 s**, kannan glimtar på slutet | Vad ska leoparden vattna med? | `glimt` |
| 09 | Leoparden tar kannan **först** och håller upp den | Ja! Med vattenkannan! | `pop`, `spinn-gullig-2b` |
| 10 | Vattnar de första plantorna, jorden blir mörk | Vattna, vattna … dropp, dropp! | `regn-droppar` |
| 10b | Vattnar resten av raden | Vattna, vattna … dropp, dropp! *(10)* | `regn-droppar` |
| 11 | Blasten reser sig lite, en planta i taget, **först** | Nu växer morötterna lite till. | `pop` mjukt × 5 |
| 12 | Fågeln flyger in från höger och landar vid raden, piper | Oj! Här kommer en fågel! Hej, hej, fågeln! | `vingflax`, `fagel-pip` |
| 13 | Fågeln nafsar två gånger i blasten **först**. Leoparden stora ögon | Oj! Nu äter fågeln på morötterna! | `pick` × 2 |
| 14 | Leoparden viftar, fågeln flaxar upp i trädet | Nej, nej, fågeln! Bort, bort! | `vingflax`, `tass` |
| 15 | Leoparden borstar av tassarna, nöjd | Så! Nu är fågeln borta. | `spinn-gullig-4b` |
| 15b | Leoparden går mot kärran. **Utan ord, 3 s:** fågeln hoppar ner bakom henne, tittar på oss, nafsar | – | `tass`, `pick` |
| 16 | Leoparden vänder sig om, **paus 0,8 s** | Åh, nej! Fågeln kom tillbaka! | `spinn-gullig-6b` |
| 16b | Viftar igen, fågeln upp i trädet | Nej, nej, fågeln! Bort, bort! *(14)* | `vingflax` |
| 16c | Leoparden tar två steg, vänder sig snabbt: fågeln sitter i trädet och tittar åt ett annat håll. Två steg till, fågeln är nere igen. **Utan ord** | – | `tass`, `fagel-pip`, `pick` |
| 17 | Helbild: leoparden vänder sig om, fågeln fryser med ett blad i näbben | Varje gång leoparden vänder sig om, kommer fågeln! | `spinn-gullig-3` |
| 18 | Närbild på den nafsade blasten, sedan leoparden med sänkta öron | Då kan morötterna inte växa. | `spinn-gullig-6` |
| 19 | Leoparden sitter och tittar på oss | Hm … vad gör vi nu? | – |
| 20 | Kritan ritar den stora hatten, huvudet och de raka armarna. **Gisspaus 3 s** | Titta, kritan ritar något med en stor hatt. Vad blir det? | `krita-ritar` |
| 21 | Fågelskrämman fylls i och får sitt glada ansikte | En fågelskrämma! Varsågod, leoparden. | `glitter`, `pop` |
| 22 | Närbild, leoparden nickar | Tack, kritan! | `spinn-gullig-2b` |
| 22b | Leoparden trycker ner stången bakom raden, den vickar och står | – | `duns` mjukt |
| 23 | Leoparden går mot kärran. Fågeln flyger ner, ser fågelskrämman, bromsar och vänder upp i trädet **först** | Nu håller fågeln sig borta! | `vingflax`, `fagel-pip` |
| 24 | Närbild på grenen: magen kurrar **först**, fågeln tittar ner på den | Men fågeln är hungrig. | `kurr`, `fagel-pip` lågt |
| 25 | Kritan ritar en påse på grenen, bredvid fågeln. **Gisspaus 3 s** | Kritan ritar något i trädet. Vad blir det? | `krita-ritar` |
| 26 | Fröpåsen fylls i och gungar | En påse med frön! Varsågod, fågeln. | `glitter`, `pop` |
| 27 | Fågeln pickar frön **först**, leoparden skuttar till nere vid odlingen | Nu äter fågeln frön i stället. Vad bra! | `pick`, `fagel-pip`, `spinn-fniss` |
| 28 | Solen sjunker **först**. Leoparden gäspar, vinkar och går ut | Nu går solen ner. God natt, leoparden! | `gaspning` |
| 28b | Natt, månen. **4 s utan ord:** blasten växer, de orange axlarna kommer upp | – | `syrsor` lågt, `pop` mjukt × 5 |
| 29 | Solen går upp **först**. Leoparden kommer in | Nästa dag! God morgon, leoparden! | `fagelsang`, `spinn-gullig-1d` |
| 30 | Leoparden ser raden, stannar, stora ögon. **Paus 0,8 s** | Oj! Vad morötterna har växt! | `spinn-gullig-5` |
| 31 | Leoparden ställer den tomma kärran vid odlingen | Nu är det dags att skörda! | `skottkarra` |
| 32 | Drar upp den första på *"upp"*, lägger den i kärran på *"ner"* | Upp med moroten … och ner i skottkärran! | `plupp`, `lagga-sig` |
| 32b | Samma med den andra | Upp med moroten … och ner i skottkärran! *(32)* | `plupp`, `lagga-sig` |
| 32c | Tre till, snabbare, en bild var. **Utan ord** | – | `plupp` × 3 |
| 33 | Kärran full, blasten hänger över kanten | Nu är skottkärran full! | `tindra` |
| 34 | Morötterna skuttar till på sitt tal, klistermärken 1–5 | Vi räknar! En, två, tre, fyra, fem. Fem morötter! | `pop` × 5 |
| 35 | Helbild i solen, fågeln pickar i trädet | Åh, vilken rolig dag på bondgården! | `fagel-pip` |
| 36 ✱ | Halvbild vid kärran. *Pausen:* nick, spinn | Vad sa du, leoparden? Ska du köra hem morötterna nu? | `spinn-gullig-4` |
| 37 | Leoparden lyfter handtagen | Ja, bra idé! | `skottkarra` kort |
| 38 | Kameran glider ut lite | Då säger vi hej då. | – |
| 39 | Fågelskrämman vickar på hatten | Hej då, fågelskrämman! | `glimt` |
| 40 | Fågeln piper vid fröpåsen | Hej då, fågeln! | `fagel-pip` |
| 41 | Leoparden vinkar | Och hej då, leoparden! Vi ses! | `spinn-gullig-7` |
| 42 | 075:s slut: korten ner, pärmen stängs, leoparden skuttar in framför boken och vinkar, kritirisen | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa (fyra gånger, 3 s):** vad som växer (skylten), vad man vattnar med, fågelskrämman, fröpåsen.
- **Lära:** morötter växer i jorden och vill ha vatten, vad en fågelskrämma gör, ordet *skörda*, räkna till fem **en** gång.
- **Visa, vänta, säg:** fågeln nafsar före *"äter"*, hoppar ner utan ord före *"kom tillbaka"*, vänder i luften före *"håller sig borta"*, magen kurrar före *"hungrig"*.
- **Upprepning:** fågeln kommer tre gånger. *"Nej, nej, fågeln! Bort, bort!"* två gånger, tredje gången behövs hjälp.
- **Lugnt:** `GLES` 1,1 s. Ett uppslag, två på scenen. Malin är aldrig arg, det är en lek.
- **Kompisar hjälper:** kritan ritar, och fågeln får egen mat i stället för att bara jagas bort.

## Malins repliker

41 repliker i [`rost.txt`](rost.txt), **Eleven v4** (`eleven_v4`, sv), stability 0,5, similarity 0,75, en tagning. 10, 14 och 32 används två gånger.

## Nya saker (grind 2)

**En ny bild: fågelskrämman.** Fyra tagningar finns i `assets/rekvisita/fagelskramma/original/`. Sanna valde nummer 4 (2026-12-13). Konturen med detaljstreck är gjord. Fröpåsen har fått en slät kant, en kontur (`fropase-bok`) och ett snöre i kod. Skylten ritas i kod.

## Ljud (grind 4)

Inga nya planerade.

## Längd, uppskattad

41 repliker = 93 s röst (inspelat) + tre återanvända 8 s + luft 1,1 s × 50 rader ≈ 55 s + fyra gisspauser 12 s + två svarspauser 3 s + rörelser ca 85 s (fågeln som kommer tillbaka, natten, skörden) + öppning och stängning 15 s ≈ **4:30** före prenumerera-kortet. Med feedback räkna med **ca 4:45–5:15**.

## Regelkoll

- [x] En riggad figur, en statist som finns, en plats, en ny sak
- [x] Inga djurnamn i repliker eller filnamn
- [x] Alla repliker har tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] *"Varsågod"* och *"Tack, kritan!"* direkt. Aldrig *"Vad kan det vara?"*
- [x] Räkning en gång, avslutas med antalet
- [x] Hej då i receptets ordning
- [x] Fågelskrämman är glad och snäll, fågeln blir aldrig rädd

## Öppet (förslag i parentes)

1. **Skyltarna:** en skylt med en morot på, eller en per planta? (En, stor nog att kännas igen. Fem små blir röriga.)
2. **Fågeln:** blå, röd eller gul? (Blå.)
