#!/bin/bash
# Räven plockar blåbär (059) som Shorts, stående 1080×1920 renderat ur avsnittets egen kodscen (staende.sh). Scenen börjar 3,307 s in i filmen (bilderboksintrot).
# Klippen börjar och slutar på radskarvar, mellan Malins repliker. Rad: namn|start|slut (filmtid, s)[|fast][|motiv][|kam]. Fönstret är låst så att korgen syns.
# Kör från repots rot: bash produktion/youtube/shorts/raven-blabar/klipp.sh
UTAN_IN=1   # ingen toning in: Malin börjar direkt efter skarven
F=avsnitt/059-raven-plockar-blabar/film/avsnitt-059.mp4; O=produktion/youtube/shorts/raven-blabar
SCENER=("avsnitt/059-raven-plockar-blabar/scener/skogen 3.307")
source produktion/youtube/shorts/staende.sh <<L
raven-blabar-1-korgen-och-bla-tunga|57.12|87.9|53-63.15:860,64-66.05:860,66.05-70.65:880,70.65-74.3:860
raven-blabar-2-var-finns-fler|141.05|176.65|159.95-163.05:960
L
