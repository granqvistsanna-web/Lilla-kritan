#!/bin/bash
# Roms egna ljud (135) ur assets/ljud/effekter och original/: bash ljud/bygg.sh  ->  svala-1, svala-2, fontan, fontan-hog, fontan-kort, vingsus. Källorna: README.md
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; A="-c:a aac -b:a 160k"
ffmpeg -v error -nostdin -y -ss 0.0 -t 1.3 -i $E/fagelsang/fagelsang-1.m4a -af "highpass=f=1800,afade=t=in:d=0.03,afade=t=out:st=1.0:d=0.3" $A svala-1.m4a          # kort kvitter när den kommer upp och säger hej då
ffmpeg -v error -nostdin -y -ss 2.2 -t 1.4 -i $E/fagelsang/fagelsang-2.m4a -af "highpass=f=1800,afade=t=in:d=0.03,afade=t=out:st=1.1:d=0.3" $A svala-2.m4a
# fontänen: porlet ner i skålen (415027) med plasken från en liten springbrunn (573329) under. Inspelningarna räcker hela stoppet, så inget slingas och ingen skarv finns
P=original/fontan-porl-415027.mp3; S=original/fontan-plask-573329.mp3; B="[0]atrim=4:36,asetpts=PTS-STARTPTS,highpass=f=180,volume='pow(10,(23+3.5*clip((t-13)/5,0,1))/20)':eval=frame[p];[1]atrim=2:34,asetpts=PTS-STARTPTS,highpass=f=250"
ffmpeg -v error -nostdin -y -i $P -i $S -filter_complex "$B,volume=4dB[s];[p][s]amix=inputs=2:normalize=0,alimiter=limit=0.7:level=false,afade=t=in:d=2.5,afade=t=out:st=27.5:d=4.5" $A fontan.m4a          # 32 s: tonar in när strålarna syns över muren och ut när den glider bort
ffmpeg -v error -nostdin -y -ss 20 -t 10.6 -i $S -af "highpass=f=250,volume=11dB,alimiter=limit=0.7:level=false,afade=t=in:d=1.0,afade=t=out:st=9.1:d=1.5" $A fontan-hog.m4a          # när mittstrålen stiger
ffmpeg -v error -nostdin -y -i $P -i $S -filter_complex "$B,volume=6dB[s];[p][s]amix=inputs=2:normalize=0,alimiter=limit=0.7:level=false,atrim=3:6.2,asetpts=PTS-STARTPTS,afade=t=in:d=0.2,afade=t=out:st=2.5:d=0.7" $A fontan-kort.m4a          # återblicken och hej då
ffmpeg -v error -nostdin -y -i $E/sus/sus-1.m4a -af "highpass=f=300,lowpass=f=2600,tremolo=f=4.6:d=0.25,afade=t=in:d=1.2,afade=t=out:st=6.4:d=1.5" $A vingsus.m4a          # många små vingar långt bort
for f in svala-1 svala-2 fontan fontan-hog fontan-kort vingsus; do echo $f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -nostdin -i $f.m4a -af volumedetect -f null - 2>&1 | grep -o 'm[a-z]*_volume.*' | tr '\n' ' '); done
