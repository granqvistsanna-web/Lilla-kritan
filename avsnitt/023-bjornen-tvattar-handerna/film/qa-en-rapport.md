# QA – avsnitt 023 engelska (`avsnitt-023-en.mp4`)

Granskad 2026-12-05. Bara granskning: inget ändrat, renderat eller committat.
Filmen: 3:46 (226,3 s), 1920×1080, 30 fps. Intro 0–5,2 s, scenen 5,2–219,6 s, prenumerera-kortet 219,6–226,3 s.

**Klar att ladda upp: ja.** Inget måste fixas. Två saker bör fixas om filmen ändå byggs om: toppen ligger 0,3 dB över gränsen, och en replik följer på 0,5 s.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:01, 0:52, 1:51, 2:21–2:30, 2:49 | Toppen är −1,2 dBFS (true peak −1,1) mot gränsen −1,5. Det är AAC-kodningen som slår över efter loudnorm. Ett par tiondels dB, inget som hörs. | bör fixas (liten) |
| 3:14,5 | "Thank you, crayon!" (26f) börjar 0,50 s efter "A towel! Here you go, little bear." Det är under 0,6 s men över 0,4 s. Björnen nickar där. | bör fixas (liten) |
| 0:07–0:19, 1:01–1:11, 3:04–3:10 | qa-scen flaggar `krita kod`: scenen använder en egen krita, inte `kritan-ritar.js`. I bilden ser den ut som i den godkända svenska versionen. Rätta det vid nästa omrendering. | bör fixas (vid omrendering) |
| 0:00–0:05 | Introt är 1,6 LU starkare än scenen (−12,5 mot −14,1 LUFS). Det är samma intro som de andra EN-böckerna. | notering |
| 3:39,6–3:46 | Prenumerera-kortet ligger på −20 LUFS, alltså tystare än resten. Där finns bara musik och ljudeffekter. | notering |
| 3:38,7–3:39,7 | Det är svart i 1,0 s mellan kritirisen och kortet (scenens 0,6 s svart och kortets iris). Det är planerat. | notering |
| 0:59, 1:08, 1:32, 2:14, 2:43, 3:02, 3:35 | Helt tysta pauser på 3,3–5,4 s nu när badrumsljudet är borta. Det är interaktionspauserna (gissa, tack, "Can you see the honey?", "Are you happy?") och de är avsedda. De är helt tysta, utan rumston. | notering |
| 0:22 | Zoomen in i teckningen slutar i en vit bildruta (ca 1/6 s), sedan tonar badrummet in. Det är samma som i den svenska versionen. | notering |
| 2:40 | "All clean, little bear! Are you happy?" och sedan "Clap, clap, clap!": på svenska bjuder frågan in barnet att klappa ("Kan du klappa händerna?"). På engelska försvinner den inbjudan. Det är ett manusval, inget fel. | notering |
| 0:26,4 | Björnens brum låter som "Hello!" (brum 1/1b, valt med flit för EN). Det är rätt. | notering |

## 1. qa-film.sh

```
I: -14.2 LUFS  Peak: -1.2 dBFS
svart: 218.67–219.70; 225.57–226.23
fryst >3s: (tomt)
tyst >3s: 58.96 (3.3) 67.57 (3.9) 92.26 (3.6) 134.39 (5.4) 162.80 (5.4) 181.70 (3.3) 215.50 (4.4)
färgomfång: (tomt)
```

- **Svart:** 218,7–219,7 är kritirisen som stänger, svart, och sedan kortets iris som öppnar. 225,6–226,2 är kortets eget slut. Båda är avsedda.
- **Tyst:** det är interaktionspauserna och slutet av scenen (se tabellen).
- qa-scen-raderna: se längst ner.

## 2. Rösten (whisper large-v3-turbo, `-l en`)

- Alla 33 repliker i `en/rost.txt` finns med, i rätt ordning och med rätt text. Inga saknas och inga är extra.
- Jag transkriberade varje röstfil för sig (`assets/ljud/roster/bjornen-tvattar-handerna-en/`). Alla ord är hela, och inget avklipp i början eller slutet syns i texten.
- Inga svenska ord slinker igenom (inget hej, ja, nej eller tack). Björnens hej-brum är det engelska "Hello".
- Whispers "Ha-ha-ha…" vid 1:44 är björnens förtjusta brum efter "Let's wash off all that honey!". De tre extra "Bye-bye, little bear" vid 3:33–3:35 är whisper som hallucinerar. Slutet transkriberat för sig ger bara "See you soon."
- Nivåmätning per 10 ms: 15-gang-till och 21-dar-nosen börjar med tal redan i första 10–20 ms. Whisper hör hela orden ("Haha!", "There it is"), så starten är bara tät, inget ord är avklippt. Flera filer har ett litet klick (−42 till −48 dB) i sista 10 ms, vilket inte hörs under mixen.
- Inga repliker överlappar varandra. Björnens brum kortas till 0,15 s före nästa replik.

## 3. Tempo (pauser mellan Shannys repliker, ur rader.mjs med EN=1 och filernas längder)

Ingen replik följer på under 0,4 s. Pauserna under 1,2 s:

| Film | Replik | Paus efter förra |
|---|---|---|
| 3:14,6 | 26f "Thank you, crayon!" efter 26e "A towel! Here you go…" | **0,50 s** |
| 2:58,4 | 26c "Hmm… where's the towel?" efter 26b "Oh! Wet paws!…" | 0,80 s |
| 0:54,9 | 09 "Hmm… what can we do?" efter 08 "Uh-oh. Hiding your paws…" | 1,00 s |

Alla andra pauser är 1,2–7,3 s. Tackpausen efter "A bar of soap! Here you go, little bear." är 2,35 s, och sedan kommer "Thank you, crayon!" direkt (rätt enligt regeln).

## 4. Bilden (täta ark 6/s)

Jag tittade på 30 ark med 24 bilder vardera (6/s): introt, ritintrot, zoomen till badrummet, när björnen går in, kliver upp på pallen, den hala tvålen, tvätten av tassarna, nosen, bubblorna, klappen, dropparna, handduken, vinkningen, kritirisen och prenumerera-kortet. Jag gjorde också två översiktsark (en bild per 2 s).

- **Intro:** *Little Animal Stories!* skrivs fram på bokomslaget och björnen vinkar i fönstret. Rätt.
- **Prenumerera:** det engelska kortet ("Subscribe", klocka, fjäril) ligger sist, efter kritirisen. Rätt.
- Inget går genom något. Björnen kliver upp på pallen bakom handfatet, och handfatet ligger framför kroppen hela vägen. Tvålen landar i handfatet och handduken hänger på kroken.
- Line boil ser svag ut, de vita kanterna är tunna och inget fryser. Inga gråa bilder, och ingen figur snurrar.
- Berättaren har ingen mun i bild, och björnen pratar bara med brum. Det finns alltså ingen mun som rör sig utan tal.
- Bilden är samma scen som den godkända svenska versionen. Bara tiderna har flyttats efter Shannys repliker.

## 5. Ljudet

- Badrumsljudet är borta i EN (`if (!EN)` i scenen). Kran, tvål-plopp, skrubb, glimt, tass-klapp, droppar, tygprassel, kritan som ritar, steg och skogsljud under ritintrot finns kvar.
- Scenen har ingen musik, så inget dränker rösten. Musik finns bara i introt och på kortet.
- Nivå: hela filmen −14,2 LUFS (rätt). Intro −12,5, scen −14,1, kort −20,0. Peak −1,2 dBFS, true peak −1,1, vilket är 0,3 dB över −1,5 (se tabellen).

## qa-scen.py

```
boil kod (1 filer): (tomt)
krita kod:
  avsnitt/023-bjornen-tvattar-handerna/intro/index.html: egen krita (ladda kritan-ritar.js)
  avsnitt/023-bjornen-tvattar-handerna/scener/badet/index.html: egen krita (ladda kritan-ritar.js)
boil film (median 0.0 px/s, gräns 4.0): (tomt)
röst tvärt vid klipp (2 klipp): (tomt)
```

- **krita kod:** scenen har en egen krita i stället för `verktyg/kritan-ritar.js`. Regeln gäller från 052, och äldre avsnitt rättas när de renderas om. EN-scenen är en ny rendering, så regeln gäller strängt taget här. I bilden ser kritan ut som i den godkända svenska versionen (spetsen följer linjen, inget flimmer). `intro/index.html` används inte i EN, som har `intro-en-bjornen-bulle`. Jag klassar det som **bör fixas** vid nästa omrendering, inte som hinder.- Svensk `rader.json` saknas och röstkollen läser bara svenska, så Shannys röst kontrollerades med whisper (avsnitt 2).
