//! Ormbunksängen i sju lager (seriebibeln, Utseendet): 0 himlen, 1 landmärket (Vattenfallsberget och vulkanen), 2 kullarna (två rader),
//! 3 mellanplanet (palmer, ormbunkar, stenen), 4 spelplanet (dinon, mamma, 3D-stenen, ägget), 5 förgrunden (två stora blad),
//! 6 över bilden (papperskorn och vinjett, i video.rs). Allt är kort med vit papperskant, olika långt bort, så att lagren glider
//! mot varandra när kameran rör sig. Växterna och stenarna är 099:s bilder (ur 099:s scen.glb); himlen, kullarna, berget, vulkanen,
//! marken, kartan och skuggorna ritas här i kod. En ny plats: byt `Palett`, `kullar()` och listan i `MELLAN`.
use crate::mamma;
use fframes::three_d::*;
use kritan::disa;
use kritan::figur::FigurKort;
use kritan::ljus::hex;
use std::f32::consts::PI;
use std::sync::Arc;

/// Platsens färger: det enda som byts mellan platserna utöver platsens egen sak och vyerna
pub struct Palett { pub himmel: [&'static str; 2], pub mark: &'static str, pub kulle_nara: &'static str, pub kulle_bort: &'static str,
    pub berg: &'static str, pub vulkan: &'static str, pub skugga: &'static str, pub karta: &'static str, pub nasta: &'static str }
/// Ormbunksängen: ormbunksgrön. Himlen ren och mättad, kullarna grönare nära och blåare långt bort
pub const ANGEN: Palett = Palett { himmel: ["#2C8BE4", "#A3DAF7"], mark: "#7DC85A", kulle_nara: "#3DA259", kulle_bort: "#86C7A6",
    berg: "#9890DC", vulkan: "#C99A90", skugga: "#22402C", karta: "#F2E6CB", nasta: "#E0A95A" };

/// lila dinons höjd (som 099, STOR 1,15) och mått
pub const HOJD: f64 = 0.26 * 1.15;
pub const ENHET: f64 = HOJD / (disa::FOTTER - disa::TOPP);
/// mamma långhals: framfoten här (kranen)
pub const MAMMA: (f32, f32) = (1.0, -0.55);
/// Vattenfallsberget och vulkanen
pub const BERG: Vec3 = Vec3::new(5.0, 0., -42.);
pub const VULKAN: Vec3 = Vec3::new(-6.5, 0., -50.);
/// titeln står i himlen här
pub const TITEL: Vec3 = Vec3::new(-1.07, 12.5, -30.);

const KRAM: [f32; 3] = [255., 253., 246.];

fn rgb(h: &str) -> [f32; 3] { let v = u32::from_str_radix(h.trim_start_matches('#'), 16).unwrap_or(0); [((v >> 16) & 255) as f32, ((v >> 8) & 255) as f32, (v & 255) as f32] }
fn mixc(a: [f32; 3], b: [f32; 3], k: f32) -> [f32; 3] { [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k] }
fn sm(x: f32) -> f32 { let x = x.clamp(0., 1.); x * x * (3. - 2. * x) }
fn hash(a: i32, b: i32) -> f32 { (((a as f32) * 127.1 + (b as f32) * 311.7).sin() * 43758.545).rem_euclid(1.) }
/// mjukt brus (värdebrus, bilinjärt med mjuka steg)
fn brus(x: f32, y: f32) -> f32 {
    let (xi, yi) = (x.floor() as i32, y.floor() as i32); let (fx, fy) = (sm(x - x.floor()), sm(y - y.floor()));
    let l = |a: f32, b: f32, k: f32| a + (b - a) * k;
    l(l(hash(xi, yi), hash(xi + 1, yi), fx), l(hash(xi, yi + 1), hash(xi + 1, yi + 1), fx), fy)
}

/// en bild ur data/ som kortets textur (PNG:ns översta rad = planets v 0) och dess bredd/höjd
pub fn bild(data: &str, fil: &str) -> (Arc<Texture>, f32) {
    let b = image::open(format!("{data}/{fil}")).unwrap_or_else(|e| panic!("{data}/{fil}: {e}")).to_rgba8();
    (Arc::new(Texture::from_rgba8(b.width(), b.height(), b.as_raw(), true)), b.width() as f32 / b.height() as f32)
}

/// ett papperskort med vridpunkten mitt i nederkanten, så att det kan fällas ner bakåt (kartan). Urklipp: skriver djup, alfagräns 0,5
pub fn kort(s: &mut Scene, tex: Arc<Texture>, w: f32, h: f32, pos: Vec3, namn: &str) -> NodeId {
    let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(tex); m.depth_write = true;
    let id = s.add(Node::mesh(Geometry::plane(w, h).translate(0., h / 2., 0.), m).named(namn));
    s[id].position = pos; id
}

/// en form i en färg med vit papperskant: `topp(u)` = formens överkant (0–1 från nederkanten), `extra(u, v, färg)` målar i formen
fn form(w: u32, h: u32, farg: &str, kant: f32, topp: impl Fn(f32) -> f32, extra: impl Fn(f32, f32, [f32; 3]) -> [f32; 3]) -> Arc<Texture> {
    let c0 = rgb(farg);
    let toppar: Vec<f32> = (0..w).map(|x| topp((x as f32 + 0.5) / w as f32)).collect();
    let mut px = Vec::with_capacity((w * h * 4) as usize);
    for y in 0..h { for x in 0..w {
        let (u, v) = ((x as f32 + 0.5) / w as f32, 1. - (y as f32 + 0.5) / h as f32);
        let t = toppar[x as usize];
        let lut = (toppar[(x as usize + 1).min(w as usize - 1)] - toppar[(x as usize).saturating_sub(1)]) / 2. * h as f32;   // px per px
        let d = (t - v) * h as f32 / (1. + lut * lut).sqrt();   // px innanför kanten
        let a = (d + 0.5).clamp(0., 1.);
        if a <= 0. { px.extend_from_slice(&[0, 0, 0, 0]); continue; }
        // en färg, lite ljusare upptill (papper i dagsljus), vit kant runt
        let mut c = mixc(c0, [c0[0] * 0.94, c0[1] * 0.94, c0[2] * 0.94], (1. - v / t.max(0.01)).clamp(0., 1.) * 0.8);
        c = extra(u, v, c);
        c = mixc(c, KRAM, (kant + 0.5 - d).clamp(0., 1.));
        px.extend_from_slice(&[c[0] as u8, c[1] as u8, c[2] as u8, (a * 255.) as u8]);
    } }
    Arc::new(Texture::from_rgba8(w, h, &px, true))
}

/// mjuk kontaktskugga (täckning 0,34 i mitten, ingen svart kärna)
fn skuggbild(farg: &str) -> Arc<Texture> {
    let c = rgb(farg);
    Arc::new(Texture::from_fn_data(128, 128, true, |u, v| { let r2 = ((u - 0.5).powi(2) + (v - 0.5).powi(2)) * 4.;
        let a = 0.34 * (1. - r2).max(0.).powf(1.6); [c[0] as u8, c[1] as u8, c[2] as u8, (a * 255.) as u8] }))
}

/// Kullarnas överkant i meter över marken, som funktion av x i världen: långa linjer, en svacka där berget syns (rad A vid x 0,6, rad B vid x 1,6)
pub fn kulle_a(x: f32) -> f32 { 1.18 + 0.3 * (x * 0.42 + 0.8).sin() + 0.1 * (x * 0.9 + 2.1).sin() - 0.78 * (-((x - 0.6) / 1.7).powi(2)).exp() }
pub fn kulle_b(x: f32) -> f32 { 2.35 + 0.95 * (x * 0.17 + 1.9).sin() + 0.25 * (x * 0.41).sin() - 1.9 * (-((x - 1.6) / 2.4).powi(2)).exp() }

/// mellanplanet och spelplanet: (bild, x, z, höjd, spegla)
const MELLAN: [(&str, f32, f32, f32, bool); 11] = [
    ("palm-a.png", -2.5, -1.7, 1.8, false), ("palm-b.png", 0.2, -2.9, 2.1, true), ("palm-c.png", 2.7, -2.1, 1.9, false),
    ("solfjader-a.png", -3.5, -1.3, 0.8, false), ("solfjader-b.png", 3.7, -1.6, 0.85, false),
    ("ormbunke-mork.png", -1.75, -0.95, 0.6, false), ("ormbunke-ljus.png", -0.05, -0.95, 0.5, true), ("ormbunke-mork.png", 2.0, -1.15, 0.65, true),
    ("sten-slat.png", -2.25, -0.55, 0.17, false),
    ("ormbunke-ljus.png", -1.85, -0.3, 0.24, false), ("ormbunke-mork.png", 0.02, -0.4, 0.22, true),
];
/// förgrunden i följet: (bild, x, z, höjd, spegla)
const FORGRUND: [(&str, f32, f32, f32, bool); 2] = [("blad-stort.png", -1.72, 0.5, 0.42, false), ("ormbunke-mork.png", 0.02, 0.56, 0.36, false)];
/// "genom bladen": två stora blad framför kameran, gångjärnet i ytterkanten (x, z, bredd)
pub const PORT: (f32, f32, f32) = (-0.05, 2.05, 0.46);
/// märket (ägget): höjd och 3D-äggets radie när det ligger ner
pub const MARKE_H: f32 = 0.22;
pub const AGG_R: f32 = MARKE_H / 2. * 0.96 * 0.74;

pub struct Kortet { pub id: NodeId, pub skugga: Option<NodeId>, pub z: f32 }

pub struct Varld {
    pub scen: Scene,
    pub fallbara: Vec<Kortet>,
    pub moln: Vec<(NodeId, Vec3)>,
    pub puff: (NodeId, Vec3),
    pub karta: NodeId,
    pub port: [NodeId; 2],
    pub sten: [NodeId; 2],
    pub agg3d: NodeId, pub aggkort: NodeId, pub aggskugga: NodeId,
    pub disa: FigurKort, pub disa_skugga: NodeId,
    pub mamma: FigurKort, pub mamma_skugga: [NodeId; 2],
    pub fjarran: Vec<NodeId>,
}

impl Varld {
    pub fn ny(data: &str, p: &Palett, karta_mitt: [f32; 2]) -> Self {
        let mut s = Scene::new();
        s.background = Background::Color(hex(p.himmel[1]));
        // ljuset: DAGSLJUS (uppslag.js) för 3D-sakerna; korten är papper utan ljus, så att färgerna är exakt de i paletten
        s.add(Node::light(Light::hemisphere(hex("#FFFFFF"), hex("#C3C8CC"), 1.9)));
        s.add(Node::light(Light::directional(hex("#FFF8F0"), 2.45, vec3(-2.2, 3.4, 3.0))));
        let skugg_tex = skuggbild(p.skugga);
        let skugga = |s: &mut Scene, x: f32, z: f32, w: f32, d: f32| -> NodeId {
            let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(skugg_tex.clone()); m.depth_write = false;
            let id = s.add(Node::mesh(Geometry::plane(1., 1.).rotate_x(-PI / 2.), m).named("skugga"));
            s[id].position = vec3(x, 0.002, z); s[id].scale = vec3(w, 1., d); id
        };
        let mut fjarran = vec![];
        // 0 himlen: ren och slät, mättad blå uppe, ljusare mot horisonten (y 0 ligger vid v 0,8)
        { let (a, b) = (rgb(p.himmel[0]), rgb(p.himmel[1]));
          let tex = Arc::new(Texture::from_fn_data(4, 1024, true, |_, v| { let k = 1. - sm((0.8 - v) / 0.11); let c = mixc(a, b, k); [c[0] as u8, c[1] as u8, c[2] as u8, 255] }));
          let mut m = Material::unlit(Rgb::WHITE); m.map = Some(tex);
          let id = s.add(Node::mesh(Geometry::plane(460., 220.), m).named("himlen")); s[id].position = vec3(0., 176. - 110., -95.); fjarran.push(id); }
        // molnen: få, långt bort, står nästan still
        let mut moln = vec![];
        for (fil, x, y, w) in [("moln-a.png", -34., 22., 12.), ("moln-b.png", 26., 30., 9.), ("moln-a.png", 58., 17., 10.)] {
            let (t, asp) = bild(data, fil); let pos = vec3(x, y, -78.);
            let id = kort(&mut s, t, w, w / asp, pos, "moln"); moln.push((id, pos)); fjarran.push(id);
        }
        // 1 landmärket: Vattenfallsberget (en rund topp, ett vitt fall) och vulkanen långt bort med en liten vit puff
        { let tex = form(1024, 768, p.berg, 6., |u| 0.96 * (1. - ((u - 0.5) / 0.5).powi(2)).max(0.).powf(1.8) * (1. - 0.05 * (-(((u - 0.47) / 0.05).powi(2))).exp()),
              |u, v, c| { let b = 0.018 + 0.03 * (1. - v); let fall = sm((b - (u - 0.47).abs()) * 300.) * sm((0.74 - v) * 60.);
                  let strimma = 0.06 * ((u * 260.).sin() * 0.5 + 0.5); mixc(c, mixc(KRAM, [214., 236., 250.], strimma), fall) });
          let id = kort(&mut s, tex, 9.5, 7.2, BERG, "Vattenfallsberget"); fjarran.push(id); }
        { let tex = form(1024, 900, p.vulkan, 6., |u| { let d = (u - 0.5).abs(); if d < 0.075 { 0.9 - 0.03 * (1. - (d / 0.075).powi(2)) } else { 0.9 * (1. - (d - 0.075) / 0.425).max(0.).powf(1.15) } }, |_, _, c| c);
          let id = kort(&mut s, tex, 10., 8.8, VULKAN, "vulkanen"); fjarran.push(id); }
        let (t, asp) = bild(data, "moln-c.png");
        let puff_pos = VULKAN + vec3(0.2, 8.6, 0.5);
        let puff = kort(&mut s, t, 2.4, 2.4 / asp, puff_pos, "puffen"); fjarran.push(puff);
        // 2 kullarna: två rader, höga, långa linjer, rad B blåare och ljusare. Korten ritas ur kulle_a/kulle_b i världens x
        for (namn, z, x0, x1, hojd, farg, f) in [("kullarna B", -16f32, -24f32, 26f32, 4.4f32, p.kulle_bort, kulle_b as fn(f32) -> f32), ("kullarna A", -8., -15., 15., 2.2, p.kulle_nara, kulle_a)] {
            let tex = form(8192, (8192. * (hojd + 0.3) / (x1 - x0)).round() as u32, farg, 8., |u| (f(x0 + u * (x1 - x0)) + 0.3) / (hojd + 0.3), |_, _, c| c);
            let id = kort(&mut s, tex, x1 - x0, hojd + 0.3, vec3((x0 + x1) / 2., -0.3, z), namn); fjarran.push(id);
        }
        // marken: grön, inga grästuvor, mjuka stora fläckar som visar att landet rullar
        { let c = rgb(p.mark);
          let tex = Arc::new(Texture::from_fn_data(2048, 2048, true, |u, v| { let (x, z) = (u * 60., v * 44.);
              let n = 0.6 * brus(x * 1.3, z * 1.3) + 0.4 * brus(x * 3.1 + 7., z * 3.1 + 3.);
              let k = 0.955 + 0.075 * n; [(c[0] * k).min(255.) as u8, (c[1] * k).min(255.) as u8, (c[2] * k).min(255.) as u8, 255] }));
          let mut m = Material::unlit(Rgb::WHITE); m.map = Some(tex);
          let id = s.add(Node::mesh(Geometry::plane(60., 44.).rotate_x(-PI / 2.), m).named("marken")); s[id].position = vec3(0., 0., -17.); }
        // 3 och 4: mellanplanet och spelplanet, var sak med sin kontaktskugga
        let mut fallbara = vec![];
        for (fil, x, z, h, spegla) in MELLAN {
            let (t, asp) = bild(data, fil); let w = h * asp;
            let id = kort(&mut s, t, w, h, vec3(x, 0., z), fil);
            if spegla { s[id].scale = vec3(-1., 1., 1.); }
            let sk = skugga(&mut s, x, z + 0.02, w * if fil.starts_with("palm") { 0.32 } else { 0.85 }, w * 0.22);
            fallbara.push(Kortet { id, skugga: Some(sk), z });
        }
        // 5 förgrunden (i följet)
        for (fil, x, z, h, spegla) in FORGRUND {
            let (t, asp) = bild(data, fil); let id = kort(&mut s, t, h * asp, h, vec3(x, -0.02, z), "förgrund");
            if spegla { s[id].scale = vec3(-1., 1., 1.); }
            fallbara.push(Kortet { id, skugga: None, z });
        }
        // "genom bladen": två blad, gångjärn i ytterkanten (geometrin flyttad så att vridpunkten sitter där)
        let port = { let (t, asp) = bild(data, "blad-stort.png"); let (x, z, w) = PORT; let h = w / asp * 1.25;
            [0, 1].map(|i| { let sg = if i == 0 { -1. } else { 1. };
                let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(t.clone()); m.depth_write = true;
                let g = Geometry::plane(w, h).translate(w / 2., h / 2. - 0.08, 0.);   // höger blad speglas (skala −1) och hamnar då till vänster om gångjärnet
                let id = s.add(Node::mesh(g, m).named("porten")); s[id].position = vec3(x + sg * (w - 0.04), 0., z);
                if i == 1 { s[id].scale = vec3(-1., 1., 1.); } id }) };
        // 4 spelplanet: en 3D-sten i målad stil (rundad, matt) och ägget (kort och 3D) till kartan
        let sten = { let mut m = Material::standard(hex("#A99BC4")); m.metalness = 0.; m.roughness = 1.;
            let g = Geometry::sphere(1., 48, 24).scale(0.085, 0.058, 0.07);
            let id = s.add(Node::mesh(g, m).named("stenen 3D")); s[id].position = vec3(-0.5, 0.046, 0.1); s[id].rotation = Quat::from_rotation_y(0.4);
            [id, skugga(&mut s, -0.49, 0.11, 0.24, 0.2)] };
        let (aggkort, agg3d, aggskugga) = {
            let (t, asp) = bild(data, "agg-hel.png"); let h = MARKE_H;
            let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(t); m.depth_write = true;
            let kortet = s.add(Node::mesh(Geometry::plane(h * asp, h), m).named("märket platt"));
            // ägget i 3D: rotationskropp, smalare upptill, samma turkos med mörkare prickar som klistermärket
            let prof: Vec<Vec2> = (0..=40).map(|i| { let y = -1. + 2. * i as f32 / 40.; vec2((1. - y * y).max(0.).sqrt() * (0.74 - 0.1 * y), y) }).collect();
            let prickar = [(0.1, 0.35), (0.3, 0.6), (0.45, 0.3), (0.62, 0.55), (0.8, 0.4), (0.95, 0.68), (0.2, 0.78), (0.7, 0.2)];
            let tex = Arc::new(Texture::from_fn_data(512, 256, true, |u, v| { let mut c = rgb("#56C2B3");
                for (pu, pv) in prickar { let du = ((u - pu + 0.5).rem_euclid(1.) - 0.5) * 2.; if (du * du + ((v - pv) * 1.0).powi(2)).sqrt() < 0.075 { c = rgb("#2E978A"); } }
                [c[0] as u8, c[1] as u8, c[2] as u8, 255] }));
            let mut m = Material::standard(Rgb::WHITE); m.map = Some(tex); m.metalness = 0.; m.roughness = 1.;
            let agg = s.add(Node::mesh(Geometry::lathe(&prof, 64).scale(h / 2. * 0.96, h / 2., h / 2. * 0.96), m).named("märket 3D"));
            (kortet, agg, skugga(&mut s, 0., 0., 0.2, 0.14)) };
        // lila dinon (stand-in för hjälten) och mamma långhals: figurkort, papper utan ljus
        let pappers = |s: &mut Scene, k: &FigurKort| { let mut m = Material::unlit(Rgb::WHITE).transparent(); m.depth_write = true; if let Some(mm) = s[k.fram].material_mut() { *mm = m; } s[k.bak].visible = false; };
        let disa_k = FigurKort::ny(&mut s, "lila dinon", disa::VB, disa::FOTTER, ENHET, Rgb::WHITE); pappers(&mut s, &disa_k);
        let disa_skugga = skugga(&mut s, 0., 0., 0.26, 0.09);
        let mamma_k = FigurKort::ny(&mut s, "mamma", mamma::KORT_VB, 1000., mamma::KORT_E, Rgb::WHITE); pappers(&mut s, &mamma_k);
        s[mamma_k.fram].position = vec3(MAMMA.0, 0., MAMMA.1);
        let mamma_skugga = [skugga(&mut s, MAMMA.0 - 0.02, MAMMA.1 + 0.03, 0.62, 0.2), skugga(&mut s, MAMMA.0 + 0.75, MAMMA.1 + 0.01, 0.75, 0.22)];
        // kartan: papper som tonar fram under ängen när kameran lyfter; ängen kvar i sin gröna färg med vit kant, nästa plats i ockra
        let karta = { let (pc, mc, nc) = (rgb(p.karta), rgb(p.mark), rgb(p.nasta));
            let (w, h) = (1536u32, 1024u32); let (bw, bh) = (6.0f32, 4.0f32);
            let blob = |x: f32, z: f32, cx: f32, cz: f32, r: f32| { let a = (z - cz).atan2(x - cx); let rr = r * (1. + 0.12 * (3. * a + 0.7).sin() + 0.07 * (5. * a + 2.).sin()); rr - ((x - cx).powi(2) + (z - cz).powi(2)).sqrt() };
            let tex = Arc::new(Texture::from_fn_data(w, h, true, move |u, v| {
                let (x, z) = (karta_mitt[0] + (u - 0.5) * bw, karta_mitt[1] + (v - 0.5) * bh);   // v 0 = bortre kanten (−z)
                let px_m = w as f32 / bw;
                let mut c = mixc(pc, [pc[0] * 0.97, pc[1] * 0.96, pc[2] * 0.94], brus(x * 4., z * 4.));
                for (cx, cz, r, f) in [(karta_mitt[0] + 0.15, karta_mitt[1] - 0.05, 0.78, mc), (karta_mitt[0] + 1.35, karta_mitt[1] - 0.8, 0.55, nc)] {
                    let d = blob(x, z, cx, cz, r) * px_m; let inne = (d + 0.5).clamp(0., 1.);
                    let kant = (0.03 * px_m + 0.5 - d).clamp(0., 1.);
                    c = mixc(c, mixc(f, KRAM, kant), inne);
                }
                [c[0] as u8, c[1] as u8, c[2] as u8, 255] }));
            let mut m = Material::unlit(Rgb::WHITE).transparent(); m.map = Some(tex); m.depth_write = false;
            let id = s.add(Node::mesh(Geometry::plane(bw, bh).rotate_x(-PI / 2.), m).named("kartan")); s[id].position = vec3(karta_mitt[0], 0.0012, karta_mitt[1]); id };
        Varld { scen: s, fallbara, moln, puff: (puff, puff_pos), karta, port, sten, agg3d, aggkort, aggskugga, disa: disa_k, disa_skugga, mamma: mamma_k, mamma_skugga, fjarran }
    }
}
