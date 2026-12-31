#!/bin/bash
# bash ae/utkast.sh   (från abc-vaska/)  Hela utkastet av Ä, genom kön, med senaste bygget. Hela loggen sparas bredvid filmen.
# "Compilation took longer" i loggen = en figur kan saknas i enstaka bildrutor: då renderas filmen om, en gång.
cd "$(dirname "$0")" || exit 1; R=$(git rev-parse --show-toplevel); U=film/abc-vaska-ae-rost-snabb; mkdir -p film
export PATH="$HOME/.cargo/bin:$PATH" CARGO_INCREMENTAL=0; bash "$R/verktyg/rendera-plats.sh" cargo build --release || exit 1
for f in 1 2; do
  bash "$R/verktyg/rendera-plats.sh" "$R/target-rust/release/abc_vaska_ae" render --draft -o $U.mp4 > $U.log 2>&1 || { echo "FÖLL, se $U.log"; tail -3 $U.log; exit 1; }
  grep -q "Compilation took longer" $U.log || { echo "klar, loggen ren (försök $f)"; exit 0; }
done
echo "VARNING: Compilation took longer finns kvar efter två försök"; exit 1
