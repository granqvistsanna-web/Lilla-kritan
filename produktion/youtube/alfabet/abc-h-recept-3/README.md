# Kritans ABC H – Hunden får en hatt

Hunden behöver skugga. Kritan ritar en gris av misstag, sedan hatten. Humlan kommer och landar på hattens blomma. Därefter gömlek, vilken kloss ska bort, disco och hej då.

**Status 2026-11-30:** manus, hund och humlebild godkända. Den snabba förhandsvisningen är renderad och kontrollerad. 260,483 s, 960 × 540, 15 fps. Ingen slutrendering eller YouTube-publicering.

**Röst 2026-11-30:** Olivias H-toner och ljudningsrader är inlagda (`manus.md`). Ny lokal förhandsvisning: 262,1 s, 3932 rutor, −15,2 LUFS, topp −2,0 dBFS. Uppladdad till feedbacksidan som `ABC-h3`.

**Feedback 2026-11-30:** sju punkter rättade (se slutet av `manus.md`). Ny förhandsvisning 270,3 s, 4054 rutor, −16 LUFS, topp −2,0 dBFS.

## Filer

- `index.html`: den fristående filmscenen.
- `kod/bygg-h.py`: byggde första versionen ur G:s motor. Kör den inte igen: `index.html` ändras för hand sedan feedbacken 2026-11-30.
- `kod/granska.mjs`: kontrollerar sidfel, saknade filer, repliker och nyckelbilder.
- `granskning/scen/`: bilder och maskinella rapporter.
- `malin-klipp.json`: 62 berättarrepliker med fil och längd.
- `ljudning-klipp.json`: de tre ljudningsraderna (Olivia).
- `platshallare/`: gamla tysta toner, används inte längre.

## Kontroller

Browserkontroll: inga saknade filer eller sidfel. Alla 62 Malin-repliker är schemalagda och talreplikerna överlappar inte. `krock.mjs` ger inga krockar. Hattens raka passform, flygvägen och humlans landning är granskade i stillbilder. Hundens originalrigg och hattens originalbild är oförändrade.

Kör från repots rot:

```sh
node produktion/youtube/alfabet/abc-h-recept-3/kod/granska.mjs
node produktion/youtube/alfabet/krock.mjs produktion/youtube/alfabet/abc-h-recept-3
node avsnitt/020-grisen-badar/scener/render.mjs produktion/youtube/alfabet/abc-h-recept-3 --snabb
```

Renderingen skriver `abc-h-recept-3.mp4`. Spara en befintlig film före omrendering. Färdig MP4 kontrollerad med ffprobe: 3907 bildrutor och AAC-ljud. Ljudnivå −14,05 LUFS, högsta true peak −2,39 dBTP. Förhandsvisningen ligger på feedbacksidan som `ABC-h3`.
