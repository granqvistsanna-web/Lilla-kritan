#!/bin/bash
# Engelska Shorts ur 053-leoparden-stadar (2026-12-04), stående ur den engelska kodscenen (?en). Inga svenska Shorts finns för avsnittet.
# Short 1: fönstret följer hatten till luckan vid kaktusen (motiv X 1300) när den glider av, annars syns inte var den landar.
# Klippen börjar och slutar på radskarvar (rader-en.json), filmtid i avsnitt-053-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/leoparden-stadar/en/klipp.sh
F=avsnitt/053-leoparden-stadar/film/avsnitt-053-en.mp4; O=produktion/youtube/shorts/leoparden-stadar/en; SIDA=?en
SCENER=("avsnitt/053-leoparden-stadar/scener/sovrummet 5.266")
source produktion/youtube/shorts/staende.sh <<L
leoparden-stadar-1-trekanten-ar-en-hatt-en|123.82|145.74||134.95-137.80:1300
leoparden-stadar-2-var-ar-trekanten-en|179.53|217.54
L
