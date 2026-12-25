# Dalen som plats i ett avsnitt

`dal.js` har två lägen. I `dal.html` gör den stillbilder (`LAGEN` finns). I ett avsnitt läggs den in före avsnittets `film.js` och ger `window.DALEN`. Avsnittet har kvar sina egna kameror, dinor, saker och tider. Exemplet att titta på är `../dinorna-gungar/`, som står vid klippans kant (43,5 m) och har dalen som standard (`&utandal` stänger av den).

## Så kopplas den in

`index.html` (dalen är ett eget block, så inga namn krockar med avsnittets):

```js
const DAL = new URLSearchParams(location.search).has('dal');
Promise.all(['../dinon-sitter-fast/bas.html', 'film.js', 'rost-langd.json', ...(DAL ? ['../platser/dal.js'] : [])].map(…)).then(([html, kod, rost, dal = '']) => {
  … .replace('/*FILM*/', () => `${dal}\nconst ROST_L = ${rost};\n${kod}`) …
```

`film.js`:

```js
if (window.DALEN) { DALEN.flytta(107, Z0); DALEN.bandZ = 36; }   // meter 107 i dalen hamnar på avsnittets Z0
for (const … of window.DALEN ? [] : [ /* avsnittets egna bakgrundskort och lösa tuvor */ ]) …
// i seek, när kameran är färdigställd och precis före r.render:
window.DALEN?.stall(t);
```

Adressen: `index.html?rost&dal`. För stillbilder: `FRAGA='&dal' node strip.mjs …`.

## Gränssnittet

| Namn | Gör |
|---|---|
| `flytta(meter, z = 0)` | flyttar hela dalen, så att `meter` hamnar på z = `z` i avsnittet |
| `stall(t)` | varje bildruta: vind, vatten och löv, och himlen, horisonten och solens sken efter kameran. Läser `kam`, vilket läge, vilken höjd och lutning den än har |
| `vind(k)` | hur mycket vassen, träden, ormbunkarna och tuvorna rör sig. 1 = från början (syns knappt). Avsnitt 4 har 2,2 sedan 25/12 (Sanna: *"subtle rustle of bg elements such as wave in wind"*). Skriv `DALEN.vind(2.2);` efter `flytta`. Över ca 3 blir det för mycket |
| `vaja(material, z, höjd)` | ger ett avsnitts egna tuvor (`THREE.Sprite`) samma vind |
| `former` | landformerna: `skog-vagg-2`, `skog-vagg`, `palm`, `fraken-vagg`, `klippa-2`, `klippa`, `slanter-0`, `slanter`, `slanter-2`, `stenar`, `stenar-2`, `fjarr-skog`. `userData.b` är bredden i meter |
| `vatten` | `back` och `damm` |
| `tuvor`, `blommor`, `vaxter`, `fransar`, `skuggor`, `solflackar`, `fotspar`, `lov` | listor med allt annat som ligger i dalen |
| `flyttaForm(namn, dz)` | flyttar en landform i sidled med gräset, växterna och skuggan vid foten. Ger tillbaka listan med det som flyttades. Gäller bara den namngivna delen: `slanter` tar inte med sig `slanter-0` |
| `farga(ton)` | multiplicerar allt i dalen med en `THREE.Color`, alltid räknat från originalet. Himlen, ängen (`mark`) och solens sken (`POL`) är basens och färgas av avsnittet |
| `band`, `bandZ` | horisontens träd och kullar, och deras läge i sidled i dalens meter (48 från början) |
| `grupp` | hela dalen som en `THREE.Group` |

Sakernas `position.z` är alltid dalens meter: för att hitta det som står nära platsen, jämför med samma meter som i `flytta`. Göm med `visible = false`.

## Bra att veta

- **Lilla dinons storlek:** dalens 0,84 och de egna skuggfläckarna gäller bara stillbilderna. I ett avsnitt rör dalen inte dinorna, deras skuggor eller avsnittets saker. Den gömmer bara basens egna grässtrån (sprites).
- **Horisonten** ligger alltid i kamerans höjd. Bandet står still 60 m bort. Tittar kameran mer än 45° längs dalen vänds bandet mot kameran.
- **Träd bakom huvuden:** titta på halvbilderna och ändra `bandZ`. Högre värde flyttar träden åt höger i bild.
- **Ritordning:** allt i dalen som ligger bakom dinorna ritas först, före avsnittets saker (ordningstal −1 till −0,38). Tuvorna och blommorna framför dinorna har 12 och uppåt. Ett eget bakgrundskort ska vara genomskinligt med ordningstal 0 till 9, så hamnar det framför dalen och bakom dinorna.
- **Solens varma sken** ritas nu före avsnittets ogenomskinliga saker och lägger sig inte över dem. De blir lite mörkare och mättare än i dag (stocken i avsnitt 4).
- **Tuvor närmare kameran än 1,8 m** släcks av `stall` med `layers`, liksom lövens pauser. `visible` är alltså avsnittets.
- **Kort sedda från sidan:** landformerna är platta och vända mot x. I en kamera längs dalen blir de smala toppar. Avsnitt 4 gömmer dem som bara syns så.
- **Grottans mynning** ligger vid `klippa` z + 0,055 till 0,255 av bredden. `klippa` är en enda bild, så `farga` tar även grottans insida. Ska den vara varm i kvällsljus behövs ett eget kort ovanpå.
- **Dammen:** göm `vatten.damm` och lägg avsnittets egen. `vatten.back` är bäcken. Fräkenväggens spegling hör till dammens yta och följer med om väggen flyttas.

## Kontrollerat 24/12

- `dal.html`, sju bilder ur `dal-vinklar.json`, med gammal och ny kod: fem är exakt lika och nr 24 skiljer 1 steg av 255. Nr 16 skilde i 124 bildpunkter i den körningen, men var exakt lika när den togs ensam (två av tre gånger med den nya koden, tre av tre med den gamla). Renderingen varierar lite av sig själv.
- `stall`, `flytta`, `flyttaForm`, `bandZ` och att gömma saker: alla 61 kameror i avsnitt 4, först på Stenbacken (107) och sedan vid klippans kant (43,5).
- `flytta` till dammen (32) och `farga` med en violett ton: åtta små bilder med avsnitt 4:s kameror. Inget avsnitt har använt dem på riktigt än, och kvällsljusen i avsnitt 6 är inte provade.
- Rörelsen (vind, vatten, löv) är inte sedd i film i ett avsnitt.
