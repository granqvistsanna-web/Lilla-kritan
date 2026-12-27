#!/bin/bash
# Ljuden i 134 ur vårt eget bibliotek: bash bygg.sh  ->  slag-1..3 (klockslagen), visare (visaren hoppar), sten-lyft, tut-rod (den röda bussen), dorr-upp, dorr-igen, plask-nabb
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F=aformat=sample_rates=48000:channel_layouts=stereo
# klockslaget: vår djupa bronsklocka, mjukare anslag och en lång svans (två fördröjda, dovare kopior), inget skarpt
slag() { ffmpeg -v error -y -i $E/klockstolpe/klockstolpe-dong.m4a -filter_complex "[0:a]$F,lowpass=f=1500,afade=t=in:d=0.025,apad=pad_dur=2.6,asplit=3[a][b][c];[b]adelay=420|460,lowpass=f=700,volume=0.42[b1];[c]adelay=980|1040,lowpass=f=450,volume=0.24[c1];[a][b1][c1]amix=inputs=3:normalize=0,volume=$2dB,afade=t=out:st=2.0:d=2.4:curve=qsin,atrim=0:4.4" -c:a aac -b:a 192k $1.m4a; }
slag slag-1 -3; slag slag-2 -4; slag slag-3 -3
ffmpeg -v error -y -i $E/sten-mark/sten-mark-1.m4a -af "$F,lowpass=f=2600,volume=-4dB,afade=t=in:d=0.008" -c:a aac -b:a 192k visare.m4a
ffmpeg -v error -y -i $E/sten-mark/sten-mark-3.m4a -af "$F,lowpass=f=2200" -c:a aac -b:a 192k sten-lyft.m4a
ffmpeg -v error -y -i $E/leksakstut/leksakstut-2.m4a -af "$F,asetrate=48000*0.72,aresample=48000,lowpass=f=3200" -c:a aac -b:a 192k tut-rod.m4a
ffmpeg -v error -y -i $E/buss/buss-dorr-pschhh-2.m4a -af "$F,atrim=0:1.4,lowpass=f=4200,volume=4dB,afade=t=in:d=0.04,afade=t=out:st=0.9:d=0.5" -c:a aac -b:a 192k dorr-upp.m4a
ffmpeg -v error -y -i $E/buss/buss-dorr-pschhh-2.m4a -af "$F,atrim=0:1.2,asetrate=48000*0.9,aresample=48000,lowpass=f=3600,volume=3dB,afade=t=in:d=0.04,afade=t=out:st=0.8:d=0.4" -c:a aac -b:a 192k dorr-igen.m4a
ffmpeg -v error -y -i $E/plask/plask-3.m4a -af "$F,lowpass=f=4500" -c:a aac -b:a 192k plask-nabb.m4a
for f in slag-1 slag-2 slag-3 visare sten-lyft tut-rod dorr-upp dorr-igen plask-nabb; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -hide_banner -i $f.m4a -af volumedetect -f null - 2>&1 | grep -oE '(mean|max)_volume.*' | tr '\n' ' ')"; done
