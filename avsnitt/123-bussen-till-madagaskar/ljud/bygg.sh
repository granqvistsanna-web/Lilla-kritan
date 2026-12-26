#!/bin/bash
# Djurens läten i 123, omstämda ur biblioteket: bash bygg.sh. Topp −6 dBFS, mjuk topp (lågpass). Se README.md.
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F="ffmpeg -v error -y"
topp() { p=$(ffmpeg -hide_banner -i "$1" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \([-0-9.]*\).*/\1/p'); $F -i "$1" -af "volume=$(python3 -c "print(-6-($p))")dB" -c:a aac -b:a 160k "$2"; rm "$1"; }
stam() { echo "asetrate=48000*$1,aresample=48000"; }
$F -i $E/mjau-trill/mjau-trill-1.m4a -af "aresample=48000,$(stam .8),lowpass=f=3500,afade=t=in:d=0.03" a.wav; topp a.wav lemur-1.m4a
$F -i $E/mjau-trill/mjau-trill-2.m4a -af "aresample=48000,$(stam .8),lowpass=f=3000,afade=t=in:d=0.03" a.wav; topp a.wav lemur-2.m4a
$F -i $E/sengangare-suck/sengangare-suck-2.m4a -af "aresample=48000,$(stam 1.18),lowpass=f=3500" a.wav; topp a.wav lemur-sover.m4a
$F -i $E/fagel-hes/fagel-hes-1.m4a -af "aresample=48000,$(stam .72),lowpass=f=2200,afade=t=in:d=0.05" a.wav; topp a.wav flamingo-1.m4a
$F -i $E/pip/pip-1.m4a -filter_complex "[0]aresample=48000,$(stam 1.12),lowpass=f=4000,atrim=0:0.3,afade=t=in:d=0.02,afade=t=out:st=0.2:d=0.1,asplit[a][b];[b]adelay=330:all=1,volume=0.8[c];[a][c]amix=2:normalize=0" a.wav; topp a.wav gecko-1.m4a
