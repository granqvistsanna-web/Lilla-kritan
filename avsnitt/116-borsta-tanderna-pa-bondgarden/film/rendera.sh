#!/bin/bash
# Renderar scenen (113:s kod med bondgårdens djur) till film/qa/116-ny.mp4, stillbilder först. Kör: bash verktyg/rendera-plats.sh bash avsnitt/116-borsta-tanderna-pa-bondgarden/film/rendera.sh
O=$(cd "$(dirname "$0")" && pwd)/qa; R=$(cd "$(dirname "$0")/../../.." && pwd); mkdir -p $O/st; export PATH="$HOME/.cargo/bin:$PATH"
FEL='Compilation took longer|shader compilation|Shader compilation|panicked'
cd $R/avsnitt/113-borsta-tanderna-i-tva-minuter/fframes && cargo build -q --release --features bondgard --bin borsta116 || exit 1
B=$R/target-rust/release/borsta116
$B frame 12s,27.5s,34.8s,42s,45.4s,46.1s,46.6s,47.1s,47.6s,48.2s,49s,65s,86s,98s,110s,124.6s,138.9s,141s,143.5s,148.5s,150.5s,156s,157.5s,158.5s -o $O/st > $O/st.log 2>&1; echo "stillbilder: kod $?, $(ls $O/st | wc -l)"
S=$(date +%s); $B render -o $O/116-ny.mp4 > $O/render.log 2>&1; k=$?; n=$(grep -cE "$FEL" $O/render.log); echo "render $(( $(date +%s)-S )) s, kod $k, $n shaderfel"
ffprobe -v error -show_entries stream=codec_name,nb_frames -of compact $O/116-ny.mp4; [ $k = 0 ] && [ $n = 0 ]
