#!/bin/bash
# Ljuden i 136 ur vårt eget bibliotek: bash bygg.sh  ->  domherre-1, -2 (visslingen, tills vidare), drasar-1, -2 (snön), krafs-1, -2 (klöven i snön), segel-1 (vinden fyller seglet), fjord-lugn (vattnet), lampa-1 … -4 (lamporna, uppåt)
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F=aformat=sample_rates=48000:channel_layouts=stereo; UT="-c:a aac -b:a 192k"
# domherrens mjuka, låga vissling: småfågelns pip en kvint ner, rundat
viss() { ffmpeg -v error -y -i $E/fagel-pip/$1.m4a -af "$F,asetrate=48000*$2,aresample=48000,lowpass=f=4200,volume=$4dB,afade=t=in:d=0.03,areverse,afade=t=in:d=0.12,areverse" $UT $3.m4a; }
viss fagel-pip-1 0.66 domherre-1 0; viss fagel-pip-2 0.70 domherre-2 0
# snön släpper och landar mjukt
dras() { ffmpeg -v error -y -i $E/puff/$1.m4a -i $E/sno-duns/$2.m4a -filter_complex "[0:a]$F,lowpass=f=3000,volume=-6dB[a];[1:a]$F,adelay=380|380,lowpass=f=2400[b];[a][b]amix=inputs=2:normalize=0,afade=t=in:d=0.03" $UT $3.m4a; }
dras puff-1 sno-duns-1 drasar-1; dras puff-2 sno-duns-2 drasar-2
# ett drag med klöven genom snön
krafs() { ffmpeg -v error -y -ss $2 -t 0.42 -i $E/knarr-sno/$1.m4a -af "$F,highpass=f=150,afade=t=in:d=0.02,afade=t=out:st=0.22:d=0.2" $UT $3.m4a; }
krafs knarr-sno-3 0.1 krafs-1; krafs knarr-sno-4 0.1 krafs-2
# vinden tar tag i seglet: suset växer, duken slår till en gång, dovt
ffmpeg -v error -y -i $E/sus/sus-1.m4a -i $E/flagg-fladder/flagg-fladder-1.m4a -filter_complex "[0:a]$F,atrim=1:4.5,asetpts=N/SR/TB,lowpass=f=1800,afade=t=in:d=0.5,afade=t=out:st=2:d=1.5[a];[1:a]$F,atrim=0:0.7,lowpass=f=1500,volume=-3dB,afade=t=out:st=0.25:d=0.45,adelay=450|450[b];[a][b]amix=inputs=2:normalize=0" $UT segel-1.m4a
# fjorden: vågskvalpen i en lång slinga, lågt och runt
ffmpeg -v error -y $(for i in 1 4 3 1 4 3 1 4; do echo "-i $E/vagor/vagor-$i.m4a"; done) -filter_complex "$(for i in 0 1 2 3 4 5 6 7; do echo -n "[$i:a]$F[a$i];"; done)[a0][a1]acrossfade=d=1[b1];[b1][a2]acrossfade=d=1[b2];[b2][a3]acrossfade=d=1[b3];[b3][a4]acrossfade=d=1[b4];[b4][a5]acrossfade=d=1[b5];[b5][a6]acrossfade=d=1[b6];[b6][a7]acrossfade=d=1,lowpass=f=1200,volume=16dB,afade=t=in:d=1" $UT fjord-lugn.m4a
# lamporna: ett mjukt pling i fyra toner uppåt (var tredje lampa)
i=1; for k in 0.75 0.84 1.0 1.125; do ffmpeg -v error -y -i $E/pling/pling-1.m4a -af "$F,asetrate=48000*$k,aresample=48000,lowpass=f=5000" $UT lampa-$i.m4a; i=$((i+1)); done
for f in *.m4a; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) $(ffmpeg -hide_banner -i $f -af volumedetect -f null - 2>&1 | grep -oE '(mean|max)_volume.*' | tr '\n' ' ')"; done
