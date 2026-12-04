# Publicera engelska videor på Tiny Crayon TV

Påbörjad 4 dec 2026. En rad per video: vad som finns och vad som saknas före uppladdning. Planen för att göra filmerna ligger i `plan-alla-avsnitt.md`, kanalens inställningar och spellistor i `kanal.md`.

## Var de ska ligga

Egna uppladdningar på **Tiny Crayon TV**. YouTubes flerspråkiga ljudspår (engelska spåret på den svenska videon) går inte: spåret måste vara lika långt som videon, och de engelska filmerna är omtajmade (sångerna efter en ny Suno-tagning, bilderböckerna efter Shannys repliker och pauser), så bilden skiljer sig från den svenska.

## Status

| Avsnitt | Film (`film/avsnitt-NNN-en.mp4`) | Miniatyr (`thumbnail/`) | Text (`en/youtube.md`) | Uppladdad |
|---|---|---|---|---|
| 005 The Pink Song | klar | `miniatyr-en.png` | klar | ✅ 7 nov |
| 007 The Brown Song | klar | `miniatyr-strimma-en.png` | klar | ✅ 7 nov |
| 014 The Green Song | klar | `miniatyr-en.png` | klar | ✅ |
| **003 The Bus Goes Visiting** | klar (3:19) | `miniatyr-strimma-en.png` | klar 4 dec | ✅ 4 dec, https://youtu.be/Rzbb1gUDE0Q |
| **004 Let's Go Swimming!** | klar (4:16) | `miniatyr-strimma-en.png` | klar 4 dec | ✅ 4 dec, https://youtu.be/kCz-ICmDOek |
| **006 The Orange Song** | klar (3:33) | `miniatyr-strimma-en.png` | klar 4 dec | ✅ 4 dec, https://youtu.be/AUjWBcFvvvA |
| 054 Lammet badar | förhandsvisning, väntar på nya introt och slutrendering | `miniatyr-strimma-en.png` (4 dec) | saknas | |
| 055 Räven borstar tänderna | som 054 | `miniatyr-strimma-en.png` (4 dec) | saknas | |
| 060 Kaninen går på pottan | som 054 | `miniatyr-strimma-en.png` (4 dec) | saknas | |
| 052 Zebran klär på sig | som 054 | `miniatyr-strimma-en.png` (4 dec) | saknas | |
| 057 Katten tvättar händerna | som 054 | `miniatyr-strimma-en.png` (4 dec) | saknas | |
| 046, 053, 056, 059 (omgång 2) | pågår | saknas | saknas | |

Bilderböckernas engelska miniatyrer (titlarna Bath Time!, Brushing Teeth, Potty Time!, Getting Dressed, Washing Paws; YouTube-titlarna i `verktyg/miniatyr.html`, *… with the Lamb | Little Animal Stories – … | Tiny Crayon TV*) har längden ur förhandsvisningen + 1,5 s längre intro; ändras slutfilmen till en annan hel minut, ändra `tid` och rendera om.

Bilderböckernas kapitel mäts med whisper på den slutrenderade filmen (introt *Little Animal Stories!* flyttar alla tider), så `en/youtube.md` skrivs klart först efter slutrenderingen. Titel, beskrivning och taggar kan skrivas före.

## Kanalen före bilderböckerna

- Ny spellista **Little Animal Stories** (offentlig, engelska (USA), sorterad på publiceringsdatum), på fliken Hem under All episodes. Bilderböckerna läggs i All episodes och Little Animal Stories, inte i Kids songs.
- Beskrivningen nämner bara sånger i sista stycket ("New episodes with songs about colors, vehicles, animals and letters"). Lägg till de små berättelserna när den första bilderboken är uppe.
- Standardinställningar för uppladdning (gjort för barn, engelska (USA), taggar) är inte satta än (`kanal.md`): sätt dem före nästa omgång, så slipper varje uppladdning det.

## Uppladdning, steg för steg

1. Byt till Tiny Crayon TV i Studio (profilbilden → Byt konto).
2. Ladda upp filmen. Via webbläsarautomation tar Studio bara filer under 10 MB, och filmerna är större, så filen väljs för hand.
3. Titel, beskrivning och taggar ur `en/youtube.md`.
4. Miniatyren dras från Finder till "Ladda upp fil" (Studio tar inte emot miniatyrer via webbläsarautomation, `kanal.md`).
5. Spellistor enligt `en/youtube.md`. Spellisterutan laddar sent: vänta tills den har laddat innan något kryssas.
6. "Yes, it's made for kids", språk English (US), offentlig.
7. Skriv länken och datumet överst i `en/youtube.md` och ✅ i tabellen ovan.

## Shorts

11 engelska Shorts (4 dec) ur 046, 055, 057, 059 och 060, samma ögonblick som de svenska: `produktion/youtube/shorts/<namn>/en/` (film, `.srt`, `texter.md`). Görs med `python3 verktyg/shorts-en.py produktion/youtube/shorts/<namn>` (skriver `en/klipp.sh`), `bash …/en/klipp.sh`, sedan samma verktyg med `--srt`. Ladda upp dem efter sitt avsnitt, så att "Full episode" kan länka dit.
