# Kattungarna (fyra ben, från sidan)

Tre små kattungar, orange, grå och svartvit, byggda ur samma målade delar som [katten](katt-fyra.md) men i kattungemått. De har kortare och rundare kropp, stort huvud, stora ögon och korta ben. Den orange och den grå är tigrerade. Den svartvita är svart med vit nosfläck, vit mage och vita tassar, och har en ljus ring runt ögonen så att de syns mot den svarta pälsen. Ben, ögon, kinder och mun görs i kod.

**I 076 Leoparden hälsar på djuren i boken:** kattens tre ungar. Sanna godkände dem 2026-12-08 i `grind2/djur-kod/katt.html`, vy 7.

**Riggarna:** en mapp per färg, eftersom `boken.js` läser `<djur>-fyra/<djur>-rigg.json`. Djurets namn i boken blir alltså `kattunge`, `kattunge-gra` och `kattunge-svartvit`, och alla tre har samma delform och vridpunkter.
- `assets/rekvisita/kattunge-fyra/` (orange): `kattunge-rigg.json`
- `assets/rekvisita/kattunge-gra-fyra/`: `kattunge-gra-rigg.json`
- `assets/rekvisita/kattunge-svartvit-fyra/`: `kattunge-svartvit-rigg.json`

Höjd i boken ca 0,11.
- Bygg med kattens skript, en gång per färg (`orange`, `gra`, `svartvit`):
  1. `python3 assets/rekvisita/katt-fyra/bygg-rigg.py assets/rekvisita/kattunge-gra-fyra kattunge-gra gra`
  2. `python3 verktyg/kodben.py assets/rekvisita/kattunge-gra-fyra kattunge-gra`
  3. `python3 assets/rekvisita/katt-fyra/prov.py assets/rekvisita/kattunge-gra-fyra kattunge-gra`
- Måtten är vy 7:s (kropp 160 × 118, huvud × 1,14, ögon × 1,18, ben 40–42 långa). De speglas till riggen som katten.
- Pälsen: den vita kanten räknas på den orange bilden. Sedan färgas bara insidan med samma färgmatris som i sidan (`fGra`, `fSvart`): grå är gråskala med lite blått. Svartvit använder den blå kanalen, där orange (B ≈ 103) blir svart och grädde (B ≈ 203) blir vitt, så nosfläcken och magen blir vita av sig själva. Hade `tunn_kant` körts efteråt skulle den ha gjort de vita fläckarna mörka.
- Benen: orange `#EAA667`, grå `#A1A5B0` och svart `#2D2823`, alla med ljusa tassar.
- Vridpunkter och ansikte: huvudet (299, 682), svansen (668, 637), ögon `[[391, 513, 37], [207, 513, 37]]`, mun `[299, 605, 65]`.

```prompt
Three small round kittens seen from the side, standing on short straight legs with their big round heads turned to face the viewer: an orange tabby, a grey tabby and a black kitten with a white muzzle, white belly and white paws. Short round bodies, big heads, big pointed ears with pink insides, small pink noses, striped tails curving up. Hand-drawn crayon illustration for small children, flat crayon fill with soft wax grain, thin crayon edge, thin white sticker border, plain white background, no shadow, no text.
```

Används i: 076 Leoparden hälsar på djuren i boken.
