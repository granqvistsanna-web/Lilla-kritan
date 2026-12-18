//! Kritans bok i fframes (prov 2026-12-18): mallens bok (avsnitt/_mall-kritans-bok) öppnas på skrivbordet och kaninen vinkar, 10,5 s.
//! Boken, korten och skrivbordet byggs i three.js som förut (three/scen.js) och sparas som data/bok.glb
//! (node ../exportera.mjs). Här laddas den med fframes::three_d, och pärmen, korten, molnen och kameran rör sig
//! med samma kurvor som i three/scen.js, så att de två går att jämföra bild för bild.
//! Kaninen är v2-riggen som SVG (kanin.rs), renderad till en textur på sitt kort varje bildruta, som figurKort i uppslag.js.
//! Utan skärpedjup (BokehPass), kritan och ljud.
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use std::f32::consts::PI;
use std::sync::Arc;

mod kanin;
include_media_dir!(pub struct BokMedia, "media");

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const EXPONERING: f32 = 1.0;
/// fframes har bara PBR-material: även helt matt (metall 0, grovhet 1) får en svag vit glans (F0 0,04 och den indirekta
/// glansen), som three.js Lambert saknar. Den tas bort med en färgmatris på 3D-bilden, passad mot three.js i 2 566 jämna rutor
/// vid sju tider (jamfor/passa.py, medelfel 8 → 2–3 av 255). Raderna: ut R, G, B = matris × in + förskjutning (0–1).
const GRADERING: &str = "1.091 0.026 -0.061 0 -0.0302  -0.017 1.076 0.033 0 -0.0219  -0.015 -0.020 1.116 0 -0.0171  0 0 0 1 0";
const VINKEL: f32 = 0.53 * PI; // pärmen öppen (bok-parm.js skapaBok vinkel)

// ---- kurvorna, som i uppslag.js och bok-parm.js ----
fn k01(x: f32) -> f32 { x.clamp(0., 1.) }
fn mjuk(k: f32) -> f32 { let k = k01(k); k * k * (3. - 2. * k) }
fn reser(k: f32) -> f32 { let k = k01(k); 1. + 1.9 * (k - 1.).powi(3) + 0.9 * (k - 1.).powi(2) } // fälls upp med en liten efterstudsning
fn sla_upp(k: f32) -> f32 { let k = k01(k); if k < 0.5 { 4. * k.powi(3) } else { 1. - (-2. * k + 2.).powi(3) / 2. } }
fn hex(s: &str) -> Rgb { Rgb::hex(u32::from_str_radix(s.trim_start_matches('#'), 16).unwrap_or(0)) }

struct Kort { id: NodeId, flik: Option<NodeId>, y: f32, hog: f32, upp: f32 }
struct Moln { id: NodeId, x: f32, i: f32 }
type Vy = (Vec3, Vec3, f32); // kamerans plats, målet, fov

pub struct BokVideo {
    scen: Scene,
    parmen: NodeId,
    kort: Vec<Kort>,
    moln: Vec<Moln>,
    oppna: f32,
    glid: (f32, f32),
    glid2: (f32, f32),
    bord: Vy,
    inne: Vy,
    halv: Vy,
    langd: f32,
    figur: Figur,
    renderer: Renderer,
}

/// kaninens kort (uppslag.js figurKort): foten i origo, en ny textur ur riggen varje bildruta
struct Figur { kort: NodeId, skugga: NodeId, pos: Vec3, y: f32, hog: f32, upp: f32, hojd: f32, enhet: f32, vink: (f32, f32), blink: kanin::Blinka }

fn vy(v: &serde_json::Value) -> Vy {
    let p = |i: usize| { let a = &v[i]; vec3(a[0].as_f64().unwrap_or(0.) as f32, a[1].as_f64().unwrap_or(0.) as f32, a[2].as_f64().unwrap_or(0.) as f32) };
    (p(0), p(1), v[2].as_f64().unwrap_or(32.) as f32)
}

impl BokVideo {
    pub fn new() -> Self {
        let modell = Model::from_gltf(include_bytes!("../data/bok.glb")).expect("bok.glb");
        let data: serde_json::Value = serde_json::from_str(include_str!("../data/kort.json")).expect("kort.json");
        let mut scen = Scene::new();
        let bok = modell.add_to(&mut scen, None);
        let hitta = |scen: &Scene, n: &str| bok.find(scen, n).unwrap_or_else(|| panic!("saknas i bok.glb: {n}"));
        let f = |v: &serde_json::Value| v.as_f64().unwrap_or(0.) as f32;
        let kort = data["kort"].as_array().unwrap().iter().map(|k| Kort {
            id: hitta(&scen, k["namn"].as_str().unwrap()),
            flik: k["flik"].as_str().map(|n| hitta(&scen, n)),
            y: f(&k["y"]), hog: f(&k["hog"]), upp: f(&k["upp"]),
        }).collect();
        let moln = data["moln"].as_array().unwrap().iter().map(|m| Moln { id: hitta(&scen, m["namn"].as_str().unwrap()), x: f(&m["x"]), i: f(&m["i"]) }).collect();
        let parmen = hitta(&scen, "parmen");
        for n in ["solen", "sakkort", "sakflik"] { let id = hitta(&scen, n); let barn: Vec<NodeId> = scen.descendants(id); for b in std::iter::once(id).chain(barn) { scen[b].visible = false; } } // ritas senare i avsnittet
        // skuggfläckarna (kontaktskuggorna och molnskuggan, olysta och genomskinliga) skriver inget djup, som i three.js (depthWrite: false)
        let flackar: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.transparent && m.material.shading == Shading::Unlit)).map(|(id, _)| id).collect();
        for id in flackar { if let Some(m) = scen[id].material_mut() { m.depth_write = false; } }
        // three.js GLTFExporter skriver Lambert-material som metallisk 0,5 och grovhet 0,5 (den har ingen Lambert): boken blev
        // mörkare och gråare. Allt i boken är matt papper och trä, som MeshLambertMaterial: ingen metall, helt grovt.
        let alla: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.shading == Shading::Standard)).map(|(id, _)| id).collect();
        for id in alla { if let Some(m) = scen[id].material_mut() { m.metalness = 0.; m.roughness = 1.; } }
        // ljuset (uppslag.js ljuset(), det nya ljuset från 076): himmel och mark, och en varm sol snett framifrån med mjuk skugga
        scen.add(Node::light(Light::hemisphere(hex("#FFF6E7"), hex("#C8A37A"), 1.9)));
        scen.add(Node::light(Light::directional(hex("#FFE3BE"), 2.65, vec3(-2.2, 3.4, 3.0)).with_shadow(Shadow {
            map_size: 4096, softness: 8.0, bias: 1.5,
            bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() })));
        // färgkorrigeringen (GRADERING) ändrar kaninen också: den tonas tillbaka, så att den blir som i three.js
        const TON: Rgb = Rgb::linear(0.908, 0.967, 1.0); // Rgb::srgb(0.957, 0.985, 1.0)
        // kaninen: kortet i #kort:s viewBox, origo i fötterna, och kontaktskuggan under fötterna (FOTSKUGGA, 28,52,18 med 0,42 → 0,16 → 0 × 1,7)
        let fd = &data["figur"];
        let (hojd, upp) = (f(&fd["hojd"]), f(&fd["upp"]));
        let enhet = hojd / (kanin::FOTTER - kanin::TOPP);
        let (bx, by, bw, bh) = kanin::VB;
        let geo = Geometry::plane(bw * enhet, bh * enhet).translate((bx + bw / 2. - 512.) * enhet, (kanin::FOTTER - (by + bh / 2.)) * enhet, 0.);
        let figkort = scen.add(Node::mesh(geo, Material::standard(TON).roughness(1.).emissive(TON, 0.3).transparent()).named("figur"));
        let fl = Texture::from_fn_data(256, 64, true, |u: f32, v: f32| {
            let r = ((u - 0.5) * 256.).hypot((v - 0.5) * 64.) / 128.;
            let a: f32 = if r < 0.55 { 0.42 + (0.16 - 0.42) * r / 0.55 } else { 0.16 * (1. - (r - 0.55) / 0.45).max(0.) };
            [28, 52, 18, ((a * 1.7).min(1.) * 255.) as u8]
        });
        let sk = hojd / 0.335;
        let mut skmat = Material::unlit(Rgb::WHITE).map(fl).transparent(); skmat.depth_write = false;
        let skugga = scen.add(Node::mesh(Geometry::plane(0.21 * sk, 0.075 * sk), skmat).rotate_x(-PI / 2.).shadows(false, false));
        let p = &fd["pos"];
        let figur = Figur { kort: figkort, skugga, pos: vec3(f(&p[0]), f(&p[1]), f(&p[2])), y: f(&p[1]), hog: f(&fd["hog"]), upp, hojd, enhet,
            vink: (f(&data["vink"][0]), f(&data["vink"][1])), blink: kanin::Blinka::new(62) };
        let renderer = Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(EXPONERING);
        Self { scen, parmen, kort, moln, oppna: f(&data["oppna"]), glid: (f(&data["glid"][0]), f(&data["glid"][1])),
            glid2: (f(&data["glid2"][0]), f(&data["glid2"][1])), bord: vy(&data["vyer"]["bord"]), inne: vy(&data["vyer"]["in"]),
            halv: vy(&data["vyer"]["halv"]), langd: f(&data["langd"]), figur, renderer }
    }

    fn bild<'a>(&'a self, t: f32, ctx: &FFramesContext<'a, '_>) -> fframes::media::ImageData<'static> {
        let mut s = self.scen.clone();
        s[self.parmen].rotation = euler(-VINKEL * sla_upp((t - self.oppna) / 0.9), 0., 0.);
        for k in &self.kort { // e 0 = nedfälld framåt, 1 = står (uppslag.js vik/stall)
            let e = if t < k.upp { 0. } else { reser((t - k.upp) / 0.45) };
            s[k.id].rotation = euler(PI / 2. * (1. - e), 0., 0.);
            s[k.id].position.y = k.y + k.hog * (1. - k01(e * 4.));
            if let Some(fl) = k.flik { s[fl].visible = e > 0.6; }
            // nedfällda kort ligger nästan i samma plan och skar hål i varandra (urklippen blandas, ingen alphaTest):
            // djup skrivs först när kortet har rest sig en bit
            let skriv = e > 0.3;
            for id in std::iter::once(k.id).chain(s.descendants(k.id)) { if let Some(m) = s[id].material_mut() { m.depth_write = skriv; } }
        }
        for m in &self.moln {
            s[m.id].position.x = m.x + 0.012 * t * if m.i as i32 % 2 == 1 { -1. } else { 1. } * (1. + m.i * 0.3);
        }
        // kameran: bordet → in i boken → halvbild på kaninen
        let (b, i, g) = if t < self.glid2.0 { (self.bord, self.inne, self.glid) } else { (self.inne, self.halv, self.glid2) };
        let k = mjuk((t - g.0) / (g.1 - g.0));
        let (pos, mal) = (b.0.lerp(i.0, k), b.1.lerp(i.1, k));
        let fov = b.2 + (i.2 - b.2) * k;
        let kamera = Camera::perspective(fov).position(pos).look_at(mal).clip(0.05, 40.);

        // kaninen: kortet fälls upp med en efterstudsning, riggen ritas om till kortets textur
        let fg = &self.figur;
        let e = if t < fg.upp { 0. } else { reser((t - fg.upp) / 0.45) };
        s[fg.kort].visible = t >= fg.upp;
        s[fg.kort].position = vec3(fg.pos.x, fg.y + fg.hog * (1. - k01(e * 4.)), fg.pos.z);
        s[fg.kort].rotation = euler(PI / 2. * (1. - e), 0., 0.);
        s[fg.skugga].visible = t >= fg.upp && PI / 2. * (1. - e) < 0.3;
        s[fg.skugga].position = vec3(fg.pos.x, fg.y - 0.004 + 0.0009, fg.pos.z + 0.004);
        if t >= fg.upp {
            // px i bild per riggpixel, mätt mot kamerans avstånd till kortets mitt (figurKort.textur)
            let dir = (mal - pos).normalize();
            let d = (fg.pos + vec3(0., fg.hojd / 2., 0.) - pos).dot(dir).max(0.1);
            let px = HEIGHT as f32 / 2. / (d * (fov.to_radians() / 2.).tan()) * fg.enhet;
            let svg = kanin::rita(ctx, &fg.blink, t, fg.vink.0, fg.vink.1, px);
            if let Some(im) = ctx.render_svgr(svg, kanin::VB.2 as u32, kanin::VB.3 as u32) {
                let tex = Arc::new(Texture::from_image(&im));
                if let Some(m) = s[fg.kort].material_mut() { m.map = Some(tex.clone()); m.emissive_map = Some(tex); m.depth_write = e > 0.3; }
            }
        }
        self.renderer.render(&s, &kamera)
    }
}

impl Default for BokVideo { fn default() -> Self { Self::new() } }
impl std::fmt::Debug for BokVideo {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("BokVideo") }
}

impl Video for BokVideo {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.langd) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }

    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let bild = self.bild(frame.seconds(), ctx);
        // bakom: scenens bakgrund (#E9D9C2), över: vinjetten som i index.html
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                    <stop offset="55%" stop-color="#3C2314" stop-opacity="0" />
                    <stop offset="100%" stop-color="#3C2314" stop-opacity="0.12" />
                </radialGradient>
                <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                    <feColorMatrix type="matrix" values={GRADERING} />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#E9D9C2" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" filter="url(#gradering)" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
        </svg>)
    }
}
