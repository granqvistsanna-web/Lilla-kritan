#!/bin/bash
# Bygger Crayon's ABC A–H: bash ../../../../verktyg/rendera-plats.sh bash satt-ihop.sh
exec python3 "$(dirname "$0")/satt-ihop.py" a-h
