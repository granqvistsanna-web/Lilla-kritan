#!/bin/bash
# Gissa bokstaven, runda 1 för en bokstav, som inslag i en mix (format/gissa-bokstaven.md). Från repots rot:
#   bash produktion/youtube/mix/gissa-bokstaven/inslag.sh a          -> inslag/gissa-bokstaven-a.mp4 och stillbilder i inslag/bilder-a/
# Från ett arbetsträd utan ljud och bilder: HUVUD=<huvudmappen> före kommandot.
set -e -o pipefail
export BOKSTAV=$1 PATH=$HOME/.cargo/bin:$PATH
cd "$(dirname "$0")/fframes"
R=$(cd ../../../../.. && pwd)
export CARGO_TARGET_DIR=${CARGO_TARGET_DIR:-${HUVUD:-$R}/target-rust}
cargo build --release 2>&1 | tail -30
B=$CARGO_TARGET_DIR/release/gissa-bokstaven; U=../inslag
$B tid | grep "^$1:"
rm -rf "$U/bilder-$1"; mkdir -p "$U/bilder-$1"
$B frame "$($B provtider)" -o "$U/bilder-$1"
bash "$R/verktyg/rendera-plats.sh" $B render -o "$U/gissa-bokstaven-$1.mp4"
