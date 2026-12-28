#!/bin/bash
# 094: filmen (med sången) + prenumerera-kortet (dag), med 105:s skript.
#   bash verktyg/rendera-plats.sh bash avsnitt/094-frukten-dansar/film/satt-ihop.sh   → film/avsnitt-094.mp4
R=$(cd "$(dirname "$0")/../../.." && pwd); H=$R/avsnitt/094-frukten-dansar
exec bash "$R/avsnitt/105-blunda-blunda/film/satt-ihop.sh" "$H/scener/frukten/frukten.mp4" "$R/produktion/youtube/prenumerera/prenumerera" "$H/film/avsnitt-094.mp4"
