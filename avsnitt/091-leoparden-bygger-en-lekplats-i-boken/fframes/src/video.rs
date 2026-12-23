//! 091 Hunden bygger en lekplats i fframes: gården utan bok ur data/scen.glb (exportera-scen.mjs) och allt som rör sig ur Rust, rad för rad
//! efter scener/boken/boken.js bildruta(t): titeln i himlen, molnen och solen, fordonen (fordon.rs, ritade varje bildruta), ramen som
//! fylls med sand, gropen och jordhögarna, jordklumpen, rutschkanan i kroken, siffrorna, hunden med bygghjälmen (kritan::hugo), dammtussarna,
//! sandstrålen, tankebubblan och telefonen kritan ritar (drom.rs), glimtarna, kameran och kritringen. Ljudet ur raderna (ljud_lista).
use crate::drom::{self, Drom};
use crate::fordon::{Rigg as FRigg, SKALA};
use crate::hund::{self, ENHET, HOJD};
use crate::tider::*;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, skarm, v};
use kritan::figur::FigurKort;
use kritan::hugo::{self, Plats, Tillagg};
use kritan::kamera::{Kam, Kamera, Skarpa, V3, VyVal};
use kritan::klistermarke::{Marke, klistermarke};
use kritan::kritan_ritar::{self as kr, Kritan, Ruta, glimt};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rigg::{Rigg, mjuk};
use kritan::varld::Varld;
use std::f64::consts::PI;
use std::sync::Arc;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

/// ljuset(scen, BONDGARD) plus mättnad 1,15 och 0,97 i ljus: v4 var för blek (Sanna 19/12 "too pale"), v5 med 1,3 och 0,93 för färgstark
/// (Sanna 19/12 0:40 "too bright and lively colors, match other videos"). Gräsets mättnad 110 (v4) → 137 (v5) → 125, som 090/093/097/098 (119–139)
const GRADERING: &str = "1.0846 -0.1041 -0.0105 0 0  -0.0309 1.0114 -0.0105 0 0  -0.0309 -0.1041 1.1050 0 0  0 0 0 1 0";
const TON: &str = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");
/// BONDGARD.fotskugga
const FOTK: f64 = 0.65;
const MOLN_X: [f64; 6] = [-1.05, -0.2, 1.6, -1.85, 1.7, 0.25];

pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "bok091") }
fn kamera_av(c: &Kam) -> Camera { Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.05, 60.) }
fn v3(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }
fn f1(x: f64) -> String { format!("{x:.1}") }

/// uppslaget.js VY och kameran i boken.js (glid mellan närliggande vyer, GLID)
fn kameran(td: &Tider) -> Kamera<'static> {
    let blur = |n: &str| if n.contains("nara") || n.contains("gropen") { 0.006 } else if n.contains("halv") || n.contains("rutsch") || n.contains("ritar") { 0.005 } else { 0.003 };
    let mut k = Kamera::ny(blur, |_, _| 0., true);
    fn vy(p: V3, m: V3, fov: f64) -> impl Fn(Option<V3>) -> (V3, V3, f64) { move |_| (p, m, fov) }
    k.lagg("hel", vy([0., 0.52, 2.15], [0., 0.34, -0.05], 33.));
    k.lagg("halv", |g| { let x = g.map_or(0., |g| g[0]); ([x, 0.4, 1.35], [x, 0.28, 0.1], 27.) });
    k.lagg("nara", |g| { let x = g.map_or(0., |g| g[0]); ([x, 0.34, 1.0], [x, 0.27, 0.15], 25.) });
    k.lagg("ritar", vy([-0.06, 0.42, 1.5], [-0.06, 0.22, 0.05], 31.));
    // tankebubblan: hunden nere till vänster, molnet uppe till höger; telefonen: hunden till vänster, kritan ritar till höger om honom
    k.lagg("drom", vy([0.12, 0.44, 1.5], [0.12, 0.36, 0.1], 30.));
    k.lagg("telefon", vy([0.0, 0.36, 1.25], [0.0, 0.27, 0.15], 27.));
    k.lagg("ritning", vy([0., 0.47, 1.8], [0., 0.3, 0.05], 31.));
    k.lagg("vanster", vy([-0.6, 0.41, 1.55], [-0.6, 0.27, 0.], 31.));
    k.lagg("hoger", vy([0.74, 0.4, 1.45], [0.74, 0.27, 0.], 31.));
    k.lagg("hogerhog", vy([0.69, 0.44, 1.55], [0.69, 0.3, 0.], 31.));
    k.lagg("titel", vy([0., 1.78, 2.1], [0., 1.92, 0.], 32.));
    k.lagg("grav", vy([-0.55, 0.42, 1.45], [-0.55, 0.24, 0.], 30.));
    k.lagg("gaffel", vy([-0.6, 0.42, 1.45], [-0.6, 0.24, 0.], 30.));
    // grävbilden: hela grävskopan, gropen och hunden som tittar på (förut en närbild där hunden skymde och skopan var liten)
    k.lagg("gropen", vy([SL[0] + 0.02, 0.37, 1.3], [SL[0] + 0.02, 0.2, 0.03], 30.));
    k.lagg("tipp", vy([-0.05, 0.43, 1.7], [-0.05, 0.24, 0.], 30.));
    k.lagg("kran", vy([0.5, 0.5, 1.75], [0.5, 0.3, 0.], 30.));
    k.lagg("kranlyft", vy([0.42, 0.5, 1.8], [0.42, 0.3, 0.], 30.));
    k.lagg("rutsch", vy([-0.1, 0.48, 1.75], [-0.1, 0.32, 0.08], 30.));
    k.lagg("staket", vy([-0.17, 0.47, 2.45], [-0.17, 0.3, -0.2], 34.));
    k.lagg("ut", vy([0., 0.58, 2.3], [0., 0.38, 0.], 33.));
    let glid = |id: &str| match id { "43" => Some((0.5, 1.5)), "05" => Some((0., 0.9)), "07" => Some((0., 1.0)), "t1" => Some((0.1, 1.2)), "08" => Some((0.1, 1.4)), "10" => Some((0.25, 2.1)), "13" => Some((0., 0.9)), "15" => Some((0.1, 1.1)),
        "g1" => Some((0.1, 1.4)), "g3" => Some((0.25, 2.1)), "g5" => Some((0., 0.9)), "g6" => Some((0.6, 1.3)), "16" => Some((0.1, 1.4)), "18" => Some((0.25, 2.1)),
        "21" => Some((0., 0.9)), "22" => Some((0.2, 1.1)), "24" => Some((0.1, 1.4)), "26" => Some((0.25, 2.1)), "32" => Some((0., 1.4)), "40" => Some((0., 1.2)), _ => None };
    let mut forra = String::new();
    for (i, r) in td.rad.iter().enumerate() {
        let namn = td.st[i]["vy"].as_str().unwrap_or("hel").to_string();
        let g = td.st[i]["leo"].as_array().and_then(|l| l.get(1)).and_then(|x| x.as_f64()).unwrap_or(0.);
        let key = if namn == "halv" || namn == "nara" { format!("{namn}{g}") } else { namn.clone() };
        if r.id == "01" { k.vy(r.s, "titel", None, VyVal::default()); continue; }
        if r.id == "02" { k.glid(r.s + 0.1, 2.3, "hel", None); forra = "hel".into(); continue; }
        if key == forra { continue; } forra = key;
        let gg = Some([g, 0., 0.]);
        match glid(&r.id) { Some((o, d)) => k.glid(r.s + o, d, &namn, gg), None => k.vy(r.s, &namn, gg, VyVal::default()) }
    }
    k.plan(td.duration);
    k
}

/// kritringen (irisVid med iris [0, 1,1, 1,45, 2,2], ring 300, len: jämn ring)
fn kritring<'a>(t: f64, t0: f64, [cx, cy]: [f64; 2]) -> Option<Svgr<'a>> {
    let (e, [i0, i1, i2, i3], r0, ring0) = (t - t0, [0., 1.1, 1.45, 2.2], 1400., 300.);
    let r = if e < i0 { r0 } else if e < i2 { r0 + (ring0 - r0) * mjuk((e - i0) / (i1 - i0)) } else { ring0 * (1. - mjuk((e - i2) / (i3 - i2))) };
    if r >= r0 { return None; }
    let n = 720;
    let ring = (0..=n).map(|j| { let a = j as f64 / n as f64 * 2. * PI; let rr = r * (1. + 0.007 * (3. * a + t * 0.5).sin() + 0.008 * (5. * a - t * 0.4).sin());
        format!("{:.1} {:.1}", cx + rr * a.cos(), cy + rr * a.sin()) }).collect::<Vec<_>>().join("L");
    let ring = format!("M{ring}Z");
    let svart = if r > 1. { format!("M-50 -50H1970V1130H-50Z {ring}") } else { "M-50 -50H1970V1130H-50Z".to_string() };
    let bredd = format!("{:.1}", (r / 4.).min(14.));
    Some(fframes::svgr!(<g>
        <path d={svart} fill="#101010" fill-rule="evenodd" />
        {if r > 1. { fframes::svgr!(<path d={ring} fill="none" stroke="#fff8e0" stroke-width={bredd} stroke-linejoin="round" />) } else { Svgr::empty() }}
    </g>))
}

/// ett kort ur GLB:n med ny yta: samma mått, men bilden läses rakt (Texture ur Rust), för noden och dess baksida
/// träden (x, z, höjd) ur storyboard/uppslaget.js: TRAD på sidan och TRAD utanför sidan
const TRAD: [(f64, f64, f64); 9] = [(-1.02, -0.44, 0.8), (1.08, -0.46, 0.74), (0.78, -0.56, 0.56), (-1.55, -0.5, 0.74), (-2.0, -0.62, 0.82), (-2.45, -0.48, 0.6), (1.5, -0.56, 0.62), (1.95, -0.5, 0.8), (2.45, -0.6, 0.7)];

fn ny_yta(s: &mut Scene, id: NodeId) {
    let mut ids = vec![id]; ids.extend(s[id].children().iter().copied());
    for i in ids { if let Some(m) = s[i].mesh_mut() { let b = m.geometry.bounds();
        let (w, h) = (b.max.x - b.min.x, b.max.y - b.min.y);
        m.geometry = Arc::new(Geometry::plane(w, h).translate((b.min.x + b.max.x) / 2., (b.min.y + b.max.y) / 2., 0.)); } }
}
fn satt_bild(s: &mut Scene, id: NodeId, tex: &Arc<Texture>) {
    let mut ids = vec![id]; ids.extend(s[id].children().iter().copied());
    for i in ids { if let Some(m) = s[i].material_mut() { m.map = Some(tex.clone()); if m.emissive_map.is_some() { m.emissive_map = Some(tex.clone()); } } }
}
/// sandlådans framkant: raderna under sandytan i sand-full.png (sandytan slutar vid 161, uppslaget.js), och hur långt framför kortet den står
const FRAM_Y: u32 = 158;
const FRAM_DZ: f64 = 0.022;
fn las_tex(fil: &str) -> Arc<Texture> { Arc::new(Texture::decode(&std::fs::read(fil).unwrap_or_else(|_| panic!("{fil}"))).expect("bilden")) }

pub struct Boken {
    pub ljud: Vec<Ljud>,
    scen: Scene,
    renderer: Renderer,
    td: Tider,
    rigg: Rigg,
    kam: Vec<Kam>,
    skarpa: Vec<Skarpa>,
    figur: FigurKort,
    kontakt: NodeId,
    titel: Vec<Vec<NodeId>>,
    titel_g: Vec<NodeId>,
    moln: Vec<NodeId>,
    sol: NodeId,
    molnskugga: Option<NodeId>,
    fordon: Vec<NodeId>,
    ram: NodeId, ram_flik: Option<NodeId>, sand_flik: Option<NodeId>, rutsch_flik: Option<NodeId>,
    sand: NodeId, sand_fram: NodeId, rutsch: NodeId, sandk: NodeId, rutschk: NodeId, lyft: NodeId, klump: NodeId,
    grop: Vec<NodeId>, hog: Vec<NodeId>, siffror: Vec<NodeId>,
    tussar: Vec<NodeId>,
    glitter: Vec<NodeId>,
    strale: NodeId,
    kritan: Kritan<'static>,
    drom: Drom,
    /// telefonen: när fyllningen är klar (överläggets bild tar över), och kamerorna per bildruta
    tel_klar: f64,
}


impl Boken {
    /// `sprak`: None = svenska, annars data/*-<sprak>.json (fframes/rader-v2.mjs --sprak)
    pub fn new(sprak: Option<&str>) -> Self {
        let x = sprak.map_or(String::new(), |s| format!("-{s}"));
        let dir = env!("CARGO_MANIFEST_DIR");
        let data = format!("{dir}/data");
        let las = |f: &str| std::fs::read_to_string(format!("{data}/{f}")).unwrap_or_else(|_| panic!("data/{f}"));
        let (rader, mal) = (las(&format!("rader{x}.json")), las("mal.json"));
        let riggar = ["gravskopa", "gaffeltruck", "tippbil", "kran"].map(|n| { let r = FRigg::las(ROT, n); if n == "gravskopa" { r.skala(GS) } else { r } });
        let td = Tider::las(&rader, &mal, riggar);
        let ljud = ljud::las(&ljud_lista(&td, &rader, sprak), ROT);
        let mut v = Varld::las(&data);
        if let Some(b) = v.json["bakgrund"].as_str() { v.scen.background = Background::Color(hex(b)); }
        let h = |v: &Varld, n: &str| v.hitta(n);
        let titel_g = if sprak.is_some() { v.byt_titel(&format!("{data}/titel{x}"), &["titel 1", "titel 2"]) } else { vec![h(&v, "titel 1"), h(&v, "titel 2")] };
        let titel = titel_g.iter().map(|&g| v.scen[g].children().to_vec()).collect();
        let moln = (0..6).map(|i| h(&v, &format!("moln {i}"))).collect();
        let sol = h(&v, "solen");
        let molnskugga = v.finns("molnskugga");
        let fordon: Vec<NodeId> = NAMN.iter().map(|n| { let id = h(&v, &format!("fordon {n}")); ny_yta(&mut v.scen, id); id }).collect();
        let ram = h(&v, "ramen");   // GLB:ns yta och bild (f = 0); fylld ritas den vänd (ram_fyll), som GLB:n läser bilden
        let (ram_flik, sand_flik, rutsch_flik) = (v.finns("ramen flik"), v.finns("sandlådan flik"), v.finns("rutschkanan flik"));
        let (sand, rutsch, sandk, rutschk, lyft, klump) = (h(&v, "sandlådan"), h(&v, "rutschkanan"), h(&v, "ritning sandlåda"), h(&v, "ritning rutschkana"), h(&v, "rutschkanan i kroken"), h(&v, "jordklumpen"));
        // sandlådans framkant (Sanna 2026-12-18 091-sandlada 0:01 "dog is behind the sandlåda, should be inside it"): samma kort och bild, men bara
        // framsidan (sanden ovanför FRAM_Y genomskinlig), en bit framför kortet. Hunden står mellan kortet och framkanten, i lådan.
        let sand_fram = { let mut im = image::open(format!("{dir}/media/sand-full.png")).expect("sand-full.png").to_rgba8();
            for (_, y, p) in im.enumerate_pixels_mut() { if y < FRAM_Y { p[3] = 0; } }
            let tex = Arc::new(Texture::from_rgba8(im.width(), im.height(), im.as_raw(), true));
            let m = v.scen[sand].mesh_mut().expect("sandlådan är en yta"); let b = m.geometry.bounds();
            let mut mat = m.material.clone(); mat.map = Some(tex.clone()); if mat.emissive_map.is_some() { mat.emissive_map = Some(tex); }
            let geo = Geometry::plane(b.max.x - b.min.x, b.max.y - b.min.y).translate((b.min.x + b.max.x) / 2., (b.min.y + b.max.y) / 2., 0.);
            let sk = v.scen[sand].scale.z.max(1e-3);
            let mut n = Node::mesh(geo, mat).named("sandlådan fram fframes").with_position(vec3(0., 0., (FRAM_DZ / sk as f64) as f32)); n.visible = false;
            v.scen.add_to(sand, n) };
        let grop = (1..=3).map(|i| h(&v, &format!("grop {i}"))).collect();
        let hog = (1..=3).map(|i| h(&v, &format!("jordhög {i}"))).collect();
        let siffror = (1..=4).map(|i| h(&v, &format!("siffra {i}"))).collect();
        let kontakt = h(&v, "hundens skugga");
        // dammtussarna (24 plattor) och sandstrålen: egna plattor med bilden rak
        let tuss = las_tex(&format!("{dir}/media/tuss.png"));
        // glittret i trädkronorna (Sanna 2026-12-18 "Real sparkles"): en plåt per träd, gnistan som bild (gul med vit kant, som kritans gnistor)
        let stjarna = { const N: u32 = 128; let px: Vec<u8> = (0..N * N).flat_map(|i| { let (x, y) = (((i % N) as f32 + 0.5) / N as f32 * 2. - 1., ((i / N) as f32 + 0.5) / N as f32 * 2. - 1.);
                let a = x.abs().powf(2. / 3.) + y.abs().powf(2. / 3.); let kant = |r: f32| ((r - a) / 0.06).clamp(0., 1.); let (ut, inn) = (kant(1.0), kant(0.72));
                let f = [0xff as f32 * (1. - inn) + 0xff as f32 * inn, 0xff as f32 * (1. - inn) + 0xd2 as f32 * inn, 0xff as f32 * (1. - inn) + 0x3f as f32 * inn];
                [f[0] as u8, f[1] as u8, f[2] as u8, (255. * ut) as u8] }).collect(); std::sync::Arc::new(Texture::from_rgba8(N, N, &px, true)) };
        let glitter = TRAD.iter().enumerate().map(|(i, _)| { let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(stjarna.clone()); m.depth_write = false;
            let mut n = Node::mesh(Geometry::plane(1., 1.), m).named(&format!("glitter fframes {i}")); n.visible = false; v.scen.add(n) }).collect();
        let tussar = (0..24).map(|i| { let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(tuss.clone()); m.depth_write = false;
            let mut n = Node::mesh(Geometry::plane(1., 1.), m).named(&format!("tuss fframes {i}")); n.visible = false; v.scen.add(n) }).collect();
        let strale = { let mut m = Material::unlit(Rgb::WHITE).transparent(); m.depth_write = false;
            let mut n = Node::mesh(Geometry::plane(1., 1.), m).named("sandstrale fframes"); n.visible = false; v.scen.add(n) };
        let figur = FigurKort::ny(&mut v.scen, "hunden fframes", hugo::VB, hugo::FOTTER, ENHET, Rgb::WHITE);
        figur.skugga(&mut v.scen, 1.);
        let k = kameran(&td);
        let n = (td.duration * FPS as f64) as usize;
        let kam: Vec<Kam> = (0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect();
        let skarpa = (0..=n).map(|i| k.aktiv(i as f64 / FPS as f64)).collect();
        let (tt, fyll) = tel_tider(&td);
        let kritan = kritan_091(&kam, tt, fyll);
        let drom = Drom::ny(&td);
        Self { ljud, scen: v.scen.clone(), renderer: bild::renderer(), rigg: Rigg::hugo(), kam, skarpa, figur, kontakt, titel, titel_g, moln, sol, molnskugga, fordon,
            ram, ram_flik, sand_flik, rutsch_flik, sand, sand_fram, rutsch, sandk, rutschk, lyft, klump, grop, hog, siffror, tussar, glitter, strale, kritan, drom, tel_klar: fyll[1], td }
    }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>) {
        let td = &self.td;
        let s_ = |id: &str| td.s(id);
        let mut s = self.scen.clone();
        let ri = td.rad_i(t); let r = &td.rad[ri];
        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        let (pos, mal) = (v(c.pos), v(c.mal));
        let kamera = kamera_av(&c);
        // titeln, molnen, solen, molnskuggan
        for (rr, (g, lista)) in self.titel_g.iter().zip(&self.titel).enumerate() {
            s[*g].visible = t < s_("02") + 2.6;
            for (i, &o) in lista.iter().enumerate() { let e = reser((t - 0.3 - rr as f64 * 0.6 - i as f64 * 0.05) / 0.4); s[o].visible = e > 0.01; s[o].scale = Vec3::splat(e.max(0.01) as f32); }
        }
        for (i, &m) in self.moln.iter().enumerate() { s[m].position.x = (MOLN_X[i] + if i % 2 == 1 { 1. } else { -1. } * 0.004 * t) as f32; }
        s[self.sol].rotation = Quat::from_rotation_z((0.04 * (2. * PI * t / 9.).sin()) as f32);
        if let Some(m) = self.molnskugga { s[m].position = v3(0.5 * (2. * PI * t / 70. + 0.6).sin(), SIDA + 0.0006, 0.05 + 0.25 * (2. * PI * t / 110.).sin()); }
        // fordonen
        let mut fo = td.fordon(t);
        for (i, g) in fo.iter_mut().enumerate() {
            let id = self.fordon[i]; let rg = &td.rigg[i];
            let Some(g) = g else { s[id].visible = false; continue };
            let b = ((t + 1.7 * i as f64) % (3.4 + 0.9 * i as f64)) < 0.15 || ((t + 1.7 * i as f64 + 0.4) % (7.9 + i as f64)) < 0.13;
            g.pose.hjul = g.x / td.rigg[i].r; g.pose.blunda = b;
            g.dy += 0.0025 * (2. * PI * (t / (2.6 + 0.3 * i as f64) + 0.3 * i as f64)).sin();
            s[id].visible = true; s[id].position = v3(g.x, rg.kort().2 + g.dy, g.z);
            s[id].scale = self.scen[id].scale * rg.k as f32; s[id].rotation = self.scen[id].rotation * Quat::from_rotation_z(g.rot as f32);
            let (w, hh) = ((crate::fordon::DW * SKALA).round() as u32, (crate::fordon::DH * SKALA).round() as u32);
            if let Some(im) = ctx.render_svgr(td.rigg[i].rita(ctx, &g.pose), w, hh) { satt_bild(&mut s, id, &Arc::new(Texture::from_image(&im))); }
        }
        // gropen, jordhögarna
        let (ng, gk) = if t < td.sandlada + 0.5 { td.grop(t) } else { (0, 0.) }; let (nh, hk) = td.hog_n(t);
        for (i, &m) in self.grop.iter().enumerate() { s[m].visible = ng == i + 1;
            if ng == i + 1 { s[m].scale = self.scen[m].scale * lerp(if i == 0 { 0.35 } else { 0.8 }, 1., gk) as f32; } }
        for (i, &k) in self.hog.iter().enumerate() { let on = nh == i + 1; s[k].visible = on;
            if on { let q = (-5. * hk).exp() * (PI * hk).sin(); let v = lerp(if i == 0 { 0.3 } else { 0.78 }, 1., mjuk(hk)); s[k].scale = self.scen[k].scale * v3(v * (1. + 0.12 * q), v * (1. - 0.2 * q), 1.); } }
        // ramen: på gafflarna, runt gropen efter "där", fylls med sand när lastbilen tippar
        let mut ramf = 0.;
        { let g = fo[1]; let bars = g.is_some() && t < td.land && t >= s_("g2"); let on = t >= s_("g2") && t < td.sandlada + 0.05;
          s[self.ram].visible = on; if let Some(f) = self.ram_flik { s[f].visible = on && !bars; }
          if on { let gg = g.unwrap_or_default(); let gaf = if bars { gg.pose.gafflar } else { -GAFFEL_NER }; let x = if bars { gg.x + td.ramdx } else { SL[0] };
            s[self.ram].position.x = x as f32; s[self.ram].position.y = (td.ram_y + (GAFFEL_NER + gaf).max(0.) * PX + if bars { gg.dy } else { 0. }) as f32;
            ramf = mjuk(k01((t - td.sand_in[0]) / (td.sand_in[1] - td.sand_in[0])));
            if ramf > 0. { if let Some(im) = ctx.render_svgr(ram_fyll(ctx, ramf), 927, 365) { satt_bild(&mut s, self.ram, &Arc::new(Texture::from_image(&im))); } } } }
        self.sandstrale(&mut s, ctx, t, fo[2], ramf);
        // ritningen och lekplatsen
        // ritningen på gräset är borta: lekplatsen visas i tankebubblan (drom.rs)
        s[self.sandk].visible = false; s[self.rutschk].visible = false;
        for id in [self.rutsch, self.lyft] { s[id].scale = self.scen[id].scale * RKS as f32; }
        for (id, fl, on) in [(self.sand, self.sand_flik, t >= td.sandlada), (self.rutsch, self.rutsch_flik, t >= s_("31"))] { s[id].visible = on; if let Some(f) = fl { s[f].visible = on; } }
        s[self.sand_fram].visible = s[self.sand].visible;
        { let kp = fo[3].map(|g| td.rigg[3].krok(g.x, &g.pose)); let p = td.rutsch_plats(t, kp); s[self.lyft].visible = p.is_some();
          if let Some(p) = p { s[self.lyft].position = v3(p[0], p[1], p[2]); } }
        // siffrorna över fordonen (rad 36) är klistermärken i överlägget (se nedan), inte 3D-siffror
        for &k in &self.siffror { s[k].visible = false; }
        // hunden (och det som hör till honom i överlägget: tankebubblan, telefonen)
        let mut ov: Vec<Svgr<'a>> = vec![];
        let lp = td.leo_plats(t);
        let fid = self.figur.fram;
        s[fid].visible = lp.is_some();
        let mut fig = None;
        if let Some((p, gang)) = lp {
            let hp = v3(p[0], p[1], p[2]); s[fid].position = hp; fig = Some(hp + vec3(0., (HOJD / 2.) as f32, 0.));
            let dirv = (mal - pos).normalize(); let d = (hp + vec3(0., (HOJD / 2.) as f32, 0.) - pos).dot(dirv); let d = if d == 0. { 3. } else { d };
            let px = HEIGHT as f64 / 2. / (d as f64 * (c.fov.to_radians() / 2.).tan()) * ENHET;
            let (f, po, tel) = hund::hunden(&self.rigg, td, t, gang);
            let lagg = |pl: Plats| match (pl, tel) { (Plats::SistIKropp, Some((c, v, None))) => fframes::svgr!(<g>{hund::hjalm(ctx)}{hund::telefon_i_tassen(ctx, c, v)}</g>),
                (Plats::SistIKropp, _) => hund::hjalm(ctx), (Plats::Arm(1), Some((c, v, Some(op)))) => fframes::svgr!(<g opacity={format!("{op:.3}")}>{hund::telefon_i_tassen(ctx, c, v)}</g>), _ => Svgr::empty() };
            // riggens px → bild (figurKort: origo i fötterna, x från 512)
            let rp = |q: [f64; 2]| skarm(&kamera, v3(p[0] + (q[0] - 512.) * ENHET, p[1] + (hugo::FOTTER - q[1]) * ENHET, p[2]));
            if r.id == "05" || r.id == "06" || r.id == "07" { ov.push(drom::bubbla(ctx, &self.drom, t, rp([655., 215.]))); }
            // telefonen: ligger där kritan ritade den tills den hoppar till tassen (rad t2); ringsignalen när han ringer
            { let h0 = s_("t2") + hund::TEL_HOPP; let u = k01((t - h0) / hund::TEL_FLYG);
              if t >= self.tel_klar && u < 1. { let a = tel_affin(&kamera); let c0 = [a[0] * drom::TEL_W / 2. + a[4], a[3] * drom::TEL_H / 2. + a[5] + 3. * (t * 2.2).sin()];
                let c1 = rp(hund::tel_i_rigg(104.)); let m = mjuk(u); let pop = 1. + 0.12 * (PI * k01((t - self.tel_klar) / 0.35)).sin();
                ov.push(drom::telefon(ctx, [lerp(c0[0], c1[0], m), lerp(c0[1], c1[1], m) - 110. * (PI * u).sin()], lerp(a[0] * pop, px * hund::TEL_S, m), -6. * m)); }
              if let (Some((c, _, None)), Some(ton)) = (tel, hund::ring_ton(td, ri)) { ov.push(drom::ringer(rp([c[0] + 30., c[1] - 120.]), px * 1.5, t - ton)); } }
            let svg = hugo::rita(ctx, &f, &po, px, t, &Tillagg { lagg: &lagg, byt_ben: [false, false] });
            self.figur.satt(&mut s, ctx, svg, TON, 1.);
        }
        // jordklumpen på hjälmen är borta (Sanna 2026-12-18 1:23 "remove getting dirt at head")
        s[self.klump].visible = false;
        // kontaktskuggan: krymper och tonar när han hoppar eller står högt
        { let ks = self.kontakt; match lp { Some((p, _)) => { let hh = p[1] - SIDA; let k = if hh < -0.01 { 0. } else { 1. - k01((hh - 0.002) / 0.08) };
            s[ks].visible = k > 0.02; s[ks].position = v3(p[0], SIDA + 0.0009, p[2] + 0.004); s[ks].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
            if let Some(m) = s[ks].material_mut() { m.opacity = (1.5 * k * FOTK) as f32; } } None => s[ks].visible = false } }
        // dammtussarna
        { let mut j = 0;
          for tu in &td.tussar { let u = (t - tu.t0) / tu.liv; if !(0. ..=1.).contains(&u) || j >= self.tussar.len() { continue; } let m = self.tussar[j]; j += 1;
            s[m].visible = true; let e = 1. - (1. - u).powi(2);
            s[m].position = v3(tu.x + tu.dx * mjuk(u), tu.y + 0.05 * tu.st / 0.05 * e, tu.z); s[m].scale = Vec3::splat((tu.st * (0.5 + 0.9 * e)) as f32);
            s[m].rotation = Quat::from_rotation_z((0.6 * u + tu.x * 10.) as f32);
            if let Some(mm) = s[m].material_mut() { mm.color = hex(match tu.farg { "jord" => "#A97E58", "sand" => "#F0D896", _ => "#EADFC6" });
                mm.opacity = (0.85 * (PI * (u * 3.).min(1.)).sin() * (1. - mjuk((u - 0.45) / 0.55))) as f32; } } }
        // glittret i trädkronorna är borta (Sanna 2026-12-18 1:02 och 2:38 "remove sparkle")
        for &id in &self.glitter { s[id].visible = false; }
        // överlägget: kritan, glimtarna och kritringen
        ov.push(self.kritan.rita(ctx, t));
        // räkningen (rad 36): ett klistermärke över varje fordon på sitt tal (Sanna 2026-12-18 3:34 "use stickers for numbers counting")
        if r.id == "36" { for i in 0..4 { let a = td.m("36") + td.tal()[i];
            let q = v3(STAKET[i][0] + if i == 0 { 0.12 } else { 0. }, SIDA + 0.42, STAKET[i][1] + 0.12);
            let ([x, y], [_, y2]) = (skarm(&kamera, q), skarm(&kamera, q + vec3(0., 0.15, 0.)));
            ov.push(klistermarke(t, &Marke { x, y, d: (y - y2).abs(), t0: a, t1: td.slut("36"), siffra: i as u8 + 1, tilt: [-5., 4., -4., 5.][i], rit_fran: -0.12 })); } }
        for (t0, p, rr, n) in [(td.sandlada, v3(SL[0], SIDA + 0.08, SL[1]), 90., 4),
            (s_("30") + 1.4, v3(RK[0], SIDA + 0.2, RK[1]), 110., 4), (s_("32") + 0.1, v3(-0.1, SIDA + 0.15, 0.1), 160., 5)] {
            ov.push(glimt(t, t0, skarm(&kamera, p), rr, n, 44.)); }
        for i in 0..2 { ov.push(glimt(t, self.drom.bild[i], self.drom.mitt(i), [110., 150.][i], 4, 40.)); }
        if let Some(i) = kritring(t, s_("43") + 2.9, skarm(&kamera, v3(SANDPLATS[0], SIDA + SANDPLATS[2] + 0.19, SANDPLATS[1]))) { ov.push(i); }
        let sk = self.skarpa[((t * FPS as f64).round() as usize).min(self.skarpa.len() - 1)];
        let fokus = bild::fokus(&kamera, pos, mal, v(sk.mal), fig);
        let kamera = kamera.bokeh(fokus as f32, (sk.ap * 1.8) as f32, (sk.blur * 1.5) as f32);
        if let Ok(d) = std::env::var("DOLJ") { for n in d.split(',') { if let Some(id) = s.find(n) { s[id].visible = false; } } }
        (self.renderer.render(&s, &kamera), fframes::svgr!(<g>{ov}</g>))
    }

    /// sandstrålen (rad 20): från flakets kant ner till sandytan i ramen, ett eget kort framför ramen
    fn sandstrale<'a>(&self, s: &mut Scene, ctx: &FFramesContext<'a, '_>, t: f64, g: Option<Fg>, ramf: f64) {
        let id = self.strale; s[id].visible = false;
        let Some(g) = g else { return }; let k = g.pose.sand; if k <= 0.02 { return; }
        let kant = self.td.rigg[2].flakkant(g.pose.flak); let [x0, y0] = self.td.rigg[2].varld(g.x, kant);
        let yb = SIDA + 0.095 + 0.015 * ramf; let h = y0 - yb; let w = 0.085; if h < 0.01 { return; }
        let (ww, hh) = (96., 256.);
        let a = format!("{:.3}", (1.5 * k).min(1.));
        let d1 = format!("M{} 0Q{} {} {} {}L{} {}Q{} {} {} 0Z", f1(ww * 0.62), f1(ww * 0.45), f1(hh * 0.5), f1(ww * 0.5 - 0.4 * ww * k), f1(hh), f1(ww * 0.5 + 0.4 * ww * k), f1(hh), f1(ww * 0.62), f1(hh * 0.5), f1(ww * 0.82));
        let d2 = format!("M{} 0Q{} {} {} {}L{} {}Q{} {} {} 0Z", f1(ww * 0.68), f1(ww * 0.55), f1(hh * 0.5), f1(ww * 0.5), f1(hh), f1(ww * 0.58), f1(hh), f1(ww * 0.64), f1(hh * 0.5), f1(ww * 0.76));
        let korn: Vec<Svgr<'a>> = (0..10).map(|i| { let fi = i as f64; let f = (t * 1.9 + fi / 10.) % 1.;
            let cx = ww * (0.6 + 0.25 * (fi * 2.3).sin()) - 18. * f * if i % 2 == 1 { 1. } else { -1. };
            let fill = if i % 3 != 0 { "#D4AE62" } else { "#F6E0AA" };
            fframes::svgr!(<circle cx={f1(cx)} cy={f1(f * hh)} r={f1(4. + (i % 3) as f64 * 2.)} fill={fill} />) }).collect();
        let svg = fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="96" height="256"><g opacity={a}><path d={d1} fill="#E8C77E" /><path d={d2} fill="#F2D69A" />{korn}</g></svg>);
        if let Some(im) = ctx.render_svgr(svg, 96, 256) { if let Some(m) = s[id].material_mut() { m.map = Some(Arc::new(Texture::from_image(&im))); } }
        s[id].visible = true; s[id].scale = v3(w, h, 1.); s[id].position = v3(x0 - 0.025, yb + h / 2., SL[1] + 0.012);
    }
}

/// RAM.fyll(f): ramen med jord, sanden växer fram i en ellips från höger (sandytan 11–914 × 11–161 i den trimmade bilden)
fn ram_fyll<'a>(ctx: &FFramesContext<'a, '_>, f: f64) -> Svgr<'a> {
    let (Some(tom), Some(full)) = (ctx.get_image("ram-tom.png"), ctx.get_image("sand-full.png")) else { return Svgr::empty() };
    let (x0, x1, y0, y1) = (11., 914., 11., 161.);
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="927" height="365">
        <defs><clipPath id="ramfyll"><ellipse cx={f1(x1 - 0.1 * (x1 - x0))} cy={f1((y0 + y1) / 2.)} rx={f1(1.15 * f * (x1 - x0))} ry={f1(1.4 * f * (y1 - y0))} /></clipPath></defs>
        <g transform="translate(0 365) scale(1 -1)">
            <image href={tom.href()} width="927" height="365" />
            <image href={full.href()} width="927" height="365" clip-path="url(#ramfyll)" />
        </g>
    </svg>)
}

/// telefonen kritan ritar (rad t1–t2): mitten i världen och det synligas höjd
const TEL_P: [f64; 3] = [0.2, 0.285, 0.24];
const TEL_HOJD: f64 = 0.2;
/// telefon.png:s px → bild
fn tel_affin(c: &Camera) -> [f64; 6] {
    let p = v3(TEL_P[0], TEL_P[1], TEL_P[2]); let (a, b) = (skarm(c, p), skarm(c, p + vec3(0., 0.1, 0.)));
    let s = (a[1] - b[1]) / 0.1 * TEL_HOJD / drom::TEL_RUTA[3];
    [s, 0., 0., s, a[0] - s * (drom::TEL_RUTA[0] + drom::TEL_RUTA[2] / 2.), a[1] - s * (drom::TEL_RUTA[1] + drom::TEL_RUTA[3] / 2.)]
}
/// kritans tider för telefonen: in i rad t1, ritar i 3 s, väntar medan barnet gissar, fyller på "En telefon!" (t2) och flyger ut
fn tel_tider(td: &Tider) -> (kr::Tider, [f64; 2]) {
    let (a, b) = (td.s("t1"), td.s("t2"));
    (kr::Tider { inn: [a + 0.6, a + 1.3], rit: [a + 1.3, a + 4.3], vanta: [a + 4.35, a + 4.95], ut: [b + 1.1, b + 1.8] }, [b + 0.15, b + 0.75])
}
fn kritan_091(kam: &[Kam], tt: kr::Tider, fyll: [f64; 2]) -> Kritan<'static> {
    let aff: Vec<[f64; 6]> = kam.iter().map(|c| tel_affin(&kamera_av(c))).collect();
    let [ox, oy, w, h] = drom::TEL_RUTA;
    let mut k = Kritan::new();
    k.teckning("telefon", "telefon.png", &drom::tel_drag(), Ruta { ox, oy, w, h, W: drom::TEL_W, H: drom::TEL_H },
        move |t| aff[((t * FPS as f64).round() as usize).min(aff.len() - 1)], tt, fyll, [250., -170.], "#3a2a20");
    k
}

/// ljudet (boken.js starta): radernas ljud utan de tonade (fjärde fältet { langd, fade }: motorerna), som läggs som extra, ritljudet per teckning och mattan
fn ljud_lista(td: &Tider, rader: &str, sprak: Option<&str>) -> String {
    use serde_json::json;
    let niv: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(format!("{}/data/nivaer{}.json", env!("CARGO_MANIFEST_DIR"), sprak.map_or(String::new(), |s| format!("-{s}")))).expect("nivaer.json")).unwrap();
    let vol = |f: &str| 0.7 * niv[f].as_f64().unwrap_or(1.) / 0.4;
    let mut rj: serde_json::Value = serde_json::from_str(rader).unwrap();
    let mut extra = vec![];
    for r in rj["RAD"].as_array_mut().unwrap() {
        let s = r["s"].as_f64().unwrap();
        if let Some(l) = r["ljud"].as_array_mut() {
            for x in l.iter().filter(|x| x.get(3).is_some_and(|o| o.is_object())) {
                let f = x[0].as_str().unwrap(); let mut e = json!({ "t": s + x[1].as_f64().unwrap(), "fil": format!("assets/ljud/effekter/{f}.m4a"), "vol": vol(f) * x[2].as_f64().unwrap_or(0.7) / 0.7 });
                for (k, w) in x[3].as_object().unwrap() { e[k] = w.clone(); }
                extra.push(e);
            }
            l.retain(|x| !x.get(3).is_some_and(|o| o.is_object()));
        }
    }
    let rit = vec![tel_tider(td).0.rit];
    ljud::ur_rader(&rj.to_string(), sprak, &vol, &rit, extra)
}

impl Default for Boken { fn default() -> Self { Self::new(None) } }
impl std::fmt::Debug for Boken { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Boken") } }

impl Video for Boken {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.td.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (b, ov) = self.bild(frame.seconds() as f64, ctx);
        bild::ram(&b, GRADERING, ov)
    }
}
