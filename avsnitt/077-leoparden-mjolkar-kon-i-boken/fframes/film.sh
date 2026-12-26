#!/bin/bash
# Allt i ett köjobb: bygger, exporterar lägena ur three.js-scenen, renderar filmen och underkänner den om Skia hoppat över något. Kör: bash ../../../verktyg/rendera-plats.sh bash film.sh
# Skia (Metal) ger upp en shader som tar över 1 s att kompilera, det händer när datorn är överlastad, och då saknas figuren i den bildrutan
# utan att renderingen faller (58,5 s och 61 s, 2026-12-26). Därför: värm shadrarna på några rutor först, och leta efter felet i loggen.
cd "$(dirname "$0")"; R=$(cd ../../.. && pwd); export PATH="$HOME/.cargo/bin:$PATH"
export DYLD_FALLBACK_LIBRARY_PATH="$R/target-rust/release:$R/target-rust/release/deps:$(rustc --print sysroot)/lib"
B=$R/target-rust/release/bok077; mkdir -p film/varm; uptime
cargo build -q --release || exit 1
[ "$1" = --utan-export ] || (cd "$R" && node produktion/fframes-bok/exportera-lagen.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/data) || exit 1   # skriver "klart på N s"
FEL='Compilation took longer|Shader compilation error'
for i in 1 2 3; do "$B" frame 0.5s,6s,58.5s,66.3s,66.8s,104s,121s,152s,203s,241s,254s,258s -o film/varm > film/varm.log 2>&1; grep -qE "$FEL" film/varm.log || break; echo "värmning $i: shaderfel, en gång till"; done
S=$(date +%s); "$B" render -o film/boken-fframes.mp4 > film/render.log 2>&1; k=$?; echo "render $(( $(date +%s) - S )) s, kod $k"; uptime
n=$(grep -cE "$FEL" film/render.log); [ "$k" = 0 ] && [ "$n" = 0 ] || { echo "UNDERKÄND: kod $k, $n shaderfel, se film/render.log"; exit 1; }
