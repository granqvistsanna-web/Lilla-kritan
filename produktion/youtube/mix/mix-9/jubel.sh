#!/bin/bash
# Mix 9: jublet i slutet av de två pusslen hörs hela vägen ut. Pusselfilmerna slutar mitt i jublet (Sanna 2026-12-27 om resa-mixen:
# "yaaay is a bit clipped"), så resten läggs över nästa dels början, som i resa-mix/spel.sh. Bara ljudet görs om, bilden kopieras.
# Körs sist av bygg.sh:  bash jubel.sh mix-9-utkast-13.mp4      Läser skarvar.txt från bygget.
set -e -o pipefail; cd "$(dirname "$0")"; UT=$1; [ -s "$UT" ] || { echo "saknas: $UT" >&2; exit 1; }
R=../../../..; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
niva() { ffmpeg -nostdin -nostats -ss $2 -t 20 -i "$1" -vn -af volumedetect -f null - 2>&1 | grep mean_volume | sed 's/.*mean_volume: //;s/ dB//'; }
# svans <nr> <pussel> <uttoning>: uttoningen är tom när nästa del är tyst i 1,4 s (Gissa ljudet: tåget).
# Gissa teckningen: katten börjar låta redan 0,4 s in, så där tonas jublet ut 0,3–0,9 s efter skarven.
svans() { local n=$1 p=$2 ton=$3 slut start lyft
  start=$(grep "^[0-9.]* Pussel" skarvar.txt | sed -n ${n}p | cut -d' ' -f1)
  slut=$(grep -A1 "^[0-9.]* Pussel" skarvar.txt | grep -v Pussel | grep -v '^--' | sed -n ${n}p | cut -d' ' -f1)
  [ -n "$start" ] && [ -n "$slut" ] || { echo "hittar inte pussel $n i skarvar.txt" >&2; exit 1; }
  python3 $R/produktion/youtube/pussel/pussel-prov.py $p --svans $T/$n.wav
  # samma lyft som pusslet fick i mixen (delens mål och mastringen): mätt 20–40 s in i pusslet, i källan och i mixen
  lyft=$(awk "BEGIN{print $(niva "$UT" $(awk "BEGIN{print $start+20}"))-($(niva kallor/$p.mp4 20))}")
  echo "pussel $n ($p): slutar $slut s, lyft $lyft dB" >&2
  F="$F[$n:a]volume=${lyft}dB${ton:+,$ton},adelay=$(awk "BEGIN{printf \"%.0f\", ($slut-0.2)*1000}"):all=1[s$n];"; }
F=""
svans 1 pussel-mix-9 "afade=t=out:st=0.5:d=0.6,atrim=end=1.1"
svans 2 pussel-mix-9b ""
ffmpeg -nostdin -loglevel error -y -i "$UT" -i $T/1.wav -i $T/2.wav -filter_complex \
  "$F[0:a][s1][s2]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.73:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $T/ut.mp4
[ "$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 $T/ut.mp4)" = "$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$UT")" ] || { echo "fel antal bildrutor" >&2; exit 1; }
mv $T/ut.mp4 "$UT"; echo "jublet inlagt i $UT"
