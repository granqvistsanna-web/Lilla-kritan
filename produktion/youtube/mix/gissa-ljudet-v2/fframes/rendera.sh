#!/bin/bash
# Renderar klippen till Gissa ljudet v2 (sv och en) till ../klipp/<sak>(-en).mp4, med undertexter (.srt) och
# musikens sänkningar (.tyst) bredvid. SPRAKEN=pl ger <sak>-pl.mp4, utan dem. Mäter bilderna (prep.py) och bygger först. Cykeln är sist och säger hej då.
#   bash produktion/youtube/mix/gissa-ljudet-v2/fframes/rendera.sh [ko bil …]     SPRAKEN=sv för bara svenska
set -e -o pipefail
cd "$(dirname "$0")"
R=$(cd ../../../../.. && pwd); B=$R/target-rust/release/gissaljud-v2
export PATH=$HOME/.cargo/bin:$PATH
SAKER=${@:-ko gris far hast hona anka katt hund groda mus bi uggla traktor bil buss tag bat flygplan cykel}
mkdir -p ../klipp
python3 prep.py $SAKER
cargo build --release 2>&1 | grep -E '^error' -A8 && exit 1
# språken var för sig, varje klipp genom rendera-plats.sh (högst två åt gången på datorn)
sprak() { for s in $SAKER; do
  export SAK=$s SPRAK=$1 SIST=; [ $s = cykel ] && SIST=1
  ut=../klipp/$s; [ $1 = sv ] || ut=$ut-$1
  rm -f $ut.mp4
  bash $R/verktyg/rendera-plats.sh $B render -o $ut.mp4 > $ut.log 2>&1 || true
  [ -s $ut.mp4 ] || { echo "FEL: $ut.mp4 blev inte klar"; tail -20 $ut.log; return 1; }
  grep -hE 'gamla ljudet|ljudet saknas' $ut.log || true; rm $ut.log
  [ $1 = pl ] || SRT=$ut $B 2>/dev/null || { echo "FEL: $ut.srt"; return 1; }
  echo "$ut.mp4"
done; }
pid=(); for sp in ${SPRAKEN:-sv en}; do sprak $sp & pid+=($!); done
fel=0; for p in "${pid[@]}"; do wait $p || fel=1; done; exit $fel
