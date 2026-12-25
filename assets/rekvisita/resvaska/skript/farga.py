"""Väskan i en annan färg (ABC väska: en färg per bokstav). Alla delar i cut/ färgas om och läggs i cut/<namn>/.

    uv run --with pillow --with numpy assets/rekvisita/resvaska/skript/farga.py havsbla 2F7FC1

Bara det tealfärgade byter färg: nyansen blir målets, mättnad och ljushet räknas om från väskans teal (#2E8B7A) till
målet, så att kritstrecken, skuggorna och de mörka linjerna finns kvar. Fodret, spännet, hjulen och den vita kanten rörs inte.
Måtten (resvaska-delar.json, resvaska-oppen.json) är desamma för alla färger.
"""
import colorsys, sys
from pathlib import Path
import numpy as np
from PIL import Image

CUT = Path(__file__).resolve().parents[1] / "cut"
DELAR = ["stangd", "bas", "lock-ut", "uppifran", "oppen-lock", "oppen-lada", "oppen-fram"]
TEAL = colorsys.rgb_to_hsv(0x2E / 255, 0x8B / 255, 0x7A / 255)


def farga(bild: Image.Image, mal: str) -> Image.Image:
    a = np.asarray(bild.convert("RGBA")).astype(float) / 255
    hsv = np.asarray(Image.fromarray((a[..., :3] * 255).round().astype(np.uint8)).convert("HSV")).astype(float) / 255
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    mh, ms, mv = colorsys.rgb_to_hsv(*(int(mal[i:i + 2], 16) / 255 for i in (0, 2, 4)))
    # hur tealfärgad pixeln är: 1 inom 35° från väskans nyans, 0 vid 60° (fodret ligger 130° bort)
    grad = np.abs((h - TEAL[0] + 0.5) % 1 - 0.5) * 360
    w = np.clip((60 - grad) / 25, 0, 1)
    r = np.clip(s / TEAL[1], 0, 1.5)                     # 0 för vitt och grått, 1 för väskans egen färg
    ny = np.dstack([np.full_like(h, mh), np.clip(r * ms, 0, 1), np.clip(v * (1 + (mv / TEAL[2] - 1) * np.clip(r, 0, 1)), 0, 1)])
    rgb = np.asarray(Image.fromarray((ny * 255).round().astype(np.uint8), "HSV").convert("RGB")).astype(float) / 255
    ut = a.copy(); ut[..., :3] = a[..., :3] * (1 - w[..., None]) + rgb * w[..., None]
    return Image.fromarray((ut * 255).round().astype(np.uint8))


if __name__ == "__main__":
    namn, mal = sys.argv[1], sys.argv[2].lstrip("#")
    (CUT / namn).mkdir(exist_ok=True)
    for d in DELAR:
        farga(Image.open(CUT / f"resvaska-{d}.png"), mal).save(CUT / namn / f"resvaska-{d}.png")
    print(f"{namn}: {len(DELAR)} delar i {CUT / namn}")
