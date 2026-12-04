#!/bin/bash
# Grovklipp av 014 Gröna sången v2 (2026-11-26): introt (intro/v2/ = produktion/youtube/sang-intro i grönt, 7,3 s), kodscenerna i scener-v2/ efter varandra, sången (sang.m4a,
# oklippt) från avsnittstid 9,0 och varje scens effekter (<scen>-effekter.wav) där scenen börjar. Filmtid = avsnittstid.
# Kör efter `node scener-v2/render.mjs <scen> [--snabb]` (eller verktyg/render-delat.mjs) för alla scener:
#   bash film/satt-ihop-v2.sh → film/avsnitt-014-v2-grovklipp.mp4
set -e
cd "$(dirname "$0")/.."
SCENER=(kritan-ritar vagen bondgarden discot slutet)
T=film/.tmp-v2; rm -rf $T; mkdir -p $T
# introt och prenumerera-kortet (pc-omfång) görs om till tv-omfång som de molnrenderade scenerna, annars blir scenerna bleka i fogen (27/11, J13)
ffmpeg -loglevel error -y -i intro/v2/intro.mp4 -an -vf "scale=out_range=tv,format=yuv420p" -color_range tv -c:v libx264 -preset veryfast -crf 14 $T/intro.mp4
ffmpeg -loglevel error -y -i ../../produktion/youtube/prenumerera/prenumerera.mp4 -an -vf "scale=out_range=tv,format=yuv420p" -color_range tv -c:v libx264 -preset veryfast -crf 14 $T/prenumerera.mp4
# QA 4/12: kritövergångar (skillen kritovergang, verktyg/kritovergang/skarv.sh) vid två skarvar: vagen → bondgården (a klotter, gult f6c21c) och discot → slutet
# (b snurra, brunt 9a6535), färgen hör till nästa del. Bild 0–26 läggs över de sista 0,9 s av scenen före, bild 27–62 över de första 1,2 s av nästa, per scen innan
# de sätts ihop. Hålet i papperet (kritan-ritar → vagen) och ärtskidorna (bondgården → discot) ligger redan i scenerna, så där läggs inget. Sången rörs inte.
KV=../../verktyg/kritovergang/bilder; E=../../assets/ljud/effekter
fore() { case $1 in vagen) echo a-f6c21c;; discot) echo b-9a6535;; esac; }; efter() { case $1 in bondgarden) echo a-f6c21c;; slutet) echo b-9a6535;; esac; }   # bash 3: inga arrayer med nyckel
V="scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p"; X="-r 30 -an -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -color_range tv"
vlangd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
for o in a-f6c21c b-9a6535; do [ -f $KV/$o.mov ] || node ../../verktyg/kritovergang/render.mjs $o; done
for s in "${SCENER[@]}"; do
  f=scener-v2/$s/$s.mp4; N=$(awk "BEGIN{printf \"%.0f\", $(vlangd $f)*30}")
  if [ -n "$(fore $s)" ]; then ffmpeg -loglevel error -y -i $f -i $KV/$(fore $s).mov -filter_complex "[0:v]${V}[a];[1:v]trim=end_frame=27,setpts=PTS+$(awk "BEGIN{print $(vlangd $f)-0.9}")/TB[o];[a][o]overlay=eof_action=pass[v]" -map "[v]" -frames:v $N $X $T/$s.mp4
  elif [ -n "$(efter $s)" ]; then ffmpeg -loglevel error -y -i $f -i $KV/$(efter $s).mov -filter_complex "[0:v]${V}[a];[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[o];[a][o]overlay=eof_action=pass[v]" -map "[v]" -frames:v $N $X $T/$s.mp4; fi
done
# övergångens ljud (fyra kritdrag och ett swoosh, −10 dB), läggs 0,9 s före skarven
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,aformat=sample_rates=48000:channel_layouts=stereo" -c:a pcm_s16le $T/kv.wav
{ echo "file 'intro.mp4'"; for s in "${SCENER[@]}"; do if [ -f $T/$s.mp4 ]; then echo "file '$s.mp4'"; else echo "file '../../scener-v2/$s/$s.mp4'"; fi; done; echo "file 'prenumerera.mp4'"; } > $T/lista.txt   # sist prenumerera-kortet, som 054
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/lista.txt -an -vf "scale=1920:1080,fps=30" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -color_range tv $T/bild.mp4
# effekterna: varje scens wav där scenen börjar (summan av längderna före)
in=(-i intro/v2/jingel-kort.m4a -i intro/v2/intro-effekter.wav); fx="[2:a]atrim=0:7.3,afade=t=out:st=6.95:d=0.35[e1];"; fl="[e1][3:a]"; n=2
start=$(ffprobe -v error -show_entries format=duration -of csv=p=0 intro/v2/intro.mp4); sd=$(python3 -c "print(round($start*1000))")
for s in "${SCENER[@]}"; do
  w=scener-v2/$s/$s-effekter.wav
  pre=""; sdur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 scener-v2/$s/$s.mp4)
  if [ -n "$(fore $s)" ]; then pre="atrim=0:$sdur,afade=t=out:st=$(python3 -c "print($sdur-0.5)"):d=0.5,"; fi   # som skarv.sh: scenens egna ljud tonas ut före skarven och in efter den
  if [ -n "$(efter $s)" ]; then pre="afade=t=in:d=0.1,"; n=$((n+1)); in+=(-i $T/kv.wav); d=$(python3 -c "print(max(0, round(($start-0.9)*1000)))"); fx="$fx[$((n+1)):a]adelay=$d|$d[e$n];"; fl="$fl[e$n]"; fi
  if [ -f $w ]; then n=$((n+1)); in+=(-i $w); d=$(python3 -c "print(round($start*1000))"); fx="$fx[$((n+1)):a]${pre}adelay=$d|$d[e$n];"; fl="$fl[e$n]"; fi
  start=$(python3 -c "print($start + $(ffprobe -v error -show_entries format=duration -of csv=p=0 scener-v2/$s/$s.mp4))")
done
n=$((n+1)); in+=(-i ../../produktion/youtube/prenumerera/prenumerera-effekter.wav); d=$(python3 -c "print(round($start*1000))"); fx="$fx[$((n+1)):a]adelay=$d|$d[e$n];"; fl="$fl[e$n]"
# sången där introt slutar (det gemensamma sångintrot, 7,3 s med jingel-kort.m4a; scenerna räknar avsnittstid med 9,0, filmen är 1,7 s kortare), hela tagningen; mastras till ca −14 LUFS, toppen under −1,5 dBFS
ffmpeg -loglevel error -y -i $T/bild.mp4 -i sang.m4a "${in[@]}" -filter_complex \
  "${fx}[1:a]volume=0.9,adelay=$sd|$sd[s];[s]${fl}amix=inputs=$((1 + n)):normalize=0:duration=longest,loudnorm=I=-14:TP=-2.5:LRA=11,aresample=48000,apad[a]" \
  -map 0:v -map "[a]" -shortest -c:v copy -c:a aac -b:a 192k film/avsnitt-014-v2-grovklipp.mp4
rm -rf $T
ffprobe -v error -show_entries format=duration -of csv=p=0 film/avsnitt-014-v2-grovklipp.mp4
