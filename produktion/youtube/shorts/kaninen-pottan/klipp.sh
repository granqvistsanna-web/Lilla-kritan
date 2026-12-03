#!/bin/bash
# Kaninen går på pottan (060) som Shorts, stående 1080×1920 renderat ur avsnittets egen kodscen (staende.sh). Scenen börjar 3,307 s in i filmen (bilderboksintrot).
# Klippen börjar och slutar på radskarvar, mellan Malins repliker. Rad: namn|start|slut (filmtid, s)[|fast][|motiv][|kam]. Short 1: fönstret låst på bokens högra sida.
# Kör från repots rot: bash produktion/youtube/shorts/kaninen-pottan/klipp.sh
F=avsnitt/060-kaninen-gar-pa-pottan/film/avsnitt-060.mp4; O=produktion/youtube/shorts/kaninen-pottan
SCENER=("avsnitt/060-kaninen-gar-pa-pottan/scener/badrummet 3.307")
source produktion/youtube/shorts/staende.sh <<L
kaninen-pottan-1-du-kissade|105.15|130.1|101-106.45:1280
kaninen-pottan-2-var-ar-toarullen|130.25|163.1|||152.33-159.83:1.25,990,640
L
