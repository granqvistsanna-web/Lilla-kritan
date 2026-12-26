#!/bin/bash
# antal rutor per bit mot förväntat (bitar.txt)
cd "$(dirname "$0")"
while read n a b; do w=$(python3 -c "print(round($b*30)-round($a*30))"); r=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $n.mp4 2>/dev/null </dev/null | tr -d ,); echo "$n ${r:-saknas} av $w $([ "$r" = "$w" ] && echo OK || echo FEL)"; done < bitar.txt
