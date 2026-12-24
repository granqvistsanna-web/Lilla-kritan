#!/bin/bash
# Hela förhandsvisningen av 108 i ett svep: bash ../../../verktyg/rendera-plats.sh bash bygg-108.sh
cd "$(dirname "$0")"; steg() { echo "== $1 $(date +%T)"; }
steg intro; (cd intro && PLATS=bondgarden cargo run --release -q -- render -o ../film/intro-bondgarden.mp4 >../plattor/gard-intro.log 2>&1) || echo "FEL intro"
steg plattor; bash gard/plattor.sh
steg nallen; bash rendera-nalle-gard.sh
steg ljud; python3 ljud/bygg-gard.py ljud/gard-mix.wav ../../../assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9 > ljud/gard-lista.txt || echo "FEL ljud"; head -1 ljud/gard-lista.txt
steg film; bash satt-ihop-gard.sh || echo "FEL film"
steg qa; cd ../../..; bash verktyg/qa-film.sh avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4 2>&1 | tail -60
steg klart
