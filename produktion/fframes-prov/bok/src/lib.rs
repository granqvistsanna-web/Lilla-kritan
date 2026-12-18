//! Kritans bok i fframes (prov 2026-12-18): mallens bok (avsnitt/_mall-kritans-bok) öppnas på skrivbordet, 9 s.
//! Boken, korten och skrivbordet byggs i three.js som förut (three/scen.js) och sparas som media/bok.glb
//! (node ../exportera.mjs). Här laddas den med fframes::three_d, och pärmen, korten, molnen och kameran rör sig
//! med samma kurvor som i three/scen.js, så att de två går att jämföra bild för bild.
//! Utan skärpedjup (BokehPass) och utan figur, kritan och ljud: provet gäller boken, ljuset och farten.
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video};
use std::f32::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const LANGD: f32 = 9.0;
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
    bord: Vy,
    inne: Vy,
    renderer: Renderer,
}

fn vy(v: &serde_json::Value) -> Vy {
    let p = |i: usize| { let a = &v[i]; vec3(a[0].as_f64().unwrap_or(0.) as f32, a[1].as_f64().unwrap_or(0.) as f32, a[2].as_f64().unwrap_or(0.) as f32) };
    (p(0), p(1), v[2].as_f64().unwrap_or(32.) as f32)
}

impl BokVideo {
    pub fn new() -> Self {
        let modell = Model::from_gltf(include_bytes!("../media/bok.glb")).expect("bok.glb");
        let data: serde_json::Value = serde_json::from_str(include_str!("../media/kort.json")).expect("kort.json");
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
        for n in ["solen", "sakkort", "sakflik"] { let id = hitta(&scen, n); scen[id].visible = false; } // ritas senare i avsnittet
        // skuggfläckarna (kontaktskuggorna och molnskuggan, olysta och genomskinliga) skriver inget djup, som i three.js (depthWrite: false)
        let flackar: Vec<NodeId> = scen.nodes().filter(|(_, n)| n.as_mesh().is_some_and(|m| m.material.transparent && m.material.shading == Shading::Unlit)).map(|(id, _)| id).collect();
        for id in flackar { if let Some(m) = scen[id].material_mut() { m.depth_write = false; } }
        // ljuset (uppslag.js ljuset(), det nya ljuset från 076): himmel och mark, och en varm sol snett framifrån med mjuk skugga
        scen.add(Node::light(Light::hemisphere(hex("#FFF6E7"), hex("#C8A37A"), 1.9)));
        scen.add(Node::light(Light::directional(hex("#FFE3BE"), 2.65, vec3(-2.2, 3.4, 3.0)).with_shadow(Shadow {
            map_size: 4096, softness: 8.0, bias: 1.5,
            bounds: Some(Aabb::from_points([vec3(-2.6, -0.1, -2.6), vec3(2.6, 2.0, 2.6)])), ..Default::default() })));
        let renderer = Renderer::new(WIDTH as u32, HEIGHT as u32).tone_mapping(ToneMapping::Linear).exposure(1.45);
        Self { scen, parmen, kort, moln, oppna: f(&data["oppna"]), glid: (f(&data["glid"][0]), f(&data["glid"][1])),
            bord: vy(&data["vyer"]["bord"]), inne: vy(&data["vyer"]["in"]), renderer }
    }

    fn bild(&self, t: f32) -> fframes::media::ImageData<'static> {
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
        let k = mjuk((t - self.glid.0) / (self.glid.1 - self.glid.0));
        let (b, i) = (self.bord, self.inne);
        let kamera = Camera::perspective(b.2 + (i.2 - b.2) * k).position(b.0.lerp(i.0, k)).look_at(b.1.lerp(i.1, k)).clip(0.05, 40.);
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

    fn duration(&self) -> Duration<'_> { Duration::Seconds(LANGD) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }

    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let bild = self.bild(frame.seconds());
        // bakom: scenens bakgrund (#E9D9C2), över: vinjetten som i index.html
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs>
                <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                    <stop offset="55%" stop-color="#3C2314" stop-opacity="0" />
                    <stop offset="100%" stop-color="#3C2314" stop-opacity="0.12" />
                </radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="#E9D9C2" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
            <rect width="1920" height="1080" fill="url(#vinjett)" />
        </svg>)
    }
}
