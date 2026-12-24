#!/bin/bash
# dela.sh (kopia av spår B:s skript 24/12) <NNN> <l>: dela tagningen, -3 dBFS per replik
set -uo pipefail; cd /Users/sannagranqvist/Documents/Lilla-kritan; . "$(dirname $0)/namn.sh"
n=$1; l=$2; m=$(namn $n)-$l; F=produktion/ljud-original/roster/$m/$(prefix $l)-tagning-1.mp3; U=assets/ljud/roster/$m; M=$(ls avsnitt/$n-*/$l/rost.txt)
[ -s $F ] || { echo "$F saknas"; exit 1; }
[ -z "$(find $U -name '*.m4a' 2>/dev/null)" ] || { echo "$U finns redan"; exit 1; }
SPRAK=$l python3 "$(dirname $0)/dela-snabb.py" $F $M $U
for f in $U/*.m4a; do D=$(ffmpeg -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p')
 ffmpeg -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done
echo "$n $l repliker: $(grep -c . $M) filer: $(ls $U/*.m4a | wc -l)"
