//! DA-2 Stenar till frukten (Dinoland) i fframes, kritlooken (`index.html?film=hel&lang&kritig`).
//!
//! Steg A (21/12): bilden byggs ur facit (`facit.json`, three.js-scenens läge var 0,1 s, `render.mjs --facit`):
//! kameran, benen, korten och skuggorna tas därifrån, så att bara looken prövas. Steg B räknar rörelsen själv.
//!
//! Lagren som three.js ritar dem (renderOrder): fonden och himlen (-1), ängen med fog och kortskuggorna (0, 0,5),
//! gräset bakom (0,8), palmen (1), klasen (1,6), stenarna (2–4), figurernas skuggor (6), Rosie och lilla med
//! konturskal (10, 11), gräset framför (12). Korten och gräset vänder sig mot kameran (kamerans kvaternion, sprites),
//! så deras bild är en likformig avbildning: de ritas i SVG med en matris ur tre hörn. Fonden, ängen och figurerna
//! är tre egna 3D-bilder, eftersom ängen ritas över fonden även bortom den (fonden skriver inget djup i three.js).
use fframes::three_d::*;
fframes::include_media_dir!(pub struct Bilder, "media");
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use serde_json::Value;
use std::collections::HashMap;
use std::sync::Arc;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;

/// konturen (index.html KONTUR, TJOCK i kritlooken) och skalets djup bakåt (konturMaterial: 0,03 m)
const TJOCK: f32 = 0.011;
const KONTURDJUP: f32 = 0.03;
const KONTUR_ROSIE: u32 = 0x8E2F52;
const KONTUR_LILLA: u32 = 0xB5651D;
/// sprite-gräsets ankare (index.html: m.center.set(0.5, 0.04))
const GRAS_CENTER: [f32; 2] = [0.5, 0.04];
/// kritlooken på figurerna (index.html KRIT_SKUGGA, KRIT_LJUS, KRIT_VOLYM, kritlinje), vendor-lapp 5
const KRIT_SKUGGA: f32 = 0.7;
const KRIT_LJUS: f32 = 0.5;
const KRIT_VOLYM: f32 = 1.0;
const KRIT_LINJE: f32 = 0.3;

#[derive(Clone, Copy)]
struct Lage { p: Vec3, q: Quat, s: Vec3 }
impl Lage {
    fn mat(&self) -> Mat4 { Mat4::from_scale_rotation_translation(self.s, self.q, self.p) }
}

struct Del { namn: String, ro: f32, op: f32, sprite: bool, g: [f32; 6], uv: Option<[f32; 4]>, l: Lage }
struct Fig { syns: bool, rot: Option<Lage>, kropp: Option<Lage>, ben: HashMap<String, Lage> }
struct Post { kam: Lage, fov: f32, rosie: Fig, lilla: Option<Fig>, delar: Vec<Del> }

/// "#rrggbb" → färg
fn hex(s: &str) -> Rgb { Rgb::hex(u32::from_str_radix(s.trim_start_matches('#'), 16).unwrap_or(0)) }
fn f(v: &Value) -> f32 { v.as_f64().unwrap_or(0.) as f32 }
fn lage(v: &Value) -> Lage {
    let a = |k: &str, i: usize| f(&v[k][i]);
    Lage { p: vec3(a("p", 0), a("p", 1), a("p", 2)), q: Quat::from_xyzw(a("q", 0), a("q", 1), a("q", 2), a("q", 3)), s: vec3(a("s", 0), a("s", 1), a("s", 2)) }
}
fn fig(v: &Value) -> Fig {
    Fig { syns: v["syns"].as_bool().unwrap_or(false), rot: if v["rot"].is_object() { Some(lage(&v["rot"])) } else { None }, kropp: if v["kropp"].is_object() { Some(lage(&v["kropp"])) } else { None },
          ben: v["ben"].as_object().map(|o| o.iter().map(|(k, b)| (k.clone(), lage(b))).collect()).unwrap_or_default() }
}
fn post(v: &Value) -> Post {
    Post { kam: lage(&v["kam"]), fov: f(&v["kam"]["fov"]), rosie: fig(&v["rosie"]),
        lilla: if v["lilla"].is_null() { None } else { Some(fig(&v["lilla"])) },
        delar: v["mesher"].as_array().unwrap().iter().map(|m| {
            let g = m["g"].as_array().unwrap();
            Del { namn: m["namn"].as_str().unwrap_or("").into(), ro: f(&m["ro"]), op: f(&m["op"]), sprite: m["sprite"].as_bool().unwrap_or(false),
                  g: std::array::from_fn(|i| f(&g[i])), uv: m["uv"].as_array().map(|u| std::array::from_fn(|i| f(&u[i]))), l: lage(m) }
        }).collect() }
}

/// three.js tar bort `[].:/` ur nodnamnen och byter mellanslag mot `_` (PropertyBinding.sanitizeNodeName)
fn tvatta(n: &str) -> String { n.chars().filter(|c| !"[].:/".contains(*c)).map(|c| if c.is_whitespace() { '_' } else { c }).collect() }

/// konturskalet som konturMaterial: punkterna svetsas (mergeVertices), normalerna summeras ur ytornas kryssprodukt
/// (computeVertexNormals) och punkten flyttas TJOCK · k utåt, k = 0,92 + 0,08 · sin(…) · sin(…) i vilorummet
fn skal(g: &Geometry) -> Geometry {
    let nyckel = |p: Vec3| [(p.x * 1e4).round() as i32, (p.y * 1e4).round() as i32, (p.z * 1e4).round() as i32];
    let mut summa: HashMap<[i32; 3], Vec3> = HashMap::new();
    for t in g.indices.chunks(3) {
        let [a, b, c] = [g.positions[t[0] as usize], g.positions[t[1] as usize], g.positions[t[2] as usize]];
        let n = (b - a).cross(c - a);
        for p in [a, b, c] { *summa.entry(nyckel(p)).or_insert(Vec3::ZERO) += n; }
    }
    let mut s = g.clone();
    s.uvs = vec![Vec2::ZERO; g.positions.len()];
    for p in s.positions.iter_mut() {
        let k = 0.92 + 0.08 * (p.x * 23. + p.y * 17.).sin() * (p.z * 19. - p.y * 11.).sin();
        *p += summa.get(&nyckel(*p)).copied().unwrap_or(Vec3::ZERO).normalize_or_zero() * TJOCK * k;
    }
    s.update_bounds();
    s
}

/// en radiell skugga som three.js canvas-gradienten (ingen färgrymd: värdena räknas som linjära)
fn skuggbild(c0: [u8; 4], c1: [u8; 4]) -> Arc<Texture> {
    let n = 128;
    let px: Vec<u8> = (0..n * n).flat_map(|i| {
        let (x, y) = ((i % n) as f32 + 0.5 - 64., (i / n) as f32 + 0.5 - 64.);
        let t = ((x * x + y * y).sqrt() / 64.).min(1.);
        (0..4).map(move |k| (c0[k] as f32 + (c1[k] as f32 - c0[k] as f32) * t).round() as u8)
    }).collect();
    Arc::new(Texture::from_rgba8(n as u32, n as u32, &px, false))
}

/// papperets korn (index.html, &kritig, kritkorn 0,12): en 512-ruta med brus (Park–Miller, frö 23) och 900 korta ljusa
/// snedstreck med runda ändar, upprepad i 256 px. Strecken ritas med täckning ur avståndet till strecket (canvas kantutjämning).
fn papper() -> fframes::media::ImageData<'static> {
    const N: usize = 512;
    let mut fro: f64 = 23.;
    let mut slump = || { fro = (fro * 16807.) % 2147483647.; fro / 2147483647. };
    let mut px = vec![[0f32; 3]; N * N];
    // Uint8ClampedArray avrundar till närmaste heltal
    for c in px.iter_mut() { let v = 205. + 50. * slump(); *c = [(v as f32).round(), (v * 0.97).round() as f32, (v * 0.93).round() as f32]; }
    for _ in 0..900 {
        let (x, y, l, a, al, w) = (slump() * N as f64, slump() * N as f64, 3. + 6. * slump(), -0.55 + 0.25 * slump(), 0.25 + 0.3 * slump(), 0.8 + 0.8 * slump());
        for dx in [-(N as f64), 0., N as f64] { for dy in [-(N as f64), 0., N as f64] {
            let (x0, y0) = (x + dx, y + dy);
            let (x1, y1) = (x0 + l * a.cos(), y0 + l * a.sin());
            let (lo_x, hi_x) = ((x0.min(x1) - w).floor().max(0.) as usize, ((x0.max(x1) + w).ceil() as usize).min(N));
            let (lo_y, hi_y) = ((y0.min(y1) - w).floor().max(0.) as usize, ((y0.max(y1) + w).ceil() as usize).min(N));
            for py in lo_y..hi_y { for qx in lo_x..hi_x {
                let (cx, cy) = (qx as f64 + 0.5, py as f64 + 0.5);
                let (vx, vy) = (x1 - x0, y1 - y0);
                let t = (((cx - x0) * vx + (cy - y0) * vy) / (vx * vx + vy * vy)).clamp(0., 1.);
                let d = (cx - x0 - t * vx).hypot(cy - y0 - t * vy);
                let k = ((w / 2. - d + 0.5).clamp(0., 1.) * al) as f32;
                if k > 0. { let c = &mut px[py * N + qx]; for (i, f) in [150f32, 140., 130.].into_iter().enumerate() { c[i] += (f - c[i]) * k; } }
            } }
        } }
    }
    // visas i 256 px (background-size): 2 × 2 medel
    let h = N / 2;
    let mut ut = vec![255u8; h * h * 4];
    for y in 0..h { for x in 0..h { for i in 0..3 {
        let m = (px[2 * y * N + 2 * x][i] + px[2 * y * N + 2 * x + 1][i] + px[(2 * y + 1) * N + 2 * x][i] + px[(2 * y + 1) * N + 2 * x + 1][i]) / 4.;
        ut[(y * h + x) * 4 + i] = m.round() as u8;
    } } }
    fframes::rendered_image(h as u32, h as u32, ut)
}

/// en figur: modellen, spökskelettet med konturskalet, benen efter tvättat namn
struct Figur { mesher: Vec<NodeId>, root: NodeId, spok_root: NodeId, offset: u32, spok_offset: u32, len: u32, ben: Vec<(String, NodeId)> }
impl Figur {
    fn ny(sc: &mut Scene, glb: &[u8], bild: &[u8], kontur: u32) -> Self {
        let model = Model::from_gltf(glb).expect("figurens glb");
        let inst = model.add_to(sc, None);
        let karta = Arc::new(Texture::decode(bild).expect("figurens platta bild"));
        let (mut geo, mut mesher) = (None, vec![]);
        for k in 0..inst.len {
            let id = NodeId(inst.offset + k);
            if let Some(m) = sc[id].mesh_mut() {
                if m.skin.is_some() && geo.is_none() { geo = Some(m.geometry.clone()); }
                // kritKropp: kornet i vilorummet, delat med vilolådans största sida
                let b = m.geometry.bounds();
                let mut mat = Material::unlit(Rgb::WHITE).no_fog(); mat.map = Some(karta.clone());
                mat.krita = Some(Krita { min: b.min, skala: 1. / (b.max - b.min).max_element(), skugga: KRIT_SKUGGA, ljus: KRIT_LJUS, volym: KRIT_VOLYM, linje: 0., rot: Quat::IDENTITY });
                m.material = mat; m.cast_shadow = false; mesher.push(id);
            }
        }
        let spok = model.add_to(sc, None);
        for k in 0..inst.len {
            let id = NodeId(spok.offset + k);
            if let Some(m) = sc[id].mesh_mut() {
                m.geometry = Arc::new(skal(geo.as_ref().unwrap()));
                let mut mat = Material::unlit(Rgb::hex(kontur)).no_fog().side(Side::Back);
                mat.krita = Some(Krita { min: Vec3::ZERO, skala: 1., skugga: 0., ljus: 0., volym: 0., linje: KRIT_LINJE, rot: Quat::IDENTITY });
                m.material = mat; m.cast_shadow = false;
            }
        }
        let ben = (0..inst.len).filter_map(|k| { let id = NodeId(inst.offset + k); sc[id].name.as_deref().map(|n| (tvatta(n), id)) }).collect();
        Figur { mesher, root: inst.root, spok_root: spok.root, offset: inst.offset, spok_offset: spok.offset, len: inst.len, ben }
    }
    /// benen får facits världsläge (föräldrarna först, så att förälderns värld redan stämmer)
    fn posera(&self, sc: &mut Scene, fig: &Fig) {
        // kantens ton läser vilonormalen vriden som meshen i världen (three.js normalMatrix)
        // facit utan meshens eget läge: gruppens vridning (hel, LILLA.grp) gånger meshens vridning i modellen
        for id in &self.mesher {
            let q = fig.kropp.map(|k| k.q).or_else(|| fig.rot.map(|r| r.q * sc.world_matrix(*id).to_scale_rotation_translation().1));
            if let (Some(q), Some(m)) = (q, sc[*id].material_mut()) { if let Some(kr) = m.krita.as_mut() { kr.rot = q; } }
        }
        for (n, id) in &self.ben {
            let Some(w) = fig.ben.get(n) else { continue };
            let pw = sc[*id].parent().map_or(Mat4::IDENTITY, |p| sc.world_matrix(p));
            let (s, r, p) = (pw.inverse() * w.mat()).to_scale_rotation_translation();
            sc[*id].scale = s; sc[*id].rotation = r; sc[*id].position = p;
        }
    }
    /// spökskelettet följer benen och skjuts bakåt från kameran (konturMaterial: mvPosition · (1 + 0,03 / avståndet))
    fn konturdjup(&self, sc: &mut Scene, kam: Vec3, mitt: Vec3) {
        for k in 0..self.len {
            let (b, g) = (NodeId(self.offset + k), NodeId(self.spok_offset + k));
            let (p, r, s) = (sc[b].position, sc[b].rotation, sc[b].scale);
            sc[g].position = p; sc[g].rotation = r; sc[g].scale = s;
        }
        let d = (mitt - kam).length().max(0.5);
        let m = Mat4::from_translation(kam) * Mat4::from_scale(Vec3::splat((d + KONTURDJUP) / d)) * Mat4::from_translation(-kam) * sc.world_matrix(self.root);
        let (s, r, p) = m.to_scale_rotation_translation();
        sc[self.spok_root].scale = s; sc[self.spok_root].rotation = r; sc[self.spok_root].position = p;
    }
    fn syns(&self, sc: &mut Scene, ja: bool) { sc[self.root].visible = ja; sc[self.spok_root].visible = ja; }
}

pub struct Film {
    poster: Vec<Post>,
    langd: f64,
    renderer: Renderer,
    fond: Scene,
    mark: Scene,
    fig: Scene,
    rosie: Figur,
    lilla: Figur,
    bild_fond: Arc<Texture>,
    himmel: Rgb,
    skugga_kort: Arc<Texture>,
    skugga_rosie: Arc<Texture>,
    skugga_lilla: Arc<Texture>,
    ang0: String,
    papper: fframes::media::ImageData<'static>,
}

impl Film {
    pub fn new() -> Self {
        let fil = std::env::var("FACIT").unwrap_or_else(|_| concat!(env!("CARGO_MANIFEST_DIR"), "/facit.json").into());
        let j: Value = serde_json::from_slice(&std::fs::read(&fil).expect("facit.json (render.mjs --facit)")).expect("facit json");
        let poster: Vec<Post> = j["poster"].as_array().unwrap().iter().map(post).collect();
        let matt: Value = serde_json::from_str(include_str!("../../kritig/matt.json")).expect("matt.json");
        let ang0 = matt["ang"][0].as_str().unwrap_or("#a5ad76").to_string();
        let himmel = hex(matt["himmel"].as_str().unwrap_or("#fac0d9"));
        // ängen: ang-tex upprepas var 16:e meter på 4000 m (index.html: repeat 4000 / 16), dimma ANG[0] 22–95 m
        let mut mark = Scene::new().fog(Fog::Linear { color: hex(&ang0), near: 22., far: 95. });
        let mt = Arc::new(Texture::decode(include_bytes!("../media/ang-tex.jpg")).expect("ang-tex").repeat(250., 250.));
        let mut mm = Material::unlit(Rgb::WHITE); mm.map = Some(mt);
        mark.add(Node::mesh(Geometry::plane(4000., 4000.), mm).named("mark"));
        // fonden: bara bildens del ovanför horisonten (index.html: repeat (1, HOR), offset (0, 1 − HOR)), samma i hela filmen
        let bild_fond = Arc::new(Texture::decode(include_bytes!("../media/bakgrund.jpg")).expect("bakgrund"));
        let bild_fond = poster[0].delar.iter().find(|d| d.namn == "bakgrund.jpg").map_or(bild_fond.clone(), |d| Self::uv(&bild_fond, d));
        let mut fig = Scene::new();
        let rosie = Figur::ny(&mut fig, include_bytes!("../data/rosie.glb"), include_bytes!("../media/rosie-platt.png"), KONTUR_ROSIE);
        let lilla = Figur::ny(&mut fig, include_bytes!("../data/lilla.glb"), include_bytes!("../media/lilla-output_unwrapped-platt.png"), KONTUR_LILLA);
        Film { langd: j["DURATION"].as_f64().unwrap_or(poster.len() as f64 / 10.), poster,
            renderer: Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(1.0),
            fond: Scene::new(), mark, fig, rosie, lilla,
            bild_fond,
            himmel,
            skugga_kort: skuggbild([58, 54, 24, 115], [58, 54, 24, 0]),
            skugga_rosie: skuggbild([58, 54, 24, 107], [58, 54, 24, 0]),
            skugga_lilla: skuggbild([80, 60, 28, 97], [110, 70, 40, 0]),
            ang0, papper: papper() }
    }

    fn kamera(p: &Post) -> Camera {
        let mut c = Camera::perspective(p.fov).position(p.kam.p).look_at(p.kam.p + p.kam.q * Vec3::NEG_Z).clip(0.3, 200.);
        c.up = p.kam.q * Vec3::Y;
        c
    }

    /// three.js map.repeat/offset (v uppåt, flipY) → Rust (v nedåt): repeat (ru, rv), offset (ou, 1 − rv − ov)
    fn uv(t: &Arc<Texture>, d: &Del) -> Arc<Texture> {
        let Some([ru, rv, ou, ov]) = d.uv else { return t.clone() };
        if [ru, rv, ou, ov] == [1., 1., 0., 0.] { return t.clone(); }
        let mut n = (**t).clone(); n.repeat = vec2(ru, rv); n.offset = vec2(ou, 1. - rv - ov); Arc::new(n)
    }

    /// ett platt plan ur facit (bbox i planets eget rum, xy), med karta och genomskinlighet
    fn plan(d: &Del, karta: Arc<Texture>, dimma: bool) -> Node {
        let mut g = Geometry::plane(d.g[3] - d.g[0], d.g[4] - d.g[1]);
        let c = vec3((d.g[0] + d.g[3]) / 2., (d.g[1] + d.g[4]) / 2., 0.);
        for p in g.positions.iter_mut() { *p += c; }
        g.update_bounds();
        let mut m = Material::unlit(Rgb::WHITE).opacity(d.op).transparent(); m.map = Some(karta);
        if !dimma { m = m.no_fog(); }
        let mut n = Node::mesh(g, m);
        n.position = d.l.p; n.rotation = d.l.q; n.scale = d.l.s;
        n
    }

    /// korten och gräset i SVG: tre hörn i bild ger matrisen (bildens övre vänstra, övre högra, nedre vänstra hörn)
    fn kort<'a>(&self, p: &Post, cam: &Camera, ctx: &FFramesContext<'a, '_>, fran: f32, till: f32) -> Vec<Svgr<'a>> {
        let (w, h) = (WIDTH as f32, HEIGHT as f32);
        let vm = cam.view_matrix();
        let pr = cam.projection_matrix(w / h);
        let bild = |v: Vec3| { let c = pr * v.extend(1.); let n = c / c.w; vec2((n.x * 0.5 + 0.5) * w, (0.5 - n.y * 0.5) * h) };
        let mut lista: Vec<(f32, f32, &Del)> = p.delar.iter().filter(|d| d.namn.ends_with(".png") && d.ro >= fran && d.ro < till)
            .map(|d| (d.ro, (vm * d.l.p.extend(1.)).z, d)).collect();
        // three.js: renderOrder först, sedan längst bort först
        lista.sort_by(|a, b| a.0.total_cmp(&b.0).then(a.1.total_cmp(&b.1)));
        lista.into_iter().filter(|(_, z, _)| *z < -0.3).filter_map(|(_, _, d)| {   // bakom kameran (närplanet 0,3 m) syns inte
            let im = ctx.get_image(&d.namn)?;
            let [tl, tr, bl] = if d.sprite {
                // Sprite: mitten i kamerans rum, hörnen förskjutna i bildplanet (alignedPosition = (pos − (center − 0,5)) · skala)
                let m = vm * d.l.p.extend(1.);
                let o = |x: f32, y: f32| bild(vec3(m.x + (x - (GRAS_CENTER[0] - 0.5)) * d.l.s.x, m.y + (y - (GRAS_CENTER[1] - 0.5)) * d.l.s.y, m.z));
                [o(-0.5, 0.5), o(0.5, 0.5), o(-0.5, -0.5)]
            } else {
                let m = d.l.mat();
                let o = |x: f32, y: f32| { let v = m * vec3(x, y, 0.).extend(1.); bild((vm * v).truncate()) };
                [o(d.g[0], d.g[4]), o(d.g[3], d.g[4]), o(d.g[0], d.g[1])]
            };
            let mx = format!("matrix({} {} {} {} {} {})", tr.x - tl.x, tr.y - tl.y, bl.x - tl.x, bl.y - tl.y, tl.x, tl.y);
            Some(fframes::svgr!(<image href={im.href()} x="0" y="0" width="1" height="1" preserveAspectRatio="none" transform={mx} opacity={d.op} />))
        }).collect()
    }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let i = ((t * 10.).round() as usize).min(self.poster.len() - 1);
        let p = &self.poster[i];
        let cam = Self::kamera(p);
        // fonden och himlen (ingen dimma)
        let mut fs = self.fond.clone();
        for d in p.delar.iter().filter(|d| d.ro < 0.) {
            if d.namn == "bakgrund.jpg" { fs.add(Self::plan(d, self.bild_fond.clone(), false)); }
            else if d.namn == "PlaneGeometry" && d.ro == -1. { let mut n = Self::plan(d, self.bild_fond.clone(), false); if let Some(m) = n.material_mut() { m.map = None; m.color = self.himmel; } fs.add(n); }
        }
        // ängen och kortskuggorna (med dimma)
        let mut ms = self.mark.clone();
        for d in p.delar.iter().filter(|d| d.namn == "ang-tex.jpg") { let id = ms.find("mark").unwrap(); ms[id].position = d.l.p; ms[id].rotation = d.l.q; ms[id].scale = d.l.s; }
        for d in p.delar.iter().filter(|d| d.ro == 0.5) { ms.add(Self::plan(d, self.skugga_kort.clone(), true)); }
        // figurerna och deras skuggor
        let mut gs = self.fig.clone();
        let mut skuggor: Vec<&Del> = p.delar.iter().filter(|d| d.ro == 6.).collect();
        skuggor.sort_by(|a, b| b.g[3].total_cmp(&a.g[3]));   // Rosies är bredast
        for (k, d) in skuggor.into_iter().enumerate() { gs.add(Self::plan(d, if k == 0 { self.skugga_rosie.clone() } else { self.skugga_lilla.clone() }, true)); }
        self.rosie.syns(&mut gs, p.rosie.syns);
        if p.rosie.syns { self.rosie.posera(&mut gs, &p.rosie); }
        let lilla = p.lilla.as_ref().filter(|l| l.syns);
        self.lilla.syns(&mut gs, lilla.is_some());
        if let Some(l) = lilla { self.lilla.posera(&mut gs, l); }
        for (fg, f_) in [(&self.rosie, Some(&p.rosie)), (&self.lilla, lilla)] {
            if let Some(fd) = f_.filter(|x| x.syns) {
                let mitt = fd.ben.get("hips").or_else(|| fd.ben.values().next()).map_or(Vec3::ZERO, |b| b.p);
                fg.konturdjup(&mut gs, cam.position, mitt);
            }
        }
        let (bf, bm, bg) = (self.renderer.render(&fs, &cam), self.renderer.render(&ms, &cam), self.renderer.render(&gs, &cam));
        let bak = self.kort(p, &cam, ctx, 0.6, 5.);
        let fram = self.kort(p, &cam, ctx, 7., 20.);
        fframes::svgr!(<g>
            <rect width="1920" height="1080" fill={self.ang0.as_str()} />
            <image href={bf.href()} x="0" y="0" width="1920" height="1080" />
            <image href={bm.href()} x="0" y="0" width="1920" height="1080" />
            {bak}
            <image href={bg.href()} x="0" y="0" width="1920" height="1080" />
            {fram}
            // djup (index.html, &kritig): svag vinjett 0,12 (ellips 75 % × 70 % kring 50 %, 45 %, klar till 55 %) och mörkare nedre kant (0,096 till 30 %)
            <defs>
                <radialGradient id="vinjett" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(960 486) scale(1440 756)">
                    <stop offset="0.55" stop-color="#3C2D1E" stop-opacity="0" />
                    <stop offset="1" stop-color="#3C2D1E" stop-opacity="0.12" />
                </radialGradient>
                <linearGradient id="nedkant" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stop-color="#373219" stop-opacity="0.096" />
                    <stop offset="0.3" stop-color="#373219" stop-opacity="0" />
                </linearGradient>
                <pattern id="papper" patternUnits="userSpaceOnUse" width="256" height="256"><image href={self.papper.href()} width="256" height="256" /></pattern>
                <filter id="kornsudd" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="0.4" /></filter>
            </defs>
            <rect width="1920" height="1080" fill="url(#vinjett)" />
            <rect width="1920" height="1080" fill="url(#nedkant)" />
            <g style="mix-blend-mode:multiply" opacity="0.12" filter="url(#kornsudd)"><rect width="1920" height="1080" fill="url(#papper)" /></g>
        </g>)
    }
}

impl Video for Film {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let bild = self.bild(frame.seconds() as f64, ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">{bild}</svg>)
    }
}
