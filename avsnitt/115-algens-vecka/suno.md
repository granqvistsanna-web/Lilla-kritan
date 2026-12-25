# Suno – Veckosången *Det blir sju* (gjord)

**Status:** **gjord av Sanna i Suno 2026-12-24** (*Det blir sju*, 38,0 s): [`assets/ljud/musik/veckodagar/det-blir-sju.m4a`](../../assets/ljud/musik/veckodagar/det-blir-sju.m4a), originalet bredvid. Version 2 av texten nedan är den som sjungs, ord för ord, och ordens tider är mätta (*Tiderna*, 2026-12-24). Sången ligger sist på arket i manuset. Sången klipps inte ([[klipp-aldrig-sangen]]). Förslaget skrevs 2026-12-24 efter Sannas *"maybe end with a short song or something to help learning?"*.

En kort sång sist på klistermärkesarket, ca 40 s. Dagarna sjungs i ordning två gånger och varje märke studsar på sitt namn. Mellanversen säger det filmen annars inte visar: efter söndag kommer måndag igen. Texten nämner inga sysslor, så **samma sång går i alla veckofilmer** och görs bara en gång.

Egen melodi, inga ljudeffekter i sången, rena taggar. Klistra in första rutan i **Style** och andra i **Lyrics**.

## Stil

Version 2 (Sanna 2026-12-24: *"can this be more intimiate guiturr produvtion"*): en gitarr och en röst, nära. Version 1 hade ukulele, pizzicato, marimba och handklapp.

```
short Swedish sing-along song for toddlers, about 40 seconds, intimate acoustic folk lullaby-pop, one fingerpicked nylon-string acoustic guitar close to the microphone, warm and woody, soft finger noise on the strings, a very quiet upright bass only on the first beat of each bar, no drums, no percussion, steady 88 bpm, never rushed, adult female lead vocal, close and soft, warm and smiling, like singing to one small child at home, very clear Swedish diction, the seven weekday names clearly stressed and easy to hear, the same simple melody in every verse so a small child can sing along, one soft female harmony voice joins on the last line of each verse, dry small-room sound, no reverb wash, one bar of guitar intro, no long instrumental parts, ends cleanly on one guitar chord right after the last word, no ukulele, no marimba, no strings, no handclaps, no sound effects, no spoken words, no child voices
```

## Text

Version 2 (2026-12-24). Version 1 började varje vers med de sju dagarna rakt upp och ner och stoppades av Suno (*"Your lyrics contain copyrighted material"*). Vilken rad som fällde den säger Suno inte; troligen den rena uppräkningen, som finns i andra veckosånger. Här står dagarna kvar i ordning men med egna ord emellan, och alla rader är nya.

```
[Verse]
Måndag först och tisdag sen,
onsdag kommer efter den.
Torsdag, fredag, räkna nu,
lördag, söndag, det blir sju!

[Verse]
Sju små märken på en rad,
hela veckan gör mig glad.
Söndag somnar, natten lång.
Måndag vaknar med en sång!

[Verse]
Måndag först och tisdag sen,
onsdag kommer efter den.
Torsdag, fredag, räkna nu,
lördag, söndag, det blir sju!

[End]
```

## Tiderna

Mätta 2026-12-24 på den rena rösten (demucs): varje ords början i sekunder från sångens start, ur en inpassning av texten mot ljudet (torchaudio MMS_FA). Whisper (large-v3-turbo, vers för vers) hörde samma ord i samma ordning i alla tre verserna och ligger inom ca 0,3 s, utom första ordet i varje vers, där whisper börjar för tidigt. Ingen har lyssnat och jämfört med bilden än.

| Vers | Orden |
|---|---|
| – | gitarr 0–2,4 |
| 1 | **Måndag 2,9** först 3,6 och 4,1 **tisdag 4,3** sen 5,0 / **onsdag 5,8** kommer 6,4 efter 7,1 den 7,8 / **Torsdag 8,4** **fredag 9,0** räkna 9,8 nu 10,5 / **lördag 11,2** **söndag 11,8** det 12,6 blir 12,9 sju 13,2 (till 13,8) |
| 2 | Sju 14,5 små 14,9 märken 15,3 på 16,0 en 16,4 rad 16,7 / hela 17,4 veckan 18,1 gör 18,8 mig 19,1 glad 19,4 / **Söndag 20,1** somnar 20,8 natten 21,5 lång 22,2 / **Måndag 22,9** vaknar 23,6 med 24,3 en 24,7 sång 24,9 (till 25,4) |
| 3 | **Måndag 26,3** först 27,0 och 27,5 **tisdag 27,7** sen 28,4 / **onsdag 29,2** kommer 29,8 efter 30,5 den 31,2 / **Torsdag 31,8** **fredag 32,4** räkna 33,2 nu 33,9 / **lördag 34,5** **söndag 35,2** det 36,0 blir 36,6 sju 37,0 (till 37,6) |

## Bilden

**Veckoremsan** (omgjord 2026-12-25 kväll; Sanna om den förra bilden, en rad små märken över en tom röd vägg och en liten älg: *"the end song is boring and not very balanced composition"*). Sju pappersremsor bredvid varandra över hela bilden, en per dag i dagens färg, med dagens märke och namn. Älgen hoppar från dag till dag och landar på dagens namn ([[bilden-pa-orden]]): märket växer, remsan lyser och namnet skrivs. På *"det blir sju"* och *"Sju små märken på en rad"* gungar alla sju. På *"Söndag somnar, natten lång"* gäspar hon, bilden blir lite mörkare och hon går ut till höger; på *"Måndag vaknar"* blir det ljust och hon kommer in från vänster till måndagen. Vers 3 hoppar hon genom veckan en gång till med armarna uppe. Koden: `remsan()`, `LAND` och `remsa()` i `fframes/src/veckan.rs`, ritningen i `video.rs`. Går i alla veckofilmer: byt märkenas bilder.

Förut (25/12 dag) dansade älgen framför kudden under en rad märken, och före det låg hon kvar och viftade med ett öra (Sanna: *"boring that elk is sleeping whole song"*).

## Utan ny musik

Samma sak går att göra gratis: Malins sju inspelade dagnamn (45–51) läggs på slagen i `gissa-glad-plockig` (76 BPM) med en handklapp på varje, två varv. Det blir en ramsa i takt, inte en sång.
