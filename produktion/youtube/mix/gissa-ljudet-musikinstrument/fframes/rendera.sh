#!/bin/bash
# Renderar klippen till ../klipp/<sak>(-en).mp4 med .srt och .tyst bredvid. Mäter bilderna (prep.py) och bygger först.
#   bash produktion/youtube/mix/gissa-ljudet-musikinstrument/fframes/rendera.sh [trumma piano …]     SPRAKEN=sv för bara svenska
set -e -o pipefail
cd "$(dirname "$0")"
R=$(cd ../../../../.. && pwd); B=$R/target-rust/release/gissaljud-musik
export PATH=$HOME/.cargo/bin:$PATH
SAKER=${@:-trumma piano gitarr trumpet flojt fiol triangel maracas dragspel xylofon}
mkdir -p ../klipp
python3 prep.py $SAKER
for s in $SAKER; do case $s in piano|gitarr|trumpet|fiol|dragspel|xylofon) [ -d ../delar/$s ] || python3 ../delar/bygg.py $s;; esac; done   # de rörliga delarna
cargo build --release --offline 2>&1 | grep -E '^error' -A8 && exit 1
sprak() { for s in $SAKER; do
  export SAK=$s SPRAK=$1 SIST=; [ $s = xylofon ] && SIST=1; ut=../klipp/$s; [ $1 = en ] && ut=$ut-en
  rm -f $ut.mp4
  bash $R/verktyg/rendera-plats.sh $B render -o $ut.mp4 > $ut.log 2>&1 || true
  [ -s $ut.mp4 ] || { echo "FEL: $ut.mp4 blev inte klar"; tail -20 $ut.log; return 1; }
  grep -h 'ljudet saknas' $ut.log || true; rm $ut.log
  SRT=$ut $B 2>/dev/null || { echo "FEL: $ut.srt"; return 1; }
  echo "$ut.mp4"
done; }
pid=(); for sp in ${SPRAKEN:-sv en}; do sprak $sp & pid+=($!); done
fel=0; for p in "${pid[@]}"; do wait $p || fel=1; done; exit $fel
