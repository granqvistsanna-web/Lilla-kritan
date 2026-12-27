#!/bin/bash
# 108 QA 26/12: nallen över de ändrade rutorna. bash verktyg/rendera-plats.sh bash …/qa-bitar/nallen.sh   → nalle-flow/film/qa108/<del>-<från>-<till>.mp4 (till ingår inte)
# DELAR="kon grisen" tar bara de delarna. Bitarna står i bitar.txt: del från till. Hoppar över en bit som finns med rätt antal rutor.
H=$(cd "$(dirname "$0")" && pwd); cd "$H/../../../../produktion/kritans-resa/nalle-flow"; Q=film/qa108
n() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null | tr -d ,; }
while read -r d a b _; do case $d in ''|'#'*) continue;; esac; case " ${DELAR:-$d} " in *" $d "*) ;; *) continue;; esac; ut=$Q/$d-$a-$b.mp4; [ "$(n $ut)" = $((b-a)) ] && { echo "$d $a-$b finns"; continue; }
  T=$(mktemp -d); B=$(( (b-a)>240 ? 4 : 1 )); for ((i=0;i<B;i++)); do python3 lagg-pa-gard.py $d $T/$i.mp4 $((a+(b-a)*i/B)) $((a+(b-a)*(i+1)/B)) </dev/null >/dev/null & echo "file '$T/$i.mp4'" >>$T/l.txt; done; wait
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/l.txt -c copy $ut; rm -r $T; [ "$(n $ut)" = $((b-a)) ] && echo "$d $a-$b klar $(date +%T)" || echo "FEL $d $a-$b: $(n $ut) rutor"
done < "$H/bitar.txt"
