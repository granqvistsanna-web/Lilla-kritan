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

## Putsen 25/12: platsen, gropens ljus och jätten (väntar på Sannas ja)

Sanna 25/12, efter stillbilderna `stills/puts/fore-efter.jpg`: *"Build into the film"*. Allt ligger i blocket *putsen 25/12* i `film.js`, före `window.seek`.

- **Platsen är Jättarnas stig** i den långa dalen (`../platser/dal.js`, laddas av `index.html`). Dalens meter 74,5 ligger 4 m till höger om gropens mitt (`&dalz=`), så att den mörka slänten med palmerna står bakom gropen och sandstigen öppnar sig mot himlen bakom lilla dinon, där kritan ritar. `&utandal` ger den bara ängen.
- **De tre andra spårgroparna göms** i dalen (de skulle hamna inne i slänterna), liksom dalens platta spår på ängen. Stigens målade spår visar vägen. **Därför tänds inte de andra spåren längre i översikten**, bara linjen runt gropen ritas.
- **Skugga i gropen** (`&grop=0` stänger av): 28 genomskinliga skikt i gropens form, tätast under kanten mot solen, och en varm ljusfläck på botten. Rosa dinons egen kropp skuggas inte.
- **Jätten** (`&jatten=0` ger den gamla): 1,6 gånger större, ritas före horisontbandet så att hon går bakom kullarna, blekare av diset, benen klippta vid 3 m (`&jklipp=`), och hon går tvärs över stigens öppning från höger, 7 m/s, med huvudet fritt från palmerna (Sanna 25/12: "Make her walk across"; `&jz=`, `&jy=`, `&jf=`).
- **Rättat på köpet:** den gula linjen runt fotspåret syntes aldrig sedan reaktionsslaget 24/12 (villkoret i `runtPa` jämförde med fel scenstart).
- **Jättens ansikte** ritas i 3D-bilden i hennes eget lager (en helbildsyta med `renderOrder` −0,9705 som skriver djup där ansiktet är), så att palmblad och kullar framför henne täcker ögat också. Provat med `&jz=9&jy=-10.5`.
- **Förhandsvisningen med intro och kort:** `bash intro-och-kort.sh dinon-sitter-fast-snabb-bild.mp4 ut.mp4` lägger Flygturen över de första 8 s och Dinolands prenumerera-kort sist (samma väg som `../hel.py --intro`, som bara tar 1080p). `dinon-sitter-fast-snabb-bild.mp4` är filmen utan intro och kort (3468 bildrutor): nästa fixbit läggs in där, sedan körs skriptet igen.
- **`rorelsekoll.mjs` körd 25/12:** flaggar rosa dinons spring och fall (0:03–0:45) och lilla dinon vid 2:31 och 2:39, plus huvudryck över 10° vid 0:03, 0:40, 0:44, 1:26, 1:28 och 3:08,8. Alla tittade på bild för bild 25/12 (30 bilder/s i 1080p), inget fel: inbromsning med damm (0:09), fallet över kanten och landningen (0:16–0:17), krafs mot gropväggen (0:38, 0:40, 0:44), lilla dinon som knuffar jättestocken och fötterna slirar (2:31, 2:39); 0:03–0:04 ligger under Flygturen, och vid 0:21, 1:28 och 3:08,8 är figuren inte i bild (flyttas mellan scener).
- Stillbilder ur filmen: `node puts-stills.mjs "<fråga>" namn t,t,t` → `stills/puts/`. Förra förhandsvisningen: `dinon-sitter-fast-snabb-forra.mp4`.

## Sannas not 25/12 sent: halsen i början, och en genomgång

Sanna: *"polish animation in beginning the neck looks a bit too cranked back"*, och sedan leta efter mer att putsa. Allt i `film.js`. Tider, röst och ljud är orörda. Filmen före: `dinon-sitter-fast-snabb-fore-hals.mp4`.

- **Halsen i jakten (0:03–0:15):** huvudet låg 30–45° bakåt från vilan (mätt som linjen ögon → nos). Nu 19–28°: nicken är halverad (språnget −14 → −6, hoppen −20 → −8, helbilden −16 → −8, kanten −14 → −7), blicken mot trollsländan väger 0,4–0,45 i stället för 0,55–0,6, och trollsländan flyger 0,4 m längre fram och 0,12–0,15 m lägre, så att rosa dinon tittar framåt-uppåt i stället för rakt upp. Trollsländan låg förut mot bildens överkant i hoppen (0:09) och vid kanten (0:15); nu sitter den lägre i bild.
- **Samma hals i sista jakten (3:34–3:38)** och lite mindre bakåtlutat huvud i *"Tack, kritan!"* (2:57).
- **Hej då (3:44–3:51):** båda blundade med glada bågar i hela hejdået, 5 s, direkt efter 3 s blundande med trollsländan på nosen. Nu tittar de på oss med öppna ögon, rosa dinon öppnar munnen på sitt *hej*, var och en blundar glatt och nickar på sitt eget namn (Malins paus ligger 1,2–1,54 s in i `c06`), lilla dinon gapar till när trollsländan landar på huvudet, och båda blundar först när kritringen sluts. Med trollsländan på nosen fnissar rosa dinon i 1,5 s och tittar sedan på den igen.
- **Munnen följer lätena** (`MUNLJ`, sist i `film.js`): 17 av dinornas läten hördes med stängd mun (glad, hej, pip, pust, fniss). Nu öppnas munnen lite varje gång, 0,3–0,5. Där scenen redan öppnar munnen mer gäller scenens. *Undrar* och *ledsen* låter med stängd mun som förut.
- **Kollat utan fel:** `rorelsekoll.mjs` (samma ställen som 25/12, inget nytt), fallet och klätterförsöken bild för bild. `render.mjs --kontroll` går inte att köra här: sidan har ingen `window.QA3D` (den finns bara i boken).

## Sannas noter 25/12 kväll: räkningen och klippet

- **1:49 "ta bort counting animatio here":** siffran och den gula kanten är borta på alla tre stockarna (1:45, 2:09,5 och 2:26,8), och koden för dem är borttagen ur `film.js`. Sanna pekade på den första; de två andra togs bort samma kväll, eftersom räkningen annars började på 2 och hon har tagit bort samma sak i Dinoland 3 och 5. Stockarna ritas, faller och dunsar som förut, och Malins *"En stock!"*, *"Stock nummer två!"* och *"Stock nummer tre"* är orörda.
- **2:06 "abrupt cur please polish":** klippet låg vid 2:03,6, mellan två nästan lika helbilder (3,0 och 3,5 m breda, samma vinkel), och lilla dinon stod 0,9 m längre bort i den andra. Nu är det en enda tagning: hoppet upp på stock 1 filmas med samma kamera som när stock 2 ritas (`RITKAM`), lilla dinon står på samma plats, och huvuden, svansar och blickar glider över på 0,5 s (`en`). Ögonen öppnas när kritan kommer in.
- **2:20,4, samma sorts klipp** (hoppet upp på stock 2 → stock 3 ritas) är rättat på samma sätt.
- Tider, röst och ljud är orörda. Bara de ändrade bitarna renderades om och lades in i `dinon-sitter-fast-snabb-bild.mp4`. Filmen före båda omgångarna: `dinon-sitter-fast-snabb-fore-tagning.mp4`.

## Sannas noter 25/12: röda druvor och höjd mun

- **1:29 "make fruit like red grapes":** frukten är Dinoland 1:s röda druvor utan omfärgning, även i kastet, munnen och saften. I närbilden 1:34 finns ingen saft längre: röda droppar i det rosa ansiktet såg ut som skrapsår.
- Filmen före bytet: `dinon-sitter-fast-snabb-fore-druvor.mp4`.
- **1:35 "raise mouth":** hela munnen sitter högre när rosa dinon syns framifrån, i alla bilder (`LYFT` i `index.html`, 0,28 av munnens bredd, `&lyft=0` ger den gamla). Från sidan och när hon är ledsen är den som förut.

## Kommandon

```bash
bash produktion/da2/dinon-sitter-fast/rendera-snabb.sh
```

**Efter Sannas 13 punkter 23/12** (allt i `film.js`): låg kamera på hoppen, hela fallet syns, jord att skaka av sig, rosa dinon hakar fast framtassarna i kanten och har oroliga bryn, lilla dinon är 16 % mindre (`LS`) och går, frukten hämtas utanför bild (röda druvor sedan 25/12), stockar med bark och årsringar som kritan ritar i samma form (`stockLinjer`), den bakre dinons ansikte döljs av den främre kroppen (`bara`), jättedinon är täckande och har ansikte.

**Efter genomgången 24/12** (allt i `film.js`, längd 3:53):
- **Rättat:** nosarna möts i *"Nos mot nos igen"* (`NOS_G`), trollsländan sitter på nosen, hela fotspåret syns i översikten (`OVER`), lilla dinon är i bild när rosa dinon kommer upp och när hon puttar, båda ögonen syns i närbilderna (`vand` 40–44), och väntan innan lilla dinon kommer och innan frukten är kortare.
- **Nytt:** jordklumpen som pustas bort (`FNYS`), studsen i marken vid varje dunk (`STUDS`), kritan som ritar runt fotspåret (`RUNT`, `runtKrita`), grästuvorna som svajar (`TUVOR`), titten åt fel håll i tittut, och trollsländan på lilla dinons huvud i hejdået (`LKRONA`).
- I översikten står dinorna en bit från kanten, så att kritan aldrig går över ett ansikte.
- **Andra granskningen 24/12:** rosa dinon landar synligt på rumpan (klipp ner i gropen i fallet), dinorna står på samma sida om varandra före och efter klippen i jättescenen, de får en bild med ansiktena när dunket hörs, räddningen filmas snett uppifrån så att stockarna syns, hon rycker till när stockarna dunsar, lilla dinons fötter krafsar mot jättestocken (`krats`), hon tittar oroligt efter lilla dinon som hämtar frukten, gropen syns i sista skämtet, och prassel och fniss hörs ur gropen i tittut.
- **Tredje granskningen 24/12** (Sannas noter *"polish mouth position"* 1:36 och *"polish big dino face"* 3:28, plus tre fel ur genomgången):
  - **Munnen rakt framifrån** (1:35–1:39): den öppna munnen satt i leendets botten, på hakans kant, och saften kom mitt i ansiktet. Nu öppnas munnen mitt på läpplinjen och saften kommer ur den ritade munnen (`window.MUN_PX`). Rättningen ligger i `index.html` (tre byten i `bas.html`:s `ansikte()` när sidan laddas), eftersom `bas.html` inte ändras. Från sidan är munnen som förut.
  - **Jättedinons ansikte** (`jattensAnsikte`): ritas i huvudets egen riktning (halsbenet → huvudbenet), så det sitter kvar när huvudet lutar. Efter Sannas *"giant face can be small, no mouth"* samma dag är det bara ett litet öga och en svag kind, ingen mun och ingen näsborre. Hon blinkar, och efter lilla dinons pip blir ögat en glad båge.
  - **Tittut:** bara den uppåtböjda svansspetsen sticker upp ur gropen (`svUpp` 0,5). Förut syntes ryggen och svansen som två platta gula fält bakom kanten.
  - **Sista skämtet:** lilla dinon står 0,7 m längre bort (`LSID`), fri från rosa dinons svans i närbilden.
- **Berättelsen 24/12** (Sanna: *"Build all three"*, inga nya repliker och inga nya ljud):
  - **Ett tidigt dunk** (0:10,7, `TIDIG`): när gropen syns första gången hörs ett enda svagt dunk långt borta, och blommorna och småstenarna vid kanten darrar (`skakar`, 0,7 av slutets styrka). Ingen replik, rosa dinon tittar bara uppåt. Då har *"Hör! Det dunkar i marken"* hörts förut.
  - **Reaktionsslag efter jätten** (3:29, 1,3 s): mellan jättebilden och översikten gapar rosa dinon, lilla dinon vänder sig mot oss med stora ögon och skuttar till, och så tittar båda ner mot gropen. Malins *"En jättedino! Och gropen är ett jättefotspår!"* delas i sin egen paus (1,52 s in i tagningen, `fran` i ljudlistan, nytt i `produktion/three-rum/render.mjs`): tagningen är orörd, pausen blir 1,3 s längre.
  - **Kortare** (2,2 s): ropet på hjälp 0,9 s (0:48–0:56), med en närbild när hon har vänt sig mot pipet och en blick åt andra hållet medan Malin pratar; lilla dinons hopp ner i gropen och tittut 1,3 s (2:59–3:11). Med reaktionsslaget är filmen 3:51,2 (förut 3:52,1), och kritan kommer 0,9 s tidigare.
  - `window.DBG` sist i `film.js`: mätning från node med filmens egna namn (`node strip.mjs --js "uttryck"`).
- De svagt inspelade replikerna (a05, a06, a15, b01, b08, c01, c04b) lyfts i mixen, sist i `film.js`. Tagningarna är orörda.
- `strip.mjs` gör täta bildremsor direkt ur scenen, utan rendering: `node strip.mjs namn "a:b:steg" [kolumner] [bredd]`, till `st/` i mappen där den körs.

## Sannas punkt 27/12, 1:04 (`dinon-sitter-fast-snabb-j6.mp4`)

*"turn to look at camera"*. När Malin säger *"Rosa dinon sitter fast. Kan du hjälpa till, lilla dinon?"* vänder båda ansiktet mot tittaren (`MOT` i scen 10). Lilla dinon nickar mot kameran i närbilden och tittar sedan ner på rosa dinon igen. Tider, röst och ljud är orörda.

## Inget vajar i bakgrunden (27/12)

Sanna: *"Stäng av vajandet i träd, gräs och växter i Dinoland 2, 3 och 5 också, som i 4:an"*. `DALEN.vind(0)` i `film.js`, och avsnittets egna växter rör sig inte längre av sig själva. Det som händer i berättelsen är kvar: gräset och blommorna skakar till när det dunkar i marken. Tider, röst och ljud är orörda. Film: `dinon-sitter-fast-snabb-j6.mp4`.
