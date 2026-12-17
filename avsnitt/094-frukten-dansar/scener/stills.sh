#!/bin/bash
# stillbilder: bash stills.sh 12.1 14 … (bäddens tid = filmens tid). Utan tider: en bild mitt i varje fras + titeln.
cd "$(dirname "$0")/../../.."; T="$*"; [ -z "$T" ] && T="3.2 13 26 42 58 74 90 106 122 138 154 170 186 205 218 232 239"
node avsnitt/094-frukten-dansar/scener/render.mjs avsnitt/094-frukten-dansar/scener/frukten $T
