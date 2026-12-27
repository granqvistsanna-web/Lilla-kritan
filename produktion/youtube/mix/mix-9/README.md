# Mix 9, Mix på bondgården: utkast 12 (2026-12-26)

**Utkast 14, förberett 27/12, inte byggt:** Sanna till managern 27/12: *"Ja, bygg om"* (mixen med den svagare vita kanten inne i djuren). `bygg.sh` bygger nu `mix-9-utkast-14.mp4` och skriver aldrig över ett utkast. Fem filmer tas ur `film/avsnitt-NNN-kant.mp4` i farm-sessionens arbetsträd (`.claude/worktrees/farm-videos-animal-polish-360386`, eller `KANT=<repo>`): böckerna 075, 076 och 077, och sångerna Traktorn kör (082: hönan och hästen) och Ett, två, tre (084: hönan), som har samma dockor (`hona-fyra`, `hast-fyra`) och beställdes av managern efter kontrollen här. Allt annat är som utkast 13 (utan blomman, `jubel.sh` sist). Bygget stannar om någon av de fem fått annan längd än förut, så att klipptiderna inte glider. Väntar på att managern säger att alla fem är klara och kontrollerade. Ingen uppladdning utan Sannas ord: på YouTube ligger utkast 13.

**Utkast 13 (27/12 kl. 07:34):** Sanna: *"in the farm mix remove the blomma from gissa"*. Byggt som `mix-9-utkast-13.mp4`, 52:31 (94 535 bildrutor), utkast 12 utan Gissa blomman. Kontrollerat: sju bildrutor före och efter skarven är identiska med utkast 12 (förskjutna 20,23 s), −14,4 LUFS, topp −1,6 dB, skarven Våren i boken → Gissa ljudet: hönan sedd i bild (orange svep, inget av blomman kvar). `qa-film.sh` är inte körd och ingen har lyssnat.

**Jublet efter pusslen (27/12 kl. 08, fynd från managern):** pusselfilmerna slutar mitt i jublet, så det höggs av vid skarven (ljudet föll från −25 till under −34 dB på en tiondel). `jubel.sh` lägger resten över nästa del, som i `resa-mix/spel.sh`: hela 1,4 s före Gissa ljudet: tåget (32:29), som är tyst så länge, och uttonat 0,3–0,9 s efter skarven före Gissa teckningen: katten (13:44), som börjar låta redan 0,4 s in. `bygg.sh` kör den sist. Bara ljudet är gjort om, bilden är kopierad. Mätt efteråt: jämnt avklingande i båda skarvarna, −14,5 LUFS, topp −1,5 dB. Inte avlyssnat. Kör inte `jubel.sh` två gånger på samma fil, då läggs jublet dubbelt. Mellan 065 och pussel 1 ligger nu bara Gissa ljudet: hönan. Uppladdat 27/12, se nedan.

**På YouTube sedan 27/12 kl. 08:15: utkast 13**, https://youtu.be/PHH1R1E2pCQ, schemalagd 5 jan 2027 kl. 12:00. Utkast 12 (FGHkBi5SUsI) och den gamla (j0ZfNuyFULk) är privata. Se `youtube.md`.

**Läge (26/12 kl. 15:08):** byggd som `mix-9-utkast-12.mp4`, 52:51, med de rättade 075, 076, 077 (`avsnitt-NNN-qa.mp4`) och 116 (`116-scen.mp4`), 081, 082 och 084 i full upplösning och jämnare ljud i pusslen. Kontrollerat: −14,5 LUFS, topp −1,2 dB, alla 29 skarvar sedda i bild (0:08, 39:42 och 40:14 tätt), rätt filmer ligger i mixen. De två felen nedan under *Rättat 26/12* är borta i källorna. Blixtar och korta vyer: inga fel. Under Att granska som `MIX-9-utkast-12` sedan kl. 15:17, utkast 11 är arkiverat på sidan. Ingen har lyssnat igenom den. Ändrar Sanna något i 075, 076, 077 eller 116 byggs mixen om.

## Utkast 11 (2026-12-25)

**Läge (25/12 kl. 15:28):** byggd som `mix-9-utkast-11.mp4`, 52:51. Sanna: *"update farm mix with 116 and remove the other borsta video"*. 116 Borsta tänderna på bondgården ligger sist och är hel, slutrenderad i 1080p med putsad tandkräm och hästens mindre mun, 113 och 031 kort är borttagna. Ligger under Att granska som `MIX-9-utkast-11`. Längd, ljudnivå (−14,5 LUFS), svart, fryst och tyst är rena, skarvarna runt hönan och 116 och slutet är sedda i bilder. Ingen har lyssnat igenom den. `mix-9.mp4` är den gamla versionen, uppladdad på https://youtu.be/j0ZfNuyFULk och schemalagd 5 jan 2027 (`youtube.md`). Den är orörd. YouTube kan inte byta fil i en video, så utkast 11 kräver en ny uppladdning.

**Rättat 26/12 (QA):** vid 40:14,5–40:14,7 skymtade resten av ett grönt kritsvep under det rosa. `kallor/015.mp4` börjar med 17 bildrutor av det. Biten 40:14,2–40:22,5 är omgjord med första rena rutan fryst, resten av bilden och allt ljud är oförändrat. Förra versionen: `mix-9-utkast-11-fore-skarv.mp4`. **Byggs mixen om:** klipp bort eller frys de 17 första rutorna i `kallor/015.mp4` först, annars kommer det tillbaka. Vid 39:32,8 var golvet rött i en enda bildruta (felritad i `kallor/077.mp4` vid 4:02,8, som `avsnitt-077.mp4`). Den är bytt mot rutan före. Rätta källan innan mixen byggs om.

## Bygga om

Från repots rot, i bakgrunden (ca 7 min):

```bash
bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg.sh
```

## Vad Sanna bad om (25/12)

*"mix bondgården move toothbrush song to last and make it short version and add new song from suno"*, *"give me shorter version"*, *"also use new intro for the mix"*, *"and if there are some gissa ljudet to add too"*. På frågan vilken Suno-sång valde Sanna "Borsta tänderna!" (113). Senare samma dag ersatte 116 både 113 och 031 kort.

## Innehåll (ordningen i `delar.sh`, 52:51)

Intro, 075, Gissa grisen, 065, ~~Gissa blomman~~ (ute i utkast 13), **ljudet: hönan**, pussel 1, Gissa katten, 082, Gissa ankan, 076, Gissa hunden, 081, Gissa hästen, 067, Gissa fåret, pussel 2, **ljudet: tåget**, 083, Gissa fågeln, 077, **ljudet: biet**, 015, **ljudet: musen**, 084, Gissa kon, 068, **ljudet: tandborsten**, **116 Borsta tänderna på bondgården**, prenumerera.

- **Introt:** sångintro v2, grön, "Bondgården" (`intro/intro-v2.mp4`). 075 öppnas ur samma gröna svep.
- **116 Borsta tänderna på bondgården:** hela sången, slut vid 163,9 s med filmens egen kritiris till svart. Tas direkt ur `avsnitt/116-borsta-tanderna-pa-bondgarden/film/116-scen.mp4`.
- **Gissa blomman och Gissa ljudet: hönan** ligger direkt efter varandra, där 113 låg.
- **068 Musen och moroten:** slutar 286,3 s, efter "Hej då, musen!" och före "Hej då! Vi ses snart!" och stängningen, eftersom den inte längre ligger sist.
- **Gissa ljudet:** fem klipp ur `../gissa-ljudet-v2/` och `../gissa-ljudet-hemma/` (tandborsten), med filmernas musik lågt under. Inga ljudkrediter hittades för dem i de mixarnas filer.

## Klart

- Källorna i `kallor/`: `075-oppnad` (+ `-effekter.wav`), `ljud-hona`, `ljud-tag`, `ljud-bi`, `ljud-mus`, `ljud-tandborste`. Skriptet är `bygg-utkast-9.sh`. `031-kort` och `113-fryst` används inte längre.

## Kvar

1. Sannas svar på utkast 11.
2. Före uppladdning: `youtube.md` gäller den gamla versionen. Kapitel ur `kapitel.txt`, längden ("50 min", även på miniatyren), sångerna och Gissa ljudet ska uppdateras.

Inget av det här är committat.
