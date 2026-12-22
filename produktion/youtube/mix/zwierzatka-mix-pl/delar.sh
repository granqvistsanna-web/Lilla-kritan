# Bajki o zwierzątkach (polska bilderboksmixen till Mała Kredka), 2026-12-22. Bygg: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/zwierzatka-mix-pl/satt-ihop.sh
# typ | film eller scen (utan .mp4) | övergång in i delen | bilden slutar (s efter start) | ljudet slutar | uttoning | kapitel | delens början (s)
# De åtta polska 2D-bilderböckerna ur de färdiga filmerna (de har inget polskt bokintro). Zebran två gånger, långt isär och aldrig efter varandra; hon lägger sig sist, med kritirisen och Subskrybuj-kortet.
# De andra klipps strax före sin egen kritiris. 020 börjar 1,0 s in (rester av det rosa svepet). Bara berättelser: Zgadnij finns på polska bara för vinter. Byts en film: mät om.
saga() { local s=${4:-0} l; l=$(awk "BEGIN{print $3-$s}"); echo "saga|$(ls $A/$1-*/film/avsnitt-$1-pl.mp4)|$2|$l|$l|0.4|$5|$4"; }
DELAR=(
  "$(saga 024 '' 167.8 '' 'Baranek się ubiera')"
  "$(saga 021 b-3b8fe0 210.0 '' 'Piesek się bawi')"
  "$(saga 027 b-f28d3c 253.9 '' 'Zebra sprząta zabawki')"
  "$(saga 020 b-33cbbc 255.3 1.0 'Świnka się kąpie')"
  "$(saga 028 b-4fae4a 236.7 '' 'Lamparcik buduje w piasku')"
  "$(saga 049 b-9a5a32-h 297.0 '' 'Króliczek u dentysty')"
  "$(saga 058 b-f28d3c 328.4 '' 'Panda bawi się na dworze')"
  "saga|$(ls $A/026-*/film/avsnitt-026-pl.mp4)|b-3b8fe0||||Zebra idzie spać|"
)
