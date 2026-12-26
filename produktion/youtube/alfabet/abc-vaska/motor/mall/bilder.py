# Bilderna. Körs av ../motor/bygg-media.py, som beskriver allt som kan stå här. Källorna ligger i assets/rekvisita/ och ändras aldrig.
VASKA = "gul"            # "" turkos, annars mappen i assets/rekvisita/resvaska/cut/
PLAGG = "pannlampa/cut/pannlampa-1.png"      # i assets/karaktarer/algen-ella/klader/, med json-filen (rigg_ruta) bredvid
SAKER = {"ett": "FYLL-I/cut/ett.png", "tva": "FYLL-I/cut/tva.png", "tre": "FYLL-I/cut/tre.png", "fyra": "FYLL-I/cut/fyra.png", "fem": "FYLL-I/cut/fem.png"}      # slingorna 1–5; tre stannar hemma
BREDD = {}               # längsta sidan i px när en sak visas större än i handen
UTAN_TON = set()         # saker som redan är tydliga: ingen mörkare linje
VITKANT = {}             # {namn: px} den vita kantens bredd, när en mycket ljus sak får linjen på fel ställe
SILUETT = {}             # {namn: "C8503F"} siluettens färg, när den automatiska blir fel
RITAD = ("ritad", "FYLL-I/cut/ritad.png", 1200)      # det kritan ritar framme

# platsens och skämtens bilder: krymp(R / "gran/cut/gran.png", "gran.png", 900)
