#!/bin/bash
# Skriver om index.html i varje scenmapp ur _sida/index.html (samma filter och skript överallt). Kör: bash scener/ny-sida.sh
cd "$(dirname "$0")"
for d in stranden refrang1 bubblor1 refrang2 bubblor2 sista-refrangen hejda revet-lang-prov; do
  [ -d $d ] || continue; extra=""
  sed -e "s/SCEN/$d/g" -e "s#EXTRA#$extra#" _sida/index.html > $d/index.html
done
