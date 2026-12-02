# Månytan

**Väggfärg:** rymd, `#0E0E22` överst till `#281E54` vid horisonten (samma som rymden i 071:s remsa) · **Golv:** ljusgrå månyta `#D9DCE4`–`#C4C8D3` med mjuka kratrar · **Används till:** 071 Silversången (05a–05e: picknicken på månen, ringasken i kratern, starten hem)

En lugn, vänlig månyta, inte mörk eller läskig. Rymdhimlen med små stjärnor och sneda kritdrag ovanför en mjukt böljande grå horisont (ca y 640 i en 1920 × 1080-bild). På marken några stora, mjuka kratrar: en ljus kant och en mörkare grå botten, ingen skarp skugga. Uppe till höger en liten blå och grön jord. Raketen landar till vänster, filten ligger i mitten och en krater till höger har en högre främre kant, så att en sak kan ligga i den (ringasken i 071).

Byggd i kod tills vidare (Sanna 2026-12-02: "05a–05d on the moon surface"): himlen är `assets/bakgrunder/stjarnhimlen/kod-rymd.jpg`, marken, kratrarna och jorden ritas i `avsnitt/071-silverraketen/scener/kullen/scen.js` (`manytan()`, `KR_BAK()`, `KR_FRAM()`). Prompten nedan är till en riktig platta om koden ska bytas ut.

```prompt
Background plate for a toddler cartoon, wide 16:9, soft premium toddler picture-book look, flat wax-crayon fill with fine paper grain and visible soft crayon strokes, no dark outline, no 3D shading, no photo realism. A calm, friendly MOON SURFACE: the top 60 % is a deep night-blue space sky (#0E0E22 at the top getting a little lighter and more violet, #281E54, at the horizon) with small cream-white dots and a few tiny four-point sparkles, faint diagonal crayon strokes. A gently rolling pale grey horizon line (#D9DCE4) across the middle, the ground below in soft light greys (#C4C8D3) with a few big, soft, shallow craters drawn as simple ellipses with a lighter rim and a slightly darker grey floor, no hard shadows. Small blue and green planet Earth, about the size of a coin, high in the upper right sky. The middle and left of the ground stay empty for a rocket and a picnic. Cheerful and cosy, not dark, not scary. No rocket, no animals, no people, no flags, no text, no border.
```
