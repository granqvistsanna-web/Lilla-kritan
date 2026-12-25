#!/bin/bash
# omtag-samma-langd.sh <ny.m4a> <nuvarande.m4a> <ut.m4a>: omtagen replik på −3 dBFS och utfylld med tystnad till exakt den nuvarande filens längd,
# så att filmens tider ligger kvar. Stannar om den nya är längre (ta om i stället). Skriver aldrig över indata. Spår A 25/12, för 046 de, 059 pl och 063 pl.
set -euo pipefail; [ $# = 3 ] && [ ! -e "$3" ] || { echo "ange ny, nuvarande och en utfil som inte finns"; exit 1; }
l() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
G=$(l "$2"); N=$(l "$1"); awk "BEGIN{exit !($N<=$G+0.02)}" || { echo "FÖR LÅNG: $N s, högst $G s. Ta tagning 2."; exit 1; }
v=$(ffmpeg -nostdin -hide_banner -i "$1" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p')
ffmpeg -nostdin -v error -i "$1" -af "volume=$(awk "BEGIN{print -3-($v)}")dB,apad" -t "$G" -c:a aac -b:a 128k -ar 44100 -ac 1 "$3"
echo "$3: $(l "$3") s (nuvarande $G s, den nya talade $N s)"
