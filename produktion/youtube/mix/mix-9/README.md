# Mix 9, Mix på bondgården: utkast 9 (2026-12-25)

**Läge (25/12 kl. 11):** byggd som `mix-9-utkast-9.mp4`, 54:03, med 113 version 3 (förhandsvisning 960×540, inte godkänd än). Ligger under Att granska som `MIX-9-utkast-9`. Längd, ljudnivå (−14,5 LUFS), svart, fryst och tyst är rena, nio skarvar och slutet är sedda i bilder. Ingen har lyssnat igenom den. 031 kort slutar vid 70,0 s i mixen (`delar.sh`), annars var det 2,7 s svart före prenumerera-kortet. `mix-9.mp4` är den gamla versionen, uppladdad på https://youtu.be/j0ZfNuyFULk och schemalagd 5 jan 2027 (`youtube.md`). Den är orörd. YouTube kan inte byta fil i en video, så utkast 9 kräver en ny uppladdning.

## Bygga om

Från repots rot, i bakgrunden (ca 7 min):

```bash
bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg.sh
```

## Vad Sanna bad om (25/12)

*"mix bondgården move toothbrush song to last and make it short version and add new song from suno"*, *"give me shorter version"*, *"also use new intro for the mix"*, *"and if there are some gissa ljudet to add too"*. På frågan vilken Suno-sång valde Sanna "Borsta tänderna!" (113). Sanna har inte sett något av utkastet.

## Innehåll (ordningen i `delar.sh`, ca 53 min)

Intro, 075, Gissa grisen, 065, Gissa blomman, **113 Borsta tänderna!**, **ljudet: hönan**, pussel 1, Gissa katten, 082, Gissa ankan, 076, Gissa hunden, 081, Gissa hästen, 067, Gissa fåret, pussel 2, **ljudet: tåget**, 083, Gissa fågeln, 077, **ljudet: biet**, 015, **ljudet: musen**, 084, Gissa kon, 068, **ljudet: tandborsten**, **031 kort**, prenumerera.

- **Introt:** sångintro v2, grön, "Bondgården" (`intro/intro-v2.mp4`). 075 öppnas ur samma gröna svep.
- **113 Borsta tänderna!:** hela sången (165,8 s), på 031:s gamla plats, sista bilden fryst före irisen. **Bilden är förhandsvisningen av 113 (960×540), som Sanna inte har godkänt.** När 113 är slutrenderad: `F113=<filmen> bash bygg-utkast-9.sh b113` i den här mappen (sökvägen absolut), sedan `bygg.sh`.
- **031 kort:** 71,9 s i stället för 158,3. Öppningen, grisen, alla tre, "Där är de!", hej då och dansen, med filmens egen kritiris till svart. Kon och lammet har inga egna verser. Ljudet hoppar 86,4 s (36 takter) efter "Hurra!". Där spelas grisens leende baklänges i 32 rutor, tills alla tre kommer i bild.
- **068 Musen och moroten:** slutar 286,3 s, efter "Hej då, musen!" och före "Hej då! Vi ses snart!" och stängningen, eftersom den inte längre ligger sist.
- **Gissa ljudet:** fem klipp ur `../gissa-ljudet-v2/` och `../gissa-ljudet-hemma/` (tandborsten), med filmernas musik lågt under. Inga ljudkrediter hittades för dem i de mixarnas filer.

## Klart

- Källorna i `kallor/`: `031-kort`, `113-fryst`, `075-oppnad` (+ `-effekter.wav`), `ljud-hona`, `ljud-tag`, `ljud-bi`, `ljud-mus`, `ljud-tandborste`. Skriptet är `bygg-utkast-9.sh`.
- 031 kort är kontrollerad: orden med whisper, bilderna runt skarven och i slutet. De andra nya källorna är bara kontrollerade till längden.

## Kvar

1. Sannas svar på utkast 9.
2. När 113 är slutrenderad: byt källan (se 113 ovan) och bygg om.
3. Före uppladdning: `youtube.md` gäller den gamla versionen. Kapitel ur `kapitel.txt`, längden ("50 min", även på miniatyren), sångerna och Gissa ljudet ska uppdateras.

Inget av det här är committat.
