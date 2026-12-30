#!/bin/bash
# Bygger om länkarna i stopp/media-b eller stopp/media-c, bildmapparna till programmen kresa-stopp-b/-c och kresa-fika-b/-c.
#   bash produktion/kritans-resa/media-b.sh [b|c|d]     (b = 130–132, c = 119, 134–137 och 141, d = 138; utan argument b)
# Mappen = länkar till allt i stopp/media utom naturresornas dockor (som stadsresorna aldrig ritar)
#          + de städernas egna bilder, som ligger som riktiga filer i mappen (media-b: washington*, brasilia*, kapstaden*).
# Kör efter att något lagts till i eller tagits bort ur stopp/media. bygg-resor.sh kör den före varje bygge.
set -euo pipefail
v=${1:-b}; [[ $v = b || $v = c || $v = d ]] || { echo "b, c eller d" >&2; exit 1; }
cd "$(dirname "$0")/stopp"; M=media-$v; mkdir -p $M
UTAN='^(elefant|alg|isbjorn|zebra|ekorre|apa|noshorning|hare|lejon|rav|flodhast|giraff|groda|papegoja|struts|uggla|sengangare|krokodil|sal|val|igelkott)(liten)?[-.]'
find $M -type l -delete
n=0; for f in media/*; do b=$(basename "$f"); [[ $b =~ $UTAN ]] && continue
  [ -e "$M/$b" ] && { echo "FEL: $b finns både i media och som egen fil i $M" >&2; exit 1; }
  ln -s "../media/$b" "$M/$b"; n=$((n + 1)); done
echo "$M: $n länkar, $(find $M -type f | wc -l | tr -d ' ') egna filer"
