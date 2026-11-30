# ABC H – bildunderlag

2026-11-29. Sanna godkände H-manuset och hundens visade befintliga utseende med ”bra”. Godkännandet avser manuset och hunden, inte en ännu osedd ny humlebild eller kostnader för rösttagningen.

## Hunden och hatten

Granskningsprovet `granskning/hattprov.html` använder originalriggen och den redan valda solhatten från 011. Stillbild: `granskning/hunden-med-hatt-0.png`.

Hattens synliga bildruta är (30, 228)–(999, 804) i 1024-rutan. I hundens riggruta används skala 0,67 och förskjutning (167, −220). Brättets nederkant hamnar på y 319; ögonens mitt är y 402. Hatten ligger framför kropp och öron. Originalfilerna är orörda. Passformen gäller provets raka glada pose; huvudlutning, nick, landning och hattvick måste kontrolleras när filmscenen byggs.

## Humlan: förslag att skapa och välja

En liten naturlig humla från sidan, vänd åt vänster mot hunden. Rund gul kropp med mörkbruna band, två små ljusblå vingar och korta antenner. Inga armar, ingen ryggsäck och inga kläder. Humlan ska kunna landa på den vita blomman utan att täcka hela hatten. Öga och liten mun läggs i kod efter bildvalet, samma arbetssätt som övriga små ABC-djur.

Stilreferenser vid bildskapande: `assets/rekvisita/fagel-abc/cut/fagel-abc-hel.png` och `assets/rekvisita/groda-abc/cut/groda-abc.png`. Hundens konst används inte som mall för humlans proportioner.

Förslag till första bildens prompt:

```prompt
A single small friendly natural bumblebee in a clear left-facing side view, for a toddler wax-crayon sticker picture book. Compact plump oval golden-yellow body with two broad dark-brown bands and a rounded dark-brown rear, two short curved antennae with rounded tips, two small pale-blue translucent wings raised above the back with separate readable silhouettes, and six very short delicate dark-brown legs below the body. The bee is hovering horizontally, with a soft rounded head facing LEFT. Simple recognizable anatomy and large readable shapes. Flat even wax-crayon colour with fine paper grain and a few controlled crayon marks, no shading or 3D lighting. A clean thin white sticker border, about one percent of the bee's height. FACELESS: leave the head plain yellow with NO eye, NO mouth, NO cheeks; the face will be animated in code. No arms, no hands, no clothes, no backpack, no pollen bags, no flower, no hat, no other objects. One bee only, full body and wings entirely visible, centered with generous empty space around it on a pure solid white background. No shadow, no ground, no text. Match the supplied small animal stickers' crayon technique and edge treatment, while preserving natural bumblebee proportions.
```

Efter att Sanna valt bilden: en andra, bildrefererad tagning där endast vingarna tas bort och kroppens färg fyller hålen. Därefter klipps vingarna i egna lager, ögats plats mäts och en kontur spåras. Det första förslaget finns nu i `granskning/humla-forslag-1.png`. Bildvalet återstår före vingseparering och ansikte i kod.

## Godkännandet som återstår

`AGENTS.md`, avsnitt 2: **”Bilder och ljud: skapa inga bilder utan att bli ombedd. Fråga innan något kostar krediter.”** Bildbeskrivningen ovan är därför förberedd för Sannas klartecken till humlan. Bildtjänstens pris måste kontrolleras vid valet av tjänst; tidigare projektanteckningar om gratis Flow är inte en aktuell prisgaranti. Uppdatering: efter Sannas ”next” har det första humleförslaget skapats med den inbyggda ImageGen-funktionen. Ingen extern bildtjänst eller betald API-körning har startats.

## Förslag 1, 2026-11-29

Sparat som `granskning/humla-forslag-1.png`, skapat med inbyggda ImageGen på transparent bakgrund. Exakt prompt: `granskning/humla-forslag-1-prompt.txt`. Humlan är vänd åt vänster, med runda kroppsdelar, gula och bruna band samt två blå vingar. Den är ansiktslös enligt arbetsflödet: öga och mun görs i kod efter bildvalet. Förslaget är inte godkänt eller uppdelat i animationslager. Ingen ny fil i `rekvisita/` har skapats.

## Godkänd och uppdelad 2026-11-30

Sanna godkände förslag 1 med ”bra”. Den godkända bilden och den bildrefererade vinglösa versionen är sparade i `assets/rekvisita/humla-abc/original/`. Vingparet har maskerats ur originalet med dess egen vita kant, och roteras försiktigt kring (690, 490); vid landning vilar det. Bilderna är 1254 × 1254 med alpha. Öga och mun läggs i scenkoden. Se `rekvisita/humla-abc.md` för mått och lagerfiler. Det här ersätter förslagets tidigare status ovan.
