# avsnittsnummer -> röstmappens grundnamn
namn(){ case $1 in 103) echo vad-gor-djuren;; 099) echo dinon-och-agget-i-boken;; 091) echo hunden-bygger-en-lekplats;; 078) echo raven-och-paraplyet-i-boken;; 098) echo traktorn-drar-loss-vagnen-i-boken;; 058) echo pandan-leker-ute;; *) echo FEL; return 1;; esac; }
ALLA="103:de 103:pl 099:de 099:pl 091:de 091:pl 078:de 078:pl 098:de 098:pl 058:de"
rost(){ [ $1 = pl ] && echo 3U1eLgixPqHuRDH10Wyb || echo HSG0fTfxbcVZzohDGXwb; }
prefix(){ [ $1 = pl ] && echo julia || echo mama; }
