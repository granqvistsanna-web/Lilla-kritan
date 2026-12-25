# avsnittsnummer -> röstmappens grundnamn
namn(){ case $1 in 103) echo vad-gor-djuren;; 099) echo dinon-och-agget-i-boken;; 091) echo hunden-bygger-en-lekplats;; 078) echo raven-och-paraplyet-i-boken;; 098) echo traktorn-drar-loss-vagnen-i-boken;; 058) echo pandan-leker-ute;; 092) echo kritan-overraskar-med-farger;; *) echo FEL; return 1;; esac; }
ALLA="103:de 103:pl 099:de 099:pl 091:de 091:pl 078:de 078:pl 098:de 058:de 092:en 092:de 092:pl 098:pl"
rost(){ case $1 in pl) echo 3U1eLgixPqHuRDH10Wyb;; en) echo qlnUbSLa6XkXV9pK52QP;; *) echo HSG0fTfxbcVZzohDGXwb;; esac; }
prefix(){ case $1 in pl) echo julia;; en) echo shanny;; *) echo mama;; esac; }
