# Sculta-Pipe i korthet (0.4.6, provat)

Hämta alltid facit: `npx -y sculta-3d spec` och `spec --topic deform|curves|uv|remesh|scene`.

**Syntax:** `del = uttryck | op | op`. Sista tilldelningen exporteras om du inte använder `--scene`. `_x = ...` är lokal. `del("namn")` tar bort en del. `def f(a, b=1) = uttryck`. `[uttryck for i in range(n)]` (1–3 argument). En lista av meshar fungerar som sin union. Skalärer (`m = 2.0`) består mellan MCP-anrop. Matte: `+ - * / % sqrt sin cos tan asin acos atan atan2 abs pi floor ceil round min max clamp pow rand(i, seed)`.

**Primitiver** (alla med `at=(x,y,z)` eller `at=[...]`, `z0=`, `rot=`): `box(sx,sy,sz)`, `cyl(r,h,segs=32,axis=z)`, `cone(r0,r1,h)`, `sphere(r,segs=32,rings=)`, `torus(R,r)`, `pipe(ro,ri,h)`, `revolve([(r,z),...],segs)` (runt Z, öppen profil sluts mot axeln), `extrude2d([(x,y),...],z0,z1,holes=)`, `loft([(z,[(x,y),...]),...])`, `sheet`, `tube([(x,y,z),...],r=)` (svansar, sladdar), `arc_tube(center=,rx=,rz=,start=,end=,r=)` (handtag, XZ-båge), `text3d("T",height=,depth=)`, `thread`, `gear`, `load("x.glb")`.

**Operationer:** `add(b,at=)` `cut(b,at=)` `intersect(b)` `bevel(vertical|top_rim|bottom_rim|outer_rim|sharp|all, w, segs)` `shell(t, open_top=true)` `subsurf(levels, crease)` `solidify` `deform("bend|twist|taper|curve|lattice")` `mirror(x|y|z)` `array(n, step=)` `radial(n, r=, axis=z)` `move(x,y,z)` `rot(rx,ry,rz)` (grader) `scale(sx,sy,sz)` `on(base)` `align(...)` `smooth(angle)` `flat()` `unwrap()` `vcolor(...)` `group("a/b")` `inst(proto, at=[...], rot=, scale=)` `decimate(ratio=)` `remesh(voxel_size=)`.

**Material:** `mat("namn", color=(r,g,b), roughness=0.5, metallic=0, alpha=, emissive=(r,g,b), transmission=, double_sided=)`. Färgerna är sRGB.

**Frågor:** `clearance(a,b)`, `section(del,z)`, `features(del)`, MCP `inspect({part})` och `inspect({lint:true})`.

**Formrecept som fungerar i 0.4.6:**
- Mjuk kropp = `sphere(r) | scale(sx,sy,sz) | move(...)` eller `revolve` av en profil (se `leopard/bygg.py`).
- Öron, armar, ben = tillplattade eller utdragna sfärer med längd in i kroppen.
- Svans = `tube` genom Catmull-Rom-punkter.
- Hink, kopp, burk = `revolve(profil) | shell(t, open_top=true)`, handtag med `arc_tube`.
- Många lika småsaker = `a | add(a, at=[...])` med första flyttad (se SKILL.md), eller `inst(...)`.
