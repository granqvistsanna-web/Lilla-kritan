#!/bin/bash
# Prov på mixens kritövergångar: tre skarvar, en variant på varje (a klotter, b snurra, c regnbåge) (Djuren hittar på! → Gissa → Kritans bok → pussel). → svep-prov.mp4
set -e
cd "$(dirname "$0")"; R=../../../..; A=$R/avsnitt; E=$R/assets/ljud/effekter; T=.tmp; rm -rf $T; mkdir -p $T
Z=$A/052-zebran-klar-pa-sig/scener/sovrummet/sovrummet; B=$A/065-varen-i-boken/scener/boken/boken
K=$R/produktion/youtube/shorts/gissa/bondgarden/katt/katt-liggande-mix.mp4; P=$R/produktion/youtube/pussel/pussel-mix-6.mp4
F=aformat=sample_rates=48000:channel_layouts=stereo
# del: n bild ljud start längd dB svep-in svep-ut
del() { local n=$1 L=$5 ex=() fk="[0:v]scale=1920:1080:out_range=tv,fps=30,format=yuv420p[b]" s=b k=1 af
  [ -n "$7" ] && { ex+=(-i $R/verktyg/kritovergang/bilder/$7.mov); fk="$fk;[$k:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[$s][u]overlay=eof_action=pass[c$k]"; s=c$k; k=$((k+1)); }
  [ -n "$8" ] && { ex+=(-i $R/verktyg/kritovergang/bilder/$8.mov); fk="$fk;[$k:v]trim=end_frame=27,setpts=PTS+$(awk "BEGIN{print $L-0.9}")/TB[t];[$s][t]overlay=eof_action=pass[c$k]"; s=c$k; }
  [ -n "$9" ] && { fk="$fk;[$s]$9[sl]"; s=sl; }
  ffmpeg -loglevel error -y -ss $4 -t $L -i $2 "${ex[@]}" -filter_complex "$fk" -map "[$s]" -frames:v $(awk "BEGIN{printf \"%.0f\", $L*30}") -r 30 -an -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p $T/$n.mp4
  ffmpeg -loglevel error -y -ss $4 -t $L -i $3 -vn -af "$F,volume=$6dB,apad,atrim=0:$L,afade=t=in:d=0.1,afade=t=out:st=$(awk "BEGIN{print $L-0.5}"):d=0.5" -c:a pcm_s16le $T/$n.wav; }
del 1 $Z.mp4 $Z-effekter.wav 220.6 4.3 3.8 "" a-f28d3c
del 2 $K $K 0 3.2 7.3 a-f28d3c "" "fade=t=out:st=2.9:d=0.3:color=white"
del 3 $K $K 18.7 3.5 7.3 "" b-4fae4a "fade=t=in:d=0.3:color=white"
del 4 $B.mp4 $B-effekter.wav 0 5.5 4 b-4fae4a "" "fade=t=out:st=5.2:d=0.3:color=white"
del 5 $B.mp4 $B-effekter.wav 271 3.9 4 "" c-000000 "fade=t=in:d=0.3:color=white"
del 6 $P $P 0 3.6 4 c-000000 ""
# bokens intromusik (musik.sh) under öppningen
ffmpeg -loglevel error -y -i $T/4.wav -i $R/assets/ljud/musik/kritans-bok.m4a -filter_complex "[1:a]$F,volume=-9.5dB,atrim=0:5.5,afade=t=out:st=5:d=0.5[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]" -map "[a]" -c:a pcm_s16le $T/4m.wav && mv $T/4m.wav $T/4.wav
for i in 1 2 3 4 5 6; do echo "file '$i.mp4'" >> $T/b.txt; echo "file '$i.wav'" >> $T/l.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/b.txt -c copy $T/b.mp4; ffmpeg -loglevel error -y -f concat -safe 0 -i $T/l.txt -c copy $T/l.wav
# ljudet: fyra kritdrag medan det färgläggs, svepet ut med swoosh; börjar 0,9 s före skarven
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$F" -c:a pcm_s16le $T/s.wav
ffmpeg -loglevel error -y -i $T/l.wav -i $T/s.wav -filter_complex "[1]asplit=3[a][b][c];[a]adelay=3400:all=1[a1];[b]adelay=10100:all=1[b1];[c]adelay=19500:all=1[c1];[0][a1][b1][c1]amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.84:level=false[x]" -map "[x]" -c:a pcm_s16le $T/x.wav
ffmpeg -loglevel error -y -i $T/b.mp4 -i $T/x.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart svep-prov.mp4
rm -rf $T; ffprobe -v error -show_entries format=duration -of csv=p=0 svep-prov.mp4
