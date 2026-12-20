# DA-1 förhandsvisning av Sculta-sakerna

`index.html` visar sakerna i ungefär 101:s 2D-utseende framför ängens bild, för stillbilder och korta rörelseprov.
`node produktion/three-rum/render.mjs produktion/sculta/da1-scen 0 --fraga '…'` ger `stills/0.jpg`; utan tid blir det en film (`&langd=8`).

**Lagren** (Sanna 20/12: *"textures overall are a bit small and create a cluttered effect … multiple layers such as speckles and crayon details"*, efter hennes referenser med stora lugna färgfält):
1. färgen med en mjuk gradient, ljusare upptill och mörkare nertill
2. materialets textur (`?tex=namn:bild:rep`) större (rep 0,5) och svagare (halv styrka)
3. glesa prickar i en mörkare ton, olika stora, som följer saken (`PRICK` per material: stam, sten, sand, barr, blad, frukt …)
4. svagt kritkorn över allt
5. nära marken lite mörkare och lite av markens gröna, så att träden växer ur marken; skuggpölen under kronan, lite bort från solen
Gräs: små tuvor av kritstreck ritade i kod (canvas) som stående bilder, runt varje träds fot och glest över ängen (`?gras=antal`, 0 = av). Ersätter växtklungorna (Sanna 20/12).

sist toonbanden som `#toon` i 101:s `lib.rs`. Sanden läggs uppifrån i världens x/z (inga UV-skarvar).

Det här är ett förslag till filmens utseende; `lib.rs` (huvudsessionen) har bara färg × textur och toonband.

Parametrar: `saker=glb,x,djup,vrid,skala[,del,höjd];…`, `kam=x,y,z,mx,my,mz`, `kam2=…` (kameran glider dit), `tex=…`, `vatten=x0,x1,z0,z1`, `vattentex=…`, `fart=`, `langd=`.
