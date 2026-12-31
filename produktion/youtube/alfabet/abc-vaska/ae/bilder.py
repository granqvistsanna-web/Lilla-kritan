# Bilderna till Ä (Älgen ska ut på äventyr). Körs av ../motor/bygg-media.py ae. Källorna ligger i assets/ och ändras inte.
from PIL import Image

VASKA = "plommon"
PLAGG = "aventyrarhatt/cut/aventyrarhatt.png"
# ärtskidan med tre ärtor · kakan med Ä:ets tugga · dockan i älgens hatt (stannar hemma) · ärtpåsen · ägget
SAKER = {"artor": "artskida/cut/artskida-oppen-3.png", "appelkaka": "appelkaka/cut/appelkaka-1.png", "docka": "docka/cut/docka-hatt.png", "artpase": "artpase/cut/artpase.png", "agg": "agg-abc/cut/agg-abc.png"}
BREDD = {"artor": 620, "appelkaka": 560, "docka": 620, "artpase": 480, "agg": 420}
UTAN_TON = {"artor", "appelkaka", "docka", "artpase"}      # de har redan en tydlig färg. Ägget är ljust och får en mörkare linje
# den lilla älgen: en bildruta av riggen (../../abc-vaska-ae/skript/liten-alg.py)
RITAD = ("alg-liten", "../karaktarer/algen-ella/liten/alg-liten.png", 640)

def efter():
    def som(huvud, sak, fil, namn):      # en annan bild i samma ruta som saken (klipp.py), med samma mått som den i media/
        spara(Image.open(R / fil).convert("RGBA").crop(Image.open(R / huvud).getbbox()).resize(Image.open(M / f"{sak}.png").size, Image.LANCZOS), namn)
    for n in range(3): som(SAKER["artor"], "artor", f"artskida/cut/artskida-oppen-{n}.png", f"artor-{n}.png")
    som(SAKER["appelkaka"], "appelkaka", "appelkaka/cut/appelkaka.png", "kaka-hel.png")
    for n in (2, 3): som(SAKER["appelkaka"], "appelkaka", f"appelkaka/cut/appelkaka-{n}.png", f"kaka-{n}.png")
    krymp(R / "artskida/cut/arta.png", "arta.png", 96)
    # gläntan
    krymp(R / "ek/cut/ek.png", "ek.png", 600); krymp(R / "ek/cut/ek-stor.png", "ek-stor.png", 700); krymp(R / "stubbe/cut/stubbe.png", "stubbe.png", 520)
    krymp(R / "grastuvor/cut/tuva-bred.png", "tuva.png", 420); krymp(R / "blomgrupper/cut/flack-blandad.png", "blommor-1.png", 520); krymp(R / "blomgrupper/cut/flack-vit.png", "blommor-2.png", 500)
    krymp(R / "moln/cut/moln-lang.png", "moln-1.png", 560); krymp(R / "moln/cut/moln-mellan.png", "moln-2.png", 440)
