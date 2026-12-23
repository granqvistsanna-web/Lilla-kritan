# Quokkan Quinn

**Art:** quokka · **Favoritsak:** – · **Status:** ⏳ Bilden vald, riggen klar 2026-12-22 och väntar på Sannas godkännande (visas i förhandsvisningen av Kritans ABC Q)

> **Art direction v2 (2026-12-22, för Kritans ABC Q, *Quokkan vill sitta mjukt*):** gjord som Pim ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), skillen `lk-figur`). Riggen ligger i [`assets/karaktarer/quokkan-quinn/premium/`](../assets/karaktarer/quokkan-quinn/premium/): alla delar i 1024-rutan i `cut-tunn/` med 6,5 px vit kant, vridpunkter i `quinn-rigg.json`. Fötterna står på 928.
>
> **Delar:** `premium/skript/quinn_delar.py` bygger dem ur `quinn-faceless.png` och `cut/quinn-body.png`: öron med hel rund skiva, svans och ben, alla med lång rot in under kroppen, armar i en bit med `-fram`- och `-klapp`-kopior, nosfläcken för sig. De äldre delarna i `cut/` används inte (öronen var avklippta).
>
> **Ansikte, i kod:** ögon (406, 392) och (614, 392), kinder (372, 468) och (648, 468), brun nos, och quokkans kännetecken: ett brett leende från kind till kind. Runda oj-munnar är smala, glada öppna munnar breda.
>
> **Uttryck, poser och rörelser:** [`premium/uttryck.html`](../assets/karaktarer/quokkan-quinn/premium/uttryck.html), samma API som Pim och Vilma (`ansikte`, `pose`, `blanda`, `blandaPose`, `rorelse`; `?bara=`, `?pose=`, `?ark=poser`, `?rorelse=`, `?film=1`). Posen `sitter`: rumpan på golvet, fötterna tittar fram vid sidorna och svansen ligger på golvet.
>
> **Inte gjort än:** ingen ritad sovbild och ingen egen ljudfamilj (filmen använder `brum-glad` och `brum-fniss`).

## Utseende
- Form: en rund äggform (huvud och kropp i ett) på två korta ben med stora fötter, två små runda öron, en kort tjock svans åt höger.
- Färger: varmt sandbrun med stor gräddvit mage och liten gräddvit nosfläck, mörkare brunt i öronen, rosa kinder.
- Kännetecken: det breda leendet.

## Personlighet
- Glad och bekväm av sig. Tycker om att sitta mjukt och delar gärna plats med en kompis.

## Röst och repliker
- Röst: små glada brum och fniss.
- Återkommande replik: inga ord, bara läten.
- Ljud: `brum-glad`, `brum-fniss`.

## Cut out-delar
```delar
body with cream tummy, muzzle, left ear, right ear, left arm, right arm, left leg, right leg, tail (eyes, nose, cheeks and mouth are drawn in code)
```

## Prompt
```prompt
Quinn the quokka, ONE round soft egg-shaped body (head and body in one) standing upright on two short legs with rounded feet, warm sandy brown (#B98A5E) wax crayon with fine paper grain, a big pale cream (#F2E2C8) tummy patch, two small round ears with a slightly darker inside, a small cream muzzle, two short stubby arms at the sides, a short thick tail peeking out at one side, no black outline, a clean white sticker border. Face drawn in code: two dark oval eyes with a shine dot, a small brown nose, pink cheeks and a wide happy smile from cheek to cheek. Very minimal, for toddlers.
```
