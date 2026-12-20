# DA-1 trollsländan

Den blå trollsländan i 101 *Var är mamma?* (rad 07–09 och förbiflygningen i rad 41), i 3D som dinorna (Sanna 20/12: "we should make trollslända in 3d too").

- **Form:** 0,65 m lång (dinon är 1,0), rund blå kropp (`#3D87D6`-ish, samma blå som den platta bilden) med huvud, bröst och en bakkropp av nio kulor som går i varandra, två stora vänliga ögon med glans och ett litet leende. Fyra bleka, lite genomskinliga vingar med svaga ådror.
- **Delar:** `kropp`, `ogon`, `pupiller`, `glans`, `mun`, och `vinge_vf`, `vinge_hf`, `vinge_vb`, `vinge_hb` (v/h = vänster/höger, f/b = fram/bak), var och en med sina `_adror`. Vridpunkterna (vingarnas rot) står i `rigg.json`, i Sculta-koordinater.
- **I filmen:** `avsnitt/101-var-ar-mamma/utkast-5/src/troll3d.rs`. Vingarna fladdrar med rörelseoskärpa (tre kopior ur samma slag), ögonen blinkar (plattas till kring ögonens höjd, y 0,03 i glTF), kroppen vänds mot flykten och lutas längs den. `TROLL2D=1` ger tillbaka den platta bilden.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --critique --scene --out trollslanda.glb --render trollslanda.png --view quad trollslanda.sculta`
