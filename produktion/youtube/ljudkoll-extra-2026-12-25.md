# Extra ljudkoll av de 27 klara filmerna (25 december 2026)

Sanna bad om en extra språkkoll där någon lyssnar på ljudet. **Ingen modersmålstalare har lyssnat.** Det här är ljudmodeller och mätningar, inte öron.

**Filmer:** tyska 022, 026, 027, 028, 029, 053, 059, 066, 090, 091, 093. Polska 022, 023, 029, 046, 052–057, 060–062, 090, 093, 103. Alla 1 123 rader i manusen, plus ljudet i de färdiga filmerna.

## Utfall

- **26 filmer:** inget säkert fel.
- **`022-pl`, rad 27 (2:47): "Mmm… pełniutki brzuszek."** ("Mmm… så mätt och go i magen.") P-ljudet blir T, så det låter som *tełniutki*, som inte är ett ord. Lyssnarna hörde fel 7 av 7 gånger när repliken spelades ensam, och ljudmätningen säger samma sak (p hörs som t, −5,5). Macens polska röst med samma mening hördes rätt 6 av 6 gånger. Kortet är satt till `pagar`. **Rättas:** ny tagning av raden när krediterna är tillbaka den 28 december (tre tagningar, välj den där p hörs), byt i filmen med samma start, kör kollen igen.

## Prövat och friat

Lyssnarna hör fel på samma sätt när en inhemsk systemröst säger raden, så det är lyssnaren och inte rösten: *Malowałeś* (057 pl), *Mydełko* (057 pl), *Milchbart* (022 de), *Korb* (029 och 059 de), *gähnen* (026 de). *Kredka* och *kredko* ska låta som "kretka" och "kretko". *Pluszowy* (056 pl, 0:14) mäts svagt men hördes rätt av alla lyssnare.

## Kan inte avgöras: betoningen

Ingen av modellerna hörde flyttad betoning säkert i provet. Polska betoningsmätningar är för osäkra. Dessa tyska ord ligger utanför vad Macens tyska röster gör, men kan vara en vanlig låg ton som sedan stiger. En tysktalande bör lyssna på dem först:

| Film | Rad | Ord |
|---|---|---|
| 022 de | 12 "Und der Malstift malt noch mehr." | MAL-stift |
| 022 de | 19 "Erst die Banane." | ba-NA-ne |
| 053 de | 04 och 45 "kleiner Leopard" | le-o-PARD |
| 053 de | 05 "mit den Bauklötzen" | BAU-klötzen |
| 090 de | 31 "noch mal Traktor fahren" | TRAK-tor |

## Metoden

Modellerna fick bara ljudet, aldrig manuset, och det de skrev ner jämfördes sedan med manuset. Prov först på 30 klipp, 20 med inlagda fel: `gemini-3.8-flash` och `qwen3.8-omni-flash` (OpenRouter) hittade tillsammans 7 av 8 utländska brytningar och de flesta grova ljudfel, men missade små vokalfel. De fyra riktiga klippen av Mama och Julia flaggades inte. Låt alltid en inhemsk systemröst säga samma rad innan ett fynd räknas som fel. Kostnad ca 1,1 dollar. OpenRouter-nyckeln har nu under 0,5 dollar kvar och tar inte emot mer ljud, och båda Gemini-kontona saknar krediter.
