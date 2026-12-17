#!/bin/bash
# Renderar Gissa ljudet-Shortsen (sv och en) i mixläget med ljudet först, två åt gången genom verktyg/rendera-plats.sh,
# sedan undertexterna. Kör från repots rot: bash produktion/youtube/mix/gissa-ljudet-liggande/rendera-alla.sh
cd "$(dirname "$0")/../../../.."
G=produktion/youtube/shorts/gissa
LISTA="bondgarden/ko bondgarden/gris bondgarden/far bondgarden/hast bondgarden/hona bondgarden/anka bondgarden/katt bondgarden/hund
skogen/groda skogen/mus skogen/bi skogen/uggla bondgarden/traktor fordon/bil fordon/buss fordon/tag fordon/bat fordon/flygplan fordon/cykel"
jobb() { s=$1; sp=$2; ext=(); [ $s = fordon/cykel ] && ext+=(--sist); [ $sp = en ] && ext+=(--en)
  bash verktyg/rendera-plats.sh node avsnitt/004-bussen-badar/scener/render.mjs $G/$s --liggande --mix --ljudforst "${ext[@]}" 2>&1 | tail -1; }
export -f jobb; export G
for s in $LISTA; do for sp in sv en; do echo "$s $sp"; done; done | xargs -P 2 -n 2 bash -c 'jobb "$0" "$1"'
TEMA=bondgarden,skogen,fordon node $G/srt.mjs --mix --ljudforst | tail -3
