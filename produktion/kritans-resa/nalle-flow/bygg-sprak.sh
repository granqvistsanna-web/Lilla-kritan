#!/bin/bash
# 108, 123, 128 eller 130 på ett annat språk: samma film vid omräknade tider (en-karta.mjs), nallen i samma rendering. Den svenska filmen rörs inte.
# 104, 106 och 107 har bygg-en.sh. Programmen byggs först: ../bygg-resor.sh a (128) | b (130) | a intro, och gard/bygg.sh (108).
#   A=128 SPR=de bash ../../../verktyg/rendera-plats.sh bash bygg-sprak.sh [karta|delar|intro|ihop|ljud …]     (utan steg: allt)  → film/avsnitt-$A-$SPR.mp4
#   BARA="sparven": steget delar renderar bara de delarna.  SNABB=1: halv storlek → film/avsnitt-$A-$SPR-snabb.mp4
# Kräver <avsnitt>/<språk>/langder.json (verktyg/sprak-inspelning.py) och ljud/<plats>-lista.txt (den svenska utskriften från bygg-gard.py).
set -e; cd "$(dirname "$0")"; A=${A:?108, 123, 128 eller 130}; L=${SPR:?en, de eller pl}; R=../../..; P=$PWD/plattor/$L; M=$R/assets/ljud/musik/kritans-resa; B=$HOME/.cache/lk-resa-$A
case $A in
123) PL=madagaskar; X=; TAB=lagg-pa-mada.py; FARG=b98ad0; MEL="$M/varm/varm-badd-a-lang.m4a -17.4"; DEL="vagen-in-madagaskar lemuren flamingon geckon fika-madagaskar kameleonten slut-madagaskar"; NAMN=Madagaskar; [ $L != en ] || NAMN=Madagascar;;      # ljud/mada-lista.txt: AVSNITT=madagaskar python3 ljud/bygg-gard.py <ut.wav> <melodin> -17.4 > ljud/mada-lista.txt
128) PL=berlin; X=; TAB=lagg-pa-berlin.py; FARG=a8c46c; MEL="$M/staden/staden-badd-a-lang.m4a -14.5"; DEL="vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin"; NAMN=Berlin;;
130) PL=washington; X=-b; TAB=lagg-pa-washington.py; FARG=8fbf5f; MEL="$M/landet/landet-badd-a-lang.m4a -14.8"; DEL="vagen-in-washington tvattbjornen vitahuset gasen fika-washington washingtontornet slut-washington"; NAMN=Washington; [ $L != pl ] || NAMN=Waszyngton;;
108) PL=bondgarden; X=; TAB=lagg-pa-gard.py; FARG=4fae4a; MEL="$M/landet/landet-badd-a-lang.m4a -14.8"; DEL="gard-vagen-in kon grisen honan gard-fika lamm-a lamm-ute lamm-b gard-slut"; case $L in en) NAMN=Farm;; de) NAMN=Bauernhof;; pl) NAMN=$'Wieś\xc2\xa0\xc2\xa0';; esac;;      # ś saknas när introt mäter skyltens bredd, som i Dżungla
esac
export NAMN UTAN_NALLE=1 EN_KONTEXT=1 KVINNA=1 PATH="$HOME/.cargo/bin:$PATH"; export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; [ $A = 108 ] || export GULKRITA=1
mkdir -p $B; for x in intro $([ $A = 108 ] || echo stopp$X fika$X); do [ -f $B/kresa-$x ] || cp -c $R/target-rust/release/kresa-$x $B/ 2>/dev/null || true; done      # kloner (ingen extra disk), så att ett bygge i en annan session inte byter program mitt i. Efter en kodändring: ta bort mappen
S=; Q=; [ -z "$SNABB" ] || { S=-snabb; Q="--scale 0.5"; }; F=film/$L; mkdir -p $P $F
rutor() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" | tr -d ,; }
om() { local k n; for n in $(seq 30); do k=0; "$@" || k=$?; [ $k = 134 ] || return $k; done; return 134; }      # kresa-stopp kan krascha vid starten (rendera-berlin.sh)
for steg in ${*:-karta delar intro ihop ljud}; do case $steg in
karta) node en-karta.mjs $L $PL > $P/karta-$PL.log; grep längd $P/karta-$PL.log;;
delar) for d in ${BARA:-$DEL}; do ut=$F/del-$d$S.mp4; export EN_TID=$P/tid-$d.txt NALLE_TABELL=$P/nalle-$d.txt; EN=$L python3 nalle-tabell.py $d $NALLE_TABELL 0 $TAB; unset GLID STOPP PLATS; e=${d#gard-}
    case $d in *vagen-in*) export GLID=1;; lamm-ute|gard-slut) export GLID=skugga;; esac
    case $A$d in 108*) DEL=$e bash gard/kor.sh render $Q -o $PWD/$ut;; *fika*) PLATS=$PL om $B/kresa-fika$X render $Q -o $ut;; *) STOPP=$d om $B/kresa-stopp$X render $Q -o $ut;; esac > $P/del-$d.log 2>&1 || { echo "FEL $d"; tail -5 $P/del-$d.log; exit 1; }
    [ $(rutor $ut) = $(wc -l < $EN_TID) ] || { echo "FEL $d: $(rutor $ut) rutor av $(wc -l < $EN_TID)"; exit 1; }; echo "$d klar $(date +%T)"; done;;
intro) PLATS=$PL $B/kresa-intro render $Q -o $F/del-intro-$PL$S.mp4 > $P/intro-$PL.log 2>&1;;
ihop) d1=${DEL%% *}; T=$(mktemp -d); trap 'rm -rf $T' EXIT; N=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  bash $R/verktyg/kritovergang/skarv.sh $F/del-intro-$PL$S.mp4 $F/del-$d1$S.mp4 b-$FARG $T/a.mp4
  for f in $T/a.mp4 $(for d in ${DEL#* }; do echo $F/del-$d$S.mp4; done) kort/kort-resa-$L.mp4; do I="$I -i $f"; G="$G[$n:v]$N[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset medium -crf 17 $F/bild-$PL$S.mp4;;
ljud) AVSNITT=$PL EN=$L python3 ljud/bygg-gard.py $F/ljud-$PL.wav $MEL > $P/ljud-$PL.log; ut=film/avsnitt-$A-$L$S.mp4
  ffmpeg -v error -y -i $F/bild-$PL$S.mp4 -i $F/ljud-$PL.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $ut
  echo "$ut rutor $(rutor $ut), kartan $(node -p "require('./plattor/$L/karta-$PL.json').rutor")";;
esac; done
