#!/bin/bash
# Ljuden i 137 ur vårt eget bibliotek: bash bygg.sh  ->  tut-djup (isbrytaren), dopping-1, dopping-2 (tills vidare), unge-1, unge-2, utter-1, utter-2, vatten-lugn (viken, ca 34 s)
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F=aformat=sample_rates=48000:channel_layouts=stereo
# fartygets tut: båttutets jämna ton (315 Hz) nedspelad till ca 132 Hz och utdragen till 2,3 s, med en svag kvint över så att den hörs i små högtalare. Mjuk början och slut
ffmpeg -v error -y -i $E/bat-tut/bat-tut-1.m4a -filter_complex "[0:a]$F,atrim=0.05:0.68,asetpts=N/SR/TB,asplit[a][b];[a]asetrate=48000*0.42,aresample=48000,atempo=0.65[l];[b]asetrate=48000*0.63,aresample=48000,atempo=0.5,atempo=0.868,volume=-9dB[h];[l][h]amix=inputs=2:normalize=0,lowpass=f=210,lowpass=f=420,afade=t=in:d=0.18,atrim=0:2.3,afade=t=out:st=1.65:d=0.65:curve=qsin,volume=23dB,alimiter=limit=0.7:level=false" -c:a aac -b:a 192k tut-djup.m4a
# doppingen, tills vidare: ett enda lågt kvack ur vår anka, rundare (skäggdoppingen har ett lågt, strävt läte)
dopp() { ffmpeg -v error -y -ss $2 -t $3 -i $E/gissa-anka/$1.m4a -af "$F,asetrate=48000*0.86,aresample=48000,lowpass=f=2600,afade=t=in:d=0.02,areverse,afade=t=in:d=0.12,areverse" -c:a aac -b:a 192k $4.m4a; }
dopp gissa-anka-2 0 0.36 dopping-1; dopp gissa-anka-2 1.0 0.36 dopping-2
# ungarna: fågelungarnas pip, mjukare
for i in 1 2; do ffmpeg -v error -y -i $E/fagelunge-pip/fagelunge-pip-$i.m4a -af "$F,lowpass=f=6500,volume=-4dB,afade=t=in:d=0.02" -c:a aac -b:a 192k unge-$i.m4a; done
# uttern: musens pip en kvart ner, rundare
pip() { ffmpeg -v error -y -i $E/mus-pip/$1.m4a -af "$F,asetrate=48000*0.74,aresample=48000,lowpass=f=4800,volume=$3dB,afade=t=in:d=0.01" -c:a aac -b:a 192k $2.m4a; }
pip mus-pip-6 utter-1 1; pip mus-pip-5 utter-2 7
# viken: tre av vågskvalpen i en lång slinga med mjuka skarvar, lågt och runt (samma recept som 132)
ffmpeg -v error -y $(for i in 3 1 4 3 1 4 3 1; do echo "-i $E/vagor/vagor-$i.m4a"; done) -filter_complex "$(for i in 0 1 2 3 4 5 6 7; do echo -n "[$i:a]$F[a$i];"; done)[a0][a1]acrossfade=d=1:c1=qsin:c2=qsin[b1];[b1][a2]acrossfade=d=1:c1=qsin:c2=qsin[b2];[b2][a3]acrossfade=d=1:c1=qsin:c2=qsin[b3];[b3][a4]acrossfade=d=1:c1=qsin:c2=qsin[b4];[b4][a5]acrossfade=d=1:c1=qsin:c2=qsin[b5];[b5][a6]acrossfade=d=1:c1=qsin:c2=qsin[b6];[b6][a7]acrossfade=d=1:c1=qsin:c2=qsin,lowpass=f=1400,volume=18dB,afade=t=in:d=1.5,atrim=0:36" -c:a aac -b:a 192k vatten-lugn.m4a
for f in tut-djup dopping-1 dopping-2 unge-1 unge-2 utter-1 utter-2 vatten-lugn; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -hide_banner -i $f.m4a -af volumedetect -f null - 2>&1 | grep -oE '(mean|max)_volume.*' | tr '\n' ' ')"; done
