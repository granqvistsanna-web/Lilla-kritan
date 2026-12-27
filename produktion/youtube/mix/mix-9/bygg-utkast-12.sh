#!/bin/bash
# Källorna till Mix 9, utkast 12 (QA 26/12, produktion/qa/bondgarden/mix-9.md). Inte körd än: väntar på de rättade 075, 076 och 077 och på Sannas renderpaus.
# Kör från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg-utkast-12.sh   (bara en del: … bygg-utkast-12.sh sang 081 165.85 166.9)
# Skriver bara nya namn: de gamla i kallor/ är länkar till originalen i iCloud.
set -e
cd "$(dirname "$0")"; R=../../../..; A=$R/avsnitt
V="-c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -color_range tv"
FF="ffmpeg -nostdin -loglevel error -y"
finns() { [ -s "$1" ] || { echo "saknas: $1" >&2; exit 1; }; }
# De färdiga sångerna i 1080p i stället för förhandsvisningarna: $1 avsnitt, $2 irisen börjar (sista rena rutan fryses), $3 längden som förut
sang() { local f u=hel; f=$(echo $A/$1-*/film/avsnitt-$1.mp4); [ "$FILM" != kant ] || { f=$(echo $FRAN/$1-*/film)/avsnitt-$1-kant.mp4; u=kant; }; finns "$f"   # utkast 14: 082 och 084 med ny kant → kallor/NNN-kant.mp4
  $FF -i "$f" -filter_complex "[0:v]fps=30,trim=end=$2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=-1,trim=end=$3[v];[0:a]atrim=end=$3[s]" -map "[v]" -map "[s]" $V -c:a aac -b:a 256k kallor/$1-$u.mp4; }
# De rättade böckerna: bilden ur film/avsnitt-NNN-qa.mp4, effekterna ur scenen. $2 = extra bildfilter
# Utkast 14 (bygg.sh): FILM=kant NAMN=kant FRAN=<arbetsträdet med avsnitt-NNN-kant.mp4>/avsnitt. Effekterna ur samma träd om de finns där, annars härifrån (ljudet är samma, bara djurens kant är ny).
FILM=${FILM:-qa}; NAMN=${NAMN:-ny}; FRAN=${FRAN:-$A}
bok() { local f e; f=$(echo $FRAN/$1-*/film)/avsnitt-$1-$FILM.mp4; e=$(echo $FRAN/$1-*/scener/boken)/boken-effekter.wav; [ -s "$e" ] || e=$(echo $A/$1-*/scener/boken)/boken-effekter.wav; finns "$f"; finns "$e"
  $FF -i "$f" ${3:+-i "$3" -i "$4"} -filter_complex "[0:v]fps=30[b];${2:-[b]null[v]}" -map "[v]" -an $V kallor/$1-$NAMN.mp4
  cp "$e" kallor/$1-$NAMN-effekter.wav; }
# 075 öppnas ur introts gröna svep. Introts sista ruta tonas bort på 5 rutor, annars byter det gröna kritmönster på en ruta
b075() { bok 075 "[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[2:v]trim=start_frame=260,setpts=PTS-STARTPTS,loop=5:1,setpts=N/30/TB,format=rgba,fade=t=out:st=0:d=0.17:alpha=1[i];[b][u]overlay=eof_action=pass[c];[c][i]overlay=eof_action=pass[v]" $R/verktyg/kritovergang/bilder/a-3f9b3c.mov intro/intro-v2.mp4
  $FF -i kallor/075-$NAMN-effekter.wav -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -filter_complex "[1:a]adelay=80:all=1,volume=-20dB[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]" -map "[a]" -ar 48000 -ac 2 kallor/075-$NAMN-m.wav
  mv kallor/075-$NAMN-m.wav kallor/075-$NAMN-effekter.wav; }
# 077: bilden fryst från 4:11,5 till klippet 4:12,4, annars åker kameran ut före svepet
b077() { bok 077 "[b]trim=end=251.5,tpad=stop_mode=clone:stop_duration=1[v]"; }
# 015 börjar med 17 rutor av ett gammalt grönt svep: första rena rutan i stället
b015() { $FF -i kallor/015.mp4 -vf "fps=30,trim=start_frame=17,setpts=PTS-STARTPTS,tpad=start=17:start_mode=clone" $V -c:a copy kallor/015-ren.mp4; }
if [ -n "$1" ]; then "$@"; exit; fi
for n in 075 076 077; do finns "$(echo $A/$n-*/film)/avsnitt-$n-qa.mp4"; done
sang 081 165.85 166.9; sang 082 130.38 130.9; sang 084 130.62 133.6
b015; b075; bok 076; b077
for f in kallor/{081-hel,082-hel,084-hel,015-ren,075-ny,076-ny,077-ny}.mp4; do echo "$f $(ffprobe -v error -select_streams v:0 -show_entries stream=width,nb_frames -of csv=p=0 $f)"; done
