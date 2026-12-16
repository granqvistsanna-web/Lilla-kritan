# Sång – Lilla morot (engelska: Little Carrot)

**Engelsk version** för Tiny Crayon TV. Sannas egen Suno-tagning 2026-12-15 (`sang.m4a`, 2:01, oförändrad; Suno-id b743f4b0). Texten är utkastet i `.claude/skills/sang-oversattning/exempel.md`. Bilden tajmas om efter den här tagningen.
**Status:** tagningen inlagd 2026-12-15. Förhandsvisning byggd samma dag på Sannas begäran (svenska filmen ännu inte godkänd): `scener/boken/boken-en.mp4` (`render-delat.mjs … --snabb --en`). Bilden är den svenska, omtajmad med `EN_KARTA` i `storyboard/takt.mjs`: filmens tid går genom kartan så att handlingen ligger på de engelska orden. Ändras den svenska bilden följer den engelska med.

**Omgång 2 (Sanna 2026-12-16, 0:40: *"needs to polish to better fit new song, some motion is too fast and some too slow"*):** kartan drog förut bilden ord för ord, så farten hoppade mellan 0,5 och 5 gånger. Nu går den slag mot slag i mjuka kurvor: intro och vers 1 1:1, vers 2 ca 0,9, refrängerna och tredje versen jämnt ca 1,9 (de sjungs dubbelt så tätt). Det som har takt går på de engelska slagen och orden, inte på den uppdragna svenska tiden: gungning och dans (`gungSlag`), refrängens koreografi (`EN_HOJ`: huk på *Grow*, växer på *grow*, en arm på *carrot*, båda på *strong*), morotens växtsteg och de lila morötterna på de engelska orden (`enOrd`), skutten (lika många slag som på svenska) och kamerans glidningar (`VYER_EN`, lika långa som på svenska, landar på slaget). Hoppet förbi den rosa dansen ligger nu på klippet till regnet (slag 128).

## Text (ur Suno-filen)

```
[Intro]
[Verse]
Come, let's plant a tiny seed
in the ground, just you and me.
Cover it and water it,
every day a little bit.
[Chorus]
Grow, grow, little carrot,
grow up long and strong!
Grow, grow, little carrot,
down below where you belong!
[Verse]
Sunshine glows and raindrops fall,
green leaves growing tall.
Day by day, day by day,
bigger, bigger on its way!
[Chorus]
(samma)
[Instrumental Break]
[Verse]
Now it's time to pull and pull,
one, two, three, and there!
Up it comes, now look at it,
see it in the air!
[Outro]
Crunchy, crunchy, oh so yummy,
what a carrot for my tummy!
Crunchy, crunchy, munch, munch, munch,
carrot for our little lunch!
[End]
```

**Så som det sjungs:** *Day by day* sjungs fyra gånger (inte två), *Come* hörs knappt i början. Efter *lunch* (1:48) är det bara musik till 2:01.

## Tider (whisper, ungefärliga)

| Tid (en) | Del, bildord | Svenska tagningen |
|---|---|---|
| 0:00 | intro, musik (11 s) | 0:00, första ordet 9,98 |
| 0:11 | *(Come,) let's plant a tiny seed* | *Kom* 9,98 |
| 0:20 | *Cover it* (klapp), *water* 23,6, *day* 26,7 | *täck* 19,6, *vattna* 22,98, *dag* 27,5 |
| 0:30 | refräng 1, *grow* 30,6 / 35,5 | *väx* 29,75 / 39,48 |
| 0:40 | *belong* 40,8 | *bor* 46,96 |
| 0:45 | *Sunshine* 45,8, *raindrops* 48,4, *green leaves* 51,5 | *sol* 49,2, *regnet* 52,28, *blad* 55,26 |
| 0:55 | *Day by day* ×4, 55,6–60,5 | *dag för dag* ×2, 58,8–62,7 |
| 1:01 | *bigger, bigger* 61,2, *way* 64,4 | *mer* 65,98 |
| 1:06 | refräng 2, *grow* 66,5 / 71,1, *belong* 76,5 | *väx* 68,63 / 78,38, *bor* 85,88 |
| 1:17 | mellanspel (ca 10 s) | 86–106 (ca 20 s) |
| 1:27 | *Now* 86,9, *pull* 88,5 / 89,0 | *nu* 107,2, *dra* ×5 110–113,9 |
| 1:29 | *one, two, three* 89,5–90,5, *there* 90,9 | *så där* 114,6 |
| 1:31 | *Up* 91,3, *look* 93,6, *see* 94,5, *air* 96,1 | *upp* 117,3, *titta* 120,32, *se* 122,16 |
| 1:37 | *Crunchy* 97,4 / 98,0, *yummy* 99,1 | *knapra* 127,12 / 128,16 |
| 1:42 | *Crunchy* 102,2 / 103,1, *munch* ×3 103,8–104,5 | *knapra* 137,0, *mums* 138,48–139,28 |
| 1:45 | *lunch* 107,4 | *mun* 143,95 |
| 1:48 | musik ut till 2:01 | 144–166,4 |

**Att tänka på vid ombygget:**
- Tagningen är 45 s kortare: mellanspelet är hälften så långt och slutet efter sista ordet 13 s mot 22 s. Den rosa morotsdansen (12,2 s) och den blå med rutnätet (ca 10 s) får inte plats som de är; korta dem eller låt en av dem gå.
- Refrängerna går dubbelt så tätt: en rad tar ca 2,5 s mot ca 4,8 s på svenska, hela refrängen ca 10 s mot 17 s. Varje *grow* behöver sin egen rörelse på det nya slaget.
- *Day by day* sjungs fyra gånger: solen och månen kan gå två varv till (`DYGN`), eller kaninen sitter kvar.
- Dragandet är kort: *pull and pull* på en sekund, sedan räkningen direkt. Två tag i stället för fem.
