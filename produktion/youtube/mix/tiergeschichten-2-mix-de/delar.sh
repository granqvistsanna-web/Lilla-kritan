# Kleine Tiergeschichten 2 (tyska mixen till Kleine Kreide), 2026-12-22. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/tiergeschichten-2-mix-de/satt-ihop.sh
# typ | film eller scen (utan .mp4) | övergång in i delen | bilden slutar (s efter start) | ljudet slutar | uttoning | kapitel | delens början (s)
# De sex tyska vardagsberättelserna ur omgång 8 (kanal-de/plan.md) ur de färdiga filmerna, med fem nya Rate mal! emellan (inga ur de två förra mixarna).
# Lammet först med sitt Kleine Tiergeschichten!-intro, räven sist (godnatt) med kritirisen och Abonnieren-kortet.
# De andra hoppar bokintrot (5,2 s, tyst och tom sida; 020 6,2 s, när det rosa svepet är ute; inte 5,0: filmerna byter färgtagg vid 5,200 s och då försvinner övergångens öppning), som i första Tiergeschichten-mixen, och klipps strax före sin egen kritiris. Byts en film: mät om.
saga() { local s=${4:-0} l; l=$(awk "BEGIN{print $3-$s}"); echo "saga|$(ls $A/$1-*/film/avsnitt-$1-de.mp4)|$2|$l|$l|0.4|$5|$4"; }
DELAR=(
  "$(saga 024 '' 178.6 '' 'Das Lamm zieht sich an')"
  "gissa|$G/lekplatsen/boll/boll-liggande-mix-de.mp4|a-e5302a||||Rate mal: Ball"
  "$(saga 021 b-3b8fe0 222.4 5.2 'Der Hund spielt')"
  "gissa|$G/bondgarden/gris/gris-liggande-mix-de.mp4|a-f3a1bb-h||||Rate mal: Schwein"
  "$(saga 020 b-33cbbc 260.6 6.2 'Das Schwein badet')"
  "gissa|$G/fordon/buss/buss-liggande-mix-de.mp4|a-f7c225||||Rate mal: Bus"
  "$(saga 049 b-4fae4a 312.5 5.2 'Der Hase geht zur Zahnärztin')"
  "gissa|$G/fordon/tag/tag-liggande-mix-de.mp4|a-e5302a||||Rate mal: Zug"
  "$(saga 060 b-f28d3c 271.8 5.2 'Der Hase geht aufs Töpfchen')"
  "gissa|$G/skogen/igelkott/igelkott-liggande-mix-de.mp4|a-a8784e-h||||Rate mal: Igel"
  "saga|$(ls $A/056-*/film/avsnitt-056-de.mp4)|b-3b8fe0||||Gute Nacht, kleiner Fuchs|5.0"
)
