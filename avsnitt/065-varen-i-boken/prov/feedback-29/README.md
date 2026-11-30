# 065 – feedback 29 november 2026

Utgår från förhandsvisningen renderad 08:29 (4:45).

- **3:49:** mamman gör två lugna lutningar och ett litet vinglyft mot ungarna innan hon flyger efter mat. Fötterna står kvar på boets kant. Gesterna avslutas före den befintliga flygningen.
- **4:07:** efter matningen, vid 4:05,35, klipp till musen och blommorna. Malin säger ”Det är dags att säga hej då.” vid 4:05,95. Musen tittar från boet mot tittaren. Sedan följer vårdagens sammanfattning och avskeden. Repliken återanvänds från 066, replik 68; inga krediter används.

Bryggan är 3,8713 s. Scenen blir 281,7913 s och filmen med prenumerera-kortet cirka 4:49. Den tidigare filmen finns i `065-fore.mp4`. Produktionsfilmen i `film/` och dess undertexter behålls till slutrenderingen; nya undertexter ligger här.

Förhandsvisningen återanvänder bilden före 224 s och renderar om resten. Ljudet räknas om från hela tidsplanen och mastras med samma inställningar som `film/satt-ihop.sh`. Den tidigare scenens ljud återställs efter ljudbygget.

```sh
node avsnitt/065-varen-i-boken/scener/render.mjs avsnitt/065-varen-i-boken/scener/boken --snabb --fran 224 --ut avsnitt/065-varen-i-boken/prov/feedback-29/slutet-nytt-stumt.mp4
python3 avsnitt/065-varen-i-boken/prov/feedback-29/bygg-forhandsvisning.py
```

Kodkontrollen (`qa-kod.txt`) gav inga flaggor. Alla 56 röstfiler finns och alla repliker ryms i sina bildrader. Slutrendering, slutlig YouTube-text och miniatyr väntar på Sannas Godkänn.

## Kontroll av den färdiga förhandsvisningen

`065-forhandsvisning.mp4`: 288,60 s (4:48,6), 960 × 540, 15 fps, 4 328 bildrutor. −14,3 LUFS, topp −1,8 dBFS. Inga frysta partier över 3 s, inga tystnader över 3 s och inget blandat färgomfång. Svärtan hör till kritirisen och prenumerera-kortets slut. Kontaktark och täta bilder kring mamman, avslutet och skarven vid 224 s är granskade.

Automatiken markerar 187,16 s som möjligt tvärt röstslut vid ett bildklipp. Det är pausen i den befintliga, oavkortade repliken ”Titta upp i trädet. Vad finns där?” före klippet till trädet. Whisper återger hela repliken korrekt (`tradet-koll.txt`). Whisper återger även den nya bryggan komplett: ”Det är dags att säga hej då.” (`hejda-koll.txt`). Ingen automatisk markering i de ändrade delarna. Line boil i film mäts av standardverktyget först vid 30 fps; kodkontrollen gav inga flaggor.

Förhandsvisningen är upplagd på feedbacksidan, status **granska**. De två tidsatta rättningarna är markerade som fixade. KOLLA är uppdaterad till den nya förhandsvisningen 29/11; GÖRA efter Godkänn ligger kvar öppet. Mellanfiler från sammansättningen är städade; byggskriptet kan återskapa dem.
