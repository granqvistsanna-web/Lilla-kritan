#!/bin/bash
# stillbilder: bash stills.sh 12.1 14 … (bäddens tid = filmens tid). Utan tider: window.FRASER-listan i salladen.js (titeln, varje tal på tonbotten och i skålen, slutet).
cd "$(dirname "$0")/../../.."; T="$*"; [ -z "$T" ] && T="3.6 13.0 19.2 24.0 28.2 32.4 57.0 61.2 76.2 80.4 85.8 90.0 114.6 118.8 121.6 135.6 146.4 155.4 164.4 175.2 220.2"
node avsnitt/095-fruktsallad/scener/render.mjs avsnitt/095-fruktsallad/scener/salladen $T
