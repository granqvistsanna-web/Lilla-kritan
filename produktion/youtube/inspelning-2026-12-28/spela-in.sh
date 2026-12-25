#!/bin/bash
set -uo pipefail; cd /Users/sannagranqvist/Documents/Lilla-kritan; . "$(dirname $0)/namn.sh"
for x in $ALLA; do n=${x%:*}; l=${x#*:}; m=$(namn $n)-$l; T=produktion/ljud-original/roster/$m; mkdir -p $T; F=$T/$(prefix $l)-tagning-1.mp3
 [ -s $F ] && { echo "$F finns"; continue; }
 python3 verktyg/eleven-tagning.py avsnitt/$n-*/$l/rost.txt $F --sprak $l --rost $(rost $l) || echo "FEL $x"
 ffprobe -v error -show_entries format=duration -of csv=p=0 $F
done
