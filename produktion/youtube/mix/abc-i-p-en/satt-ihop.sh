#!/bin/bash
# Bygger Crayon's ABC I–P (samma skript som A–H): bash ../../../../verktyg/rendera-plats.sh bash satt-ihop.sh
exec python3 "$(dirname "$0")/../abc-a-h-en/satt-ihop.py" i-p
