#!/bin/bash
# Washingtons egna ljud (130) ur ljud som redan finns i assets/ljud/effekter: bash ljud/bygg.sh  ->  back-1, fontan-1, pip-1..3, plums-1..3. Kacklet (kackel-1, -2) hämtas på Openverse, se README.md
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F="ffmpeg -nostdin -v error -y"; UT="-ar 44100 -ac 2 -c:a aac -b:a 192k"
# slinga <källa> <från> <längd> <filter> <ut>: samma bit om och om igen, mjukt ihopskarvad, minst 30 s
slinga() { local l=$3 x=0.35 n i f="" p="[0]"; n=$(python3 -c "import math;print(math.ceil(30/($l-$x))+1)"); local in=(); for ((i=0;i<n;i++)); do in+=(-ss $2 -t $l -i "$1"); done
  for ((i=1;i<n;i++)); do f+="$p[$i]acrossfade=d=$x:c1=qsin:c2=qsin[a$i];"; p="[a$i]"; done; $F "${in[@]}" -filter_complex "$f$p$4,alimiter=limit=0.5[u]" -map "[u]" -t 30 $UT "$5"; }
# bäcken vid tvättbjörnen: porlet i tre hastigheter med olika långa varv, så att det inte hörs att det går runt
T=$(mktemp -d); trap 'rm -rf $T' EXIT; for r in 0.79 1.0 1.23; do $F -i $E/porl/porl-1.m4a -af "atrim=0.25:1.4,asetpts=N/SR/TB,aresample=44100,asetrate=44100*$r,aresample=44100" $T/p$r.wav; slinga $T/p$r.wav 0 $(python3 -c "print(round(1.13/$r,3))") "anull" $T/s$r.m4a; done
$F -i $T/s0.79.m4a -i $T/s1.0.m4a -i $T/s1.23.m4a -filter_complex "[1]adelay=310:all=1[b];[2]adelay=170:all=1[c];[0][b][c]amix=3:normalize=0:duration=first,highpass=f=180,lowpass=f=6000,volume=9dB,alimiter=limit=0.5" $UT back-1.m4a
slinga $E/slang-spruta/slang-spruta-2.m4a 0.6 2.0 "highpass=f=250,lowpass=f=4200,volume=2dB" fontan-1.m4a      # fontänen framför Vita huset, dämpad i diskanten
for i in 1 2 3; do $F -i $E/fagelunge-pip/fagelunge-pip-$i.m4a -af "highpass=f=500,lowpass=f=7000,afade=t=in:d=0.015" $UT pip-$i.m4a; done          # gåsungarna, en i taget
# tre plums, vart och ett lite ljusare: ett plupp med ett litet plask ovanpå
i=0; for r in 0.92 1.0 1.1; do i=$((i+1)); $F -i $E/plupp/plupp-3.m4a -i $E/plask/plask-2.m4a -filter_complex "[0]atrim=start=0.5,asetpts=N/SR/TB,aresample=44100,asetrate=44100*$r,aresample=44100[a];[1]aresample=44100,volume=-6dB,adelay=20:all=1[b];[a][b]amix=2:normalize=0:duration=longest,atrim=0:1.4,afade=t=out:st=1.0:d=0.4,alimiter=limit=0.7" $UT plums-$i.m4a; done
