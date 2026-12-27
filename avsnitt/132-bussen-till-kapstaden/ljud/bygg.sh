#!/bin/bash
# Ljuden i 132 ur vårt eget bibliotek: bash bygg.sh  ->  krafs-1, krafs-2 (en fot i sanden), vagor-lugn (havet, 34 s), vag-1 (en våg), pip-1, pip-2 (klippgrävlingen), parlhona-1, parlhona-2 (tills vidare)
set -e; cd "$(dirname "$0")"; E=../../../assets/ljud/effekter; F=aformat=sample_rates=48000:channel_layouts=stereo
krafs() { ffmpeg -v error -y -ss $2 -t 0.42 -i $E/sand/$1.m4a -af "$F,highpass=f=180,volume=$4dB,afade=t=in:d=0.02,afade=t=out:st=0.2:d=0.22" -c:a aac -b:a 192k $3.m4a; }
krafs sand-2 0.1 krafs-1 13; krafs sand-4 0.1 krafs-2 13
# havet: tre av vågskvalpen i en lång slinga med mjuka skarvar, lågt och runt
ffmpeg -v error -y $(for i in 1 4 3 1 4 3 1 4; do echo "-i $E/vagor/vagor-$i.m4a"; done) -filter_complex "$(for i in 0 1 2 3 4 5 6 7; do echo -n "[$i:a]$F[a$i];"; done)[a0][a1]acrossfade=d=1:c1=qsin:c2=qsin[b1];[b1][a2]acrossfade=d=1:c1=qsin:c2=qsin[b2];[b2][a3]acrossfade=d=1:c1=qsin:c2=qsin[b3];[b3][a4]acrossfade=d=1:c1=qsin:c2=qsin[b4];[b4][a5]acrossfade=d=1:c1=qsin:c2=qsin[b5];[b5][a6]acrossfade=d=1:c1=qsin:c2=qsin[b6];[b6][a7]acrossfade=d=1:c1=qsin:c2=qsin,lowpass=f=1400,volume=18dB,afade=t=in:d=1.5,atrim=0:36" -c:a aac -b:a 192k vagor-lugn.m4a
# en våg som rullar in: suset växer i 1,4 s och drar sig tillbaka
ffmpeg -v error -y -i $E/sus/sus-1.m4a -af "$F,atrim=1:5,asetpts=N/SR/TB,lowpass=f=1900,volume='min(1,pow(t/1.4,2))':eval=frame,afade=t=out:st=1.5:d=2.0:curve=qsin,atrim=0:3.6" -c:a aac -b:a 192k vag-1.m4a
# musens korta pip en ters ner: rundare och lite större djur
pip() { ffmpeg -v error -y -i $E/mus-pip/$1.m4a -af "$F,asetrate=48000*0.8,aresample=48000,lowpass=f=5200,volume=$3dB,afade=t=in:d=0.01" -c:a aac -b:a 192k $2.m4a; }
pip mus-pip-5 pip-1 6; pip mus-pip-6 pip-2 0
# pärlhönan, tills vidare: vår egen höna, lite ljusare och hesare än en vanlig höna (Openverse hade slut på dagens sökningar 27/12)
parl() { ffmpeg -v error -y -ss $1 -t $2 -i $E/gissa-hona/gissa-hona-1.m4a -af "$F,asetrate=48000*1.12,aresample=48000,highpass=f=350,afade=t=in:d=0.01,areverse,afade=t=in:d=0.08,areverse" -c:a aac -b:a 192k $3.m4a; }
parl 0 1.30 parlhona-1; parl 0 0.60 parlhona-2
for f in parlhona-1 parlhona-2 krafs-1 krafs-2 vagor-lugn vag-1 pip-1 pip-2; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.m4a) $(ffmpeg -hide_banner -i $f.m4a -af volumedetect -f null - 2>&1 | grep -oE '(mean|max)_volume.*' | tr '\n' ' ')"; done
