#!/bin/bash
# Hela förhandsvisningen av 107 i ett svep: bash ../../../verktyg/rendera-plats.sh bash bygg-107.sh [bara dessa delar: grodan … slut-djungeln]      utan delar: allt, med intro
# Bara nytt ljud: BARA_LJUD=1 bash bygg-107.sh
set -e -o pipefail; cd "$(dirname "$0")"; steg() { echo "== $1 $(date +%T)"; }; F=avsnitt/107-bussen-till-djungeln/film/avsnitt-107-forhandsvisning.mp4
if [ -z "$BARA_LJUD" ]; then
  if [ $# = 0 ]; then steg intro; (cd intro && PATH="$HOME/.cargo/bin:$PATH" PLATS=djungeln cargo run --release -q -- render -o ../film/intro-djungeln.mp4 >../plattor/dj-intro.log 2>&1); fi
  steg delar; bash rendera-djungel.sh "$@"
fi
steg ljud; AVSNITT=djungeln python3 ljud/bygg-gard.py ljud/djungel-mix.wav ../../../assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9 > ljud/djungel-lista.txt; head -1 ljud/djungel-lista.txt
steg film; bash satt-ihop-djungel.sh ${BARA_LJUD:+ljud}
steg qa; cd ../../..; bash verktyg/qa-film.sh $F 2>&1 | tail -60
steg klart
