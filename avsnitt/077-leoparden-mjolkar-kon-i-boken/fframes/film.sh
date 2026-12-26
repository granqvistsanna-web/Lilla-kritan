#!/bin/bash
# Renderar filmen och underkänner den om Skia hoppat över något. Kör: bash ../../../verktyg/rendera-plats.sh bash film.sh [bok077]
# Skia (Metal) ger upp en shader som tar över 1 s att kompilera, det händer när datorn är överlastad, och då saknas figuren i den bildrutan
# utan att renderingen faller (58,5 s och 61 s, 2026-12-26). Därför: värm shadrarna på några rutor först, och leta efter felet i loggen.
cd "$(dirname "$0")"; R=$(cd ../../.. && pwd); export PATH="$HOME/.cargo/bin:$PATH"
export DYLD_FALLBACK_LIBRARY_PATH="$R/target-rust/release:$R/target-rust/release/deps:$(rustc --print sysroot)/lib"
B=${1:-$R/target-rust/release/bok077}; mkdir -p film/varm; uptime
FEL='Compilation took longer|Shader compilation error'
for i in 1 2 3; do "$B" frame 0.5s,6s,58.5s,66.3s,66.8s,104s,121s,152s,203s,241s,254s,258s -o film/varm > film/varm.log 2>&1; grep -qE "$FEL" film/varm.log || break; echo "värmning $i: shaderfel, en gång till"; done
S=$(date +%s); "$B" render -o film/boken-fframes.mp4 > film/render.log 2>&1; k=$?; echo "render $(( $(date +%s) - S )) s, kod $k"; uptime
n=$(grep -cE "$FEL" film/render.log); [ "$k" = 0 ] && [ "$n" = 0 ] || { echo "UNDERKÄND: kod $k, $n shaderfel, se film/render.log"; exit 1; }
