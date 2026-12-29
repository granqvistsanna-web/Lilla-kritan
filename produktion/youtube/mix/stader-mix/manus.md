# Städmixen: manus till de tio nya spelen

**Status:** godkänt av Sanna 2026-12-29 (*"Ja, manuset är bra"*), även att kritan tänder ljuset i stället för en tändsticka. Alla 44 repliker är inspelade 29/12 (`rost/`, `assets/ljud/roster/stader-mix/` och `roster/pussel/`). Bilderna (`assets/rekvisita/stader-mix/`) godkända 29/12 (*"bygg"*). Spelen byggda samma dag: `pussel-stader-1` till `-5` (`pusseldata.py`) och teckningarna i `shorts/gissa/stader/`, väntar på Sannas ja.

Sannas önskemål 29/12: nya saker till pusslen, trafikljuset med *"röd är stanna grön är gå"*, *"tändstickor tänder ljus"*, *"en glödlampa som tänds och släcks"*, *"en högtalare som spelar musik"* och *"ett kök där man kan laga mat"*.

Malin, ElevenLabs v4. Öppningarna (*"Ett nytt pussel!"* med flera), *"Hmm … vad blir det?"* och jublet finns redan.

## Pusslen: fem helt nya saker

Frågan kommer efter bit 3 och det som avgör kommer sist. Snitten läggs efter bilderna, så ordningen på bitarna kan ändras då.

| Efter | Sak | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 | Svar |
|---|---|---|---|---|---|---|---|
| Stockholm | kikaren | *Något blått.* | *Ett rött band.* | *Något långt.* | *Ett runt glas.* | *Ett runt glas till!* | *En kikare!* |
| London | sparkcykeln | *Något rött.* | *En bräda.* | *Ett hjul.* | *Ett hjul till.* | *Ett styre!* | *En sparkcykel!* |
| Paris | kameran | *Något rött.* | *En vit rand.* | *En gul knapp.* | *Ett litet fönster.* | *Ett stort, runt glas!* | *En kamera!* |
| Kapstaden | solglasögonen | *Något gult.* | *Något rosa.* | *Något mörkt.* | *Mörkt och runt …* | *Ett mörkt glas till!* | *Ett par solglasögon!* |
| Washington | taxin | *Något gult.* | *Ett hjul.* | *Ett hjul till.* | *Svarta och vita rutor.* | *En skylt på taket!* | *En taxi!* |

## Teckningarna: fem saker där något händer

När svaret är sagt blir teckningen levande.

| Efter | Sak | Ritas i ordningen, frågan före | Svar | Det händer | Malin | Ljud |
|---|---|---|---|---|---|---|
| Stockholm | trafikljuset | stolpen, lådan, **frågan**, de två lamporna | *Ett trafikljus!* | Den röda lampan lyser i 2 s. Den släcks och den gröna tänds. | *Röd betyder stanna.* … *Grön betyder gå!* | `lampa-klick` vid varje byte |
| London | högtalaren | lådan, fötterna, den lilla ringen, **frågan**, den stora ringen | *En högtalare!* | Ringarna pumpar i takt och högtalaren gungar med. | *Högtalaren spelar musik!* | cirka 6 s av `disco-funkig`, godkänd för danserna i Kritans ABC. Mellanrummets musik tonas ner så länge |
| Paris | köket | skåpet, luckorna, kranen, **frågan**, grytan | *Ett kök!* | Grytan kokar, ånga stiger och locket hoppar. | *Maten kokar i grytan.* | `blubb`, `skrammel` lågt |
| Kapstaden | glödlampan | sockeln, **frågan**, den runda glaskupan, tråden | *En glödlampa!* | Lampan tänds med ett varmt sken, släcks och tänds igen. | *Tänd!* … *Släck!* … *Och tänd igen!* | `lampa-klick` |
| Washington | ljuset | fatet, det röda ljuset, **frågan**, veken | *Ett ljus!* | Kritan ritar en låga på veken. Den fladdrar mjukt, sedan släcks den med en rökslinga. | *Kritan tänder ljuset.* … *Nu blåser vi ut det.* | `flamt` lågt, `puff` |

- **Lamporna:** skenet tonas in och ut på minst 0,3 s, aldrig snabba blinkningar.
- **Tändstickan (förslag):** kritan tänder ljuset i stället för en tändsticka. Små barn härmar det de ser, och kritan gör samma jobb. Vill Sanna ändå ha stickan ritar vi den.

## Repliker att spela in

```
[curious] Något blått.
[curious] Ett rött band.
[curious] Något långt.
[curious] Ett runt glas.
[happy] Ett runt glas till!
[happy] En kikare!
[curious] Något rött.
[curious] En bräda.
[curious] Ett hjul.
[curious] Ett hjul till.
[happy] Ett styre!
[happy] En sparkcykel!
[curious] Något rött.
[curious] En vit rand.
[curious] En gul knapp.
[curious] Ett litet fönster.
[happy] Ett stort, runt glas!
[happy] En kamera!
[curious] Något gult.
[curious] Något rosa.
[curious] Något mörkt.
[curious] Mörkt och runt …
[happy] Ett mörkt glas till!
[happy] Ett par solglasögon!
[curious] Något gult.
[curious] Ett hjul.
[curious] Ett hjul till.
[curious] Svarta och vita rutor.
[happy] En skylt på taket!
[happy] En taxi!
[happy] Ett trafikljus!
[warm] Röd betyder stanna.
[happy] Grön betyder gå!
[happy] En högtalare!
[happy] Högtalaren spelar musik!
[happy] Ett kök!
[warm] Maten kokar i grytan.
[happy] En glödlampa!
[happy] Tänd!
[warm] Släck!
[happy] Och tänd igen!
[happy] Ett ljus!
[warm] Kritan tänder ljuset.
[warm] Nu blåser vi ut det.
```
