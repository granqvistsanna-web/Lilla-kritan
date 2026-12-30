#!/bin/bash
# Prov för Gissa bokstaven (format/gissa-bokstaven.md): runda 1 med A och B och en runda 2 ("Var är B?"). Från repots rot:
#   bash produktion/youtube/mix/gissa-bokstaven/prov.sh            -> prov/prov.mp4
#   bash produktion/youtube/mix/gissa-bokstaven/prov.sh bilder     -> prov/bilder/ (en stillbild ur varje steg) och tiderna
set -e -o pipefail
cd "$(dirname "$0")/fframes"
R=$(cd ../../../../.. && pwd)
export PATH=$HOME/.cargo/bin:$PATH
cargo build --release 2>&1 | grep -E '^error' -A12 && exit 1 || true
B=$R/target-rust/release/gissa-bokstaven
if [ "$1" = bilder ]; then
  $B tid
  T=$($B provtider)
  rm -rf ../prov/bilder; mkdir -p ../prov/bilder
  $B frame "$T" -o ../prov/bilder
  exit
fi
mkdir -p ../prov
bash "$R/verktyg/rendera-plats.sh" $B render -o ../prov/prov.mp4
echo "prov/prov.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 ../prov/prov.mp4) s"
