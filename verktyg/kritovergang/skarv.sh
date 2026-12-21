#!/bin/bash
# Fogar ihop två klipp med en kritövergång, med ljud. Klippet byts när bilden är helt täckt; klippen kortas inte.
# verktyg/kritovergang/skarv.sh <före.mp4> <efter.mp4> <typ-färg[-h]> <ut.mp4>     t.ex.  … a-f28d3c ut.mp4
# Typen får -h (spegelvänd) och/eller -u (utan gnistor i öppningen), t.ex. b-f28d3c-u.
# Övergången täcker de sista 0,9 s av det första klippet och de första 1,2 s av det andra.
set -e
[ $# -eq 4 ] || { sed -n 2,4p "$0"; exit 1; }
H="$(cd "$(dirname "$0")" && pwd)"; E=$H/../../assets/ljud/effekter; O=$H/bilder/$3.mov
[ -f "$O" ] || node "$H/render.mjs" "$3" >&2
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }   # bildens längd styr
L=$(langd "$1"); M=$(langd "$2"); S=$(awk "BEGIN{print $L-0.9}"); MS=$(awk "BEGIN{printf \"%d\", $S*1000}")
F=aformat=sample_rates=48000:channel_layouts=stereo
tyst() { ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$1" | grep -q . && echo "$1" || { ffmpeg -loglevel error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t 1 "$T/tyst.wav"; echo "$T/tyst.wav"; }; }
A1=$(tyst "$1"); A2=$(tyst "$2")
# ljudet: fyra kritdrag medan bilden färgläggs, ett swoosh när den öppnas
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$F" -c:a pcm_s16le $T/s.wav
# bild och ljud var för sig, och övergången ur en .mov: med PNG-följd tappade ffmpeg 9 upp till sex bildrutor i overlay (2026-11-30)
V="scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p"; N1=$(awk "BEGIN{printf \"%.0f\", $L*30}"); N2=$(awk "BEGIN{printf \"%.0f\", $M*30}"); X="-r 30 -an -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p"
ffmpeg -loglevel error -y -i "$1" -i "$O" -filter_complex "[0:v]${V}[a];[1:v]trim=end_frame=27,setpts=PTS+$S/TB[o];[a][o]overlay=eof_action=pass[v]" -map "[v]" -frames:v $N1 $X $T/1.mp4
ffmpeg -loglevel error -y -i "$2" -i "$O" -filter_complex "[0:v]${V}[a];[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[o];[a][o]overlay=eof_action=pass[v]" -map "[v]" -frames:v $N2 $X $T/2.mp4
printf "file '1.mp4'\nfile '2.mp4'\n" > $T/l.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/l.txt -c copy $T/v.mp4
ffmpeg -loglevel error -y -i "$A1" -i "$A2" -i $T/s.wav -filter_complex \
 "[0:a]$F,apad,atrim=0:$L,afade=t=out:st=$(awk "BEGIN{print $L-0.5}"):d=0.5[x];[1:a]$F,apad,atrim=0:$M,afade=t=in:d=0.1[y];[x][y]concat=n=2:v=0:a=1[z];[2:a]adelay=$MS:all=1[s];[z][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=false[l]" \
 -map "[l]" -c:a pcm_s16le $T/a.wav
ffmpeg -loglevel error -y -i $T/v.mp4 -i $T/a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$4"
langd "$4"
