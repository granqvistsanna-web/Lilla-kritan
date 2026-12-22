#!/bin/bash
# Prenumerera-kortet i fframes: ./render.sh [sv|en|de|pl] [mapp]
# Ger prenumerera[-en|-de|-pl].mp4 (med effektljud) och …-effekter.wav i mappen (standard: ny/ här). Koden: ../sang-intro-v2/fframes/src/kort.rs.
# Väntar själv på en ledig renderingsplats (verktyg/rendera-plats.sh).
set -e -o pipefail
SPRAK=${1:-sv}; HAR="$(cd "$(dirname "$0")" && pwd)"; UT=${2:-$HAR/ny}; mkdir -p "$UT"; UT="$(cd "$UT" && pwd)"
X=; [ "$SPRAK" = sv ] || X=-$SPRAK
cd "$HAR/../sang-intro-v2/fframes"; export PATH="$HOME/.cargo/bin:$PATH" KORT=$SPRAK
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o "$UT/prenumerera$X.mp4"
cargo run --release -q -- audio render -o "$UT/prenumerera$X-effekter.wav"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$UT/prenumerera$X.mp4"
