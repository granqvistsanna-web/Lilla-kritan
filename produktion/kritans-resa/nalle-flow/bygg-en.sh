#!/bin/bash
# 104, 106 eller 107 på ett annat språk (107 renderas alltid med nallen i fframes och med de färdiga programmen, utan cargo): samma film vid omräknade tider (en-karta.mjs). Den svenska filmen och dess plattor rörs inte.
#   NALLE=fframes: nallen ritas i samma rendering som plattan (nalle-tabell.py + ../savann-prov/fframes/src/nalle_flow.rs), utan lagg-pa.py. EN_KONTEXT=1 följer med: med flera GPU-kontexter tappar `render` bilder i enstaka rutor. Utan flaggan: den gamla vägen.
#   BARA="vagen-in zebran": steget plattor renderar bara de delarna (en fix i en del), inte introt. Sedan ihop och ljud som vanligt.
#   [A=106] SPR=en bash ../../../verktyg/rendera-plats.sh bash bygg-en.sh [plattor|nalle|ihop|ljud …]   (SPR=en|de|pl, inte L: rendera-plats.sh har en egen L; utan argument: allt)  → film/avsnitt-$A-$L.mp4   (106 läser den svenska ljudlistan ljud/is-lista.txt)
set -e; cd "$(dirname "$0")"; export L=${SPR:-en}; export P=$PWD/plattor/$L; R=../../..; A=${A:-104}; DEL="vagen-in giraffen lejonet zebran fika elefanten slut"; IS=; PL=; FARG=f28d3c
[ $A != 106 ] || { DEL="vagen-in-is salen raven valen fika-is isbjornen slut-is"; IS=isen; PL=-is; FARG=4fc3e8; export GULKRITA=1; }
[ $A != 107 ] || { DEL="vagen-in-djungeln grodan apan sengangaren fika-djungeln papegojan slut-djungeln"; IS=djungeln; PL=-djungeln; FARG=1f6b4a; export GULKRITA=1 NALLE=fframes TABELL=lagg-pa-djungel.py RUSTLIB="$(PATH=$HOME/.cargo/bin:$PATH rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"
  export B=${B:-$HOME/.cache/lk-resa-107}; mkdir -p $B; for x in stopp fika intro; do [ -f $B/kresa-$x ] || cp -c $R/target-rust/release/kresa-$x $B/; done; }      # kloner (ingen extra disk), så att ett bygge i en annan session inte byter program mitt i
mkdir -p $P film/$L; node en-karta.mjs $L $IS > $P/karta$PL.log
case $L$IS in en) NAMN=Savanna;; de) NAMN=Savanne;; pl) NAMN=Sawanna;; enisen) NAMN='North Pole';; deisen) NAMN=Nordpol;; plisen) NAMN='Biegun północny';; endjungeln) NAMN=Jungle;; dedjungeln) NAMN=Dschungel;; pldjungeln) NAMN=$'Dżungla\xc2\xa0\xc2\xa0';; esac; export NAMN     # platsens namn i introt. Dżungla: ż saknas när introt mäter skyltens bredd, de hårda mellanslagen ger den tillbaka
en() { d=${1%:*}; m=${1#*:}; export EN_TID=$P/tid-$d.txt U=$P/$d-utan-nalle.mp4; case $d in vagen-in*|slut*) U=$P/$d-$m.mp4;; esac
  if [ "$NALLE" = fframes ]; then U=$PWD/film/$L/del-$d.mp4; export NALLE_TABELL=$P/nalle-$d.txt EN_KONTEXT=1; EN=$L python3 nalle-tabell.py $d $NALLE_TABELL ${TABELL:+0 $TABELL} || return 1; fi
  [ -z "$RUSTLIB" ] || export DYLD_LIBRARY_PATH=$RUSTLIB      # xargs släpper inte igenom DYLD_*
  case $d in
  grodan|apan|sengangaren|papegojan|slut-djungeln) UTAN_NALLE=1 STOPP=$d $B/kresa-stopp render -o $U;;
  vagen-in-djungeln) UTAN_NALLE=1 GLID=1 STOPP=$d $B/kresa-stopp render -o $U;;
  fika-djungeln) UTAN_NALLE=1 PLATS=djungeln $B/kresa-fika render -o $U;;
  giraffen|lejonet|zebran|elefanten) i=1; for x in giraffen lejonet zebran elefanten; do [ $x = $d ] && break; i=$((i+1)); done
    cd ../stopp; UTAN_NALLE=1 STOPP=$i cargo run --release -q --bin kresa-stopp -- render -o $U;;
  salen|raven|valen|isbjornen) cd ../stopp; UTAN_NALLE=1 STOPP=$d cargo run --release -q --bin kresa-stopp -- render -o $U;;
  fika-is) cd fika; UTAN_NALLE=1 PLATS=isen cargo run --release -q --bin kresa-fika -- render -o $U;;
  vagen-in-is) cd ../stopp; UTAN_NALLE=$m GLID=1 STOPP=vagen-in-isen cargo run --release -q --bin kresa-stopp -- render -o $U;;
  slut-is) cd ../stopp; UTAN_NALLE=$m STOPP=slut-isen cargo run --release -q --bin kresa-stopp -- render -o $U;;
  fika) cd fika; UTAN_NALLE=1 cargo run --release -q --bin kresa-fika -- render -o $U;;
  vagen-in) cd ../utsidan; GLID=1 UTAN_NALLE=$m cargo run --release -q -- render -o $U;;
  slut) cd ../stopp; UTAN_NALLE=$m STOPP=slut cargo run --release -q --bin kresa-stopp -- render -o $U;; esac >$P/$d-$m.log 2>&1 && echo "platta $1 klar $(date +%T)"; }
export -f en; rutor() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" | tr -d ,; }
for steg in ${*:-plattor nalle ihop ljud}; do case $steg in
plattor) for d in ${BARA:-$DEL}; do case $NALLE$d in vagen-in*|slut*) printf '%s\n' $d:1 $d:svart $d:vitt;; *) echo $d:1;; esac; done | xargs -P 2 -I{} bash -c 'en {}'
  [ -n "$BARA" ] || (cd intro && PLATS=$IS; export PLATS; [ $A = 107 ] && export DYLD_LIBRARY_PATH=$RUSTLIB; $([ $A = 107 ] && echo $B/kresa-intro || echo cargo run --release -q --) render -o ../film/$L/del-intro$PL.mp4 >$P/intro$PL.log 2>&1); [ -f kort/kort-resa-$L.mp4 ] || bash kort/bygg.sh $L;;
nalle) for d in $DEL; do if [ "$NALLE" = fframes ]; then [ $(rutor film/$L/del-$d.mp4) = $(wc -l < $P/tid-$d.txt) ]; continue; fi; p=$P/$d-utan-nalle.mp4; [ -f $p ] || p=$P/$d-1.mp4; n=$(rutor $p); [ $n = $(wc -l < $P/tid-$d.txt) ]; T=$(mktemp -d)
    for i in 0 1 2 3; do EN=$L python3 lagg-pa.py $d $T/$i.mp4 $((n*i/4)) $((n*(i+1)/4)) & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
    ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/$L/del-$d.mp4; rm -r $T; [ $(rutor film/$L/del-$d.mp4) = $n ]; echo "nallen $d $n $(date +%T)"; done;;
ihop) T=$(mktemp -d); bash $R/verktyg/kritovergang/skarv.sh film/$L/del-intro$PL.mp4 film/$L/del-vagen-in$PL.mp4 b-$FARG $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 $(for d in ${DEL#* }; do echo film/$L/del-$d.mp4; done) kort/kort-resa-$L.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset medium -crf 17 film/$L/bild$PL.mp4; rm -r $T;;
ljud) if [ $A = 104 ]; then EN=$L python3 ljud/bygg-ljud.py film/$L/ljud.wav; elif [ $A = 107 ]; then AVSNITT=djungeln EN=$L python3 ljud/bygg-gard.py film/$L/ljud$PL.wav $R/assets/ljud/musik/kritans-resa/varm/varm-badd-a-lang.m4a -17.4 > $P/ljud$PL.log; else AVSNITT=isen EN=$L python3 ljud/bygg-gard.py film/$L/ljud-is.wav $R/assets/ljud/musik/kritans-resa/isen/isen-badd-a-lang.m4a -15.9 > $P/ljud-is.log; fi
  ffmpeg -v error -y -i film/$L/bild$PL.mp4 -i film/$L/ljud$PL.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart film/avsnitt-$A-$L.mp4
  echo "rutor $(rutor film/avsnitt-$A-$L.mp4), kartan $(node -p "require('./plattor/$L/karta$PL.json').rutor")";;
esac; done
