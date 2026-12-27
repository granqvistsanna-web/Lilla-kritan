#!/bin/bash
# Roms egna ljud (135) ur ljud som redan finns i assets/ljud/effekter: bash ljud/bygg.sh  ->  svala-1, svala-2, fontan, vingsus. Källorna: README.md
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; A="-c:a aac -b:a 160k"
ffmpeg -v error -nostdin -y -ss 0.0 -t 1.3 -i $E/fagelsang/fagelsang-1.m4a -af "highpass=f=1800,afade=t=in:d=0.03,afade=t=out:st=1.0:d=0.3" $A svala-1.m4a          # kort kvitter när den kommer upp och säger hej då
ffmpeg -v error -nostdin -y -ss 2.2 -t 1.4 -i $E/fagelsang/fagelsang-2.m4a -af "highpass=f=1800,afade=t=in:d=0.03,afade=t=out:st=1.1:d=0.3" $A svala-2.m4a
S=../../130-bussen-till-washington/ljud/fontan-1.m4a
ffmpeg -v error -nostdin -y -i $S -i $S -filter_complex "[0][1]acrossfade=d=2:c1=qsin:c2=qsin,lowpass=f=5200,afade=t=in:d=0.6,afade=t=out:st=57:d=1" $A fontan.m4a          # 58 s
ffmpeg -v error -nostdin -y -i $E/sus/sus-1.m4a -af "highpass=f=300,lowpass=f=2600,tremolo=f=4.6:d=0.25,afade=t=in:d=1.2,afade=t=out:st=6.4:d=1.5" $A vingsus.m4a          # många små vingar långt bort
for f in svala-1 svala-2 fontan vingsus; do echo $f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -nostdin -i $f.m4a -af volumedetect -f null - 2>&1 | grep -o 'm[a-z]*_volume.*' | tr '\n' ' '); done
