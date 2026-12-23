#!/bin/bash
# Sätter ihop avsnitt 100 (efter renderingen, render-delat.mjs eller molnrender.sh): scenen i boken med dess effekter (Malins repliker,
# rörelsens ljud och mattan i scener/boken/boken-effekter.wav), kritövergången på rad 24 (skillen kritovergang, a klotter i pärmens röda
# färg: bilden helt täckt när scenen nollställs i NOLL = rad 24 + 0,4 s, som boken.js) och sist prenumerera-kortet. Ingen logotyp före (titeln i himlen är introt, ingen bok sedan 2026-12-17).
# Bokens musik E i introt och slutet (musik.sh). Mixen som 093: effekterna +6 dB, −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-100.mp4.
set -e
cd "$(dirname "$0")/.."
X=""; [ "$1" = --en ] && X=-en && export EN=1   # --en: engelska (boken-en, prenumerera-en) → film/avsnitt-100-en.mp4 (2026-12-23)
if [ -n "$X" ]; then UT=film/avsnitt-100$X.mp4; else UT=${1:-film/avsnitt-100.mp4}; fi
R=../..; PREN=$R/produktion/youtube/prenumerera; KV=$R/verktyg/kritovergang; E=$R/assets/ljud/effekter; OV=a-e8483b
[ -f $KV/bilder/$OV.mov ] || node $KV/render.mjs $OV
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp$X; mkdir -p $T
NOLL=$(node -e "import('./scener/boken/rader.mjs').then(m=>{let t=0;for(const r of m.RADER){if(r.id==='24'){console.log((t+0.4).toFixed(3));break}t+=r.d}})")
O0=$(awk "BEGIN{printf \"%.3f\", $NOLL-0.9}"); OMS=$(awk "BEGIN{printf \"%d\", $O0*1000}")
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i scener/boken/boken$X.mp4 -i $KV/bilder/$OV.mov -filter_complex \
  "[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p[a];[1:v]setpts=PTS+$O0/TB[o];[a][o]overlay=eof_action=pass,format=yuv420p[v]" -map "[v]" -color_range tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
F=aformat=sample_rates=48000:channel_layouts=stereo
# kritövergångens ljud (skarv.sh): fyra kritdrag och ett swoosh, −10 dB, från övergångens början
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$F" -c:a pcm_s16le $T/svep.wav
ffmpeg -loglevel error -y -i scener/boken/boken$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -i $T/svep.wav -filter_complex \
  "[0:a]$F,volume=6dB[e];[1:a]$F,volume=6dB,adelay=$PS|$PS[p];[2:a]$F,volume=6dB,adelay=$OMS|$OMS[s];[e][p][s]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/utan-musik.wav
bash $R/produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
