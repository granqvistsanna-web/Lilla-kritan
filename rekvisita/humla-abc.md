# Humlan (ABC)

En liten humla från sidan, vänd åt vänster. Rund gul kropp med bruna band, korta antenner och ben, två ljusblå vingar och vit klistermärkeskant. Öga och mun ritas i kod, och vingparet har ett eget animationslager.

**Godkänd bild:** Sanna 2026-11-30, ”bra”, efter förslag 1. Bilden skapades med den inbyggda ImageGen-funktionen. Originalet finns i `assets/rekvisita/humla-abc/original/humla-godkand.png` och behålls oförändrat.

**Lager:** `cut/humla-hel.png` för konturen; `cut/humla-body.png` är den bildrefererade vinglösa versionen. `cut/humla-vingar.png` är vingparet maskat ur det godkända originalet med dess egen vita kant. Alla bilder är 1254 × 1254 och har alpha. Vridpunkten är (690, 490). Ett litet vingslag används vid flykt, noll vid landning. Mått finns i `humla-rigg.json`.

**Ansiktet i kod:** öga (225, 650), radie 23 i bildens pixlar; leende `M155 752 Q205 787 252 756`. Kontur: `cut/humla-hel-kontur.json`, spårad ur färgytan. Humlan är ord 3 i H och landar på solhattens vita blomma.

```prompt
A single friendly natural bumblebee in a clean left-facing side view, compact plump oval golden-yellow body with two broad dark chocolate-brown bands and a softly rounded rear, short round yellow head, two short curved antennae with rounded tips, two small pale-blue oval wings raised above the back and very short simple brown legs. Flat even wax-crayon colour, fine paper grain, restrained darker crayon edge strokes, simple toddler picture-book shapes, narrow clean white sticker rim. Faceless: no eyes, mouth or cheeks; these will be animated in code. No clothes, arms, backpack, pollen bags, flower, hat, text, ground or cast shadow. One complete bee centered on a transparent square canvas with generous margins.
```

Exakt originalprompt finns även i `produktion/youtube/alfabet/abc-h-recept-3/granskning/humla-forslag-1-prompt.txt`.

Används i: Kritans ABC H, recept 3.
