#!/bin/bash
# Grovklipp av avsnitt 011 Gula sången: introt (9,0 s) med jingeln och sedan kodscenerna efter varandra (tiderna ur
# storyboard-v5/storyboard.md via scener/film.js), sången (sang-v5.m4a, oklippt) från avsnittstid 23,4 s,
# och scenernas effekter och röster (<scen>-effekter.wav) på sina platser.
# Kör efter `node scener/render.mjs <scen> [--snabb]` för alla scener: film/satt-ihop.sh → film/avsnitt-011-grovklipp.mp4
set -e
cd "$(dirname "$0")/.."
# Engelska (The Yellow Song): `film/satt-ihop.sh en` efter `node scener/render.mjs <scen> --en` (eller molnrender.sh … --en) för varje scen
# och `node scener/render.mjs ../intro --en` → film/avsnitt-011-en.mp4, med en/sang.m4a tajmad via en/rader.txt (scener/film.js ?en).
X=; SANG=sang-v5.m4a; JINGEL=intro/jingel.m4a; UT=film/avsnitt-011-grovklipp.mp4
[ "$1" = en ] && { X=-en; SANG=en/sang.m4a; JINGEL=../../format/jingel-en.m4a; UT=film/avsnitt-011-en.mp4; }
SCENER=(kritan-ritar vers1 vers2 svansen discot slutet)
T=film/.tmp; rm -rf $T; mkdir -p $T
{ echo "file '../../intro/intro$X.mp4'"; for s in "${SCENER[@]}"; do echo "file '../../scener/$s/$s$X.mp4'"; done; } > $T/lista.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/lista.txt -an -vf "scale=1920:1080,fps=30" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p $T/bild.mp4
# effekterna: varje scens wav läggs där scenen börjar (summan av längderna före); +17 dB utom ritscenen (rösterna), QA 2026-11-11 och QA2 (+9)
in=(-i $JINGEL -i intro/intro$X-effekter.wav); fx="[2:a]atrim=0:9,afade=t=out:st=8.6:d=0.4[e1];"; fl="[e1][3:a]"; n=2
start=$(ffprobe -v error -show_entries format=duration -of csv=p=0 intro/intro$X.mp4)
for s in "${SCENER[@]}"; do
  w=scener/$s/$s$X-effekter.wav
  if [ -f $w ]; then n=$((n+1)); in+=(-i $w); d=$(python3 -c "print(round($start*1000))"); g=$([ $s = kritan-ritar ] && echo 0 || echo 17); fx="$fx[$((n+1)):a]volume=${g}dB,adelay=$d|$d[e$n];"; fl="$fl[e$n]"; fi
  start=$(python3 -c "print($start + $(ffprobe -v error -show_entries format=duration -of csv=p=0 scener/$s/$s$X.mp4))")
done
# sången börjar 23,4 s in (rad 02a); tagningen klipps inte.
# skogsljud under ritandet: från kritsvepet ut ur introt (0:07.6) tills sången har börjat, tonas in och ut
SKOG=../../assets/ljud/effekter/skogsljud/skogsljud-1.m4a
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $SANG "${in[@]}" -i $SKOG -filter_complex \
  "${fx}[1:a]volume=0.9,adelay=23400|23400[s];[$((n + 2)):a]atrim=0:18.2,afade=t=in:d=1.2,afade=t=out:st=15.8:d=2.4,volume=0.4,adelay=7600|7600[skog];[s][skog]${fl}amix=inputs=$((2 + n)):normalize=0:duration=longest,volume=2.4dB,alimiter=limit=0.78:level=false,apad[a]" \
  -map 0:v -map "[a]" -shortest -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
# prenumerera-kortet sist (regeln 2026-11-25): filmen slutar i svart, kortet öppnar sig ur svart
PREN=../../produktion/youtube/prenumerera/prenumerera$X.mp4
ffmpeg -loglevel error -y -i $UT -i $PREN -filter_complex "[0:v]setsar=1[v0];[1:v]setsar=1[v1];[v0][0:a][v1][1:a]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k ${UT%.mp4}-kort.mp4
mv ${UT%.mp4}-kort.mp4 $UT
ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
