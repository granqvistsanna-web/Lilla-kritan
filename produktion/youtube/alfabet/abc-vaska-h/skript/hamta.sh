#!/bin/bash
# hamta.sh <scen> <sak>: kopierar Flow-tagningarna till assets/rekvisita/<sak>/original/<sak>-1.jpeg, -2.jpeg
R=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)/assets/rekvisita/$2; mkdir -p "$R/original"
for v in 1 2; do cp "$HOME/flow-mcp-out/${3:-abc-vaska-h}/scene-$1-v$v.jpeg" "$R/original/$2-$v.jpeg"; done
