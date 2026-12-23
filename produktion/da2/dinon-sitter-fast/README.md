# Dinoland 2: Dinon sitter fast

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)). Manuset ligger i [manus.md](manus.md).

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: gropen, stockarna, tidslinjen, rörelserna, kamerorna, kritan och ljuden |
| `bas.html` | frusen kopia av avsnitt 1:s scen (2026-12-23). Dinorna, ansiktena, ängen och ljuset. Ändras inte |
| `index.html` | laddar `bas.html` med `film.js`. Bilder och modeller läses från `../stenar-till-frukten/`, som aldrig ändras |
| `rost.txt`, `rost-langd.json` | Malins repliker och deras längder. Hela tidslinjen räknas ur längderna, så efter inspelningen räcker det att byta siffrorna |
| `rendera-snabb.sh` | förhandsvisningen med effekter |
| `rorelsekoll.mjs` | avsnitt 1:s glidkoll och huvudkoll för den här filmen |
| `prov.html`, `grop-prov.js`, `grop-form.html`, `grop-form.js` | stillbildsproven av gropen |

## Rattar

- `&form=fot` (standard, jättedinons fotspår, Sannas val 23/12), `&form=org` (ojämn grävd grop) eller `&form=rund`. Stockarna, hoppen och kamerorna räknas från gropens kanter.
- Gropens storlek: `1.3` i `P` och `FOT` (fotspåret), `A_` och `B` (de andra formerna), överst i `film.js`. Större sedan 23/12 (Sanna: *"make the grop more large"*): fotspåret ca 5,8 × 3,1 m, i stillbildsprovet 4,5 × 2,4. Djupet är kvar på 1 m, så att rosa dinons huvud syns.
- `SPAR`: de tre andra fotspåren på rad mot kullarna.
- `&jatte=0` tar bort dunket och jättedinon. Då finns bara översikten över spåren kvar, utan replik (de två ersättningsreplikerna i manuset är inte med i `rost.txt`). `&jattehojd=24` är hennes höjd i meter, 110 m bort.
- `&rost` lägger på Malin ur `rost/<replik>.m4a`. `&text` visar replikerna som text, bara för granskning utan röst.

## Kommandon

```bash
bash produktion/da2/dinon-sitter-fast/rendera-snabb.sh
```

**Efter Sannas 13 punkter 23/12** (allt i `film.js`): låg kamera på hoppen, hela fallet syns, jord att skaka av sig, rosa dinon hakar fast framtassarna i kanten och har oroliga bryn, lilla dinon är 16 % mindre (`LS`) och går, grön frukt hämtas utanför bild, stockar med bark och årsringar som kritan ritar i samma form (`stockLinjer`), den bakre dinons ansikte döljs av den främre kroppen (`bara`), jättedinon är täckande och har ansikte.

**Efter genomgången 24/12** (allt i `film.js`, längd 3:53):
- **Rättat:** nosarna möts i *"Nos mot nos igen"* (`NOS_G`), trollsländan sitter på nosen, hela fotspåret syns i översikten (`OVER`), lilla dinon är i bild när rosa dinon kommer upp och när hon puttar, båda ögonen syns i närbilderna (`vand` 40–44), och väntan innan lilla dinon kommer och innan frukten är kortare.
- **Nytt:** jordklumpen som pustas bort (`FNYS`), studsen i marken vid varje dunk (`STUDS`), kritan som ritar runt fotspåret (`RUNT`, `runtKrita`), grästuvorna som svajar (`TUVOR`), titten åt fel håll i tittut, och trollsländan på lilla dinons huvud i hejdået (`LKRONA`).
- I översikten står dinorna en bit från kanten, så att kritan aldrig går över ett ansikte.
- **Andra granskningen 24/12:** rosa dinon landar synligt på rumpan (klipp ner i gropen i fallet), dinorna står på samma sida om varandra före och efter klippen i jättescenen, de får en bild med ansiktena när dunket hörs, räddningen filmas snett uppifrån så att stockarna syns, hon rycker till när stockarna dunsar, lilla dinons fötter krafsar mot jättestocken (`krats`), hon tittar oroligt efter lilla dinon som hämtar frukten, gropen syns i sista skämtet, och prassel och fniss hörs ur gropen i tittut.
- De svagt inspelade replikerna (a05, a06, a15, b01, b08, c01, c04b) lyfts i mixen, sist i `film.js`. Tagningarna är orörda.
- `strip.mjs` gör täta bildremsor direkt ur scenen, utan rendering: `node strip.mjs namn "a:b:steg" [kolumner] [bredd]`, till `st/` i mappen där den körs.
