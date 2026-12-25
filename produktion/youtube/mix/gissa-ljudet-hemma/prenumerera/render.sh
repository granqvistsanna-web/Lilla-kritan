#!/bin/bash
# Prenumerera-kortet (outrot) för Gissa ljudet: det gemensamma kortet (../../../sang-intro-v2/fframes/src/kort.rs), men kritirisen öppnas ur
# och sluts till filmens papper (papper.png) i stället för svart, med röd kritring. Bygger på en tillfällig kopia, den gemensamma koden rörs inte.
#   bash produktion/youtube/mix/gissa-ljudet-hemma/prenumerera/render.sh        -> prenumerera.mp4 och prenumerera-en.mp4
#   PROV=<mapp> bash …/render.sh                                                -> bara stillbilder
set -e -o pipefail
HAR="$(cd "$(dirname "$0")" && pwd)"; ROT="$(cd "$HAR/../../../../.." && pwd)"; K=$(mktemp -d); trap 'rm -rf "$K"' EXIT
cp -R "$ROT/produktion/youtube/sang-intro-v2/fframes/"{Cargo.toml,Cargo.lock,build.rs,src,media} "$K/"; cp "$HAR/papper.png" "$K/media/"
python3 - "$K" "$ROT" <<'PY'
import sys
K, ROT = sys.argv[1:]
def byt(fil, *par):
    t = open(f'{K}/{fil}').read()
    for a, b, n in par:
        assert t.count(a) == n, f'{fil}: {a!r} finns {t.count(a)} gånger, väntade {n} (har kort.rs ändrats?)'
        t = t.replace(a, b)
    open(f'{K}/{fil}', 'w').write(t)
byt('Cargo.toml', ('name = "sang-intro-v2"', 'name = "gissa-kort"', 1), ('../../../fframes-bok', f'{ROT}/produktion/fframes-bok', 2))
byt('Cargo.lock', ('name = "sang-intro-v2"', 'name = "gissa-kort"', 1))
byt('src/main.rs', ('use sang_intro_v2::', 'use gissa_kort::', 1))
byt('src/kort.rs',
    ("fn iris<'a>(&self, t: f64)", "fn iris<'a>(&self, t: f64, ctx: &FFramesContext<'a, '_>)", 1), ('self.iris(t)', 'self.iris(t, ctx)', 1),
    ('let [i0, i1, i2, i3] = T_IRIS;', 'let [i0, i1, i2, i3] = T_IRIS; let papper = ctx.get_image("papper.png").expect("papper.png").href();', 1),
    ('<rect x="-50" y="-50" width="2020" height="1180" fill="#101010" />', '<image href={papper} x="0" y="0" width="1920" height="1080" />', 1),
    ('<path d={format!("M-50 -50H1970V1130H-50Z {ring}")} fill="#101010" fill-rule="evenodd" />',
     '<clipPath id="papperet"><path d={format!("M-50 -50H1970V1130H-50Z {ring}")} clip-rule="evenodd" /></clipPath><image href={papper} x="0" y="0" width="1920" height="1080" clip-path="url(#papperet)" />', 1),
    ('stroke="#fff8e0" stroke-width={f1((r / 4.).min(14.))} stroke-linejoin="round" filter="url(#boil-svep)"', 'stroke={FARG} stroke-width={f1((r / 4.).min(18.))} stroke-linejoin="round" filter="url(#krita)"', 1))
PY
cd "$K"; export PATH="$HOME/.cargo/bin:$PATH" CARGO_TARGET_DIR="$ROT/target-rust" KNAPPKANT=bred   # den ljusa kanten runt knappen, som kortet hade när mixen gjordes
if [ -n "$PROV" ]; then KORT=sv cargo run --release --offline -- frame 0s,0.25s,0.5s,3.5s,4.8s,5.6s,6s,6.5s -o "$PROV"; exit; fi
for S in sv en; do X=; [ $S = sv ] || X=-$S
  KORT=$S bash "$ROT/verktyg/rendera-plats.sh" cargo run --release --offline -- render -o "$HAR/prenumerera$X.mp4"
done
