# Kleine Tiergeschichten! (tyska mixen till Kleine Kreide), 2026-12-13. Bygg: bash produktion/youtube/mix/tiergeschichten-mix-de/satt-ihop.sh
# typ | film | övergång in i delen | bilden slutar (s efter start) | ljudet slutar | uttoning | kapitel | delens början i filmen (s)
# De sex tyska vardagsberättelserna (2D) ur de färdiga filmerna, med Rate mal! (Gissa, liggande mixläge, --de) emellan.
# Katten först med sitt Kleine Tiergeschichten!-intro, räven sist med kritirisen och Abonnieren-kortet, som i Little Animal Stories.
# De andra hoppar introt (5,0 s, boksidan är tom) och klipps strax före sin egen kritiris. Byts en film: mät om.
# Katten och björnen (båda tvättar tassarna) ligger långt ifrån varandra. Årstidsböckerna sparas till Die vier Jahreszeiten.
fil_de() { ls $A/$1-*/film/avsnitt-$1-de.mp4; }
saga() { local s=${4:-0} l; l=$(awk "BEGIN{print $3-$s}"); echo "saga|${6:-$(fil_de $1)}|$2|$l|$l|0.4|$5|$4"; }
DELAR=(
  "$(saga 057 '' 261.2 '' 'Die Katze wäscht sich die Pfoten')"
  "gissa|$G/bondgarden/traktor/traktor-liggande-mix-de.mp4|a-4fae4a||||Rate mal: Traktor"
  "$(saga 052 b-f28d3c 253.8 5.0 'Das Zebra zieht sich an')"
  "gissa|$G/bondgarden/hund/hund-liggande-mix-de.mp4|a-a8784e-h||||Rate mal: Hund"
  "$(saga 054 b-33cbbc 264.1 5.0 'Das Lamm badet')"
  "gissa|$G/fordon/brandbil/brandbil-liggande-mix-de.mp4|a-e5302a||||Rate mal: Feuerwehrauto"
  "$(saga 061 b-3b8fe0 248.2 5.0 'Der Waschbär buddelt im Sand' kallor/061-de.mp4)"
  "gissa|$G/bondgarden/anka/anka-liggande-mix-de.mp4|a-f7c225-h||||Rate mal: Ente"
  "$(saga 023 b-9a5a32-h 207.65 5.0 'Der Bär wäscht sich die Pfoten')"
  "gissa|$G/fordon/cykel/cykel-liggande-mix-de.mp4|a-8e44c9||||Rate mal: Fahrrad"
  "saga|$(fil_de 055)|b-f28d3c||||Der Fuchs putzt sich die Zähne|5.0"
)
