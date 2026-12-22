# Bildlista – Avsnitt 104 Bussen till savannen

Det fasta (introts planet, bussen, fönstret, kritan, kritövergången, prenumerera, outro) finns redan och listas inte. Bara det som är **nytt** eller ska göras i ordning. Det som finns står med sökväg. Rekvisita görs tillsammans med Sanna; fråga före krediter.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | `PLATS=savannen` i introt (akacian) | ✅ `produktion/kritans-resa/intro/film/intro-savannen.mp4` | ☐ (renderas om när intro-sessionerna är klara) |
| 2 | Figur | nallen, sittpose och klapp | ✅ `produktion/meshy-prov/nalle/`, `--features nalle` i savannprovet | ☐ |
| 3 | Utsidan | träbussen på savannens lager, nallen i bussens fönster, kameran går in mot fönstret; ryggsäcken i det främre fönstret (`rekvisita/ryggsack-brun`, Sanna 21/12) | ✅ modulen `produktion/kritans-resa/utsidan/` (vägen in byggd 21/12, förhandsvisning `film/intro-och-vagen-in.mp4`) | ☐ (väntar på Sanna) |
| 4 | Lager | himmel, kullar, mellanlagrets saker (akacior, baobab, buske, sten), gräs | ✅ `savann-prov/fframes/media/` | ☐ |
| 5 | Djur | giraffen som docka i profil (halsen böjs när den äter) | ✅ `assets/rekvisita/giraff-fyra/` (`giraff-rigg.json`, `cut/giraff-*.png`), godkänd 2026-12-21; se `rekvisita/giraff-fyra.md` | ✅ |
| 6 | Djur | lejonet i profil (gäspar, lägger sig) | ✅ `lejon-sida/` (godkänt 21/12); gäspningen är ny i ansiktet | ☐ |
| 7 | Djur | zebran i profil (travar, skakar på huvudet) | ✅ `zebra-fyra/` (godkänd 21/12, `rekvisita/zebra-fyra.md`); travet och huvudskakningen finns i riggtestet (`RIGG_TRAV=1`) | ☐ |
| 8 | Djur | elefanten i profil (snabeln i vattnet, sprutar) | ✅ `elefant-fyra/` (godkänd 21/12); snabelns rörelse är ny | ☐ |
| 9 | Delar som syns först | giraffens hals över akacian, manen i högt gräs, ränderna bakom busken, snabeln bakom en sten | högt gräs ✅ Flow scene-64/65 22/12: `produktion/kritans-resa/stopp/media/gras-hogt-1.png` (lejonet), `gras-hogt-2`, `gras-tuva-1`, `gras-tuva-2`; stenen ur lagren | ☐ |
| 10 | Formleken | solen (färgad platta), trädet (`akacia-1.png`), vattenhålet | solen: ✅ `rekvisita/sol-gul`; akacian ✅; vattenhålet ✅ `rekvisita/vattenhal` (D, med kontur och fem detaljstreck, 2026-12-21). Fågeln som dricker vid kanten: `rekvisita/fagel-liten` (C, rigg och dricktest, ✅ godkänd 2026-12-21). Akacians kontur ✅ `produktion/kritans-resa/stopp/data/form-trad-kontur.json`. Byggd 2026-12-22 | ✅ |
| 11 | Kod | vattendroppar på rutan, klistermärkena på ramen, återblickens rad, kritirisen | dropparna och kritirisen ✅ i kod. Klistermärkena på ramen och återblickens rad utgår (Sanna 21/12), se `stopp/src/slut.rs` | ✅ |

## Kamerainställningar

Utsidan: helbild och närmare på fönstret. Fönstret: helbild, detalj på djuret, närbild på nallen. Formleken: detalj på ren färg. Återblicken: detalj på ramen. Samma utsnitt upprepas i varje stopp.
