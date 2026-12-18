#!/bin/bash
# Renderar Gissa ljudet-Shortsen i fframes (sv och en), till samma filnamn som three.js-versionerna, så att
# ../satt-ihop.sh (gissa-bygg.sh) fungerar som förut; den gamla filmen flyttas till <sak>/aldre/*-threejs.mp4 första gången.
# Skriver också om undertexterna (shorts/undertexter/mix/gissa-<ord>-ljud*.srt) med de nya tiderna.
#   bash produktion/youtube/mix/gissa-ljudet-liggande/fframes/rendera.sh [ko bil …]
# Kräver data/<sak>.json (python3 prep.py) och ett bygge (cargo build --release).
set -e
cd "$(dirname "$0")"
R=$(cd ../../../../.. && pwd); B=$R/target-rust/release/gissaljud; G=$R/produktion/youtube/shorts/gissa
export PATH=$HOME/.cargo/bin:$PATH
cargo build --release 2>&1 | grep -E '^error' -A8 && exit 1
mapp() { case $1 in groda|mus|bi|uggla) echo skogen;; bil|buss|flygplan|cykel|tag|bat) echo fordon;; *) echo bondgarden;; esac; }
SAKER=${@:-ko gris far hast hona anka katt hund groda mus bi traktor bil buss tag flygplan cykel}
for s in $SAKER; do for sp in sv en; do
  sist=; [ $s = cykel ] && sist=-sist
  en=; [ $sp = en ] && en=-en
  ut=$G/$(mapp $s)/$s/$s-liggande-mix-ljud$sist$en.mp4
  mkdir -p "$(dirname "$ut")/aldre"
  gml=$(dirname "$ut")/aldre/$(basename "$ut" .mp4)-threejs.mp4
  [ -f "$ut" ] && [ ! -f "$gml" ] && mv "$ut" "$gml"
  SAK=$s SPRAK=$sp SIST=${sist:+1} bash $R/verktyg/rendera-plats.sh $B render -o "$ut" 2>&1 | grep -E '^wrote|error' || true
  SAK=$s SPRAK=$sp SIST=${sist:+1} SRT=1 $B
done; done
