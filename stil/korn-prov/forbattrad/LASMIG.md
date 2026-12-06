# Korn på saker: granskning och ett sista försök (2026-12-06)

**Varför kornet inte fungerade:** nästan allt i filmerna är redan målat med krita (kaninen, bilen, stolen, tandläkaren). Brus ovanpå blir en andra, jämn och digital textur över den målade: den suddar kritdragen, smutsar ljusa ytor och ser ut som videokomprimering. Dessutom stod kornet still medan sakerna rörde sig under det.

**Vad som provades här** (texturen sitter på varje sak och följer med när den rör sig, `textur.js`):
1. **Kritdrag** – långa sneda vaxdrag, bara på de platta kodritade bokstäverna i 074. Liknar bilens målade kritstreck.
2. **Krittryck** – inget korn, stora mjuka fält ljusare/mörkare och svagt mörkare nederkant.
3. **Kritkant** – bara närmast kanten. Syns knappt.

**Slutsats:** på 049 (allt målat) är originalet bäst, se `4-tandlakaren.jpg`. På 074 är kritdrag på bokstäverna det enda som tillför något (klippen är bortstädade; rendera om med kommandot nedan vid behov).

Kör: `bash verktyg/rendera-plats.sh node stil/korn-prov/forbattrad/prov.mjs bild|film bilen|tand <variant|original> <ut> <t> [till]`
