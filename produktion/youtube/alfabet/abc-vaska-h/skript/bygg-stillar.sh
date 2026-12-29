#!/bin/bash
# bygg-stillar.sh <ut-mapp> <bredd> <kolumner> <per ark> <fil med slag+s per rad>   Körs INNE i en plats: bash verktyg/rendera-plats.sh bash …/bygg-stillar.sh …
# Bygger H och renderar stillbilder till kontaktark ut-mapp/ark-N.jpg, i en och samma plats i kön. Med bredd 0 byggs bara.
ut=$1; w=$2; k=$3; n=$4; lista=$5; R=$(git -C "$(dirname "$0")" rev-parse --show-toplevel); cd "$R/produktion/youtube/alfabet/abc-vaska/h" || exit 1; mkdir -p "$ut"
export PATH="$HOME/.cargo/bin:$PATH" CARGO_INCREMENTAL=0; cargo build --release --message-format short > "$ut/bygg.log" 2>&1 || { grep -E "error" "$ut/bygg.log" | head -40; exit 1; }
[ "$w" = 0 ] && exit 0
P=$R/target-rust/release/abc_vaska_h; slag=($(cat "$lista")); rm -rf "$ut/rutor"; mkdir -p "$ut/rutor"
T=$($P tid "${slag[@]}" | awk '{printf "%s%.4fs",(NR>1?",":""),$2}'); $P frame $T -o "$ut/rutor" > "$ut/rutor.log" 2>&1 || tail -5 "$ut/rutor.log"
grep -q "Compilation took longer" "$ut/rutor.log" && echo "VARNING: Compilation took longer, figurer kan saknas"
uv run -q --with pillow python - "$ut" "$w" "$k" "$n" "${slag[@]}" <<'P'
import sys,glob,os
from PIL import Image,ImageDraw
ut,w,k,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);s=sys.argv[5:];h=w*9//16
f=sorted(glob.glob(ut+"/rutor/*.png"),key=lambda x:float(os.path.basename(x)[:-5]))
for a in range(0,len(f),n):
    g=f[a:a+n];A=Image.new("RGB",(w*k,h*((len(g)+k-1)//k)),"white");D=ImageDraw.Draw(A)
    for i,x in enumerate(g):
        A.paste(Image.open(x).convert("RGB").resize((w,h),Image.LANCZOS),(i%k*w,i//k*h));D.text((i%k*w+w-70,i//k*h+4),s[a+i] if a+i<len(s) else "",fill="black")
    A.save(f"{ut}/ark-{a//n}.jpg",quality=88)
P
echo klart
